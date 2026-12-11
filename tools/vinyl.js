// アルバムごとの「レコード（アナログ盤）」の発売の一覧を MusicBrainz から集めて mb/vinyl.json に書く。
// 初出盤も再発盤も、MusicBrainz では同じアルバム（release group）の下の「盤（release）」として登録されている。
// そのうちフォーマットがレコード（Vinyl）の盤だけを、発売日・国・レーベル・品番・注記つきで古い順に並べる。
//
//   node tools/vinyl.js [--minutes 60] [--max 300] [--refresh-days 60] [--only 作品ID,作品ID]
//     --minutes N  N 分を過ぎたら新しい通信をせずに止める（続きは次回。取得済みの応答はキャッシュに残る）
//     --max N      今回調べるアルバムの数の上限（まだ調べていないもの → 古く調べたもの の順）
//     --refresh-days N  前に調べてから N 日以上たったアルバムは、保存済みの応答を捨てて取り直す（新しい再発盤を拾うため）
//     --only       指定した作品だけ調べる（試すとき用）
// 問い合わせは 1.1 秒に 1 回まで。応答は mb/cache/ に保存し、同じ問い合わせは二度しない（mbimport.js と同じ置き場所）。
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const MB = path.join(ROOT, 'mb');
const CACHE = path.join(MB, 'cache');
const OUT = path.join(MB, 'vinyl.json');
const UA = `SessionMap/0.1 ( ${process.env.MB_CONTACT || 'local build'} )`;
const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const DEADLINE = Date.now() + +opt('minutes', 60) * 60000;
const MAX = +opt('max', 300);
const REFRESH = +opt('refresh-days', 60) * 86400000;
const ONLY = opt('only', '') ? new Set(opt('only', '').split(',')) : null;

const sleep = ms => new Promise(r => setTimeout(r, ms));
const cacheFile = url => path.join(CACHE, url.replace(/^https:\/\/[^/]+\//, '').replace(/[^a-zA-Z0-9._-]+/g, '_').slice(0, 200) + '.json');
let last = 0;
async function get(url) {
  const f = cacheFile(url);
  if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8'));
  if (Date.now() > DEADLINE) throw Object.assign(new Error('時間切れ（続きは次回）'), {timeup: true});
  for (let i = 0; i < 8; i++) {
    const wait = last + 1100 - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    let res, body;
    try { res = await fetch(url, {headers: {'User-Agent': UA, Accept: 'application/json'}}); body = await res.text(); } catch (e) { res = {status: 0}; }
    if (res.status === 200) { fs.mkdirSync(CACHE, {recursive: true}); fs.writeFileSync(f, body); return JSON.parse(body); }
    if (res.status === 404) return null;
    await sleep(2000 * (i + 1));
  }
  throw new Error(`取得できませんでした: ${url}`);
}

// アルバム（release group）の盤を全部（100 件ずつ）
const relUrl = (rgid, off) => `https://musicbrainz.org/ws/2/release?fmt=json&release-group=${rgid}&inc=labels+media&limit=100&offset=${off}`;
async function releasesOf(rgid, fresh) {
  let all = [];
  for (let off = 0; ; off += 100) {
    if (fresh) { const f = cacheFile(relUrl(rgid, off)); if (fs.existsSync(f)) fs.unlinkSync(f); }
    const d = await get(relUrl(rgid, off));
    if (!d) break;
    all = all.concat(d.releases || []);
    if (off + 100 >= (d['release-count'] || 0)) break;
  }
  return all;
}

// 盤 1 枚分: [発売日, 国, レーベル, 品番, 注記, 盤の MBID, バーコード]。同じ日・レーベル・品番の重複は 1 つにまとめる
const isVinyl = r => (r.media || []).some(m => /vinyl/i.test(m.format || ''));
const row = r => {
  const li = (r['label-info'] || []).find(x => x.label) || (r['label-info'] || [])[0] || {};
  const cc = r.country && !['XW', 'XE', 'XU'].includes(r.country) ? r.country : '';
  return [r.date || '', cc, (li.label || {}).name || '', li['catalog-number'] || '', (r.disambiguation || '').trim(), r.id, r.barcode || ''];
};

(async () => {
  const ids = JSON.parse(fs.readFileSync(path.join(MB, 'ids.json'), 'utf8'));
  const out = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : {};
  // 作品 ID → release group の MBID（MusicBrainz から取り込んだ作品だけ。手入力の作品は対象外）
  let todo = Object.entries(ids.albums).map(([rgid, id]) => ({rgid, id}));
  if (ONLY) todo = todo.filter(t => ONLY.has(t.id));
  // まだ調べていないもの → 取り直しの時期が来たもの（前に調べた日が古い順）。時期が来ていないものは今回は調べない
  const due = t => !out[t.id] || ONLY || Date.now() - Date.parse(out[t.id].at) >= REFRESH;
  todo = todo.filter(due).sort((a, b) => ((out[a.id] || {}).at || '').localeCompare((out[b.id] || {}).at || ''));
  todo = todo.slice(0, MAX);
  const today = new Date().toISOString().slice(0, 10);
  let n = 0;
  for (const t of todo) {
    try {
      const rels = await releasesOf(t.rgid, !!out[t.id] && !ONLY);
      const seen = new Set();
      const v = rels.filter(isVinyl).map(row).filter(x => { const k = `${x[0]}|${x[2]}|${x[3]}`; if (seen.has(k)) return false; seen.add(k); return true; })
        .sort((a, b) => (a[0] || '9999').localeCompare(b[0] || '9999'));
      out[t.id] = {at: today, v};
      n++;
    } catch (e) {
      if (e.timeup) { console.log(e.message); break; }
      console.log(`  （飛ばしました ${t.id}: ${e.message}）`);
    }
  }
  fs.writeFileSync(OUT, JSON.stringify(out) + '\n');
  const withVinyl = Object.values(out).filter(x => x.v.length).length;
  console.log(`調べたアルバム ${n} / 記録済み ${Object.keys(out).length}（レコードの盤があるもの ${withVinyl}）`);
})();
