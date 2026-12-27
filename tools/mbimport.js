// MusicBrainz から作品・参加者・曲目を取り込み、data.mb.js を作る。
//
//   node tools/mbimport.js artist "Gary Bartz" [--max 20]   リーダー作（アルバム）を最大 N 作追加
//   node tools/mbimport.js artist <artist MBID> [--max 20]
//   node tools/mbimport.js album <release-group MBID>       1作だけ追加
//   node tools/mbimport.js expand [--max 5] [--limit 30]    取り込んだ作品の参加者のうち、まだリーダー作が無い人の作品を追加
//   node tools/mbimport.js sideman <名前か MBID> [--max 10]   参加作（演奏者として記録された作品）を最大 N 作追加
//   node tools/mbimport.js list <ファイル> [--max 15] [--sideman]  一覧の人をまとめて取り込む（1行1人）
//   node tools/mbimport.js more [--min 3] [--limit 50] [--max 10] [--maxlead 10]  登場の多い人（リーダー作が maxlead 作未満）のリーダー作を足す
//   node tools/mbimport.js label <レーベルMBID> [1951-1979] [--max 50]  レーベルの作品を古い順に最大 N 作追加
//   node tools/mbimport.js daily [--albums 60] [--minutes 300]  毎日の自動取り込み（mb/queue.txt の先頭から。空なら登場の多い人を自動で選ぶ）
//   node tools/mbimport.js build                            キャッシュから data.mb.js を作り直す（キャッシュに無い分だけ通信）
//
// - API は 1 秒に 1 回まで（MusicBrainz の規約）。応答は mb/cache/ に保存し、2 回目以降は通信しない
// - 取り込む作品の一覧は mb/albums.json、MBID とサイト内 id の対応は mb/ids.json（どちらもコミットする）
// - 手入力の data.js / tracks.js が優先。同じ名前の人・同じタイトルと年の作品は手入力側に合わせる
// - 連絡先を User-Agent に入れる場合は MB_CONTACT=you@example.com を付けて実行（MusicBrainz の推奨）
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const MB = path.join(ROOT, 'mb');
const CACHE = path.join(MB, 'cache');
const ALBUMS = path.join(MB, 'albums.json');
// ジャズではないので取り込まない作品（mb/notjazz.json の albums。ダンプからの取り込みでクラシックが混ざったときに足した）
const NOTJAZZ = path.join(MB, 'notjazz.json');
const notJazz = () => new Set((readJson(NOTJAZZ, {}).albums) || []);
const IDS = path.join(MB, 'ids.json');
const OUT = path.join(ROOT, 'data.mb.js');
const UA = `SessionMap/0.1 ( ${process.env.MB_CONTACT || 'local build'} )`;

const readJson = (f, d) => fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d;
const writeJson = (f, v) => { fs.mkdirSync(path.dirname(f), {recursive: true}); fs.writeFileSync(f, JSON.stringify(v, null, 1) + '\n'); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const slugify = s => s.replace(/['’]/g, '').replace(/&/g, ' and ').toLowerCase().replace(/[øØ]/g, 'o').replace(/[æÆ]/g, 'ae').replace(/[łŁ]/g, 'l').replace(/ß/g, 'ss').replace(/[œŒ]/g, 'oe').replace(/[đĐ]/g, 'd').normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const clean = s => String(s).replace(/[\u2010\u2011]/g, '-');
const norm = s => String(s).toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]/gu, '');

// ---- 通信（キャッシュ付き・1 秒 1 回・混雑時は待って再試行）----
let last = 0;
let netCount = 0; // MusicBrainz などへの実際の通信の回数（キャッシュから読んだ分は数えない。毎回の内訳に出す）
// --minutes N: 起動から N 分を過ぎたら新しい通信をせずに止める（GitHub Actions の時間制限対策）
let DEADLINE = process.argv.includes('--minutes') ? Date.now() + +process.argv[process.argv.indexOf('--minutes') + 1] * 60000 : 0;
const cacheFile = url => path.join(CACHE, url.replace(/^https:\/\/[^/]+\//, '').replace(/[^a-zA-Z0-9._-]+/g, '_').slice(0, 200) + '.json');
async function get(url) {
  const f = cacheFile(url);
  if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8'));
  if (DEADLINE && Date.now() > DEADLINE) throw Object.assign(new Error('時間切れ（続きは次回。取得済みの応答はキャッシュに残る）'), {timeup: true});
  for (let i = 0; i < 8; i++) {
    const wait = last + 1100 - Date.now();
    if (wait > 0) await sleep(wait);
    last = Date.now();
    netCount++;
    let res, body;
    try { res = await fetch(url, {headers: {'User-Agent': UA, Accept: 'application/json'}}); body = await res.text(); } catch (e) { body = ''; res = {status: 0}; }
    if (res.status === 200) { fs.mkdirSync(CACHE, {recursive: true}); fs.writeFileSync(f, body); return JSON.parse(body); }
    if (res.status === 404) throw new Error(`見つかりません: ${url}`);
    await sleep(2000 * (i + 1)); // 503（混雑・頻度超過）や通信エラー
  }
  throw new Error(`取得できませんでした: ${url}`);
}
const ws = (p, q) => get(`https://musicbrainz.org/ws/2/${p}?fmt=json&${q}`);

// ---- 楽器名 → サイトの略号（build.js の INST に合わせる。無いものは MusicBrainz の名前のまま）----
const INST = {
  trumpet: 'tp', cornet: 'tp', flugelhorn: 'flh', trombone: 'tb', 'valve trombone': 'tb', 'bass trombone': 'tb', horn: 'frh', 'french horn': 'frh', tuba: 'tuba',
  'soprano saxophone': 'ss', 'sopranino saxophone': 'sopranino', 'alto saxophone': 'as', 'tenor saxophone': 'ts', 'baritone saxophone': 'bs', saxophone: 'sax',
  flute: 'fl', 'alto flute': 'fl', piccolo: 'fl', clarinet: 'cl', 'bass clarinet': 'bcl', oboe: 'oboe', bassoon: 'bassoon', whistle: 'whistle',
  piano: 'p', 'grand piano': 'p', 'electric piano': 'ep', 'rhodes piano': 'ep', 'fender rhodes': 'ep', keyboard: 'key', synthesizer: 'key', clavinet: 'key',
  organ: 'org', 'hammond organ': 'org', 'electronic organ': 'org', vibraphone: 'vib', marimba: 'vib', celesta: 'p',
  guitar: 'g', 'electric guitar': 'g', 'acoustic guitar': 'g', 'classical guitar': 'g', 'twelve-string guitar': 'g',
  bass: 'b', 'double bass': 'b', 'bass guitar': 'b', 'electric bass guitar': 'b', 'acoustic bass guitar': 'b', 'fretless bass': 'b',
  drums: 'ds', 'drums (drum set)': 'ds', 'drum set': 'ds', percussion: 'perc', congas: 'perc', bongos: 'perc', 'conga': 'perc', tambourine: 'perc', cowbell: 'perc', cuíca: 'perc', berimbau: 'perc', shaker: 'perc', timbales: 'perc',
  membranophone: 'perc', idiophone: 'perc', cymbal: 'perc', 'finger cymbals': 'perc', maracas: 'perc', bells: 'perc', gong: 'perc', 'hand drums': 'perc', 'tabla': 'perc', 'thumb piano': 'perc', kalimba: 'perc', 'wood block': 'perc', 'tubular bells': 'perc',
  violin: 'vln', viola: 'vln', cello: 'cello', harp: 'harp'
};
const instKey = a => INST[a.toLowerCase()] || a.toLowerCase();
// 担当の並び: 主な楽器（回数順）→ 打楽器 → 略号の無い楽器（どれも回数順）。打楽器は曲ごとに細かく記載されがちなので後ろへ
const MAIN = new Set(Object.values(INST).filter(k => k !== 'perc').concat(['vo', 'arr', 'cond']));
const tier = k => MAIN.has(k) ? 0 : k === 'perc' ? 1 : 2;
const order = m => [...m].sort((a, b) => tier(a[0]) - tier(b[0]) || b[1] - a[1]).map(x => x[0]);
// 演奏者として数える関係（制作・録音などのスタッフは参加者に入れない）
const roleOf = rel => {
  if (rel['target-type'] !== 'artist') return [];
  if (rel.type === 'instrument') return (rel.attributes || []).filter(a => !['additional', 'guest', 'solo'].includes(a)).map(instKey);
  if (rel.type === 'vocal') return ['vo'];
  if (rel.type === 'arranger' || rel.type === 'instrument arranger' || rel.type === 'orchestrator') return ['arr'];
  if (rel.type === 'conductor') return ['cond'];
  return [];
};

// Discogs の担当（tools/discogs.js が小文字にして "楽器[補足]" の形で渡す。例: "saxophone[tenor]"）→ 略号の配列
// 演奏以外（制作・録音・デザインなど）は tools/discogs.js で除いてある。ここでは名前だけの役割も除く
const DG_ALIAS = {vocals: 'vo', voice: 'vo', 'lead vocals': 'vo', 'backing vocals': 'vo', scat: 'vo', 'arranged by': 'arr', arranger: 'arr', 'horns arranged by': 'arr', 'strings arranged by': 'arr',
  conductor: 'cond', keyboards: 'key', synthesizers: 'key', 'acoustic bass': 'b', 'upright bass': 'b', contrabass: 'b', 'electric bass': 'b', 'drum': 'ds', congas: 'perc', 'conga': 'perc', 'bongos': 'perc', 'electric guitar': 'g'};
const DG_SKIP = /^(featuring|performer|musician|leader|soloist|orchestra|band|ensemble|choir|chorus|guest|instruments|other|members|effects|sound effects|dialog|scratches|rap|samples|loops|electronics|turntables|speech|narrator|spoken word)$/;
const dgRole = s => {
  const m = /^(.*?)(?:\[(.*)\])?$/.exec(String(s).trim()); const base = (m[1] || '').trim(), q = (m[2] || '').toLowerCase().split(/,\s*/).filter(x => !/uncredited|guest|additional|solo|overdub/.test(x));
  if (!base || DG_SKIP.test(base) || (/\bby\b|producer|engineer|design|photo|liner|notes/.test(base) && !/arrang/.test(base))) return [];
  const ks = q.map(x => INST[`${x} ${base}`]).filter(Boolean); // "saxophone[tenor, soprano]" → ts と ss
  return ks.length ? ks : [INST[base] || DG_ALIAS[base] || base];
};

// ---- 作品の選び方: 公式盤のうち最も古いもの。演奏者の記載が無ければ次に古い盤を見る ----
const SKIP_TYPES = ['Compilation', 'DJ-mix', 'Remix', 'Demo', 'Mixtape/Street', 'Interview', 'Audiobook', 'Spokenword'];
const REL_INC = 'inc=artist-credits+labels+recordings+release-groups+artist-rels+recording-level-rels';
const performers = rel => [...(rel.relations || []), ...rel.media.flatMap(m => (m.tracks || []).flatMap(t => t.recording.relations || []))].filter(r => roleOf(r).length).length;
// 海外の作品を日本で出していたレーベル（日本盤のレーベルがこれなら、本国の盤のレーベルに置き換える）。
// DIW のような日本で最初に作品を出すレーベルや、日本盤でも本国のレーベル名（Impulse! など）が載っている盤はそのまま
const JP_LICENSEE = /東芝|toshiba|emi music japan|victor|ビクター|cbs\/sony|sony records|sony music|epic\/sony|^king|キング|nippon columbia|日本コロムビア|teichiku|テイチク|warner-pioneer|ワーナー|polydor|ポリドール|polystar|universal|bmg|alfa|vap|pony canyon|ポニー|beat records|eastworld|avex|tokuma|徳間|phonogram|フォノグラム/i;
// 非正規盤（放送やライブの無断録音・著作権切れの寄せ集め）を出しているレーベル。作品のいちばん早い公式盤のレーベルが
// すべてこれに当たれば、取り込まない・公開しない（本来のレーベルの盤があって、後からこれらが再発しただけの作品はそのまま）
const UNOFFICIAL = /^(jazz door|west wind( jazz)?|jazz hour|lone hill jazz|gambit( records)?|essential jazz classics|phono|real gone jazz|jazz images|american jazz classics|poll winners records|solar records|jazz factory|hi hat|laserlight( digital| jazz)?|lrc( ltd\.?)?|moon records|enlightenment|jazz lips|giants of jazz|i giganti del jazz|armando curcio editore|unique jazz|bandstand|joker)$/i;
const labelNames = r => (r && r['label-info'] || []).map(l => l.label && l.label.name).filter(Boolean);
const isUnofficial = r => { const n = r && r.firstLabels || []; return n.length > 0 && n.every(x => UNOFFICIAL.test(x)); };
async function pickRelease(rgid) {
  const list = (await ws('release', `release-group=${rgid}&limit=100&inc=media`)).releases;
  const cands = list.filter(r => (r.status || 'Official') === 'Official').sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
  let best = null;
  let first = null;
  for (const c of cands.slice(0, 3)) {
    const r = await ws(`release/${c.id}`, REL_INC);
    if (!best) best = first = r;
    if (performers(r)) { best = r; break; }
  }
  // 日本盤は本国の盤より数日〜数週間早く出ることが多い。いちばん早い盤が日本盤で、その後 1 年以内にほかの国の盤が出ていれば、
  // レーベルはそちら（本国の盤）を使う（例: Medeski Martin & Wood『The Dropper』は日本盤が東芝EMI、本国は Blue Note）。
  // 日本盤が後から出た再発盤のときや、日本盤のレーベルが JP_LICENSEE に当たらないときは、日本盤のレーベルのまま
  const day = d => Date.parse(d.padEnd(10, '-01').slice(0, 10));
  const jpLabel = (best && best['label-info'] || []).map(l => l.label && l.label.name).filter(Boolean);
  if (best && best.country === 'JP' && best.date && cands[0] && cands[0].date === best.date && jpLabel.length && jpLabel.every(n => JP_LICENSEE.test(n))) {
    const t0 = day(best.date);
    const home = cands.find(c => c.country && c.country !== 'JP' && c.date && day(c.date) >= t0 && day(c.date) - t0 < 365 * 864e5);
    if (home) {
      const h = await ws(`release/${home.id}`, REL_INC);
      if ((h['label-info'] || []).some(l => l.label)) best = {...best, 'label-info': h['label-info']};
    }
  }
  // ダンプからの取り込み（tools/mbdump.js）は盤の一覧に演奏者の記載がある盤 1 枚だけを残すので、それが作品の初出より後の盤なら、
  // いちばん早い盤のレーベルは分からない（例: Satchmo Plays King Oliver は 1960 年の Audio Fidelity 盤が見えず 1982 年の I Giganti 盤だけになる）。
  // そのときは非正規盤かどうかを決めない（firstLabels を空にする）
  const onlyDump = list.length === 1 && !list[0].title;
  const fd = (best && best['release-group'] || {})['first-release-date'] || '';
  const later = onlyDump && first && first.date && fd && first.date.slice(0, 4) > fd.slice(0, 4);
  return best && {...best, firstLabels: later ? [] : labelNames(first)};
}

let labelFix = null;
const LABEL_FIX = () => labelFix ||= Object.fromEntries(Object.entries(readJson(path.join(MB, 'labels.json'), {})).filter(([k]) => !k.startsWith('#')).map(([k, v]) => [k, v[0]]));

async function addAlbum(rgid, albums) {
  if (albums.includes(rgid) || notJazz().has(rgid)) return false;
  if (await isClassicalRg(rgid)) { console.log(`  （クラシックなので飛ばしました: ${rgid}）`); return false; }
  const r = await pickRelease(rgid);
  if (!r) { console.log(`  （公式盤が無いので飛ばしました: ${rgid}）`); return false; }
  if (isUnofficial(r)) { console.log(`  （非正規盤のレーベルなので飛ばしました: ${r.title} / ${r.firstLabels.join(', ')}）`); return false; }
  // 演奏者の記載が無い作品も記録はする（保留）。公開するのは、毎月の Discogs の読み込みで共演者が見つかってから（build() を参照）
  albums.push(rgid);
  console.log(`  + ${r['release-group']['first-release-date'] || r.date || '????'} ${r.title}${performers(r) ? '' : '（演奏者の記載なし。Discogs で共演者が見つかれば公開）'}`);
  return true;
}

async function resolveArtist(q) {
  if (/^[0-9a-f-]{36}$/.test(q)) return (await ws(`artist/${q}`, '')).id;
  const hits = (await ws('artist/', `limit=5&query=${encodeURIComponent(`artist:"${q}"`)}`)).artists;
  const a = hits.find(x => norm(x.name) === norm(q) && x.score >= 90) || hits[0];
  if (!a) throw new Error(`アーティストが見つかりません: ${q}`);
  console.log(`${a.name}${a.disambiguation ? ` (${a.disambiguation})` : ''}  https://musicbrainz.org/artist/${a.id}`);
  return a.id;
}

async function addArtist(mbid, max, albums, jazzOnly = false) {
  const rgs = [];
  for (let off = 0; ; off += 100) {
    const d = await ws('release-group', `artist=${mbid}&type=album&limit=100&offset=${off}`);
    rgs.push(...d['release-groups']);
    if (off + 100 >= d['release-group-count']) break;
  }
  const picks = rgs.filter(g => !(g['secondary-types'] || []).some(t => SKIP_TYPES.includes(t)) && g['first-release-date'])
    .sort((a, b) => a['first-release-date'].localeCompare(b['first-release-date']));
  let n = 0;
  for (const g of picks) {
    if (n >= max) break;
    if (jazzOnly && (albums.includes(g.id) || !(await isJazz(g.id)))) continue;
    if (await addAlbum(g.id, albums)) n++;
  }
  return n;
}

// ---- 参加作: 演奏者として記録された録音から、その録音を含むアルバムをたどる ----
// 録音1件ごとに収録アルバムを調べ、取り込んだアルバムの曲は「済み」にして同じアルバムを何度も調べないようにする
const albumGroup = rg => rg && rg['primary-type'] === 'Album' && !(rg['secondary-types'] || []).some(t => SKIP_TYPES.includes(t));
// レーベルの作品（アルバム）を古い順に。years は "1951-1979" のような範囲。
// 他のレーベルの作品の再発（そのレーベルから出たのが初出より2年以上あと）は除く
async function labelAlbums(mbid, years = '') {
  const [from, to] = years ? years.split('-').map(Number) : [0, 0];
  const rgs = new Map();
  for (let off = 0; ; off += 100) {
    const d = await ws('release', `label=${mbid}&inc=release-groups&status=official&limit=100&offset=${off}`);
    for (const r of d.releases) {
      const g = r['release-group'];
      if (!g || g['primary-type'] !== 'Album' || (g['secondary-types'] || []).some(t => SKIP_TYPES.includes(t))) continue;
      const fd = g['first-release-date'] || '', y = +fd.slice(0, 4), ry = +(r.date || '').slice(0, 4);
      if (!y || (from && y < from) || (to && y > to) || !ry || ry > y + 1) continue;
      rgs.set(g.id, fd);
    }
    if (off + 100 >= d['release-count']) break;
  }
  return [...rgs].sort((a, b) => a[1].localeCompare(b[1])).map(x => x[0]);
}
// ジャズ以外も多いレーベル（ブルースやフォークなど）・参加作・自動で選んだ人用: 作品か、その名義の人にジャズ系の
// ジャンル・タグ（jazz・bop・swing・big band など。jazz rock・jazz pop などは数えない）が付いているものだけ取る
const jazzArtist = new Map();
const JAZZ_TAG = /jazz|bop|swing|big band|dixieland|third stream|fusion/i;
const hasJazz = x => [...(x.genres || []), ...(x.tags || [])].some(g => JAZZ_TAG.test(g.name) && !/rock|pop/i.test(g.name));
async function isJazz(rgid) {
  const g = await ws(`release-group/${rgid}`, 'inc=genres+tags+artist-credits');
  if (hasJazz(g)) return true;
  for (const c of (g['artist-credit'] || []).slice(0, 2)) {
    const id = c.artist && c.artist.id;
    if (!id) continue;
    if (!jazzArtist.has(id)) jazzArtist.set(id, hasJazz(await ws(`artist/${id}`, 'inc=genres+tags')));
    if (jazzArtist.get(id)) return true;
  }
  return false;
}
// クラシック・映画音楽の作品は取らない（ジャズの人が弾いたバッハなども。名義の人がサイトにいても）
// - ジャンルの票: クラシック・映画音楽の票がジャズの票以上（chamber jazz・orchestral jazz などはジャズに数える）
// - ジャズの票が無いとき: 題名がクラシックの曲名らしい、または名義の先頭がクラシックの人（Johann Sebastian Bach など）
const CLASSICAL = /classical|baroque|romantic|opera|symphon|orchestral|chamber music|choral|concerto|sonata|lieder|art song|renaissance|medieval|minimalis|serialis|impressionis|requiem|cantata|oratorio|early music|string quartet|film score|soundtrack/i;
const JAZZ_VOTE = /jazz|bop|swing|big band|dixieland|ragtime|boogie|third stream|fusion/i;
const isClassical = g => {
  const vs = (g.genres || []).length ? g.genres : (g.tags || []);
  const sum = f => vs.filter(f).reduce((n, x) => n + (x.count || 1), 0);
  const cl = sum(x => CLASSICAL.test(x.name) && !/jazz/i.test(x.name)), jz = sum(x => JAZZ_VOTE.test(x.name) && !/rock|pop/i.test(x.name));
  return cl > 0 && cl >= jz && !/jazz|swing/i.test(g.title || '');
};
const CLASSICAL_TITLE = /symphon|sinfoni|concert[oi]|konzert|sonat[ae]|\bop(us|\.)\s*\d|\bBWV\b|\bK\.?V?\s?\d{2,3}\b|cantat|kantate|oratori|requiem|\bmass in\b|\bmesse\b|\bmotet|partit|well-tempered|wohltemperiert|goldberg|string quartet|streichquartett|organ (works|music)|orgelwerk/i;
const classicalArtist = new Map();
async function isClassicalRg(rgid) {
  const g = await ws(`release-group/${rgid}`, 'inc=genres+tags+artist-credits');
  if (isClassical(g)) return true;
  if (hasJazz(g) || /jazz|swing/i.test(g.title || '')) return false;
  if (CLASSICAL_TITLE.test(g.title || '')) return true;
  const c = (g['artist-credit'] || [])[0], id = c && c.artist && c.artist.id;
  if (!id) return false;
  if (!classicalArtist.has(id)) {
    const a = await ws(`artist/${id}`, 'inc=genres+tags');
    classicalArtist.set(id, !hasJazz(a) && isClassical({...a, title: ''}));
  }
  return classicalArtist.get(id);
}
async function addLabel(mbid, max, albums, years, jazzOnly = false) {
  let n = 0, done = true;
  for (const rg of await labelAlbums(mbid, years)) {
    if (n >= max) { done = false; break; }
    if (albums.includes(rg)) continue;
    if (jazzOnly && !(await isJazz(rg))) continue;
    if (await addAlbum(rg, albums)) n++;
  }
  return {n, done};
}
async function addSideman(mbid, max, albums) {
  const a = await ws(`artist/${mbid}`, 'inc=recording-rels+release-rels');
  const mine = (a.relations || []).filter(r => roleOf({...r, 'target-type': 'artist'}).length && r.direction === 'forward');
  const rgSeen = new Set(albums);
  // アルバム単位の記録（release-rels）は直接たどれる
  const relIds = mine.filter(r => r.release).map(r => r.release.id);
  // 録音単位の記録は日付の古い順（日付不明は後ろ）
  const recs = [...new Map(mine.filter(r => r.recording).map(r => [r.recording.id, r])).values()]
    .sort((x, y) => (x.begin || '9999').localeCompare(y.begin || '9999'));
  const done = new Set(), swept = new Set();
  let n = 0, tries = 0;
  const tryRg = async rg => {
    if (!albumGroup(rg) || rgSeen.has(rg.id)) return;
    rgSeen.add(rg.id);
    // ジャズの演奏家が参加したポップス・アニメ音楽などは取らない
    if (!(await isJazz(rg.id))) return;
    if (await addAlbum(rg.id, albums)) n++;
  };
  for (const id of relIds) {
    if (n >= max) break;
    const r = await ws(`release/${id}`, 'inc=release-groups');
    await tryRg(r['release-group']);
  }
  for (const rel of recs) {
    if (n >= max || tries >= max * 4) break;
    if (done.has(rel.recording.id)) continue;
    tries++;
    const rec = await ws(`recording/${rel.recording.id}`, 'inc=releases+release-groups');
    const rgs = (rec.releases || []).filter(r => (r.status || 'Official') === 'Official').map(r => r['release-group']).filter(albumGroup)
      .sort((x, y) => (x['first-release-date'] || '9999').localeCompare(y['first-release-date'] || '9999'));
    const rg = rgs.find(g => !rgSeen.has(g.id));
    if (!rg) {
      // 収録アルバムがどれもサイトに載っている（または調べ済み）: その最初のアルバムの曲をまとめて済みにする。
      // こうしないと、同じアルバムの残りの曲ごとに録音を 1 回ずつ問い合わせることになる（アルバムの曲の一覧は取り込み時の応答が残っている）
      const own = rgs.find(g => !swept.has(g.id));
      if (own) {
        swept.add(own.id);
        const rel2 = await pickRelease(own.id).catch(() => null);
        for (const m of rel2?.media || []) for (const t of m.tracks || []) done.add(t.recording.id);
      }
      continue;
    }
    const before = albums.length;
    await tryRg(rg);
    // 取り込んだ（または調べた）アルバムの曲は済みにする
    if (albums.length > before || rgSeen.has(rg.id)) {
      swept.add(rg.id);
      const rel2 = await pickRelease(rg.id).catch(() => null);
      for (const m of rel2?.media || []) for (const t of m.tracks || []) done.add(t.recording.id);
    }
  }
  return n;
}

// 名前がラテン文字でない人（例: 日野皓正）は、並べ替え用の名前（Hino, Terumasa）から英語表記を作る
const latinName = a => /[a-z]/i.test(a.name) || !/[a-z]/i.test(a['sort-name'] || '') ? a.name : a['sort-name'].split(/,\s*/).reverse().join(' ');

// 今の data.mb.js の中身。盤や人の情報が取れなかったときに、前回の内容をそのまま使うため
function prevData() {
  const DB = {musicians: {}, groups: {}, wiki: {}, records: [], tracks: {}};
  if (fs.existsSync(OUT)) new Function('window', fs.readFileSync(OUT, 'utf8'))({DB});
  return DB;
}

// ---- data.mb.js の生成（キャッシュだけを使う）----
let lastMissingFlags = [];
async function build() {
  global.window = globalThis;
  for (const f of ['data.js', 'tracks.js']) delete require.cache[require.resolve(path.join(ROOT, f))];
  require(path.join(ROOT, 'data.js')); require(path.join(ROOT, 'tracks.js'));
  const D = window.DB;
  const nj = notJazz();
  const all = readJson(ALBUMS, []), albums = all.filter(id => !nj.has(id));
  if (albums.length < all.length) writeJson(ALBUMS, albums); // mb/notjazz.json に足した作品を一覧からも消す
  const ids = readJson(IDS, {artists: {}, groups: {}, albums: {}});
  const SAME = readJson(path.join(MB, 'same.json'), {});
  // Discogs の毎月のダンプから集めた共演者（tools/discogs.js が mb/discogs.json の albums[作品 ID].p に書く）。
  // MusicBrainz に演奏者の記載が無い作品（保留）だけに使う
  const DG = (readJson(path.join(MB, 'discogs.json'), {}).albums) || {};
  // 手で入れた共演者（mb/credits.json。手元の CD・レコードのジャケットなどから）。Discogs より優先する
  // 形: 作品 ID → {src: 出典, p: [[名前, "担当|担当"], ...]}（担当は Discogs と同じ書き方。例: "saxophone[soprano]|flute[alto]"）
  const HAND = readJson(path.join(MB, 'credits.json'), {});
  const crewOf = rid => HAND[rid] && HAND[rid].p && HAND[rid].p.length ? HAND[rid].p.map(([n, r]) => [0, n, r])
    : DG[rid] && DG[rid].p && DG[rid].p.length ? DG[rid].p : null;
  // MusicBrainz に演奏者の記載が無い作品: 作品 ID → [[リーダー名...], タイトル, 年, 公開したら 1]（mb/nocredit.json）。
  // tools/discogs.js はここにある作品（公開済みも含む。毎月作り直すため）の共演者を Discogs から集める
  const pending = {};
  const prev = prevData(), prevRec = new Map(prev.records.map(r => [r[0], r])), prevPending = readJson(path.join(MB, 'nocredit.json'), {});
  let kept = 0, waiting = 0; // 盤の情報が取れず、前回のまま出した作品・次回に回した作品の数
  const deferred = []; // Discogs の共演者で公開する作品（ミュージシャンの名前がそろってから最後に処理）
  const flagOk = c => fs.existsSync(path.join(ROOT, 'flags', c.toLowerCase() + '.svg'));
  const handByName = {};
  for (const [id, [name]] of Object.entries(D.musicians)) handByName[norm(name)] = id;
  const handLabels = {};
  for (const h of D.records) handLabels[norm(h[3])] ||= h[3];
  const handGroupByName = {};
  for (const [id, [name]] of Object.entries(D.groups || {})) handGroupByName[norm(name)] = id;
  // Discogs にだけいた人（id → 名前）。あとで MusicBrainz から同じ名前の人が来たら同じ id にする
  ids.dgPeople ||= {};
  const dgByName = new Map(Object.entries(ids.dgPeople).map(([id, n]) => [norm(n), id]));
  const usedIds = new Set([...Object.keys(D.musicians), ...Object.keys(D.groups || {}), ...Object.values(ids.artists), ...Object.values(ids.groups), ...Object.keys(ids.dgPeople)]);
  const usedRids = new Set([...D.records.map(r => r[0]), ...Object.values(ids.albums)]);
  const fresh = (base, used) => { base = base || 'x'; let s = base, i = 2; while (used.has(s)) s = `${base}-${i++}`; used.add(s); return s; };

  const out = {musicians: {}, groups: {}, wiki: {}, records: [], tracks: {}};
  const info = {}; // artist mbid -> {name, type, country}
  const roles = {}; // musician id -> Map(inst -> 件数)
  const missingFlags = new Set();

  const artistId = (a, type) => {
    if (type === 'Group' || type === 'Orchestra' || type === 'Choir') {
      if (!ids.groups[a.id]) ids.groups[a.id] = handGroupByName[norm(a.name)] || handGroupByName[norm(latinName(a))] || fresh(slugify(latinName(a)) || 'mb-' + a.id.slice(0, 8), usedIds);
      return ids.groups[a.id];
    }
    if (SAME[a.id]) ids.artists[a.id] = SAME[a.id]; // 名前の表記が違う同一人物（mb/same.json で手入力の人に寄せる）
    if (!ids.artists[a.id]) ids.artists[a.id] = handByName[norm(a.name)] || handByName[norm(latinName(a))] || dgByName.get(norm(a.name)) || dgByName.get(norm(latinName(a))) || fresh(slugify(latinName(a)) || 'mb-' + a.id.slice(0, 8), usedIds);
    return ids.artists[a.id];
  };

  // 参加者の情報（国籍・Wikipedia）を集めるため、artist の詳細はここで取得（キャッシュ済みなら通信なし）
  // 盤の情報が取れない作品（混雑・時間切れなど）があっても全体を止めない。前回公開した作品は前回の内容のまま出し、
  // まだ公開していない作品は mb/albums.json に残して次回また取りにいく
  const keepPrev = (rgid, why) => {
    const rid = ids.albums[rgid], old = prevRec.get(rid);
    if (kept + waiting < 10) console.log(`  （${why}。${old ? `前回の内容のまま出します: ${old[1]}` : `次回に回します: ${rgid}`}）`);
    if (prevPending[rid]) pending[rid] = prevPending[rid];
    if (!old) { waiting++; return; }
    kept++;
    const lead = old[4].split(','), ppl = old[5].split(';').filter(Boolean).map(x => { const i = x.indexOf(':'); return [x.slice(0, i), x.slice(i + 1).split(', ').filter(Boolean)]; });
    for (const gid of lead) {
      if (!prev.groups[gid] || D.groups && D.groups[gid]) continue;
      const g = out.groups[gid] ||= {name: prev.groups[gid][0], mem: new Map()};
      const here = new Set(ppl.map(x => x[0]));
      for (const x of prev.groups[gid][1].split(';').filter(Boolean)) { const [pid, k] = x.split(':'); if (here.has(pid) && !g.mem.has(pid)) g.mem.set(pid, k); }
    }
    for (const [id, ks] of ppl) { const t = roles[id] ||= new Map(); for (const k of ks) t.set(k, (t.get(k) || 0) + 1); }
    out.records.push(old);
    out.tracks[rid] = prev.tracks[rid] || [];
  };
  for (const rgid of albums) {
    let r, why = '公式盤が見つかりません';
    try { r = await pickRelease(rgid); } catch (e) { why = e.message; }
    if (!r) { keepPrev(rgid, why); continue; }
    const rg = r['release-group'];
    const year = +(rg['first-release-date'] || r.date || '0').slice(0, 4);
    const title = clean(rg.title);
    // レーベル: 手入力にあるレーベル名（表記もそちらに合わせる）> レーベルコードのあるもの > 最初のもの
    const labs = (r['label-info'] || []).map(l => l.label).filter(Boolean);
    const known = labs.map(l => handLabels[norm(l.name)]).find(Boolean);
    // mb/labels.json（手で直したレーベル。MusicBrainz の盤の情報では正しく選べない作品用）が最優先
    const fix = LABEL_FIX()[rgid];
    if (!fix && isUnofficial(r)) continue; // 非正規盤のレーベルの作品は公開しない（UNOFFICIAL。前に取り込んだ作品もここで外れる）
    const label = clean(fix ? handLabels[norm(fix)] || fix : known || (labs.find(l => l['label-code']) || labs[0] || {name: ''}).name);

    // 手入力の作品と同じなら、手入力を優先して飛ばす（id の対応だけ記録）
    const hand = D.records.find(h => norm(h[1]) === norm(title) && Math.abs(h[2] - year) <= 1);
    if (hand) { ids.albums[rgid] = hand[0]; continue; }
    const rid = ids.albums[rgid] ||= fresh(slugify(title) || 'mb-' + rgid.slice(0, 8), usedRids);

    // 参加者: 作品全体の関係 + 各曲の関係。担当は登場回数の多い順
    const ppl = new Map(); // id -> Map(inst -> 件数)
    const rels = [...(r.relations || []), ...r.media.flatMap(m => (m.tracks || []).flatMap(t => t.recording.relations || []))];
    for (const rel of rels) {
      const ks = roleOf(rel);
      if (!ks.length) continue;
      const a = rel.artist;
      info[a.id] ||= {name: a.name, type: a.type, latin: latinName(a)};
      const id = artistId(a, a.type);
      if (ids.groups[a.id] === id) continue; // グループ名義の演奏クレジットは参加者に入れない
      const m = ppl.get(id) || new Map();
      for (const k of ks) m.set(k, (m.get(k) || 0) + 1);
      ppl.set(id, m);
    }
    // リーダー: クレジットのアーティスト（"Various Artists" などは除く）
    const lead = [];
    for (const c of r['artist-credit'] || []) {
      const a = c.artist;
      if (a.id === '89ad4ac3-39f7-470e-963a-56509c546377') continue;
      info[a.id] ||= {name: a.name, type: a.type, latin: latinName(a)};
      lead.push(artistId(a, a.type));
    }
    if (!lead.length) { console.log(`  （名義が無いので出力しません: ${title}）`); continue; }
    if (!ppl.size) {
      const credits = (r['artist-credit'] || []).filter(c => c.artist.id !== '89ad4ac3-39f7-470e-963a-56509c546377');
      pending[rid] = [[...new Set(credits.flatMap(c => [c.artist.name, latinName(c.artist), c.name]))], title, year];
      if (crewOf(rid)) deferred.push({r, rid, title, year, label, lead});
      continue;
    }

    // グループ名義なら、この作品の参加者をメンバーとして登録（手入力のグループはそのまま）
    for (const c of r['artist-credit'] || []) {
      const gid = ids.groups[c.artist.id];
      if (!gid || D.groups && D.groups[gid]) continue;
      const g = out.groups[gid] ||= {name: clean(c.artist.name), mem: new Map()};
      for (const [pid, m] of ppl) if (!g.mem.has(pid)) g.mem.set(pid, [...m.keys()][0]);
    }
    for (const [id, m] of ppl) { const t = roles[id] ||= new Map(); for (const [k, n] of m) t.set(k, (t.get(k) || 0) + n); }
    const pstr = [...ppl].map(([id, m]) => `${id}:${order(m).join(', ')}`).join(';');
    out.records.push([rid, title, year, label, lead.join(','), pstr]);
    out.tracks[rid] = r.media.flatMap(m => (m.tracks || []).map(t => {
      const note = t.recording.disambiguation;
      return [clean(t.title), Math.round((t.length || t.recording.length || 0) / 1000), ...(note ? [clean(note)] : [])];
    }));
  }

  if (kept + waiting) console.log(`盤の情報が取れなかった作品: 前回の内容のまま ${kept}、次回に回す ${waiting}`);

  // Discogs の共演者で公開する作品。名前でこのサイトの人につなぐ（Discogs の ID ごとに mb/ids.json の discogs に記録して次回も同じ人に）
  ids.discogs ||= {};
  const byName = new Map();
  const nameIn = (n, id) => { const k = norm(n || ''); if (k && !byName.has(k)) byName.set(k, id); };
  for (const [id, [n, , , nat]] of Object.entries(D.musicians)) { nameIn(n, id); nameIn(nat, id); }
  for (const [mbid, id] of Object.entries(ids.artists)) if (info[mbid]) { nameIn(info[mbid].name, id); nameIn(info[mbid].latin, id); }
  for (const [id, n] of Object.entries(ids.dgPeople)) nameIn(n, id);
  const groupIds = new Set([...Object.keys(D.groups || {}), ...Object.values(ids.groups)]);
  const dgNew = {};
  let dgDone = 0;
  for (const {r, rid, title, year, label, lead} of deferred) {
    const ppl = new Map();
    for (let [dg, name, roleStr] of crewOf(rid)) {
      const ks = [...new Set(String(roleStr).split('|').flatMap(dgRole).filter(Boolean))];
      if (!ks.length) continue;
      name = String(name).replace(/\s+\(\d+\)$/, ''); // Discogs の同名の区別 "(2)" は取る
      // dg が 0 のものは手で入れた人（Discogs の ID が無いので名前だけでつなぐ）
      let id = (dg && ids.discogs[dg]) || byName.get(norm(name));
      if (!id) { id = fresh(slugify(name) || 'dg-' + dg, usedIds); dgNew[id] = name; ids.dgPeople[id] = name; nameIn(name, id); }
      if (dg) ids.discogs[dg] = id;
      if (groupIds.has(id)) continue;
      const m = ppl.get(id) || new Map();
      for (const k of ks) m.set(k, (m.get(k) || 0) + 1);
      ppl.set(id, m);
    }
    if (!ppl.size) continue;
    pending[rid][3] = 1;
    for (const c of r['artist-credit'] || []) {
      const gid = ids.groups[c.artist.id];
      if (!gid || D.groups && D.groups[gid]) continue;
      const g = out.groups[gid] ||= {name: clean(c.artist.name), mem: new Map()};
      for (const [pid, m] of ppl) if (!g.mem.has(pid) && !lead.includes(pid)) g.mem.set(pid, [...m.keys()][0]); // 名義の人（Gary Bartz & Maisha の Gary Bartz など）はメンバーにしない
    }
    for (const [id, m] of ppl) { const t = roles[id] ||= new Map(); for (const [k, n] of m) t.set(k, (t.get(k) || 0) + n); }
    dgDone++;
    out.records.push([rid, title, year, label, lead.join(','), [...ppl].map(([id, m]) => `${id}:${order(m).join(', ')}`).join(';')]);
    out.tracks[rid] = r.media.flatMap(m => (m.tracks || []).map(t => {
      const note = t.recording.disambiguation;
      return [clean(t.title), Math.round((t.length || t.recording.length || 0) / 1000), ...(note ? [clean(note)] : [])];
    }));
  }
  if (deferred.length) console.log(`Discogs の共演者で公開した作品 ${dgDone}、Discogs にだけいる人 ${Object.keys(dgNew).length}`);
  writeJson(path.join(MB, 'nocredit.json'), Object.fromEntries(Object.keys(pending).sort().map(k => [k, pending[k]])));
  console.log(`保留（演奏者の記載が無く、Discogs でもまだ見つからない作品）: ${Object.values(pending).filter(x => !x[3]).length}（mb/nocredit.json）`);

  // ミュージシャン（手入力にいない人だけ）: 国籍と Wikipedia 記事名を MusicBrainz / Wikidata から
  const newPeople = Object.entries(ids.artists).filter(([, id]) => !D.musicians[id] && roles[id]);
  const wikidata = {};
  // 混雑などで取れない人がいても全体を止めない（取り込み済みの情報で名前だけ出し、次回また取りにいく）
  const fallback = mbid => {
    const old = prev.musicians[ids.artists[mbid]], name = info[mbid]?.name || old?.[0];
    return {name: name || mbid, 'sort-name': name || '', country: info[mbid]?.country || old?.[2] || '', relations: [], failed: true};
  };
  let keptPeople = 0;
  for (const [mbid, id] of newPeople) {
    let a;
    try { a = await ws(`artist/${mbid}`, 'inc=url-rels'); } catch (e) {
      // 前に載せた人なら、国籍・Wikipedia は前回のまま（担当だけ今回の集計にする）
      const old = prev.musicians[id];
      if (old) {
        keptPeople++;
        out.musicians[id] = [old[0], order(roles[id]).slice(0, 3).join(', '), ...old.slice(2)];
        if (id in prev.wiki) out.wiki[id] = prev.wiki[id];
        continue;
      }
      console.log(`  （${e.message}。名前だけで続けます）`); a = fallback(mbid);
    }
    const cc = a.country && a.country !== 'XW' && a.country !== 'XE' ? a.country : '';
    if (cc && !flagOk(cc)) missingFlags.add(cc);
    const inst = order(roles[id]).slice(0, 3).join(', ');
    // 英字の無い名前（日本語など）は、並べ替え用の英字表記を英語名にして、元の表記を母語での表記に回す
    const latin = /[a-z]/i.test(a.name) || !/[a-z]/i.test(a['sort-name']) ? null : a['sort-name'].split(/,\s*/).reverse().join(' ');
    out.musicians[id] = [clean(latin || a.name), inst, cc && flagOk(cc) ? cc : '', ...(latin ? [a.name] : [])];
    const wp = (a.relations || []).find(x => x.type === 'wikipedia' && /\/\/en\.wikipedia\.org\/wiki\//.test(x.url.resource));
    const wd = (a.relations || []).find(x => x.type === 'wikidata');
    if (wp) { const t = decodeURIComponent(wp.url.resource.split('/wiki/')[1]).replace(/_/g, ' '); if (t !== a.name) out.wiki[id] = t; }
    else if (wd) wikidata[wd.url.resource.split('/').pop()] = id;
    else out.wiki[id] = ''; // a.failed のときも同じ // 記事が見つからない人はリンクを出さない（同名の別人へのリンクを避ける）
  }
  if (keptPeople) console.log(`人の情報が取れず、前回の内容のまま出した人: ${keptPeople}`);
  const qids = Object.keys(wikidata);
  for (let i = 0; i < qids.length; i += 50) {
    const chunk = qids.slice(i, i + 50);
    let d = {};
    try { d = await get(`https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=sitelinks&sitefilter=enwiki&ids=${chunk.join('|')}`); } catch (e) { console.log(`  （${e.message}）`); }
    for (const q of chunk) {
      const id = wikidata[q], t = d.entities?.[q]?.sitelinks?.enwiki?.title;
      if (!t) out.wiki[id] = ''; else if (t !== out.musicians[id][0]) out.wiki[id] = t;
    }
  }
  // Discogs にだけいる人（国籍・Wikipedia は分からないので空）
  for (const [id, name] of Object.entries(ids.dgPeople)) if (!D.musicians[id] && !out.musicians[id] && roles[id]) { out.musicians[id] = [clean(name), order(roles[id]).slice(0, 3).join(', '), '']; out.wiki[id] = ''; }
  // 手入力のミュージシャン・グループに無い人が残っていないか（担当の無いリーダーなど）
  for (const [, , , , leads] of out.records) for (const id of leads.split(',')) {
    if (D.musicians[id] || out.musicians[id] || D.groups?.[id] || out.groups[id]) continue;
    const [mbid] = Object.entries(ids.artists).find(([, v]) => v === id) || [];
    const a = mbid && await ws(`artist/${mbid}`, '').catch(() => fallback(mbid));
    out.musicians[id] = [a ? clean(latinName(a)) : id, roles[id] ? order(roles[id]).slice(0, 3).join(', ') : '', a && a.country && flagOk(a.country) ? a.country : '', ...(a && latinName(a) !== a.name ? [a.name] : [])];
  }

  writeJson(IDS, ids);
  // 手入力の人と姓が同じ新しい人（同一人物の表記ゆれかもしれない）。同じ人なら mb/ids.json の artists で
  // その MBID の値を手入力の id に書き換えて build し直す
  const sur = n => n.toLowerCase().replace(/,? (iii|ii|jr\.?|sr\.?)$/, '').split(' ').pop();
  const first = n => norm(n.split(' ')[0]).slice(0, 3);
  for (const [id, [n]] of Object.entries(out.musicians)) for (const [hid, [hn]] of Object.entries(D.musicians))
    if (sur(n) === sur(hn) && first(n) === first(hn)) console.log(`同じ人かも: ${n}（${id}） / 手入力の ${hn}（${hid}）`);
  const groups = Object.fromEntries(Object.entries(out.groups).map(([id, g]) => [id, [g.name, [...g.mem].map(([pid, k]) => `${pid}:${k}:`).join(';')]]));
  const js = `// MusicBrainz（https://musicbrainz.org, CC0）から取り込んだデータ。手で編集しない: node tools/mbimport.js build で作り直す
// 形は data.js / tracks.js と同じ。手入力のデータに追加する（同じ id は手入力が優先）
(function (D) {
  const add = (to, from) => { for (const [k, v] of Object.entries(from)) if (!(k in to)) to[k] = v; };
  add(D.musicians, ${JSON.stringify(out.musicians, null, 1)});
  add(D.groups ||= {}, ${JSON.stringify(groups, null, 1)});
  add(D.wiki ||= {}, ${JSON.stringify(out.wiki, null, 1)});
  const have = new Set(D.records.map(r => r[0]));
  for (const r of ${JSON.stringify(out.records, null, 1)}) if (!have.has(r[0])) D.records.push(r);
  add(D.tracks ||= {}, ${JSON.stringify(out.tracks)});
  // 共演者を Discogs のクレジットから補った作品（作品ページに出典を出す）
  D.dgCrew = (D.dgCrew || []).concat(${JSON.stringify(Object.keys(pending).filter(k => pending[k][3]))});
})(window.DB);
`;
  fs.writeFileSync(OUT, js);
  console.log(`data.mb.js: 作品 ${out.records.length}、ミュージシャン ${Object.keys(out.musicians).length}、グループ ${Object.keys(groups).length}`);
  lastMissingFlags = [...missingFlags];
  if (missingFlags.size) console.log(`国旗が無いので国籍を空にした国: ${[...missingFlags].join(', ')}（flags/ に flag-icons の SVG を足して build し直すと入ります）`);
}

// 登場回数が min 回以上で、リーダー作が maxlead 作未満の人（登場の多い順）
function candidates(min, maxlead) {
  const ids = readJson(IDS, {artists: {}});
  global.window = globalThis;
  require(path.join(ROOT, 'data.js')); require(path.join(ROOT, 'tracks.js'));
  if (fs.existsSync(OUT)) require(OUT);
  const count = new Map(), leadN = new Map();
  for (const r of window.DB.records) {
    for (const p of [...r[4].split(','), ...r[5].split(';').map(x => x.split(':')[0])]) count.set(p, (count.get(p) || 0) + 1);
    for (const p of r[4].split(',')) leadN.set(p, (leadN.get(p) || 0) + 1);
  }
  const byId = Object.fromEntries(Object.entries(ids.artists).map(([m, id]) => [id, m]));
  return [...count].filter(([id, c]) => c >= min && byId[id] && (leadN.get(id) || 0) < maxlead).sort((a, b) => b[1] - a[1])
    .map(([id]) => ({mbid: byId[id], name: window.DB.musicians[id]?.[0] || id}));
}

// tools/mbdump.js（ダンプからの取り込み）と同じ判定・置き場所を使うため
module.exports = {pickRelease, isUnofficial, roleOf, cacheFile, REL_INC, SKIP_TYPES, MB, CACHE, ALBUMS, IDS, NOTJAZZ, isClassical, isClassicalRg, CLASSICAL_TITLE};

// ---- 入口 ----
if (require.main === module) (async () => {
  const [cmd, arg] = process.argv.slice(2);
  const opt = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? +process.argv[i + 1] : d; };
  const albums = readJson(ALBUMS, []);
  const save = () => writeJson(ALBUMS, albums);
  if (cmd === 'artist' && arg) {
    const id = await resolveArtist(arg);
    const n = await addArtist(id, opt('max', 20), albums); save();
    console.log(`${n} 作を追加`);
  } else if (cmd === 'sideman' && arg) {
    const id = await resolveArtist(arg);
    const n = await addSideman(id, opt('max', 10), albums); save();
    console.log(`${n} 作を追加（参加作）`);
  } else if (cmd === 'list' && arg) {
    // 1行1人（MBID か名前。タブの後ろは注記）。--sideman で参加作、無ければリーダー作
    const lines = fs.readFileSync(arg, 'utf8').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('#'));
    for (const [i, line] of lines.entries()) {
      const [q, note = ''] = line.split('\t');
      console.log(`=== [${i + 1}/${lines.length}] ${note}`);
      try {
        const id = await resolveArtist(q);
        const n = process.argv.includes('--sideman') ? await addSideman(id, opt('max', 10), albums) : await addArtist(id, opt('max', 15), albums);
        save(); console.log(`${n} 作を追加`);
      } catch (e) { console.log(`  （飛ばしました: ${e.message}）`); }
    }
  } else if (cmd === 'more') {
    // 登場回数が --min 回以上の人（多い順に --limit 人）のリーダー作を、さらに最大 --max 作ずつ足す
    const todo = candidates(opt('min', 3), opt('maxlead', 10)).slice(0, opt('limit', 50));
    console.log(`対象 ${todo.length} 人`);
    for (const [i, {mbid, name}] of todo.entries()) {
      console.log(`=== [${i + 1}/${todo.length}] ${name}`);
      try { await addArtist(mbid, opt('max', 10), albums); save(); } catch (e) { console.log(`  （飛ばしました: ${e.message}）`); }
    }
  } else if (cmd === 'daily') {
    // mb/queue.txt の先頭から、合計 --albums 作になるまで取り込む。1行1件:
    //   MBID か名前<TAB>注記                 その人のリーダー作（最大10作）
    //   sideman MBID か名前<TAB>注記         その人の参加作（最大10作）
    //     人の行は 3 列目に all（全部）か数を書くと、10 作より多く取る
    //   label レーベルMBID<TAB>注記<TAB>年の範囲  そのレーベルの作品を古い順に（全部取り込むまで毎日続ける）
    //     4 列目に jazz と書くと、ジャズの作品だけ取る（ブルースやフォークも多いレーベル用）
    // キューが尽きたら、登場の多い人（リーダー作が10作未満で、まだ daily で扱っていない人）を自動で選ぶ。
    // 扱った人は mb/done.json に記録し、二度選ばない
    const QUEUE = path.join(MB, 'queue.txt'), DONE = path.join(MB, 'done.json');
    const done = readJson(DONE, []), doneSet = new Set(done);
    const budget = opt('albums', 60);
    const qLines = fs.existsSync(QUEUE) ? fs.readFileSync(QUEUE, 'utf8').split('\n') : [];
    const todo = [];
    for (const [i, l] of qLines.entries()) {
      if (!l.trim() || l.startsWith('#')) continue;
      const kind = (l.match(/^(sideman|label)\s+/) || [, 'artist'])[1], [q, note = '', years = '', flag = ''] = l.replace(/^(sideman|label)\s+/, '').split('\t');
      todo.push({q: q.trim(), name: note || q, kind, years: years.trim(), jazz: flag.trim() === 'jazz', line: i});
    }
    // 自動で選んだ人は、新しい作品が無ければ（取り込み済みなど）飛ばして次の人へ
    for (const c of candidates(3, 10)) if (!doneSet.has(c.mbid)) todo.push({q: c.mbid, name: c.name, kind: 'artist', auto: true});
    const finished = new Set();
    let added = 0;
    // 毎回の内訳（取り込み・公開・保留・通信の回数）を出すため、始める前の保留の数を覚えておく
    const held = () => Object.values(readJson(path.join(MB, 'nocredit.json'), {})).filter(x => !x[3]).length;
    const heldBefore = held();
    for (const t of todo) {
      if (added >= budget) break;
      console.log(`=== ${t.name}${t.kind === 'sideman' ? '（参加作）' : t.kind === 'label' ? '（レーベル）' : ''}  [${added}/${budget} 作]`);
      try {
        if (t.kind === 'label') {
          const r = await addLabel(t.q, budget - added, albums, t.years, t.jazz);
          save(); console.log(`${r.n} 作を追加${r.done ? '（このレーベルは全部取り込み済み）' : ''}`);
          added += r.n;
          if (!r.done) continue; // 残りは次回
        } else {
          const id = await resolveArtist(t.q);
          // 3 列目に all か数を書くと、その数まで（all は全部）。1 回の上限を超える分は次回に続ける
          const lim = t.years === 'all' ? Infinity : (+t.years || opt('max', 10)), cap = Math.min(lim, budget - added);
          // 自動で選んだ人（キューに無い人）は、ジャズの作品だけ取る
          const n = t.kind === 'sideman' ? await addSideman(id, cap, albums) : await addArtist(id, cap, albums, !!t.auto);
          save(); console.log(`${n} 作を追加`);
          added += n;
          if (lim > cap && n >= cap) continue; // 残りは次回
          done.push(id);
        }
      } catch (e) {
        if (e.timeup) { save(); console.log(`  ${e.message}`); break; }
        console.log(`  （飛ばしました: ${e.message}）`);
      }
      if (t.line !== undefined) finished.add(t.line);
    }
    writeJson(DONE, done);
    if (finished.size) fs.writeFileSync(QUEUE, qLines.filter((_, i) => !finished.has(i)).join('\n'));
    // 仕上げ（新しく出てきた人の国・Wikipedia など）にも通信が要る。取り込みが時間いっぱいまで進んでも止まらないよう、ここから 30 分を別に取る
    if (DEADLINE) DEADLINE = Date.now() + 30 * 60000;
    await build();
    // 国旗の無い国は flag-icons から取ってきて作り直す（取れない国はそのまま）
    const miss = lastMissingFlags.filter(c => !fs.existsSync(path.join(ROOT, 'flags', c.toLowerCase() + '.svg')));
    let got = 0;
    for (const c of miss) {
      const res = await fetch(`https://raw.githubusercontent.com/lipis/flag-icons/main/flags/4x3/${c.toLowerCase()}.svg`).catch(() => null);
      if (res && res.ok) { fs.writeFileSync(path.join(ROOT, 'flags', c.toLowerCase() + '.svg'), await res.text()); got++; }
    }
    if (got) await build();
    // 毎回の内訳。保留は「演奏者の記載が無く、Discogs でもまだ見つからない作品」の増えた数
    // （Discogs で見つかって公開に回った分は差し引かれる）。公開はそのぶん取り込みより少ない
    const heldNew = held() - heldBefore, requests = netCount;
    console.log(`今回の内訳: 取り込み ${added} 作・保留 ${heldNew} 作・通信 ${requests} 回`);
    // GitHub Actions では次の処理に渡す（取り込んだ作品数が多ければすぐ次の回を始める。内訳はコミットの本文に書く）
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `added=${added}\nsummary=取り込み ${added} 作・保留 ${heldNew} 作・通信 ${requests} 回\n`);
    return;
  } else if (cmd === 'label' && arg) {
    const {n, done} = await addLabel(arg, opt('max', 50), albums, process.argv[4] && !process.argv[4].startsWith('--') ? process.argv[4] : ''); save();
    console.log(`${n} 作を追加${done ? '（このレーベルは全部取り込み済み）' : ''}`);
  } else if (cmd === 'album' && arg) {
    await addAlbum(arg, albums); save();
  } else if (cmd === 'expand') {
    // 参加者のうち、まだリーダー作が無い人（登場回数の多い順）の作品を足す
    const ids = readJson(IDS, {artists: {}});
    global.window = globalThis;
    require(path.join(ROOT, 'data.js')); require(path.join(ROOT, 'tracks.js'));
    if (fs.existsSync(OUT)) require(OUT);
    const leads = new Set(window.DB.records.flatMap(r => r[4].split(',')));
    const count = new Map();
    for (const r of window.DB.records) for (const p of r[5].split(';')) { const id = p.split(':')[0]; count.set(id, (count.get(id) || 0) + 1); }
    const byId = Object.fromEntries(Object.entries(ids.artists).map(([m, id]) => [id, m]));
    const todo = [...count].filter(([id]) => !leads.has(id) && byId[id]).sort((a, b) => b[1] - a[1]).slice(0, opt('limit', 30));
    for (const [id] of todo) {
      console.log(`${window.DB.musicians[id]?.[0] || id}`);
      await addArtist(byId[id], opt('max', 5), albums); save();
    }
  } else if (cmd !== 'build') {
    console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(0, 13).join('\n'));
    process.exit(1);
  }
  await build();
})().catch(e => { console.error(e.message); process.exit(1); });
