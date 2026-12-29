// dist/ の全HTMLについて、リンク切れ・SEO要素・JSON-LD・タイトル重複を検査
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
const files = [];
const walk = d => { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); } };
walk(dir);
let broken = 0, missing = 0, ldErr = 0; const titles = new Map(), descs = new Map(), sizes = [];
for (const f of files) {
  const h = fs.readFileSync(f, 'utf8'); sizes.push(h.length);
  // 検索エンジンに出さない運営用のページ（/post など）は、SEO の検査をしない
  if (h.includes('name="robots" content="noindex')) continue;
  for (const m of h.matchAll(/(?:href|src)="([^"#:]+?)"/g)) { if (m[1].startsWith('/cover/')) continue; /* worker.js が返す画像 */ const t = path.resolve(path.dirname(f), m[1]); if (!fs.existsSync(t) && !fs.existsSync(t + '.html')) { broken++; if (broken < 6) console.log('BROKEN', path.relative(dir, f), m[1]); } }
  for (const need of ['<title>', 'name="description"', 'rel="canonical"', 'og:title']) if (!h.includes(need)) { missing++; console.log('MISSING', need, path.relative(dir, f)); }
  for (const m of h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch (e) { ldErr++; } }
  // 取り出した文字列はページ全体を参照したまま残るため、複製してから数える（全ページ分が残るとメモリが足りなくなる）
  const own = x => Buffer.from(x, 'utf8').toString('utf8');
  const t = own(h.match(/<title>([^<]*)<\/title>/)[1]); titles.set(t, (titles.get(t) || 0) + 1);
  const d = own(h.match(/name="description" content="([^"]*)"/)[1]); descs.set(d, (descs.get(d) || 0) + 1);
  if (/undefined|NaN|\[object/.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) console.log('BAD TEXT', path.relative(dir, f));
}
console.log(`html files ${files.length}, broken links ${broken}, missing tags ${missing}, json-ld errors ${ldErr}`);
console.log(`duplicate titles ${[...titles].filter(x => x[1] > 1).length}, duplicate descriptions ${[...descs].filter(x => x[1] > 1).length}`);
console.log(`avg page ${(sizes.reduce((a, b) => a + b, 0) / sizes.length / 1024).toFixed(1)} KB, max ${(Math.max(...sizes) / 1024).toFixed(1)} KB`);
// sitemap.xml は目次（サイトマップインデックス）。中身は sitemap-N.xml に分かれている（1 ファイル 5 万件まで）
const smFiles = fs.readdirSync(dir).filter(n => /^sitemap-\d+\.xml$/.test(n));
const smCounts = smFiles.map(n => (fs.readFileSync(path.join(dir, n), 'utf8').match(/<loc>/g) || []).length);
const smIndex = (fs.readFileSync(path.join(dir, 'sitemap.xml'), 'utf8').match(/<sitemap>/g) || []).length;
console.log('sitemap urls', smCounts.reduce((a, b) => a + b, 0), `(${smFiles.length} files, index ${smIndex})`);
const smBad = smIndex !== smFiles.length || smCounts.some(c => c > 50000);
if (smBad) console.log('BAD SITEMAP');
// 自動取り込み（GitHub Actions）ではこの終了コードで公開を止める
const dupTitles = [...titles].filter(x => x[1] > 1).length;
if (broken || missing || ldErr || dupTitles || smBad) { console.log('NG: 公開しないでください'); process.exit(1); }
