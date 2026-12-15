// MusicBrainz の JSON ダンプ（https://data.metabrainz.org/pub/musicbrainz/data/json-dumps/）から作品をまとめて取り込む。
// API（1 秒 1 回）で 1 作ずつ取る代わりに、ダンプを 1 回読み通して、演奏者の記載がある作品だけを選ぶ。
//
//   xz -dc release.tar.xz | tar -xOf - mbdump/release | node tools/mbdump.js releases [--from 1950] [--to 1989] [--max 5000]
//   xz -dc artist.tar.xz  | tar -xOf - mbdump/artist  | node tools/mbdump.js artists
//   node tools/mbimport.js build
//   node tools/mbdump.js finish
//
// - releases: 盤のダンプ（1 行 1 盤）を読み、次の作品（release group）を選ぶ
//     アルバム（コンピレーションなどは除く）で、最初に出た年が --from〜--to、まだ mb/albums.json に無く、
//     ジャズの作品で、公式盤のどれかに演奏者の記載がある（保留にならない）もの。ジャズかどうかはジャンルの票で決める:
//       ジャズ系のジャンル（jazz・bop・swing・big band など）の票が全体の半分以上
//       名義の人がすでにこのサイトでリーダー作を持つときは 3 割以上か、ジャンルの票が無いとき
//     （サイトに名前がある人でも、ジャズ以外の作品（ロック・映画音楽など）は入れない）
//   選んだ作品は mb/albums.json に足し、mbimport.js が読む形（API の応答と同じ）で mb/cache に書く。
//   多いときは、名義の人がサイトにいる作品 → 古い作品 の順に --max 作まで
// - artists: 人のダンプから、選んだ作品に出てくる人の情報（国・Wikipedia へのリンク）を mb/cache に書く（mbimport.js build の通信を省く）
// - finish: mbimport.js build のあとに、レコードの盤（mb/vinyl.json）とジャケット（mb/covers.json）を、ダンプで分かった分だけ書く
// 途中の情報は mb/dump-work.json（コミットしない）に置き、finish で消す
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const {roleOf, cacheFile, REL_INC, SKIP_TYPES, MB, ALBUMS, IDS, NOTJAZZ} = require('./mbimport.js');

const WORK = path.join(MB, 'dump-work.json');
const opt = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const readJson = (f, d) => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d;
const writeCache = (url, v) => { const f = cacheFile(url); fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f, JSON.stringify(v)); return f; };
const API = 'https://musicbrainz.org/ws/2/';
// mbimport.js の pickRelease / build が読む URL と同じにする
const relUrl = id => `${API}release/${id}?fmt=json&${REL_INC}`;
const listUrl = rgid => `${API}release?fmt=json&release-group=${rgid}&limit=100&inc=media`;
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g;
const lines = async (fn) => { const rl = readline.createInterface({input: process.stdin, crlfDelay: Infinity}); for await (const l of rl) if (l) fn(l); };
// ジャズ系のジャンルの票の割合（jazz rock・jazz pop などはジャズに数えない。ジャンルの票が無ければ、タグで数える。どちらも無ければ null）
const JAZZ = /jazz|bop|swing|big band|dixieland|ragtime|boogie|third stream|fusion/i;
const jazzShare = g => {
  const vs = (g.genres || []).length ? g.genres : (g.tags || []);
  const all = vs.reduce((n, x) => n + (x.count || 1), 0);
  return all ? vs.filter(x => JAZZ.test(x.name) && !/rock|pop/i.test(x.name)).reduce((n, x) => n + (x.count || 1), 0) / all : null;
};
// クラシック・映画音楽の票が、ジャズの票以上ある作品は取らない（chamber jazz・orchestral jazz などはジャズに数える）
const CLASSICAL = /classical|baroque|romantic|opera|symphon|orchestral|chamber music|choral|concerto|sonata|lieder|art song|renaissance|medieval|minimalis|serialis|impressionis|requiem|cantata|oratorio|early music|string quartet|film score|soundtrack/i;
const isClassical = g => {
  const vs = (g.genres || []).length ? g.genres : (g.tags || []);
  const sum = f => vs.filter(f).reduce((n, x) => n + (x.count || 1), 0);
  const cl = sum(x => CLASSICAL.test(x.name) && !/jazz/i.test(x.name)), jz = sum(x => JAZZ.test(x.name) && !/rock|pop/i.test(x.name));
  return cl > 0 && cl >= jz && !/jazz|swing/i.test(g.title || '');
};
// ジャンルの票が無い作品で、題名がクラシックの曲名らしいもの（名義の人がサイトにいても取らない）
const CLASSICAL_TITLE = /symphon|sinfoni|concert[oi]|konzert|sonat[ae]|\bop(us|\.)\s*\d|\bBWV\b|\bK\.?V?\s?\d{2,3}\b|cantat|kantate|oratori|requiem|\bmass in\b|\bmesse\b|\bmotet|partit|well-tempered|wohltemperiert|string quartet|streichquartett|organ (works|music)|orgelwerk/i;
const perfRels = r => [...(r.relations || []), ...(r.media || []).flatMap(m => (m.tracks || []).flatMap(t => t.recording.relations || []))].filter(x => roleOf(x).length);
// tools/vinyl.js と同じ形: [発売日, 国, レーベル, 品番, 注記, 盤の MBID, バーコード]
const isVinyl = r => (r.media || []).some(m => /vinyl/i.test(m.format || ''));
const vinylRow = r => {
  const li = (r['label-info'] || []).find(x => x.label) || (r['label-info'] || [])[0] || {};
  const cc = r.country && !['XW', 'XE', 'XU'].includes(r.country) ? r.country : '';
  return [r.date || '', cc, (li.label || {}).name || '', li['catalog-number'] || '', (r.disambiguation || '').trim(), r.id, r.barcode || ''];
};

async function releases() {
  const from = +opt('from', 1950), to = +opt('to', 1989), max = +opt('max', 5000);
  const albums = readJson(ALBUMS, []), nj = readJson(NOTJAZZ, {}), have = new Set([...albums, ...(nj.albums || [])]);
  const ids = readJson(IDS, {artists: {}, groups: {}});
  // このサイトでリーダー作を持つ人・グループの MBID
  global.window = globalThis;
  for (const f of ['data.js', 'tracks.js', 'data.mb.js']) if (fs.existsSync(path.join(MB, '..', f))) require(path.join(MB, '..', f));
  const leadIds = new Set(window.DB.records.flatMap(r => r[4].split(',')));
  // ただし mb/notjazz.json の artists（クラシックの作曲家など。ジャズの編曲盤でリーダーに数えられている）は除く
  const notJazzArtists = new Set(nj.artists || []);
  const known = new Set(Object.entries({...ids.artists, ...ids.groups}).filter(([m, id]) => leadIds.has(id) && !notJazzArtists.has(m)).map(([m]) => m));
  const rgs = new Map(); // rgid -> {fd, known, best: {date, id, file, people}, cover, vinyl}
  let n = 0, parsed = 0;
  const t0 = Date.now();
  await lines(l => {
    if (++n % 200000 === 0) console.error(`  ${n} 盤（候補 ${rgs.size}、${Math.round((Date.now() - t0) / 1000)} 秒）`);
    // 先に安い判定: ジャズの語があるか、行の先頭（名義の欄。media より前）にサイトの人の MBID があるか
    const head = l.slice(0, Math.max(0, l.indexOf('"media"')) || 4000);
    const isKnown = (head.match(UUID) || []).some(id => known.has(id));
    if (!isKnown && !/jazz/i.test(l)) return;
    let r;
    try { r = JSON.parse(l); } catch (e) { return; }
    parsed++;
    const g = r['release-group'];
    if (!g || have.has(g.id) || g['primary-type'] !== 'Album' || (g['secondary-types'] || []).some(t => SKIP_TYPES.includes(t))) return;
    const fd = g['first-release-date'] || '', y = +fd.slice(0, 4);
    if (!y || y < from || y > to) return;
    const leaders = (r['artist-credit'] || []).map(c => c.artist && c.artist.id).filter(Boolean);
    const kn = leaders.some(id => known.has(id)), share = jazzShare(g);
    if (!(share === null ? kn && !CLASSICAL_TITLE.test(g.title || '') : share >= (kn ? 0.3 : 0.5)) || isClassical(g)) return;
    const e = rgs.get(g.id) || {fd, known: kn, best: null, cover: false, vinyl: []};
    rgs.set(g.id, e);
    e.known ||= kn;
    if (r['cover-art-archive'] && r['cover-art-archive'].front) e.cover = true;
    if (isVinyl(r)) e.vinyl.push(vinylRow(r));
    // 演奏者の記載がある公式盤のうち、いちばん古いもの（mbimport.js の pickRelease と同じ考え方）
    if ((r.status || 'Official') !== 'Official') return;
    const perf = perfRels(r);
    if (!perf.length) return;
    const date = r.date || '9999';
    if (e.best && e.best.date <= date) return;
    if (e.best) fs.rmSync(e.best.file, {force: true});
    const people = [...new Set([...leaders, ...perf.map(x => x.artist.id)])];
    e.best = {date, id: r.id, file: writeCache(relUrl(r.id), r), people};
  });
  const cands = [...rgs].filter(([, e]) => e.best);
  cands.sort((a, b) => (b[1].known - a[1].known) || a[1].fd.localeCompare(b[1].fd));
  const pick = cands.slice(0, max), drop = cands.slice(max);
  for (const [, e] of drop) fs.rmSync(e.best.file, {force: true});
  const work = {from, to, vinyl: {}, cover: [], people: []};
  const people = new Set();
  for (const [rgid, e] of pick) {
    writeCache(listUrl(rgid), {'release-count': 1, 'release-offset': 0, releases: [{id: e.best.id, date: e.best.date === '9999' ? '' : e.best.date, status: 'Official'}]});
    albums.push(rgid);
    const seen = new Set();
    work.vinyl[rgid] = e.vinyl.filter(x => { const k = `${x[0]}|${x[2]}|${x[3]}`; if (seen.has(k)) return false; seen.add(k); return true; })
      .sort((a, b) => (a[0] || '9999').localeCompare(b[0] || '9999'));
    if (e.cover) work.cover.push(rgid);
    for (const p of e.best.people) people.add(p);
  }
  work.people = [...people];
  fs.writeFileSync(ALBUMS, JSON.stringify(albums, null, 1) + '\n');
  fs.writeFileSync(WORK, JSON.stringify(work));
  const kn = pick.filter(([, e]) => e.known).length;
  console.log(`読んだ盤 ${n}（詳しく見た盤 ${parsed}）/ 候補の作品 ${rgs.size}、演奏者の記載あり ${cands.length}`);
  console.log(`取り込む作品 ${pick.length}（名義の人がサイトにいる ${kn}）、出てくる人 ${people.size}${drop.length ? `、上限で見送った作品 ${drop.length}` : ''}（${Math.round((Date.now() - t0) / 1000)} 秒）`);
}

async function artists() {
  const work = readJson(WORK, null);
  if (!work) { console.error('先に releases を実行してください（mb/dump-work.json が無い）'); process.exit(1); }
  const want = new Set(work.people.filter(id => !fs.existsSync(cacheFile(`${API}artist/${id}?fmt=json&inc=url-rels`))));
  let n = 0;
  await lines(l => {
    const ms = l.match(UUID);
    if (!ms || !ms.some(id => want.has(id))) return;
    let a;
    try { a = JSON.parse(l); } catch (e) { return; }
    if (!want.has(a.id)) return;
    // mbimport.js が読む 2 つの URL（url-rels 付きと、何も付けないもの）。ダンプの形は url-rels 付きの応答とほぼ同じ
    a.relations = (a.relations || []).filter(x => x['target-type'] === 'url');
    writeCache(`${API}artist/${a.id}?fmt=json&inc=url-rels`, a);
    writeCache(`${API}artist/${a.id}?fmt=json&`, a);
    want.delete(a.id);
    n++;
  });
  console.log(`人の情報を書いた ${n}、見つからなかった ${want.size}（mbimport.js build で API から取る）`);
}

function finish() {
  const work = readJson(WORK, null);
  if (!work) { console.log('mb/dump-work.json が無いので何もしません'); return; }
  const ids = readJson(IDS, {albums: {}});
  const VINYL = path.join(MB, 'vinyl.json'), COVERS = path.join(MB, 'covers.json');
  const vinyl = readJson(VINYL, {}), covers = readJson(COVERS, {});
  const today = new Date().toISOString().slice(0, 10);
  let nv = 0, nc = 0;
  for (const [rgid, v] of Object.entries(work.vinyl)) {
    const rid = ids.albums[rgid];
    if (rid && !vinyl[rid]) { vinyl[rid] = {at: today, v}; nv++; }
  }
  for (const rgid of work.cover) {
    const rid = ids.albums[rgid];
    if (rid && !covers[rid]) { covers[rid] = {k: 'mb', id: rgid}; nc++; }
  }
  fs.writeFileSync(VINYL, JSON.stringify(vinyl) + '\n');
  // tools/covers.js と同じ書き方（1 行 1 作品）
  const sorted = Object.fromEntries(Object.keys(covers).sort().map(k => [k, covers[k]]));
  fs.writeFileSync(COVERS, JSON.stringify(sorted, null, 0).replace(/^\{/, '{\n').replace(/\},"/g, '},\n"').replace(/\}$/, '\n}') + '\n');
  fs.rmSync(WORK);
  console.log(`レコードの盤を書いた作品 ${nv}、ジャケットを書いた作品 ${nc}`);
}

const cmd = process.argv[2];
(cmd === 'releases' ? releases() : cmd === 'artists' ? artists() : cmd === 'finish' ? Promise.resolve(finish())
  : Promise.reject(new Error(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 7).join('\n'))))
  .catch(e => { console.error(e.message); process.exit(1); });
