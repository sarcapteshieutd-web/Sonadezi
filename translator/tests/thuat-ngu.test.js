const test = require('node:test');
const assert = require('node:assert/strict');
const D = require('../thuat-ngu.js');

const LANGS = ['vi', 'en', 'zh', 'ja', 'ko'];

test('bảng thuật ngữ: đủ 5 cột, có tiếng Việt và tiếng Anh', () => {
  assert.ok(D.terms.length >= 80);
  for (const t of D.terms) {
    for (const k of LANGS) assert.equal(typeof t[k], 'string', `${t.vi}: thiếu cột ${k}`);
    assert.ok(t.vi.trim() && t.en.trim(), 'thiếu vi/en');
    for (const k of LANGS) assert.equal(t[k], t[k].trim(), `${t.vi}: cột ${k} có khoảng trắng thừa`);
  }
});

test('bảng thuật ngữ: không trùng cụm tiếng Việt', () => {
  const seen = new Set();
  for (const t of D.terms) {
    const k = t.vi.toLowerCase();
    assert.ok(!seen.has(k), 'trùng: ' + t.vi);
    seen.add(k);
  }
});

test('bảng thuật ngữ: có tên KCN của công ty ở cả 4 ngoại ngữ', () => {
  const t = D.terms.find(x => x.vi === 'KCN Long Thành');
  assert.ok(t && t.ten);
  for (const k of ['en', 'zh', 'ja', 'ko']) assert.ok(t[k], 'thiếu ' + k);
});

test('từ điển sửa lỗi: mỗi mục có "to" và ít nhất một cách nghe sai, không trùng cách nghe sai', () => {
  const seen = new Map();
  for (const g of D.glossary) {
    assert.ok(g.to && Array.isArray(g.variants) && g.variants.length);
    for (const v of g.variants) {
      const k = v.trim().toLowerCase();
      assert.ok(!seen.has(k) || seen.get(k) === g.to, `"${v}" thuộc hai mục`);
      seen.set(k, g.to);
    }
  }
});

test('nạp vào trình duyệt: gắn vào APP_CONFIG mà giữ cấu hình khác', () => {
  const vm = require('node:vm');
  const fs = require('node:fs');
  const path = require('node:path');
  const ctx = { window: { APP_CONFIG: { recognition: { minConfidence: 0, sttBoost: 10 } } } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../thuat-ngu.js'), 'utf8'), ctx);
  const c = ctx.window.APP_CONFIG;
  assert.equal(c.recognition.sttBoost, 10);
  assert.ok(c.recognition.glossary.length && c.recognition.sttPhrases.length && c.terms.length);
});
