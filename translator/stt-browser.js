/* Logic thuần cho nhận diện giọng nói của trình duyệt (Web Speech) trong chế độ Họp.
   Không phụ thuộc DOM: xuất qua module.exports để kiểm thử bằng node:test, và qua window.BrowserSTT cho app.js. */
(function (root) {
  'use strict';

  // Lọc kết quả đã chốt: chỉ bỏ câu ngắn có điểm tin cậy thấp (khi bật lọc).
  function shouldDropFinal(text, confidence, minConf, spaced) {
    const words = typeof text === 'string' ? text.trim() : '';
    if (!words) return true;
    if (!(confidence > 0 && confidence < minConf)) return false;
    return spaced ? words.split(/\s+/).length < 3 : [...words.replace(/\s/g, '')].length < 4;
  }

  // ----- Chuẩn hóa số + đơn vị khi nói tiếng Việt -----
  // Chỉ thay khi đơn vị đứng ngay sau một chữ số, để không đổi nhầm từ thường ("đô thị", "ha ha").
  const UNIT_RULES = [
    [['mét vuông', 'met vuong', 'm vuông', 'mét 2', 'm2'], 'm²'],
    [['mét khối', 'met khoi', 'm khối', 'm3'], 'm³'],
    [['héc ta', 'hécta', 'hecta', 'héc-ta', 'hec ta', 'héc', 'hét ta'], 'ha'],
    [['ki lô mét', 'kilômét', 'kilomet', 'ki-lô-mét', 'cây số'], 'km'],
    [['ki lô vôn', 'kilôvôn', 'kilovon', 'ki-lô-vôn', 'kv'], 'kV'],
    [['mê ga oát', 'mêgaoát', 'mega oát', 'megawatt', 'mw'], 'MW'],
    [['đô la mỹ', 'đô la', 'đôla', 'đô-la', 'đô', 'usd'], 'USD', ['thị', 'thành', 'đốc']], // "2 đô thị" không phải tiền
    [['phần trăm'], '%']
  ];
  const escRe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const UNIT_RES = UNIT_RULES.map(([vs, to, notBefore]) => {
    const alts = vs.slice().sort((a, b) => b.length - a.length).map(v => escRe(v).replace(/[\s-]+/g, '[\\s-]+'));
    const skip = notBefore ? '(?![\\s-]+(?:' + notBefore.join('|') + ')(?![\\p{L}\\p{N}]))' : '';
    // nhóm 1: chữ số (có thể có dấu chấm/phẩy thập phân); sau đơn vị không được là chữ hay số, hoặc từ ghép trong notBefore
    return { re: new RegExp('(\\d(?:[.,]\\d+)?)\\s*(?:' + alts.join('|') + ')(?![\\p{L}\\p{N}²³])' + skip, 'giu'), to };
  });
  function normalizeUnits(text, lang) {
    if (lang !== 'vi' || typeof text !== 'string' || !/\d/.test(text)) return text;
    let out = text;
    for (const u of UNIT_RES) out = out.replace(u.re, (_, n) => n + (u.to === '%' ? '%' : ' ' + u.to));
    return out;
  }

  // ----- Cụm báo trước cho trình duyệt (SpeechRecognition.phrases, Chrome máy tính mới) -----
  // Lấy tên riêng theo ngôn ngữ đang nghe: tiếng Việt dùng sttPhrases + glossary.to; ngôn ngữ khác dùng cột tương ứng của terms có đánh dấu ten.
  function phrasesForLang(rcfg, terms, lang, max) {
    const out = [], seen = new Set();
    const add = p => {
      const s = typeof p === 'string' ? p.trim() : '';
      if (!s || s.length > 60) return;
      const k = s.toLowerCase();
      if (!seen.has(k)) { seen.add(k); out.push(s); }
    };
    const rc = rcfg || {};
    if (lang === 'vi') {
      (Array.isArray(rc.sttPhrases) ? rc.sttPhrases : []).forEach(add);
      (Array.isArray(rc.glossary) ? rc.glossary : []).forEach(g => g && add(g.to));
    } else if (lang === 'en') {
      (Array.isArray(rc.glossary) ? rc.glossary : []).forEach(g => g && add(g.en));
    }
    for (const t of Array.isArray(terms) ? terms : []) if (t && t.ten) add(t[lang]);
    return out.slice(0, max > 0 ? max : 80);
  }

  // ----- Thời gian chờ trước khi mở lại phiên nghe -----
  // Phiên kết thúc bình thường (Chrome tự ngắt sau khoảng im lặng): mở lại gần như ngay để không mất đầu câu.
  // Có lỗi liên tiếp: giãn cách tăng dần (tối đa 3 giây) để không lặp lỗi dồn dập.
  function restartDelay(micFail, meeting) {
    if (!meeting) return 250;
    return micFail > 0 ? Math.min(3000, 400 * 2 ** (micFail - 1)) : 50;
  }

  // ----- Ràng buộc micro: "auto" giữ mặc định của trình duyệt; "raw" tắt lọc ồn và tự chỉnh âm lượng -----
  // Luôn giữ khử tiếng vọng: chế độ Hội nghị vừa đọc bản dịch vừa mở micro.
  function audioConstraints(mode, deviceId) {
    const raw = mode === 'raw';
    const a = { echoCancellation: true, noiseSuppression: !raw, autoGainControl: !raw };
    if (deviceId) a.deviceId = { exact: deviceId };
    return a;
  }

  // Trình duyệt cho phép đưa micro đã xử lý vào nhận diện (start(audioTrack)): Chrome/Edge máy tính từ bản 135.
  // Android, iPhone, Safari: không hỗ trợ (trình duyệt tự mở micro với cài đặt riêng).
  function trackStartSupported(ua) {
    const s = String(ua || '');
    if (/Android|iPhone|iPad|iPod|Mobile|CriOS|FxiOS|OPR\//.test(s)) return false;
    const m = s.match(/(?:Chrome|Edg)\/(\d+)/);
    return !!m && +m[1] >= 135;
  }

  // ----- Trạng thái micro hiển thị trên thanh Họp -----
  // s: { listening, gaveUp, online, now, lastHeardAt, lastNetErrAt, quietMs }
  // Trả { st, txt }: st là một trong ready | hearing | quiet | net | dead
  function micStatus(s) {
    const now = s.now || 0;
    if (s.online === false) return { st: 'net', txt: 'Mất mạng · chưa nhận diện được giọng nói' };
    if (s.gaveUp) return { st: 'dead', txt: 'Micro đã dừng · bấm Mở lại micro' };
    if (s.lastNetErrAt && now - s.lastNetErrAt < 15000) return { st: 'net', txt: 'Mạng yếu · chữ có thể chậm hoặc thiếu' };
    if (!s.listening) return { st: 'dead', txt: 'Micro bị ngắt · đang thử mở lại…' };
    if (s.lastHeardAt && now - s.lastHeardAt < 2500) return { st: 'hearing', txt: 'Đang nghe…' };
    if (s.quietMs > 0 && s.lastHeardAt && now - s.lastHeardAt >= s.quietMs) {
      return { st: 'quiet', txt: 'Chưa nghe thấy tiếng nói · đưa micro lại gần người nói' };
    }
    return { st: 'ready', txt: 'Sẵn sàng nói' };
  }

  const api = { shouldDropFinal, normalizeUnits, phrasesForLang, restartDelay, audioConstraints, trackStartSupported, micStatus };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BrowserSTT = api;
})(typeof window !== 'undefined' ? window : globalThis);
