// Discogs の毎月のデータダンプ（https://data.discogs.com/ 、CC0）から、アルバムごとのレコード盤を集めて mb/discogs.json に書く。
// MusicBrainz には最近の再発盤があまり登録されていないので、それを Discogs で補うため。API は使わない（トークン不要）。
//
//   node tools/discogs.js [--month 20261201] [--masters ファイル] [--releases ファイル]
//     --month     使うダンプの月（省略すると公開されている最新の月）
//     --masters / --releases  ダウンロード済みの .xml.gz を使う（省略するとダウンロードしながら読む。保存はしない）
//     --masters-only  作品（master）だけ読み直して、対応づけとスタイルを更新する（盤の一覧は前回のまま）
//
// 1. masters（約 600MB）: ジャンルが Jazz の「作品（master）」を、主なアーティスト名とタイトルでこのサイトのアルバムに対応づける
// 2. releases（約 10GB）: その作品に属する盤のうちフォーマットがレコード（Vinyl）のものを集める（非公式盤 Unofficial Release は除く）
// 盤 1 枚分: [発売日, 国コード, レーベル, 品番, 注記, Discogs の盤 ID]
// あわせて作品のスタイル（Hard Bop・Soul-Jazz など。Discogs が決めた一覧から選ばれる）も s に書く
// 3. MusicBrainz に演奏者の記載が無い作品（mb/nocredit.json。tools/mbimport.js が書く）は、盤のクレジットから共演者も集めて p に書く
//    p: [[Discogs のアーティスト ID, 名前, "担当|担当"], ...]（演奏者の多い盤 1 枚分。pr はその盤の ID）。作品（master）の無い盤も、名義とタイトルで探す
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const {Readable} = require('stream');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'mb', 'discogs.json');
const UA = 'SessionMap/0.1 +https://sessionmap.net';
const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };

// このサイトのアルバム（手入力の作品も MusicBrainz から取り込んだ作品も）
global.window = globalThis;
require(path.join(ROOT, 'data.js'));
if (fs.existsSync(path.join(ROOT, 'data.mb.js'))) require(path.join(ROOT, 'data.mb.js'));
const D = window.DB;

// 名前・タイトルの比べ方: 小文字・アクセント記号なし・& は and・先頭の The なし・記号と空白なし
// 日本語などの文字は残す（消すと日本語タイトルが全部同じ空の文字列になって別の作品に当たる）
const norm = s => String(s).toLowerCase().replace(/&/g, ' and ').normalize('NFKD').replace(/\p{M}/gu, '').replace(/^the\s+/, '').replace(/[^\p{L}\p{N}]+/gu, '');
const unxml = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&amp;/g, '&');
// Discogs の同名アーティストの区別 "Bill Evans (3)" の (3) は取る
const dname = s => unxml(s).replace(/\s+\(\d+\)$/, '');

const want = new Map(); // "名前|タイトル" → [{id, year}]
for (const [id, title, year, , leaders] of D.records) {
  for (const l of leaders.split(',')) {
    const name = (D.musicians[l] || [])[0] || ((D.groups || {})[l] || [])[0];
    if (!name) continue;
    if (!norm(name) || !norm(title)) continue;
    const k = norm(name) + '|' + norm(title);
    if (!want.has(k)) want.set(k, []);
    want.get(k).push({id, year: +year || 0});
  }
}
// 演奏者の記載が無い作品（まだ公開していないものも）
const NOCREDIT = path.join(ROOT, 'mb', 'nocredit.json');
const pending = new Set();
const wantP = new Map(); // 作品の無い盤を探す用: "名前|タイトル" → [{id, year}]
if (fs.existsSync(NOCREDIT)) for (const [id, [names, title, year]] of Object.entries(JSON.parse(fs.readFileSync(NOCREDIT, 'utf8')))) {
  pending.add(id);
  for (const n of names) {
    if (!norm(n) || !norm(title)) continue;
    const k = norm(n) + '|' + norm(title);
    for (const m of [want, wantP]) { if (!m.has(k)) m.set(k, []); if (!m.get(k).some(x => x.id === id)) m.get(k).push({id, year: +year || 0}); }
  }
}

// 盤のクレジット（全体と曲ごと）から演奏者を集める。制作・録音・デザインなどの役割は除く
const STAFF = /\bby\b|producer|engineer|master|design|photo|liner|notes|written|compos|lyric|supervis|mix|record|artwork|lacquer|executive|manage|coordinat|copyright|edit|a&r|translat|illustrat|layout|sleeve|cover|art direction|technician|transfer|authoring|programm|directed|director|author|text|painting|typograph|cutting|tape|sound|assistant|contractor|copyist|concept|creative|graphic|logo|legal|booking|promotion|research|compil|curat|score|words|adapted|transcri|crew|tour|liaison|film|video|camera|lighting|presenter|host|dj|remix|interview|dedicat|thanks|other/;
const KEEP = /^(arranged by|horns arranged by|strings arranged by|conductor|vocals)$/;
function credits(x) {
  const per = new Map();
  for (const blk of x.matchAll(/<extraartists>([\s\S]*?)<\/extraartists>/g)) for (const a of blk[1].matchAll(/<artist>([\s\S]*?)<\/artist>/g)) {
    const id = (/<id>(\d+)<\/id>/.exec(a[1]) || [])[1], name = dname((/<name>([^<]*)<\/name>/.exec(a[1]) || [])[1] || '');
    const role = unxml((/<role>([^<]*)<\/role>/.exec(a[1]) || [])[1] || '');
    if (!name || !role) continue;
    const roles = (role.match(/[^,\[]+(?:\[[^\]]*\])?/g) || []).map(r => r.trim().toLowerCase()).filter(Boolean).map(r => {
      const m = /^(.*?)\s*(?:\[(.*)\])?$/.exec(r); return {base: m[1].trim(), q: m[2] || ''};
    }).filter(r => r.base && (KEEP.test(r.base) || !STAFF.test(r.base))).map(r => r.q ? `${r.base}[${r.q}]` : r.base);
    if (!roles.length) continue;
    const k = id || 'n:' + name;
    const e = per.get(k) || {id: +id || 0, name, roles: new Set()};
    for (const r of roles) e.roles.add(r);
    per.set(k, e);
  }
  return [...per.values()].map(e => [e.id, e.name, [...e.roles].join('|')]);
}

// 国名 → 国コード（地域名や複数の国は空にする）
const CC = {US: 'US', UK: 'GB', Japan: 'JP', Germany: 'DE', France: 'FR', Italy: 'IT', Netherlands: 'NL', Spain: 'ES', Canada: 'CA', Brazil: 'BR', Australia: 'AU', Russia: 'RU', Poland: 'PL', Sweden: 'SE', Denmark: 'DK', 'South Korea': 'KR', Greece: 'GR', Argentina: 'AR', Portugal: 'PT', Belgium: 'BE', Switzerland: 'CH', Austria: 'AT', Norway: 'NO', Finland: 'FI', Mexico: 'MX', 'New Zealand': 'NZ', Taiwan: 'TW', China: 'CN', 'Hong Kong': 'HK', India: 'IN', Israel: 'IL', Turkey: 'TR', 'Czech Republic': 'CZ', Czechoslovakia: 'CS', Hungary: 'HU', Yugoslavia: 'YU', USSR: 'SU', 'South Africa': 'ZA', Venezuela: 'VE', Colombia: 'CO', Chile: 'CL', Uruguay: 'UY', Peru: 'PE', Ireland: 'IE', Bulgaria: 'BG', Romania: 'RO', Ukraine: 'UA', Singapore: 'SG', Malaysia: 'MY', Indonesia: 'ID', Philippines: 'PH', Thailand: 'TH', 'German Democratic Republic (GDR)': 'DD', Ecuador: 'EC', Iceland: 'IS', Lithuania: 'LT', Latvia: 'LV', Estonia: 'EE', Croatia: 'HR', Serbia: 'RS', Slovenia: 'SI', Slovakia: 'SK', Luxembourg: 'LU', Lebanon: 'LB', Egypt: 'EG', Nigeria: 'NG', Ghana: 'GH', Kenya: 'KE', Jamaica: 'JM', Cuba: 'CU', 'Puerto Rico': 'PR'};

// 注記: フォーマットの説明のうち、どの盤にもある LP・Album・12" などは省く
const SKIP = /^(LP|Album|12"|10"|7"|33 ⅓ RPM|45 RPM|78 RPM|Compilation|Mini-Album|EP|Single)$/;
const DESC = {'180 Gram': '180g', '200 Gram': '200g', 'Limited Edition': 'limited', 'Numbered': 'numbered', 'Club Edition': 'club edition', 'Test Pressing': 'test pressing', 'Deluxe Edition': 'deluxe', 'Special Edition': 'special edition'};

async function open(file, kind) {
  if (file) return fs.createReadStream(file).pipe(zlib.createGunzip());
  const url = `https://data.discogs.com/?download=data%2F${MONTH.slice(0, 4)}%2Fdiscogs_${MONTH}_${kind}.xml.gz`;
  // 10GB を一度に落とすと途中で切れることがあるので、切れたらそこから続きを取り直す（Range）
  async function* body() {
    let got = 0, fails = 0;
    for (;;) {
      try {
        const res = await fetch(url, {headers: {'User-Agent': UA, ...(got ? {Range: `bytes=${got}-`} : {})}});
        if (res.status === 416) return;
        if (!(res.status === 200 && !got) && res.status !== 206) throw new Error(`ダウンロードできませんでした (${res.status}): ${url}`);
        for await (const c of res.body) { got += c.length; yield c; }
        return;
      } catch (e) {
        if (++fails > 20) throw e;
        console.log(`  （切れたので ${Math.round(got / 1e6)}MB から取り直します: ${e.message}）`);
        await new Promise(r => setTimeout(r, 5000 * Math.min(fails, 6)));
      }
    }
  }
  const src = Readable.from(body()), gz = zlib.createGunzip();
  src.on('error', e => gz.destroy(e));
  return src.pipe(gz);
}

// 大きな XML を <tag ...>…</tag> 1 件ずつ取り出す
async function each(stream, tag, fn) {
  const end = `</${tag}>`;
  let buf = '', n = 0;
  stream.setEncoding('utf8');
  for await (const chunk of stream) {
    buf += chunk;
    let i, from = 0;
    while ((i = buf.indexOf(end, from)) >= 0) {
      const s = buf.lastIndexOf(`<${tag} `, i);
      if (s >= 0) fn(buf.slice(s, i));
      from = i + end.length;
      if (++n % 1000000 === 0) console.log(`  ${tag}: ${n / 1000000}00万件`);
    }
    buf = buf.slice(from);
  }
  return n;
}

async function latestMonth() {
  const y = new Date().getFullYear();
  for (const yy of [y, y - 1]) {
    const res = await fetch(`https://data.discogs.com/?prefix=data%2F${yy}%2F`, {headers: {'User-Agent': UA}});
    const html = await res.text();
    const m = [...html.matchAll(/discogs_(\d{8})_releases\.xml\.gz/g)].map(x => x[1]).sort();
    if (m.length) return m[m.length - 1];
    // 一覧が読めなかったとき（GitHub の実行環境からだと弾かれることがある）は、原因が分かるように応答の頭を出す
    console.log(`  ダンプの一覧が読めませんでした (${yy}年, ${res.status}): ${html.slice(0, 300).replace(/\s+/g, ' ')}`);
  }
  // 一覧が読めなくても、ダンプは毎月1日付けで出るので、今月と先月の分を直接確かめる
  const d = new Date();
  for (let i = 0; i < 2; i++) {
    const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - i, 1));
    const mm = `${t.getUTCFullYear()}${String(t.getUTCMonth() + 1).padStart(2, '0')}01`;
    const url = `https://data.discogs.com/?download=data%2F${mm.slice(0, 4)}%2Fdiscogs_${mm}_releases.xml.gz`;
    const res = await fetch(url, {headers: {'User-Agent': UA, Range: 'bytes=0-0'}});
    console.log(`  ${mm} のダンプを直接確かめました (${res.status})`);
    if (res.status === 200 || res.status === 206) return mm;
  }
  throw new Error('ダンプが見つかりません');
}

let MONTH;
(async () => {
  MONTH = opt('month') || await latestMonth();
  console.log(`Discogs のダンプ ${MONTH} を使います`);

  // 1. 作品（master）をアルバムに対応づける。同じアルバムに複数が当たったら、年が近いもの
  const master = new Map(); // master ID → アルバム ID
  const best = new Map();   // アルバム ID → {m, d}
  const styles = new Map(); // master ID → スタイル
  await each(await open(opt('masters'), 'masters'), 'master', x => {
    if (!x.includes('<genre>Jazz</genre>')) return;
    const id = (/<master id="(\d+)"/.exec(x) || [])[1];
    const body = x.replace(/<videos>[\s\S]*?<\/videos>/, '');
    const title = (/<title>([\s\S]*?)<\/title>/.exec(body) || [])[1];
    const year = +((/<year>(\d+)<\/year>/.exec(body) || [])[1] || 0);
    const artists = ((/<artists>([\s\S]*?)<\/artists>/.exec(body) || [])[1] || '').match(/<name>[\s\S]*?<\/name>/g) || [];
    if (!id || !title) return;
    const st = (((/<styles>([\s\S]*?)<\/styles>/.exec(body) || [])[1] || '').match(/<style>[^<]*<\/style>/g) || []).map(x => unxml(x.slice(7, -8)));
    for (const a of artists) {
      for (const al of want.get(norm(dname(a.slice(6, -7))) + '|' + norm(unxml(title))) || []) {
        const d = year && al.year ? Math.abs(year - al.year) : 50;
        if (d > 3 && year && al.year) continue; // 年が離れすぎていたら同名の別作品
        const b = best.get(al.id);
        if (!b || d < b.d) { best.set(al.id, {m: id, d}); styles.set(id, st); }
      }
    }
  });
  for (const [aid, b] of best) master.set(b.m, aid);
  console.log(`対応づいたアルバム ${best.size} / ${D.records.length}`);

  if (process.argv.includes('--masters-only')) {
    const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')).albums : {};
    const out = {};
    for (const [aid, b] of best) out[aid] = {m: +b.m, s: styles.get(b.m) || [], v: prev[aid] && prev[aid].m === +b.m ? prev[aid].v : []};
    for (const [aid, a] of Object.entries(prev)) if (a.p && pending.has(aid)) out[aid] = {...(out[aid] || {m: a.m, s: a.s, v: []}), p: a.p, pr: a.pr};
    fs.writeFileSync(OUT, JSON.stringify({month: MONTH, albums: out}) + '\n');
    console.log(`書き出しました（作品だけ）: アルバム ${Object.keys(out).length}・スタイルあり ${Object.values(out).filter(a => a.s.length).length}`);
    return;
  }

  // 2. 盤（release）のうちレコードのもの
  const out = {};
  for (const [aid, b] of best) out[aid] = {m: +b.m, s: styles.get(b.m) || [], v: []};
  const crew = new Map(); // 作品 ID → {p, pr, n}（演奏者の一番多い盤）
  const keepCrew = (aid, x) => {
    if (/^<release [^>]*status="(?!Accepted)/.test(x)) return;
    const p = credits(x);
    if (!p.length) return;
    const pr = +(/<release id="(\d+)"/.exec(x) || [])[1];
    const c = crew.get(aid);
    if (!c || p.length > c.n || (p.length === c.n && pr < c.pr)) crew.set(aid, {p, pr, n: p.length});
  };
  await each(await open(opt('releases'), 'releases'), 'release', x => {
    const mi = x.indexOf('<master_id');
    if (mi < 0) {
      // 作品（master）の無い盤: 演奏者の記載が無い作品と、名義とタイトルが同じなら共演者だけ使う
      if (!wantP.size || !x.includes('<genre>Jazz</genre>')) return;
      const head = x.slice(0, x.indexOf('<tracklist>') > 0 ? x.indexOf('<tracklist>') : x.length);
      const title = (/<\/artists>\s*<title>([\s\S]*?)<\/title>/.exec(head) || /<title>([\s\S]*?)<\/title>/.exec(head) || [])[1];
      const names = ((/<artists>([\s\S]*?)<\/artists>/.exec(head) || [])[1] || '').match(/<name>[\s\S]*?<\/name>/g) || [];
      if (!title) return;
      const year = +((/<released>(\d{4})/.exec(head) || [])[1] || 0);
      for (const a of names) for (const al of wantP.get(norm(dname(a.slice(6, -7))) + '|' + norm(unxml(title))) || [])
        if (!(year && al.year && Math.abs(year - al.year) > 3)) keepCrew(al.id, x);
      return;
    }
    const mid = (/^<master_id[^>]*>(\d+)</.exec(x.slice(mi, mi + 60)) || [])[1];
    const aid = master.get(mid);
    if (!aid) return;
    if (pending.has(aid)) keepCrew(aid, x);
    const formats = (/<formats>([\s\S]*?)<\/formats>/.exec(x) || [])[1] || '';
    const vinyl = [...formats.matchAll(/<format name="Vinyl"([^>]*?)(?:\/>|>([\s\S]*?)<\/format>)/g)].map(m => [(/text="([^"]*)"/.exec(m[1]) || [])[1], m[2]]);
    if (!vinyl.length || formats.includes('Unofficial Release') || /^<release [^>]*status="(?!Accepted)/.test(x)) return;
    const rid = +(/<release id="(\d+)"/.exec(x) || [])[1];
    const lab = /<label name="([^"]*)" catno="([^"]*)"/.exec(x) || [];
    let cat = unxml(lab[2] || '');
    if (/^none$/i.test(cat)) cat = '';
    const country = unxml((/<country>([^<]*)<\/country>/.exec(x) || [])[1] || '');
    const rel = ((/<released>([^<]*)<\/released>/.exec(x) || [])[1] || '').replace(/(-00)+$/, '');
    const descs = vinyl.flatMap(v => (v[1] || '').match(/<description>[^<]*<\/description>/g) || []).map(d => unxml(d.slice(13, -14)));
    const note = [...new Set(descs.filter(d => !SKIP.test(d)).map(d => DESC[d] || d.toLowerCase()))];
    const text = unxml(vinyl.map(v => v[0] || '').find(Boolean) || '');
    if (text && text.length <= 40) note.push(text);
    out[aid].v.push([/^\d{4}/.test(rel) ? rel : '', CC[country] || '', dname(lab[1] || ''), cat, note.join(', '), rid]);
  });
  for (const [aid, c] of crew) out[aid] = {...(out[aid] || {m: 0, s: [], v: []}), p: c.p, pr: c.pr};
  console.log(`共演者が見つかった作品（MusicBrainz に演奏者の記載が無いもの）: ${crew.size} / ${pending.size}`);
  for (const a of Object.values(out)) a.v.sort((p, q) => (p[0] || '9999').localeCompare(q[0] || '9999') || p[5] - q[5]);
  const res = {month: MONTH, albums: out};
  fs.writeFileSync(OUT, JSON.stringify(res) + '\n');
  const nv = Object.values(out).reduce((s, a) => s + a.v.length, 0);
  console.log(`書き出しました: アルバム ${Object.keys(out).length}・レコードの盤 ${nv}`);
})().catch(e => { console.error(e.message); process.exit(1); });
