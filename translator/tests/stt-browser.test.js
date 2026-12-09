const test = require('node:test');
const assert = require('node:assert/strict');
const { shouldDropFinal } = require('../stt-browser.js');

test('giữ câu ngắn có điểm thấp khi tắt lọc', () => {
  assert.equal(shouldDropFinal('Vâng', 0.01, 0, true), false);
  assert.equal(shouldDropFinal('はい', 0.01, 0, false), false);
});

test('giữ câu khi không có điểm hoặc đạt ngưỡng', () => {
  assert.equal(shouldDropFinal('Vâng', 0, 0.3, true), false);
  assert.equal(shouldDropFinal('Vâng', undefined, 0.3, true), false);
  assert.equal(shouldDropFinal('Vâng', 0.3, 0.3, true), false);
});

test('chỉ lọc câu điểm thấp dưới ba từ với ngôn ngữ có dấu cách', () => {
  assert.equal(shouldDropFinal('Vâng', 0.1, 0.3, true), true);
  assert.equal(shouldDropFinal('Dạ vâng', 0.1, 0.3, true), true);
  assert.equal(shouldDropFinal('Tôi  đồng\tý', 0.1, 0.3, true), false);
  assert.equal(shouldDropFinal('안녕 하세요', 0.1, 0.3, true), true);
});

test('đếm ký tự ngoài khoảng trắng với ngôn ngữ viết liền', () => {
  assert.equal(shouldDropFinal('好 吗？', 0.1, 0.3, false), true);
  assert.equal(shouldDropFinal('おはよう', 0.1, 0.3, false), false);
  assert.equal(shouldDropFinal('𠮷野家', 0.1, 0.3, false), true);
});

test('bỏ văn bản rỗng, toàn khoảng trắng hoặc sai kiểu', () => {
  for (const text of ['', ' \t\n　', null]) {
    assert.equal(shouldDropFinal(text, 0, 0, true), true);
  }
});

const B = require('../stt-browser.js');

test('normalizeUnits: đổi đơn vị sau chữ số khi nói tiếng Việt', () => {
  assert.equal(B.normalizeUnits('nhà xưởng 5000 mét vuông', 'vi'), 'nhà xưởng 5000 m²');
  assert.equal(B.normalizeUnits('diện tích 1.200m2 và 50 héc ta', 'vi'), 'diện tích 1.200 m² và 50 ha');
  assert.equal(B.normalizeUnits('giá 120 đô la một mét vuông', 'vi'), 'giá 120 USD một mét vuông');
  assert.equal(B.normalizeUnits('thuê 2,5 Đô La Mỹ', 'vi'), 'thuê 2,5 USD');
  assert.equal(B.normalizeUnits('trạm 110 ki lô vôn, công suất 63 mê ga oát', 'vi'), 'trạm 110 kV, công suất 63 MW');
  assert.equal(B.normalizeUnits('cách sân bay 15 cây số', 'vi'), 'cách sân bay 15 km');
  assert.equal(B.normalizeUnits('giảm 10 phần trăm', 'vi'), 'giảm 10%');
  assert.equal(B.normalizeUnits('3000 mét khối nước', 'vi'), '3000 m³ nước');
});

test('normalizeUnits: không đổi nhầm từ thường hoặc ngôn ngữ khác', () => {
  assert.equal(B.normalizeUnits('đô thị mới, ha ha', 'vi'), 'đô thị mới, ha ha');
  assert.equal(B.normalizeUnits('2 đô thị', 'vi'), '2 đô thị');            // "đô" là một phần của "đô thị"
  assert.equal(B.normalizeUnits('mét vuông', 'vi'), 'mét vuông');            // không có số đứng trước
  assert.equal(B.normalizeUnits('5000 mét vuông', 'en'), '5000 mét vuông');  // chỉ áp dụng khi nghe tiếng Việt
  assert.equal(B.normalizeUnits('50 m²', 'vi'), '50 m²');
  assert.equal(B.normalizeUnits(undefined, 'vi'), undefined);
});

test('phrasesForLang: lấy tên riêng theo ngôn ngữ, bỏ trùng, giới hạn số lượng', () => {
  const rc = { sttPhrases: ['Long Thành', 'Sonadezi'], glossary: [{ to: 'Sonadezi', en: 'Sonadezi Long Thanh' }, { to: 'KCN' }] };
  const terms = [{ vi: 'KCN Long Thành', en: 'Long Thanh Industrial Park', zh: '隆城工业区', ten: 1 }, { vi: 'nhà xưởng', en: 'factory', zh: '厂房' }];
  assert.deepEqual(B.phrasesForLang(rc, terms, 'vi'), ['Long Thành', 'Sonadezi', 'KCN', 'KCN Long Thành']);
  assert.deepEqual(B.phrasesForLang(rc, terms, 'en'), ['Sonadezi Long Thanh', 'Long Thanh Industrial Park']);
  assert.deepEqual(B.phrasesForLang(rc, terms, 'zh'), ['隆城工业区']);
  assert.deepEqual(B.phrasesForLang(rc, terms, 'vi', 2), ['Long Thành', 'Sonadezi']);
  assert.deepEqual(B.phrasesForLang(null, null, 'ja'), []);
});

test('restartDelay: mở lại gần như ngay khi phiên kết thúc bình thường, giãn cách khi lỗi', () => {
  assert.equal(B.restartDelay(0, true), 50);
  assert.equal(B.restartDelay(1, true), 400);
  assert.equal(B.restartDelay(3, true), 1600);
  assert.equal(B.restartDelay(9, true), 3000);
  assert.equal(B.restartDelay(0, false), 250);
});

test('audioConstraints: thu thô tắt lọc ồn và tự chỉnh âm lượng, luôn giữ khử tiếng vọng', () => {
  assert.deepEqual(B.audioConstraints('auto'), { echoCancellation: true, noiseSuppression: true, autoGainControl: true });
  assert.deepEqual(B.audioConstraints('raw', 'abc'), { echoCancellation: true, noiseSuppression: false, autoGainControl: false, deviceId: { exact: 'abc' } });
});

test('trackStartSupported: chỉ Chrome/Edge máy tính từ bản 135', () => {
  const win = v => `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/${v}.0.0.0 Safari/537.36`;
  assert.equal(B.trackStartSupported(win(142)), true);
  assert.equal(B.trackStartSupported(win(134)), false);
  assert.equal(B.trackStartSupported(win(140) + ' Edg/140.0.0.0'), true);
  assert.equal(B.trackStartSupported('Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36'), false);
  assert.equal(B.trackStartSupported('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'), false);
  assert.equal(B.trackStartSupported('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15'), false);
  assert.equal(B.trackStartSupported(''), false);
});

test('micStatus: chọn đúng trạng thái micro', () => {
  const base = { listening: true, gaveUp: false, online: true, now: 100000, lastHeardAt: 99000, lastNetErrAt: 0, quietMs: 15000 };
  assert.equal(B.micStatus(base).st, 'hearing');
  assert.equal(B.micStatus({ ...base, lastHeardAt: 95000 }).st, 'ready');
  assert.equal(B.micStatus({ ...base, lastHeardAt: 80000 }).st, 'quiet');
  assert.equal(B.micStatus({ ...base, lastHeardAt: 80000, quietMs: 0 }).st, 'ready'); // họp song ngữ: không báo im lặng
  assert.equal(B.micStatus({ ...base, lastNetErrAt: 90000 }).st, 'net');
  assert.equal(B.micStatus({ ...base, lastNetErrAt: 80000 }).st, 'hearing');       // lỗi mạng đã qua 15 giây
  assert.equal(B.micStatus({ ...base, online: false }).st, 'net');
  assert.equal(B.micStatus({ ...base, listening: false }).st, 'dead');
  assert.equal(B.micStatus({ ...base, listening: false, lastNetErrAt: 99000 }).st, 'net'); // lỗi mạng làm phiên nghe tạm dừng: báo mạng yếu
  assert.equal(B.micStatus({ ...base, gaveUp: true, lastNetErrAt: 99000 }).st, 'dead');
  assert.match(B.micStatus({ ...base, listening: false, gaveUp: true }).txt, /Mở lại micro/);
});
