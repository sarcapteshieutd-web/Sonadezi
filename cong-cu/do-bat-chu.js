#!/usr/bin/env node
/*
 * Công cụ chấm điểm bắt chữ của App dịch (Bước 1 – Đo hiện trạng).
 *
 * So văn bản CHUẨN (người đọc theo kịch bản) với văn bản APP NGHE ĐƯỢC (tệp .txt xuất từ nút "Lưu đoạn chat"),
 * kèm "Nhật ký nghe/đọc" sao chép trong Cài đặt (tùy chọn).
 *
 * Cách dùng (tại thư mục gốc kho):
 *   node cong-cu/do-bat-chu.js [thư-mục]      (mặc định: cong-cu/do-bat-chu)
 *
 * Cấu trúc thư mục:
 *   kich-ban/<MÃ>.txt          văn bản chuẩn, ví dụ VI-1.txt, EN-1.txt, ZH-1.txt, TEN.txt
 *   kich-ban/ten-rieng.txt     mỗi dòng một tên riêng cần nhận đúng
 *   ket-qua/<TÌNH-HUỐNG>-<MÃ>.txt   tệp xuất từ app, ví dụ S1-VI-1.txt
 *   ket-qua/<TÌNH-HUỐNG>-<MÃ>.log   nhật ký nghe/đọc (không bắt buộc)
 *
 * Kết quả: in bảng ra màn hình và ghi <thư-mục>/BAO-CAO-DO.md.
 * Phần logic thuần xuất qua module.exports để kiểm thử bằng node:test (cong-cu/do-bat-chu.test.js).
 */
'use strict';

const CJK = new Set(['ZH', 'JA', 'KO']);

/** Chuẩn hóa: chữ thường, Unicode NFC, bỏ dấu câu, gộp khoảng trắng. Giữ dấu tiếng Việt và chữ CJK. */
function normalize(text) {
  return String(text || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Tách đơn vị so sánh: theo từ (Việt/Anh) hoặc theo ký tự (Trung/Nhật/Hàn, bỏ khoảng trắng). */
function tokenize(text, byChar) {
  const n = normalize(text);
  if (!n) return [];
  return byChar ? Array.from(n.replace(/\s+/g, '')) : n.split(' ');
}

/** Khoảng cách chỉnh sửa giữa hai dãy, trả về số lỗi thay, xóa (rơi), chèn. */
function editOps(ref, hyp) {
  const R = ref.length, H = hyp.length;
  const d = Array.from({ length: R + 1 }, () => new Uint32Array(H + 1));
  for (let i = 0; i <= R; i++) d[i][0] = i;
  for (let j = 0; j <= H; j++) d[0][j] = j;
  for (let i = 1; i <= R; i++) {
    for (let j = 1; j <= H; j++) {
      const c = ref[i - 1] === hyp[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j - 1] + c, d[i - 1][j] + 1, d[i][j - 1] + 1);
    }
  }
  let i = R, j = H, sub = 0, del = 0, ins = 0;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (ref[i - 1] === hyp[j - 1] ? 0 : 1)) {
      if (ref[i - 1] !== hyp[j - 1]) sub++;
      i--; j--;
    } else if (i > 0 && d[i][j] === d[i - 1][j] + 1) { del++; i--; }
    else { ins++; j--; }
  }
  return { sub, del, ins, dist: sub + del + ins };
}

/** Tỷ lệ lỗi (WER theo từ hoặc CER theo ký tự) và tỷ lệ rơi chữ, đơn vị %. */
function errorRate(refText, hypText, byChar) {
  const ref = tokenize(refText, byChar), hyp = tokenize(hypText, byChar);
  if (!ref.length) return { rate: hyp.length ? 100 : 0, dropRate: 0, refLen: 0, hypLen: hyp.length, sub: 0, del: 0, ins: hyp.length };
  const o = editOps(ref, hyp);
  return {
    rate: round1(o.dist / ref.length * 100),
    dropRate: round1(o.del / ref.length * 100),
    refLen: ref.length, hypLen: hyp.length, sub: o.sub, del: o.del, ins: o.ins
  };
}

/** Lấy các câu "Gốc :" trong tệp .txt xuất từ app. Nếu không đúng định dạng xuất thì coi mỗi dòng có chữ là một câu. */
function parseAppExport(text) {
  const lines = String(text || '').replace(/^﻿/, '').split(/\r?\n/);
  const src = lines.filter(l => /^Gốc\s*:/.test(l)).map(l => l.replace(/^Gốc\s*:\s*/, '').trim()).filter(Boolean);
  if (src.length) return src;
  return lines.map(l => l.trim()).filter(Boolean);
}

/** Số câu chuẩn: tách theo dấu kết câu (. ? ! 。 ？ ！) hoặc xuống dòng. */
function countSentences(text) {
  return String(text || '').split(/[.?!。？！\n]+/).map(s => s.trim()).filter(s => normalize(s)).length;
}

/** Tên riêng nhận đúng: tên có mặt trong văn bản chuẩn và cũng có mặt trong văn bản app nghe được. */
function properNames(names, refText, hypText) {
  const ref = ' ' + normalize(refText) + ' ', hyp = ' ' + normalize(hypText) + ' ';
  const expected = names.map(n => normalize(n)).filter(n => n && ref.includes(' ' + n + ' '));
  const missed = expected.filter(n => !hyp.includes(' ' + n + ' '));
  return { expected: expected.length, correct: expected.length - missed.length, missed };
}

/** Đếm sự kiện trong "Nhật ký nghe/đọc" (lưu tối đa 60 dòng gần nhất nên chỉ mang tính tham khảo). */
function parseMicLog(text) {
  const lines = String(text || '').split(/\r?\n/);
  const count = re => lines.filter(l => re.test(l)).length;
  return {
    restarts: count(/phiên nghe kết thúc, tự mở lại/),
    errors: count(/lỗi nghe:/),
    lowConfDrops: count(/bỏ câu độ tin cậy thấp/),
    lowLevel: count(/mức âm micro thấp/),
    // Có từ PR #56: "micro đã bật (hở N ms)" và "chốt dự phòng"
    fallbackCommits: count(/chốt dự phòng/),
    avgGapMs: (() => {
      const gaps = lines.map(l => /micro đã bật \(hở (\d+) ?ms\)/.exec(l)).filter(Boolean).map(m => +m[1]);
      return gaps.length ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : null;
    })()
  };
}

/** Chấm một lượt đọc. code: mã văn bản, ví dụ "ZH-1" (CJK chấm theo ký tự). */
function scoreSample({ code, refText, appExport, logText, names }) {
  const byChar = CJK.has(String(code).split('-')[0].toUpperCase());
  const hypSentences = parseAppExport(appExport);
  const hypText = hypSentences.join(' ');
  const er = errorRate(refText, hypText, byChar);
  const refSent = countSentences(refText);
  return {
    code, unit: byChar ? 'CER' : 'WER', ...er,
    refSentences: refSent, appMessages: hypSentences.length,
    fragmentation: refSent ? round2(hypSentences.length / refSent) : 0,
    names: properNames(names || [], refText, hypText),
    log: logText ? parseMicLog(logText) : null
  };
}

function round1(x) { return Math.round(x * 10) / 10; }
function round2(x) { return Math.round(x * 100) / 100; }

/** Dựng báo cáo Markdown từ danh sách kết quả (mỗi phần tử có thêm trường scenario). */
function buildReport(rows, when) {
  const out = ['# Báo cáo đo bắt chữ', '', 'Thời điểm chấm: ' + when, '',
    'Chú thích: WER/CER = tỷ lệ lỗi (thấp là tốt); Rơi chữ = phần trăm chữ chuẩn không xuất hiện; ' +
    'Độ vụn = số tin app tạo ra / số câu chuẩn (gần 1 là tốt); Tên riêng = nhận đúng / có trong văn bản.', '',
    '| Tình huống | Văn bản | Chỉ số | Lỗi % | Rơi chữ % | Độ vụn | Tên riêng | Tự mở lại | Hở TB (ms) | Lỗi nghe |',
    '|---|---|---|---|---|---|---|---|---|---|'];
  for (const r of rows) {
    out.push(`| ${r.scenario} | ${r.code} | ${r.unit} | ${r.rate} | ${r.dropRate} | ${r.fragmentation} | ` +
      `${r.names.expected ? r.names.correct + '/' + r.names.expected : '–'} | ${r.log ? r.log.restarts : '–'} | ${r.log && r.log.avgGapMs != null ? r.log.avgGapMs : '–'} | ${r.log ? r.log.errors : '–'} |`);
  }
  const missed = rows.filter(r => r.names.missed.length);
  if (missed.length) {
    out.push('', '## Tên riêng bị nghe sai hoặc thiếu', '');
    for (const r of missed) out.push(`- ${r.scenario}/${r.code}: ${r.names.missed.join(', ')}`);
  }
  return out.join('\n') + '\n';
}

module.exports = { normalize, tokenize, editOps, errorRate, parseAppExport, countSentences, properNames, parseMicLog, scoreSample, buildReport };

if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const dir = path.resolve(process.argv[2] || path.join(__dirname, 'do-bat-chu'));
  const kb = path.join(dir, 'kich-ban'), kq = path.join(dir, 'ket-qua');
  const read = p => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '');
  const names = read(path.join(kb, 'ten-rieng.txt')).split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith('#'));
  const files = fs.existsSync(kq) ? fs.readdirSync(kq).filter(f => f.endsWith('.txt')).sort() : [];
  const rows = [];
  for (const f of files) {
    const m = f.match(/^([^-]+)-(.+)\.txt$/);
    if (!m) { console.warn('Bỏ qua tệp không đúng tên <TÌNH-HUỐNG>-<MÃ>.txt: ' + f); continue; }
    const [, scenario, code] = m;
    const refText = read(path.join(kb, code + '.txt'));
    if (!refText) { console.warn('Không có văn bản chuẩn kich-ban/' + code + '.txt cho ' + f); continue; }
    rows.push({ scenario, ...scoreSample({ code, refText, appExport: read(path.join(kq, f)), logText: read(path.join(kq, f.replace(/\.txt$/, '.log'))), names }) });
  }
  if (!rows.length) { console.log('Chưa có kết quả trong ' + kq + '. Xem hướng dẫn trong ' + path.join(dir, 'HUONG-DAN-DOC-THU.md')); process.exit(0); }
  const report = buildReport(rows, new Date().toLocaleString('vi-VN'));
  fs.writeFileSync(path.join(dir, 'BAO-CAO-DO.md'), report);
  console.log(report);
  console.log('Đã ghi ' + path.join(dir, 'BAO-CAO-DO.md'));
}
