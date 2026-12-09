'use strict';
const test = require('node:test');
const assert = require('node:assert');
const D = require('./do-bat-chu.js');

test('normalize: chữ thường, bỏ dấu câu, giữ dấu tiếng Việt', () => {
  assert.strictEqual(D.normalize('  KCN Long Thành, rộng 488 ha!  '), 'kcn long thành rộng 488 ha');
});

test('errorRate: trùng khớp hoàn toàn thì 0%', () => {
  const r = D.errorRate('Xin chào quý khách', 'xin chào, quý khách.', false);
  assert.strictEqual(r.rate, 0); assert.strictEqual(r.dropRate, 0);
});

test('errorRate: tính tay 1 thay + 1 rơi trên 5 từ = 40%, rơi 20%', () => {
  const r = D.errorRate('một hai ba bốn năm', 'một hai bà bốn', false);
  assert.strictEqual(r.sub, 1); assert.strictEqual(r.del, 1); assert.strictEqual(r.ins, 0);
  assert.strictEqual(r.rate, 40); assert.strictEqual(r.dropRate, 20);
});

test('errorRate: chèn thêm từ được tính lỗi', () => {
  const r = D.errorRate('giá thuê đất', 'giá à thuê đất', false);
  assert.strictEqual(r.ins, 1); assert.strictEqual(r.rate, 33.3);
});

test('errorRate: CJK chấm theo ký tự, bỏ khoảng trắng', () => {
  const r = D.errorRate('工业园区', '工业 园', true);
  assert.strictEqual(r.refLen, 4); assert.strictEqual(r.del, 1); assert.strictEqual(r.rate, 25);
});

test('errorRate: văn bản chuẩn rỗng không chia cho 0', () => {
  assert.strictEqual(D.errorRate('', '', false).rate, 0);
});

test('parseAppExport: lấy dòng "Gốc :" từ tệp xuất của app', () => {
  const txt = '﻿SONADEZI LONG THÀNH - PHIÊN DỊCH TRỰC TUYẾN\r\nXuất lúc: x\r\n====\r\n\r\n#1 [..] Tiếng Việt → English\r\nGốc : xin chào\r\nDịch : hello\r\n\r\n#2 [..]\r\nGốc : tạm biệt\r\nDịch : bye\r\n';
  assert.deepStrictEqual(D.parseAppExport(txt), ['xin chào', 'tạm biệt']);
});

test('parseAppExport: văn bản dán tay thì mỗi dòng là một câu', () => {
  assert.deepStrictEqual(D.parseAppExport('câu một\n\ncâu hai\n'), ['câu một', 'câu hai']);
});

test('countSentences: tách theo dấu kết câu Việt và Trung', () => {
  assert.strictEqual(D.countSentences('Câu một. Câu hai? 第三句。'), 3);
});

test('properNames: chỉ tính tên có trong văn bản chuẩn, khớp nguyên cụm', () => {
  const r = D.properNames(['Sonadezi', 'Long Phước 1', 'Nhơn Trạch'], 'Sonadezi đầu tư Long Phước 1.', 'so na đê di đầu tư long phước 1');
  assert.strictEqual(r.expected, 2); assert.strictEqual(r.correct, 1); assert.deepStrictEqual(r.missed, ['sonadezi']);
});

test('properNames: không khớp giữa từ ("Long Phước 1" không khớp "Long Phước 10")', () => {
  const r = D.properNames(['Long Phước 1'], 'Long Phước 1', 'long phước 10');
  assert.strictEqual(r.correct, 0);
});

test('parseMicLog: đếm tự mở lại, lỗi, câu bị bỏ', () => {
  const log = '10:00:01.000 phiên nghe kết thúc, tự mở lại\n10:00:02.000 lỗi nghe: network\n10:00:03.000 phiên nghe kết thúc, tự mở lại\n10:00:04.000 bỏ câu độ tin cậy thấp: à';
  assert.deepStrictEqual(D.parseMicLog(log), { restarts: 2, errors: 1, lowConfDrops: 1, lowLevel: 0, fallbackCommits: 0, avgGapMs: null });
});

test('scoreSample: độ vụn = số tin / số câu chuẩn', () => {
  const r = D.scoreSample({ code: 'VI-3', refText: 'Một hai ba. Bốn năm sáu.', appExport: 'Gốc : một hai\nGốc : ba\nGốc : bốn năm sáu', names: [] });
  assert.strictEqual(r.unit, 'WER'); assert.strictEqual(r.rate, 0); assert.strictEqual(r.fragmentation, 1.5);
});

test('buildReport: có tiêu đề bảng và mục tên riêng bị sai', () => {
  const row = { scenario: 'S1', ...D.scoreSample({ code: 'TEN', refText: 'Sonadezi', appExport: 'Gốc : so na', names: ['Sonadezi'] }) };
  const md = D.buildReport([row], 't');
  assert.match(md, /\| S1 \| TEN \| WER \|/); assert.match(md, /S1\/TEN: sonadezi/);
});

test('parseMicLog: khoảng hở trung bình và chốt dự phòng (nhật ký từ PR #56)', () => {
  const log = '10:00:01.000 micro đã bật (hở 120 ms)\n10:00:05.000 micro đã bật (hở 80 ms)\n10:00:06.000 chốt dự phòng: abc';
  const r = D.parseMicLog(log);
  assert.strictEqual(r.avgGapMs, 100); assert.strictEqual(r.fallbackCommits, 1);
});
