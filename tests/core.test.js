// Checks the pure functions of src/ui.html: the code between its "core" and "page" marker lines.
// Run: node tests/core.test.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert/strict');

const html = fs.readFileSync(path.join(__dirname, '..', 'src', 'ui.html'), 'utf8');
const from = html.indexOf('// ---------- core (pure: no DOM) ----------');
const to = html.indexOf('// ---------- page ----------');
assert.ok(from > 0 && to > from, 'marker lines not found in src/ui.html');
const ctx = vm.createContext({});
vm.runInContext(html.slice(from, to), ctx);
const get = name => vm.runInContext(name, ctx);
const plain = v => JSON.parse(JSON.stringify(v));

let failed = 0, passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
  } catch (e) {
    failed++;
    console.log(`FAIL ${name}\n  ${e.message.split('\n').join('\n  ')}`);
  }
}

const WORDS = get('WORDS'), setLanguage = get('setLanguage'), tr = get('tr'), CATEGORIES = get('CATEGORIES');
const parseNumber = get('parseNumber'), formatNumber = get('formatNumber'), convert = get('convert');
const rocOf = get('rocOf'), adOfRoc = get('adOfRoc'), zodiacIndex = get('zodiacIndex'), ganzhi = get('ganzhi');
const parseRocDate = get('parseRocDate'), parseAdDate = get('parseAdDate'), rocDateText = get('rocDateText');
const adDateText = get('adDateText'), weekdayOf = get('weekdayOf'), daysBetween = get('daysBetween');

const near = (a, b, rel = 1e-9) => assert.ok(Math.abs(a - b) <= Math.abs(b) * rel + 1e-12, `${a} is not ${b}`);

test('both languages have the same words', () => {
  assert.deepEqual(Object.keys(WORDS['zh-TW']).sort(), Object.keys(WORDS.en).sort());
});

test('every data-t, data-tip key, tr() key and category name exists', () => {
  for (const m of html.matchAll(/data-(?:t|tip)="([^"]+)"/g)) assert.ok(WORDS.en[m[1]] !== undefined, m[1]);
  for (const m of html.matchAll(/\btr\('([A-Za-z_]+)'[,)]/g)) assert.ok(WORDS.en[m[1]] !== undefined, m[1]);
  for (const c of CATEGORIES) assert.ok(WORDS.en['c_' + c.id] && WORDS['zh-TW']['c_' + c.id], c.id);
  for (const l of ['en', 'zh-TW']) {
    assert.equal(WORDS[l].zodiac.split(' ').length, 12, l);
    assert.equal(WORDS[l].weekdays.split(' ').length, 7, l);
  }
});

test('category ids fit core.h ValidCat, units are unique, hints in both languages', () => {
  for (const c of CATEGORIES) {
    if (c.hints) assert.equal(c.hints.zh.length, c.hints.en.length, c.id);
    assert.match(c.id, /^[a-z0-9-]{1,24}$/);
    const ids = c.units.map(u => u.id);
    assert.equal(new Set(ids).size, ids.length, c.id);
  }
});

test('parseNumber', () => {
  assert.equal(parseNumber('12,345.5'), 12345.5);
  assert.equal(parseNumber(' 1 000 '), 1000);
  assert.equal(parseNumber('１２３．５'), 123.5);
  assert.equal(parseNumber('－５'), -5);
  assert.equal(parseNumber('1.5萬'), 15000);
  assert.equal(parseNumber('3億'), 3e8);
  assert.equal(parseNumber('2千'), 2000);
  assert.equal(parseNumber('.5'), 0.5);
  assert.equal(parseNumber('5.'), 5);
  assert.equal(parseNumber('1e3'), 1000);
  assert.equal(parseNumber('+7'), 7);
  for (const bad of ['', 'abc', '1.2.3', '--1', '萬', '1萬萬', '1,2a']) assert.equal(parseNumber(bad), null, bad);
});

test('formatNumber', () => {
  assert.equal(formatNumber(3.3057851239669422, 8, true), '3.3057851');
  assert.equal(formatNumber(1234567.891, 8, true), '1,234,567.9');
  assert.equal(formatNumber(1234567.891, 8, false), '1234567.9');
  assert.equal(formatNumber(0.30303030303, 4, true), '0.303');
  assert.equal(formatNumber(600, 8, true), '600');
  assert.equal(formatNumber(0, 8, true), '0');
  assert.equal(formatNumber(-40, 8, true), '-40');
  assert.equal(formatNumber(1.234e-7, 4, true), '1.234e-7');
  assert.equal(formatNumber(2.5e17, 6, true), '2.5e17');
  assert.equal(formatNumber(NaN, 8, true), '');
});

test('area: Taiwan\'s legal values', () => {
  const p = plain(convert('area', 'ping', 1));
  near(p.m2, 400 / 121);
  near(p.chi2, 36);
  near(convert('area', 'jia', 1).ping, 2934);
  near(convert('area', 'jia', 1).fen, 10);
  near(convert('area', 'jia', 1).ha, 0.969917355, 1e-8);
  near(convert('area', 'm2', 100).ping, 30.25);
  near(convert('area', 'ha', 1).m2, 10000);
  near(convert('area', 'acre', 1).ft2, 43560, 1e-9);
});

test('weight, length, volume, speed', () => {
  near(convert('weight', 'jin', 1).g, 600);
  near(convert('weight', 'jin', 1).liang, 16);
  near(convert('weight', 'liang', 1).qian, 10);
  near(convert('weight', 'kg', 1).lb, 2.2046226218, 1e-10);
  near(convert('weight', 'shijin', 1).jin, 5 / 6);
  near(convert('length', 'chi', 1).cm, 1000 / 33);
  near(convert('length', 'chi', 1).cun, 10);
  near(convert('length', 'zhang', 1).chi, 10);
  near(convert('length', 'ft', 1).in, 12);
  near(convert('length', 'mi', 1).km, 1.609344);
  near(convert('volume', 'sheng', 1).he, 10);
  near(convert('volume', 'cup', 1).tbsp, 16);
  near(convert('volume', 'tbsp', 1).tsp, 3);
  near(convert('volume', 'galus', 1).floz, 128);
  near(convert('speed', 'knot', 1).kmh, 1.852);
  near(convert('speed', 'kmh', 36).ms, 10);
});

test('temperature', () => {
  near(convert('temp', 'c', 100).f, 212);
  near(convert('temp', 'f', -40).c, -40);
  near(convert('temp', 'k', 0).c, -273.15);
  near(convert('temp', 'c', 37).k, 310.15);
});

test('prices per area and per weight', () => {
  // 每坪 10 萬 is about 每平方公尺 30,250: a price per unit goes the other way.
  near(convert('price-area', 'ping', 100000).m2, 30250);
  near(convert('price-area', 'm2', 30250).ping, 100000);
  near(convert('price-weight', 'jin', 60).kg, 100);
  near(convert('price-weight', 'jin', 60).g100, 10);
  near(convert('price-weight', 'kg', 100).liang, 3.75);
  assert.deepEqual(plain(convert('area', 'nope', 1)), {});
});

test('ROC years', () => {
  assert.equal(rocOf(2024), 113);
  assert.equal(rocOf(1912), 1);
  assert.equal(rocOf(1911), -1);
  assert.equal(rocOf(1900), -12);
  assert.equal(adOfRoc('113'), 2024);
  assert.equal(adOfRoc('民國 113 年'), 2024);
  assert.equal(adOfRoc('民前5'), 1907);
  assert.equal(adOfRoc('-1'), 1911);
  assert.equal(adOfRoc('１１３'), 2024);
  for (const bad of ['', '0', 'abc', '民前0', '12345']) assert.equal(adOfRoc(bad), null, bad);
  for (const ad of [1800, 1911, 1912, 2000, 2024]) {
    const r = rocOf(ad);
    assert.equal(adOfRoc(r > 0 ? String(r) : '民前' + -r), ad);
  }
});

test('zodiac and 干支', () => {
  assert.equal(ganzhi(1984), '甲子');
  assert.equal(zodiacIndex(1984), 0);  // Rat
  assert.equal(ganzhi(2024), '甲辰');
  assert.equal(zodiacIndex(2024), 4);  // Dragon
  assert.equal(ganzhi(1911), '辛亥');
  assert.equal(ganzhi(2025), '乙巳');
  assert.equal(zodiacIndex(2025), 5);  // Snake
  assert.equal(ganzhi(4), '甲子');
  assert.equal(ganzhi(3), '癸亥');
  setLanguage('zh-TW');
  assert.equal(tr('zodiac').split(' ')[zodiacIndex(2026)], '馬');
  setLanguage('en');
  assert.equal(tr('zodiac').split(' ')[zodiacIndex(2026)], 'Horse');
});

test('dates', () => {
  const d = { y: 2024, m: 12, d: 17 };
  for (const t of ['113/12/17', '113-12-17', '113.12.17', '113年12月17日', '1131217', '民國113/12/17', ' 113/12/17 ']) assert.deepEqual(plain(parseRocDate(t)), d, t);
  assert.deepEqual(plain(parseRocDate('991231')), { y: 2010, m: 12, d: 31 });
  assert.deepEqual(plain(parseRocDate('1/1/1')), { y: 1912, m: 1, d: 1 });
  for (const t of ['2024-12-17', '2024/12/17', '2024.12.17', '2024年12月17日', '20241217']) assert.deepEqual(plain(parseAdDate(t)), d, t);
  for (const bad of ['113/2/30', '113/13/01', '0/1/1', 'abc', '', '11312177']) assert.equal(parseRocDate(bad), null, bad);
  for (const bad of ['2023-02-29', '2024-00-10', '2024-1-32', '24-12-17']) assert.equal(parseAdDate(bad), null, bad);
  assert.deepEqual(plain(parseAdDate('2024-02-29')), { y: 2024, m: 2, d: 29 });
  assert.equal(rocDateText(d), '113/12/17');
  assert.equal(adDateText({ y: 2024, m: 3, d: 5 }), '2024-03-05');
  assert.equal(rocDateText({ y: 1900, m: 1, d: 1 }), '');
  assert.equal(weekdayOf(d), 2);  // a Tuesday
  assert.equal(daysBetween({ y: 2024, m: 12, d: 17 }, { y: 2025, m: 1, d: 1 }), 15);
  assert.equal(daysBetween({ y: 2024, m: 3, d: 31 }, { y: 2024, m: 3, d: 30 }), -1);
});

console.log(`${passed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
