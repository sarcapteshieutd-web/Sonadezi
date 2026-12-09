/* Quỹ hạn mức chung của các tài khoản Nội bộ: hàm thuần, không phụ thuộc trình duyệt (kiểm thử bằng node --test).
   Mọi tài khoản Nội bộ (kể cả quản trị viên) dùng chung một quỹ mỗi tháng cho dịch Google, giọng đọc Google và nhận dạng đám mây.
   Hết quỹ thì ứng dụng tự quay về bản miễn phí: dịch cơ bản, giọng đọc của thiết bị, nhận dạng của trình duyệt. */
(function (root) {
  'use strict';
  // Mặc định theo hạn mức miễn phí hằng tháng của Google Cloud (đối chiếu ngày 09/12/2026):
  // Translation 500.000 ký tự, Speech-to-Text V1 60 phút, Text-to-Speech WaveNet 4 triệu ký tự.
  const DEFAULTS = { tr: 500000, tts: 4000000, sttMin: 60 };
  const pos = v => (typeof v === 'number' && v > 0 ? v : 0);

  // Hạn mức quỹ: giá trị quản trị viên đặt (> 0) thắng; 0 hoặc chưa đặt thì dùng mặc định (config.js hoặc DEFAULTS).
  // Trả về { tr, tts (ký tự), stt (giây) }.
  function poolLimits(g, defaults) {
    const d = Object.assign({}, DEFAULTS, defaults || {});
    g = g || {};
    return {
      tr: pos(g.trLimit) || pos(d.tr),
      tts: pos(g.ttsLimit) || pos(d.tts),
      stt: (pos(g.sttLimit) || pos(d.sttMin)) * 60
    };
  }

  // Đã dùng của quỹ = số trên máy chủ (gồm mọi tài khoản) + phần máy này chưa kịp báo lên.
  // Dịch, giọng đọc: chặn khi lượt này làm vượt quỹ. Nhận dạng: chặn khi đã chạm quỹ (đoạn đang nói dở vẫn được xử lý).
  function poolHit(kind, used, add, limits) {
    const lim = limits ? pos(limits[kind]) : 0;
    if (!lim) return false;
    const u = pos(used), a = pos(add);
    return kind === 'stt' ? u >= lim : u + a > lim;
  }

  // Phần còn lại của quỹ (không âm)
  function poolLeft(kind, used, limits) {
    const lim = limits ? pos(limits[kind]) : 0;
    return lim ? Math.max(0, lim - pos(used)) : 0;
  }

  const api = { DEFAULTS, poolLimits, poolHit, poolLeft };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Quota = api;
})(typeof window !== 'undefined' ? window : globalThis);
