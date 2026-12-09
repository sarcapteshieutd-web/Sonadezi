/* Báo cáo phòng họp và toàn văn sau họp: hàm thuần, không phụ thuộc trình duyệt (kiểm thử bằng node --test) */
(function (root) {
  'use strict';
  const pad = n => String(n).padStart(2, '0');

  // viewers: [{uid, lang}], messages: [{src, out, from, to, ts, by?, tr?}]
  function buildReport({ viewers = [], messages = [] }) {
    const stamps = messages.map(m => m.ts).filter(t => typeof t === 'number');
    const byLang = new Map();
    for (const v of viewers) byLang.set(v.lang, (byLang.get(v.lang) || 0) + 1);
    const viewerLangs = [...byLang.entries()].sort((a, b) => b[1] - a[1])
      .map(([lang, count]) => ({ lang, count, pct: viewers.length ? Math.round(count * 100 / viewers.length) : 0 }));
    const spoken = new Map();
    for (const m of messages) spoken.set(m.from, (spoken.get(m.from) || 0) + 1);
    const co = messages.filter(m => m.by === 'co').length;
    return {
      sentences: messages.length,
      sentencesHost: messages.length - co,
      sentencesCo: co,
      viewers: viewers.length,
      durationMs: stamps.length > 1 ? Math.max(...stamps) - Math.min(...stamps) : 0,
      viewerLangs,
      languageCount: viewerLangs.length,
      spokenLangs: [...spoken.entries()].sort((a, b) => b[1] - a[1]).map(([lang, count]) => ({ lang, count }))
    };
  }

  function fmtDuration(ms) {
    const s = Math.round(ms / 1000);
    if (s < 60) return s + ' giây';
    const m = Math.floor(s / 60);
    if (m < 60) return m + ' phút';
    return Math.floor(m / 60) + ' giờ ' + pad(m % 60) + ' phút';
  }

  // Ô CSV: bọc nháy kép khi cần; ô bắt đầu bằng = + - @ bị Excel hiểu là công thức nên thêm dấu nháy đơn phía trước
  function cell(v) {
    let s = String(v == null ? '' : v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
    return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCsv(r, nameOf, { title = '', ts = Date.now() } = {}) {
    const d = new Date(ts);
    const rows = [
      ['Báo cáo phòng họp', title],
      ['Ngày', pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear()],
      ['Lượt người xem', r.viewers],
      ['Số câu', r.sentences],
      ['Số câu máy chủ phòng', r.sentencesHost],
      ['Số câu máy thứ hai', r.sentencesCo],
      ['Thời lượng', fmtDuration(r.durationMs)],
      ['Số ngôn ngữ người xem chọn', r.languageCount],
      [],
      ['Ngôn ngữ người xem', 'Số lượt', 'Tỷ lệ'],
      ...r.viewerLangs.map(x => [nameOf(x.lang), x.count, x.pct + '%']),
      [],
      ['Ngôn ngữ người nói', 'Số câu'],
      ...r.spokenLangs.map(x => [nameOf(x.lang), x.count]),
      [],
      ['Lưu ý', 'Lượt người xem là số phiên ẩn danh đã vào phòng; một người mở lại trình duyệt có thể được tính thêm.']
    ];
    return '﻿' + rows.map(row => row.map(cell).join(',')).join('\r\n') + '\r\n';
  }

  // Nội dung của một tin theo ngôn ngữ người xem
  function pickText(m, lang) {
    if (lang === m.from) return m.src;
    if (lang === m.to) return m.out;
    if (m.tr && m.tr[lang]) return m.tr[lang];
    return m.out;
  }
  function toTranscript(messages, lang, { title = '', fmtTime = ts => { const d = new Date(ts); return pad(d.getHours()) + ':' + pad(d.getMinutes()); } } = {}) {
    const lines = [title, ''];
    for (const m of messages) lines.push('[' + fmtTime(m.ts) + '] ' + pickText(m, lang));
    return lines.join('\n') + '\n';
  }

  // Bản ghi cho lời nhắc biên bản. interp (họp có phiên dịch): gắn nhãn ngôn ngữ từng câu, ví dụ "[09:05] [VI] ..."
  function minutesTranscript(items, { interp = false, fmtTime = ts => { const d = new Date(ts); return pad(d.getHours()) + ':' + pad(d.getMinutes()); } } = {}) {
    return (items || []).map(i => '[' + fmtTime(i.ts) + '] ' + (interp ? '[' + String(i.from || 'vi').toUpperCase() + '] ' : '') + i.src).join('\n');
  }
  // Phần lời nhắc bổ sung khi cuộc họp có phiên dịch: tiếng Việt là nội dung chính, ngoại ngữ dùng để đối chiếu
  function interpNotes(foreignName, code) {
    const tag = '[' + String(code || '').toUpperCase() + ']';
    return {
      data: [
        `- Cuộc họp có phiên dịch. Mỗi câu trong bản ghi mang nhãn ngôn ngữ: [VI] là tiếng Việt, ${tag} là ${foreignName}.`,
        `- Câu [VI] gồm lời của bên nói tiếng Việt và lời phiên dịch sang tiếng Việt. Câu ${tag} gồm lời gốc của bên nói ${foreignName} và lời phiên dịch sang ${foreignName}.`,
        '- Cùng một nội dung thường xuất hiện hai lần liên tiếp (lời gốc rồi lời phiên dịch). Nhãn ngôn ngữ do phần mềm tự nhận, câu ngắn có thể bị gắn nhầm.'
      ],
      rules: [
        `6. Lấy các câu [VI] làm nội dung chính của biên bản. Dùng các câu ${tag} để đối chiếu, không ghi lặp một nội dung hai lần.`,
        `7. Khi lời gốc ${tag} và lời phiên dịch [VI] liền kề khác nhau về số liệu, thời hạn, cam kết, điều kiện hoặc có ý bị bỏ sót, ghi vào mục VIII: trích nguyên văn cả hai câu, nêu điểm khác và đánh dấu "(cần xác nhận lại)". Không tự chọn bên đúng.`,
        `8. Nội dung chỉ có ở câu ${tag} mà không có lời phiên dịch tương ứng thì dịch sang tiếng Việt, đưa vào biên bản kèm chú thích "(dịch từ lời gốc, chưa có lời phiên dịch)".`
      ],
      section: 'VIII. Điểm lệch giữa lời gốc và lời phiên dịch (bảng: Thời điểm | Lời gốc | Lời phiên dịch | Điểm khác; nếu không có thì ghi "Không ghi nhận")'
    };
  }


  // Bản in mang thương hiệu (In / Lưu PDF) cho đoạn chat hoặc toàn văn cuộc họp: trả về một trang HTML hoàn chỉnh.
  // rows: [{ time, src, out?, fromName?, toName? }]; không có out thì in một cột nội dung (toàn văn theo một ngôn ngữ).
  // Mọi nội dung do người dùng nhập đều được escape.
  const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function printDoc({ title = 'Biên bản phiên dịch', titleEn = 'Interpretation Transcript', meta = [], rows = [], base = '', note = '' } = {}) {
    const two = rows.some(r => r.out != null);
    const head = two
      ? '<tr><th class="n">#</th><th class="t">Giờ<br><i>Time</i></th><th>Lời gốc<br><i>Original</i></th><th>Bản dịch<br><i>Translation</i></th></tr>'
      : '<tr><th class="n">#</th><th class="t">Giờ<br><i>Time</i></th><th>Nội dung<br><i>Content</i></th></tr>';
    const body = rows.map((r, i) => two
      ? `<tr><td class="n">${i + 1}</td><td class="t">${esc(r.time)}</td><td>${r.fromName ? `<span class="lg">${esc(r.fromName)}</span>` : ''}${esc(r.src)}</td><td class="o">${r.toName ? `<span class="lg">${esc(r.toName)}</span>` : ''}${esc(r.out)}</td></tr>`
      : `<tr><td class="n">${i + 1}</td><td class="t">${esc(r.time)}</td><td>${esc(r.src)}</td></tr>`).join('');
    const metaHtml = meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    return '<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>' + esc(title) + '</title>' +
      (base ? `<base href="${esc(base)}"><link rel="stylesheet" href="fonts.css">` : '') +
      '<style>' +
      '@page{size:A4;margin:16mm 14mm 18mm}*{box-sizing:border-box}' +
      'body{margin:0;font-family:"Be Vietnam Pro",-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#0f172a;font-size:10.5pt;line-height:1.45;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
      '.hd{display:flex;align-items:center;gap:14px;padding-bottom:10px;border-bottom:3px solid #0d4792}' +
      '.hd img{height:54px;width:auto}.hd .org{font-size:8.5pt;font-weight:700;letter-spacing:.12em;color:#0d4792;text-transform:uppercase}' +
      '.hd h1{margin:2px 0 0;font-size:16pt;color:#072a58;line-height:1.2}.hd h1 i{display:block;font-size:10.5pt;font-weight:500;color:#475569}' +
      'dl{display:flex;flex-wrap:wrap;gap:6px 28px;margin:12px 0 14px;padding:10px 12px;background:#eef4fc;border-radius:8px}dl div{min-width:0}' +
      'dt{font-size:7.5pt;text-transform:uppercase;letter-spacing:.08em;color:#475569}dd{margin:0;font-weight:600;color:#072a58}' +
      'table{width:100%;border-collapse:collapse}thead{display:table-header-group}tr{break-inside:avoid}' +
      'th{background:#0d4792;color:#fff;text-align:left;font-size:8.5pt;font-weight:600;padding:6px 8px;vertical-align:bottom}th i{font-weight:400;opacity:.8}' +
      'td{padding:6px 8px;border-bottom:1px solid #e2e8f0;vertical-align:top;overflow-wrap:anywhere}tbody tr:nth-child(even) td{background:#f8fafc}' +
      '.n{width:2.2em;text-align:right;color:#64748b}.t{width:4.2em;white-space:nowrap;color:#475569;font-variant-numeric:tabular-nums}' +
      'th.n,th.t{color:#fff}.ft span:last-child{white-space:nowrap;font-weight:600;color:#0d4792}.o{font-weight:600;color:#072a58}.lg{display:block;font-size:7.5pt;font-weight:600;letter-spacing:.04em;color:#64748b;text-transform:uppercase}' +
      '.ft{margin-top:14px;padding-top:8px;border-top:1px solid #cbd5e1;font-size:8pt;color:#64748b;display:flex;justify-content:space-between;gap:12px}' +
      '@media screen{body{max-width:210mm;margin:0 auto;padding:16mm 14mm}}' +
      '</style></head><body>' +
      `<header class="hd"><img src="icons/logo-full.png" alt="Sonadezi Long Thành"><div><div class="org">Sonadezi Long Thành</div><h1>${esc(title)}<i>${esc(titleEn)}</i></h1></div></header>` +
      (metaHtml ? `<dl>${metaHtml}</dl>` : '') +
      `<table><thead>${head}</thead><tbody>${body}</tbody></table>` +
      `<div class="ft"><span>${esc(note || 'Bản ghi tạo tự động bằng ứng dụng Phiên dịch trực tuyến. Nội dung dịch máy chỉ có giá trị tham khảo. / Machine-generated transcript, for reference only.')}</span><span>Sonadezi Long Thành</span></div>` +
      '</body></html>';
  }

  const api = { buildReport, fmtDuration, toCsv, pickText, toTranscript, minutesTranscript, interpNotes, printDoc };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.RoomReport = api;
})(typeof window !== 'undefined' ? window : globalThis);
