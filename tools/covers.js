// ジャケット画像の場所を前もって調べ、mb/covers.json に保存する（画像そのものは保存しない。URL とリンク先だけ）
//
//   node build.js && node tools/covers.js [--minutes 60] [--limit 500]
//
// - 調べる対象は、build.js が書き出した dist/assets/covers-meta.js にある作品（= covers.json にまだ無い作品と、
//   「見つからない」と記録してから 90 日以上たった作品）
// - 探し方: iTunes Search API（アーティストの作品一覧）→ Cover Art Archive を作品の MBID で直接
//   （MusicBrainz から取り込んだ作品だけ。mb/ids.json で分かる）→ iTunes をタイトル・日本のストアでも検索 → MusicBrainz 検索
// - 先に、「見つからない」と記録した作品のうち MBID が分かるものを Cover Art Archive で直接調べ直す（1作品1回だけ。c:1 を付ける）
//   日本語タイトルの作品は名前の検索では見つからないことが多いが、MBID で引くと見つかることが多い
// - iTunes は 1 分に 20 回程度までなので 3 秒おき。MusicBrainz は 1 秒に 1 回まで
// - 記録の形: {k:'it', a:画像URL, l:Apple Music の作品ページ} / {k:'mb', id:release-group MBID} / {k:'none', t:調べた日}
// - 間違った画像が出たら、その作品の行を {k:'none', t:'9999-12-31'} に書き換えると以後は使わない
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const FILE = path.join(ROOT, 'mb', 'covers.json');
const META_FILE = path.join(ROOT, 'dist', 'assets', 'covers-meta.js');
global.window = globalThis;
require(path.join(ROOT, 'covers.js'));
const C = window.Covers;

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? +process.argv[i + 1] : d; };
const DEADLINE = Date.now() + arg('minutes', 60) * 60000;
const LIMIT = arg('limit', Infinity);
// 一時的な混雑（503 など）は 30 秒〜待って再試行。続けて 5 作失敗したら止める
const UA = `SessionMap/0.1 ( ${process.env.MB_CONTACT || 'local build'} )`;
const sleep = ms => new Promise(r => setTimeout(r, ms));

if (!fs.existsSync(META_FILE)) { console.error('先に node build.js を実行してください（dist/assets/covers-meta.js が必要）'); process.exit(1); }
require(META_FILE);
const META = window.COVER_META;
// 作品 ID → release-group の MBID（MusicBrainz から取り込んだ作品と、手入力の作品のうち MusicBrainz と対応づいたもの）
const IDS_FILE = path.join(ROOT, 'mb', 'ids.json');
const RG = {};
if (fs.existsSync(IDS_FILE)) for (const [rgid, rid] of Object.entries(JSON.parse(fs.readFileSync(IDS_FILE, 'utf8')).albums || {})) RG[rid] = rgid;
const found = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};
const save = () => {
  const sorted = Object.fromEntries(Object.keys(found).sort().map(k => [k, found[k]]));
  fs.writeFileSync(FILE, JSON.stringify(sorted, null, 0).replace(/^\{/, '{\n').replace(/\},"/g, '},\n"').replace(/\}$/, '\n}') + '\n');
};

let lastIt = 0, lastMb = 0, blocked = 0;
async function getJson(url, gap, which) {
  for (let i = 0; i < 4; i++) {
    const wait = (which === 'it' ? lastIt : lastMb) + gap - Date.now();
    if (wait > 0) await sleep(wait);
    if (which === 'it') lastIt = Date.now(); else lastMb = Date.now();
    try {
      const res = await fetch(url, {headers: {'User-Agent': UA, Accept: 'application/json'}});
      if (res.ok) { blocked = 0; return await res.json(); }
      if (res.status === 403 || res.status === 429 || res.status === 503) { await sleep(30000 * (i + 1)); continue; }
      return null;
    } catch (e) { await sleep(5000); }
  }
  blocked++; // 続けて失敗した回数（成功で 0 に戻る）
  throw new Error(`取得できませんでした（混雑か制限。この作品は次回また調べる）: ${url}`);
}
// Cover Art Archive に表ジャケットがあるか（あれば 307 で転送される。無ければ 404）。MusicBrainz の 1 秒 1 回の制限は無いが控えめに
let lastCaa = 0;
async function caa(rgid) {
  for (let i = 0; i < 3; i++) {
    const wait = lastCaa + 400 - Date.now();
    if (wait > 0) await sleep(wait);
    lastCaa = Date.now();
    try {
      const res = await fetch(`https://coverartarchive.org/release-group/${rgid}`, {method: 'HEAD', redirect: 'manual', headers: {'User-Agent': UA}});
      if (res.status === 404) return false;
      if (res.status >= 300 && res.status < 400 || res.ok) return true;
      await sleep(10000 * (i + 1));
    } catch (e) { await sleep(5000); }
  }
  return false;
}
const itunes = url => getJson(url, 3100, 'it').then(d => (d && d.results) || []);

const lists = {};
async function lookup(m) {
  if (!lists[m.q]) lists[m.q] = await itunes(C.itunesUrl(m.q));
  let hit = C.pickByKeys(lists[m.q], m.t, m.k, m.n);
  if (!hit && m.g && await caa(m.g)) return {k: 'mb', id: m.g};
  if (!hit) hit = C.pickByKeys(await itunes(C.itunesUrl(`${m.q} ${m.t}`)), m.t, m.k, m.n);
  if (!hit && m.j) hit = C.pickByKeys(await itunes(C.itunesUrl(m.j, 'jp')), m.t, m.k, m.n);
  if (hit) return {k: 'it', a: hit.artworkUrl100, l: hit.collectionViewUrl.replace(/\?.*$/, '')};
  const j = await getJson(C.mbUrlFor(m.t, m.q), 1100, 'mb');
  const g = j && C.pickMb(j, {title: m.t});
  if (g) return {k: 'mb', id: g.id};
  return {k: 'none', t: new Date().toISOString().slice(0, 10)};
}

(async () => {
  // 「見つからない」の作品を MBID で直接調べ直す（手で使わないことにした 9999-12-31 の作品と、調べ直し済み c:1 は除く）
  const again = Object.keys(found).filter(id => found[id].k === 'none' && found[id].t !== '9999-12-31' && !found[id].c && RG[id]);
  let back = 0;
  for (const id of again) {
    if (Date.now() > DEADLINE) break;
    if (await caa(RG[id])) { found[id] = {k: 'mb', id: RG[id]}; back++; } else found[id].c = 1;
  }
  if (again.length) { save(); console.log(`見つからなかった作品を MBID で調べ直し: ${again.length} 件中 ${back} 件見つかった`); }
  for (const id in META) if (RG[id]) META[id].g = RG[id];
  const ids = Object.keys(META).slice(0, LIMIT);
  console.log(`調べる作品: ${ids.length}（記録済み ${Object.keys(found).length}）`);
  const count = {it: 0, mb: 0, none: 0};
  for (const [i, id] of ids.entries()) {
    if (Date.now() > DEADLINE) { console.log('時間切れ（続きは次回）'); break; }
    try { found[id] = await lookup(META[id]); count[found[id].k]++; }
    catch (e) { console.log(e.message); if (blocked >= 5) { console.log('制限されたので止めます（続きは次回）'); break; } }
    if (i % 20 === 19) { save(); console.log(`  ${i + 1}/${ids.length}  Apple ${count.it} / CAA ${count.mb} / なし ${count.none}`); }
  }
  save();
  console.log(`完了: Apple ${count.it} / Cover Art Archive ${count.mb} / 見つからない ${count.none}（記録 ${Object.keys(found).length}）`);
})();
