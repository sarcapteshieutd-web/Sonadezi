'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const Q = require('../quota.js');

test('poolLimits: chưa đặt thì dùng mức miễn phí của Google', () => {
  assert.deepEqual(Q.poolLimits(null), { tr: 500000, tts: 4000000, stt: 3600 });
  assert.deepEqual(Q.poolLimits({ trLimit: 0, ttsLimit: 0, sttLimit: 0 }), { tr: 500000, tts: 4000000, stt: 3600 });
});

test('poolLimits: quản trị viên đặt thì dùng mức đã đặt; config.js đổi được mặc định', () => {
  assert.deepEqual(Q.poolLimits({ trLimit: 800000, ttsLimit: 1000000, sttLimit: 120 }), { tr: 800000, tts: 1000000, stt: 7200 });
  assert.deepEqual(Q.poolLimits({}, { tr: 100, sttMin: 1 }), { tr: 100, tts: 4000000, stt: 60 });
});

test('poolHit: dịch và giọng đọc chặn khi lượt này làm vượt quỹ', () => {
  const L = Q.poolLimits(null);
  assert.equal(Q.poolHit('tr', 499000, 1000, L), false);
  assert.equal(Q.poolHit('tr', 499000, 1001, L), true);
  assert.equal(Q.poolHit('tts', 4000000, 1, L), true);
});

test('poolHit: nhận dạng chỉ chặn khi đã chạm quỹ', () => {
  const L = Q.poolLimits(null);
  assert.equal(Q.poolHit('stt', 3599, 30, L), false);
  assert.equal(Q.poolHit('stt', 3600, 0, L), true);
});

test('poolLeft: không âm', () => {
  const L = Q.poolLimits(null);
  assert.equal(Q.poolLeft('tr', 600000, L), 0);
  assert.equal(Q.poolLeft('tr', 100000, L), 400000);
});
