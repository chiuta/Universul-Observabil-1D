// UO-1D — butonul „📋 Copiază” din tabelul de date: copiază rândurile vizibile (filtrate, sortate) ca TSV, neutralizând formulele.
// Rulare: node tests/table-copy.test.mjs   (Playwright, rețea blocată)
import path from 'node:path'; import fs from 'node:fs'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require('playwright');
let ok = 0, bad = 0; const t = (n, c, x) => { if (c) { ok++; console.log('  ok  ', n); } else { bad++; console.log('  FAIL', n, x === undefined ? '' : JSON.stringify(x).slice(0, 200)); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1280, height: 900}}); await ctx.route(/^https?:/, r => r.abort());
const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('file://' + path.join(HERE, '..', 'index.html')); await p.waitForTimeout(1200);
await p.evaluate(() => { window.__clip = null; Object.defineProperty(navigator, 'clipboard', {value: {writeText: async (s) => { window.__clip = s; }}, configurable: true}); openTable(); });
await p.waitForTimeout(300);
await p.fill('#tblFilter', 'andromeda'); await p.waitForTimeout(200);
await p.click('#tblCopy'); await p.waitForTimeout(300);
const txt = await p.evaluate(() => window.__clip);
const lines = (txt || '').split('\n').filter(Boolean);
t('antet TSV cu 7 coloane', lines[0] && lines[0].split('\t').length === 7, lines[0]);
t('doar rândurile filtrate (1–3 galaxii)', lines.length >= 2 && lines.length <= 4, lines.length);
t('rândul conține Andromeda', /andromeda/i.test(lines[1] || ''), lines[1]);
const neutral = await p.evaluate(() => tblTsv([{n: '=HYPERLINK("x")', t: 'x\ty', d: 1, z: 0, lb: 0, co: 0}]));
t('formulele sunt neutralizate, tab-urile din text eliminate', /^'=HYPERLINK/m.test(neutral.split('\n')[1]) && neutral.split('\n')[1].split('\t').length === 7, neutral);
const html = fs.readFileSync(path.join(HERE, '..', 'index.html'), 'utf8');
t('cele 3 chei noi au 7 traduceri', ["'📋 Copy': [", "'Copy the visible table rows (tab-separated)': [", "'📋 Table copied ({n} rows)': ["].every(k => { const i = html.indexOf(k); return i > 0 && (html.slice(i, html.indexOf('],', i)).match(/','/g) || []).length === 6; }));
t('fără erori JS', errs.length === 0, errs);
await b.close(); console.log(`${bad} eșecuri, ${ok} reușite`); process.exit(bad ? 1 : 0);
