// 静的サイト生成: node build.js   （公開先URLは SITE_URL=https://your.domain node build.js）
// data.js / tracks.js から、ミュージシャン・作品・グループ・曲ごとのHTMLを dist/ に書き出す。
// 英語のみ。各ページに canonical・構造化データ（JSON-LD）を付け、sitemap.xml も出力する。
// 販売リンクだけは、ブラウザが日本語設定なら日本のお店に切り替える（app.js）。
const fs = require('fs');
const path = require('path');
const P = path.posix;

const SITE = (process.env.SITE_URL || 'https://sessionmap.net').replace(/\/$/, '');
// 配色のテーマ。切り替えはこの 1 行の名前を変えて push するだけ（手元で試すだけなら THEME=citypop node build.js）
//   sessionmap: 元の配色 / deep: ジャズの 4 色はそのまま、土台だけ CityPop 寄りの深い黒 / citypop: CityPopMap と同じ黒地に水色
// 色そのものは site.css の [data-theme=…]（sessionmap は index.html の :root）
const THEME = process.env.THEME || 'deep';
const THEME_COLOR = {sessionmap: '#1c1d21', citypop: '#070d11', deep: '#070d11'}[THEME]; // スマホのブラウザのタブの色（ヘッダーと同じ）
if (!THEME_COLOR) throw new Error(`THEME は sessionmap・deep・citypop のどれか（${THEME}）`);
const OUT = path.join(__dirname, 'dist');
global.window = globalThis;
require('./data.js'); require('./tracks.js');
// MusicBrainz から取り込んだデータ（node tools/mbimport.js で作る。無ければ手入力のデータだけ）
if (fs.existsSync(path.join(__dirname, 'data.mb.js'))) require('./data.mb.js');
require('./covers.js'); require('./net.js');
const D = window.DB;
const ROOT = 'miles'; // TOPページに出すミュージシャン兼「何ステップ」の起点

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const slugify = s => s.replace(/['’]/g, '').replace(/&/g, ' and ').toLowerCase().replace(/[øØ]/g, 'o').replace(/[æÆ]/g, 'ae').replace(/[łŁ]/g, 'l').replace(/ß/g, 'ss').replace(/[œŒ]/g, 'oe').replace(/[đĐ]/g, 'd').normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
// 日本語など英字以外の文字の名前は、slugify だと文字が消えて空や「and」だけになる（全部が同じ URL・同じ曲になってしまう）ので、その文字を残す
// 例: 富樫雅彦&インター・アクション → 富樫雅彦-インター-アクション。サイトマップと canonical では %エンコードする（abs）
const NONLATIN = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Arabic}\p{Script=Hebrew}\p{Script=Thai}]/u;
const urlSlug = s => (NONLATIN.test(s) ? s.normalize('NFKC').toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '') : slugify(s)) || 'untitled';
const isoDur = s => s ? `PT${Math.floor(s / 60)}M${s % 60}S` : undefined;

// ---- 文言 ----
const I18N = {
  en: {
    search: 'Search musicians, albums, songs', searchLabel: 'Search', index: 'Index', showAll: n => `Show all ${n.toLocaleString('en')}`, onPage: 'On this page', switchTo: '日本語', switchLabel: '日本語', trail: 'Your path',
    rights: 'Album cover images are shown from Apple and the Cover Art Archive; all rights belong to their respective owners. SessionMap is not affiliated with any artist or label.',
    contact: 'Contact', contactFor: 'questions, feedback, corrections or removal requests',
    vinyl: 'On vinyl', vinylSub: n => `${pl(n, 'vinyl edition')}, original and reissues`, vinylOrig: 'Original', vinylNew: 'Recent', vinylSrc: 'Vinyl editions from MusicBrainz', vinylSrc2: 'Vinyl editions from MusicBrainz and Discogs', crewSrc: 'Personnel from the Discogs credits', crewSrcHand: 'Personnel from the sleeve credits', vinylBuy: 'Buy', vinylDiscogs: 'Discogs',
    footer: 'Data: hand-entered entries plus personnel and tracklists from MusicBrainz (CC0). Click any name, album or song to follow album → players → their albums, and on.',
    // TOPページの検索結果向け説明文（meta description）にだけ使う
    intro: 'A jazz discography you browse by following links between albums, musicians, groups and songs.',
    inst: 'Instruments', leadWorks: 'As leader', groupWorks: 'With groups', sideWorks: 'As sideman', coPlayers: 'Played with',
    nAlbums: n => pl(n, 'album'), asMember: 'as a member', noLead: 'No albums as leader in the database yet.', noSide: 'No sideman appearances in the database yet.',
    coNote: n => `${pl(n, 'musician')} · number = albums together`, worksN: n => pl(n, 'album'),
    group: 'Group', members: 'Members', groupWorksStat: 'Group albums', albums: 'Albums', membersOnRec: n => `${pl(n, 'member')} on this album`,
    noGroupWorks: 'No albums under the group name yet.', memberOrder: 'in entry order',
    thMusician: 'Musician', thRole: 'Role', thYears: 'Years in group', thInDb: 'Albums in DB',
    tracks: 'Tracklist', tracksSub: (n, s) => `${pl(n, 'track')}${s ? ` · ${s} also on other albums` : ''}`, also: n => `+${pl(n, 'album')}`,
    song: 'Song', onAlbums: 'Albums', chrono: 'by year',
    trackNo: (nos, k) => `track ${nos}${k > 1 ? ` (${k} takes)` : ''}`, playedThis: 'Musicians who recorded it', playedNote: 'number = albums',
    buy: 'Buy', listen: 'Listen', groupCredit: ' (group album)', year: y => `${y}`, nPlayers: n => pl(n, 'musician'), leader: 'Leader', member: 'Member',
    related: 'Connected by personnel', relatedSub: n => `${pl(n, 'album')} · most shared players first`, sharedPlayers: n => pl(n, 'shared player'), noRelated: 'No connected albums yet.',
    musicians: 'Musicians', groups: 'Groups', worksShort: n => pl(n, 'album'), peopleShort: n => pl(n, 'member'),
    sharedSongs: 'Songs on more than one album',
    tArtist: n => `${n} Discography, Sideman Credits & Collaborators`,
    dArtist: (m, a, b, c, n) => `${m.name} (${m.inst}) discography: ${pl(a, 'album')} as leader, ${b} with groups, ${c} as sideman, and ${pl(n, 'musician')} played with, linked album by album.`,
    tAlbum: (t, by, y) => `${t} (${by}${y ? `, ${y}` : ''}) – Personnel & Tracklist`,
    dAlbum: (t, by, y, lb, ppl) => `${t} by ${by}${y || lb ? ` (${[y, lb].filter(Boolean).join(', ')})` : ''}. Personnel: ${ppl}. Tracklist and albums connected by the same players.`,
    tSong: t => `${t} – Recordings & Musicians`, dSong: (t, n, l) => `"${t}" recorded on ${pl(n, 'album')}: ${l}. Follow the players to their other albums.`,
    tGroup: n => `${n} – Members & Albums`, dGroup: (n, m, r) => `${n}: ${pl(m, 'member')} with roles and tenure, and ${pl(r, 'album')} under the group name.`,
    instrument: 'Instrument', instruments: 'Instruments', otherInst: 'Other instruments', instNote: n => `${pl(n, 'musician')} · number = albums in DB`,
    tInst: n => `${n} – Jazz Musicians`, dInst: (n, c, names) => `${pl(c, 'jazz musician')} listed under ${n} in SessionMap: ${names}.`,
    albumOne: 'Album', yearWord: 'Year', labelWord: 'Label', years: 'Years', labels: 'Labels', otherYears: 'Other years', otherLabels: 'Other labels', styleWord: 'Style', styles: 'Styles', otherStyles: 'Other styles', styleSrc: 'Styles from Discogs',
    tYear: y => y ? `Jazz Albums of ${y}` : 'Jazz Albums with Unknown Release Year', dYear: (y, n, list) => `${pl(n, 'jazz album')} from ${y || 'an unknown year'} in SessionMap: ${list}.`,
    tStyle: st => `${styleAlbums(st)} – Classic Records & Personnel`, dStyle: (st, n, list) => `${n} ${styleAlbums(st).replace(/^Jazz /, '').toLowerCase()} in SessionMap: ${list}.`,
    tLabel: l => `${l} – Jazz Albums on the Label`, dLabel: (l, n, list) => `${pl(n, 'jazz album')} on ${l} in SessionMap: ${list}.`,
    tIndex: 'Index of Musicians, Groups, Albums & Songs', dIndex: n => `Index of ${n} jazz musicians, their albums and songs.`,
    country: 'Country', countries: 'Countries', countryWord: 'Country', otherCountries: 'Other countries', countryNote: n => `${pl(n, 'musician')} · number = albums in DB`, ledAlbums: 'Albums led by these musicians',
    tCountry: c => `Jazz Musicians from ${c}`, dCountry: (c, n, names) => `${pl(n, 'jazz musician')} from ${c} in SessionMap: ${names}.`,
    tHome: 'SessionMap — The jazz discography linked by musicians',
    coverFrom: 'Cover art: ', coverNone: 'No cover art found (generated sleeve shown)',
    mapTitle: 'Session map', mapSub: n => `the ${n} musicians they recorded with most`, mapCenter: 'Center of the map', openPage: 'Open their page', mapBack: 'Back',
    heroTitle: 'Follow the sessions', heroLede: 'Each line is albums two musicians recorded together. Click a name to move the map, and keep going.'
  }
};
const lang = 'en';
let cur = '';
const L = (k, ...a) => { const v = I18N[lang][k]; return typeof v === 'function' ? v(...a) : v; };

// ---- データ構築（SPA版と同じ規則）----
const M = {}, G = {}, R = {};
for (const [id, [name, inst, cc, native]] of Object.entries(D.musicians)) M[id] = {id, name, inst, cc: (cc || '').split(' ').filter(Boolean), native, lead: [], grp: [], side: [], groups: []};

// Wikipedia（英語版の記事。ブラウザの言語に合わせた版へはクライアント側で差し替える）
const wikiTitle = id => { const w = (D.wiki || {})[id]; return w === undefined ? M[id].name : w; };
// 'ja:杉本喜代志' のように言語を付けた記事名は、その言語版の記事へ直接リンクする（言語の差し替えはしない）
const wikiLang = t => (/^([a-z]{2,3}):(.+)$/.exec(t) || [null, 'en', t]).slice(1);
const wikiUrl = t => { const [lg, tt] = wikiLang(t); return `https://${lg}.wikipedia.org/wiki/` + encodeURIComponent(tt.replace(/ /g, '_')); };
for (const [id, [name, mem]] of Object.entries(D.groups || {})) {
  const members = mem.split(';').map(x => { const [pid, role, years] = x.split(':'); return {id: pid, role, years}; }).filter(p => M[p.id]);
  G[id] = {id, name, members, recs: []};
  for (const p of members) M[p.id].groups.push(id);
}
const isMember = (gid, mid) => !!gid && G[gid].members.some(p => p.id === mid);
for (const [id, title, year, label, leaders, ppl, native] of D.records) {
  const people = ppl.split(';').map(x => { const [pid, role] = x.split(':'); return {id: pid, role}; }).filter(p => M[p.id]);
  const lead = leaders.split(',');
  const grp = lead.find(x => G[x]);
  // レーベル不明（空、または MusicBrainz の「[no label]」）はレーベルなしとして扱う（リンクも一覧も出さない）
  R[id] = {id, title, year, label: label && !/^\[no label\]$/i.test(label) ? label : '', lead, grp, people, native, tracks: []};
  if (grp) G[grp].recs.push(id);
  for (const p of people) (lead.includes(p.id) ? M[p.id].lead : isMember(grp, p.id) ? M[p.id].grp : M[p.id].side).push(id);
}
const recsOf = mid => [...M[mid].lead, ...M[mid].grp, ...M[mid].side];
const S = {}, ALIAS = D.songAlias || {};
const songKey = t => { const k = urlSlug(t); return ALIAS[k] || k; };
for (const [rid, list] of Object.entries(D.tracks || {})) {
  if (!R[rid]) continue;
  R[rid].tracks = list.map(([title, sec, note], i) => {
    const key = songKey(title);
    (S[key] ||= {key, title, apps: []}).apps.push({rid, no: i + 1, sec, note});
    return {key, title, sec, note, no: i + 1};
  });
}
const songRecs = key => [...new Set(S[key].apps.map(a => a.rid))];
const hasSongPage = key => songRecs(key).length > 1; // 複数の作品に収録された曲だけページを作る
const coOf = mid => {
  const c = new Map();
  for (const rid of recsOf(mid)) for (const p of R[rid].people) if (p.id !== mid) c.set(p.id, (c.get(p.id) || 0) + 1);
  return [...c].sort((a, b) => b[1] - a[1] || M[a[0]].name.localeCompare(M[b[0]].name));
};
const dist = {[ROOT]: 0}, via = {};
{
  const q = [ROOT];
  while (q.length) {
    const m = q.shift(), nb = [];
    for (const rid of recsOf(m)) for (const p of R[rid].people) nb.push([p.id, {from: m, rec: rid}]);
    for (const gid of M[m].groups) for (const p of G[gid].members) nb.push([p.id, {from: m, grp: gid}]);
    for (const [pid, v] of nb) if (!(pid in dist)) { dist[pid] = dist[m] + 1; via[pid] = v; q.push(pid); }
  }
}

// ---- URL（言語に依存しない基本パス）----
const uniq = (map, base) => { let s = base, i = 2; while (Object.values(map).includes(s)) s = `${base}-${i++}`; return s; };
const mSlug = {}, rSlug = {}, gSlug = {};
for (const m of Object.values(M)) mSlug[m.id] = uniq(mSlug, urlSlug(m.name));
for (const r of Object.values(R)) rSlug[r.id] = uniq(rSlug, urlSlug(r.title));
for (const g of Object.values(G)) gSlug[g.id] = uniq(gSlug, urlSlug(g.name));
const pA = id => `artist/${mSlug[id]}.html`, pR = id => `album/${rSlug[id]}.html`, pG = id => `group/${gSlug[id]}.html`, pS = k => `song/${k}.html`;
// ミュージシャンのページを作る人: 2 作以上に参加しているか、グループに所属している人（1 作だけの人は名前だけ出し、2 作目が入ったらページを作る）
const hasPage = id => !!M[id] && (id === ROOT || recsOf(id).length >= 2 || M[id].groups.length > 0);
// 共演ネットワーク図のデータ（全ページ共通の assets/graph.js に書き出し、ブラウザで描く）。ページのある人だけ
const GRAPH = SessionNet.build(Object.values(M).filter(m => hasPage(m.id)).map(m => ({id: m.id, name: m.name, inst: m.inst.split(/,\s*/)[0] || '', count: [...m.lead, ...m.grp, ...m.side].length, path: pA(m.id)})), Object.values(R).map(r => r.people.map(p => p.id)));
const GIX = new Map(GRAPH.n.map((x, i) => [x[0], i]));
const hasNet = id => GIX.has(id) && GRAPH.a[GIX.get(id)].length > 1;
// アーティストページのリンクカード（og:image）: 相関図の画像。画像は worker.js が初めて読まれたときに描いてためておく。
// URL の v は図の中身から作るので、共演者などが変わったときだけ新しい画像になる
const cardImg = id => hasNet(id) ? `${SITE}/og/${pA(id).replace(/\.html$/, '')}.png?v=${require('crypto').createHash('sha1').update(SessionNet.cardKey(GRAPH, id)).digest('hex').slice(0, 10)}` : null;
// TOP（HOME）にランダムで出す候補（名前で指定）。誰を出すかはブラウザ側で選ぶ
// データに無い人・条件（共演者 20 人以上・参加作 8 作以上）に満たない人は自動で外す（下の POOL）
const FAMOUS = [
  // HOME で開くミュージシャンの候補（開くたびにランダムに 1 人）。
  // 1960年代後半〜のフリー・スピリチュアル・ECM・日本のフリー系などを中心にする。
  // 条件（共演者 20 人以上・参加作 8 作以上）に満たない人は自動で外れる（取り込みで作品が増えれば自動で入る）
  // 1960年代〜の新しい流れの中心にいた人
  'Miles Davis', 'John Coltrane', 'Thelonious Monk', 'Charles Mingus', 'Max Roach', 'Ornette Coleman', 'Eric Dolphy', 'Sonny Rollins',
  'Wayne Shorter', 'Herbie Hancock', 'McCoy Tyner', 'Elvin Jones', 'Jimmy Garrison', 'Andrew Hill', 'Larry Young', 'Bobby Hutcherson',
  'Joe Henderson', 'Woody Shaw', 'Freddie Hubbard', 'Lee Morgan', 'Jackie McLean', 'Grant Green', 'Rahsaan Roland Kirk', 'Yusef Lateef',
  'Pharoah Sanders', 'Archie Shepp', 'Alice Coltrane', 'Don Cherry', 'Dewey Redman', 'Gato Barbieri', 'Charles Lloyd', 'Gary Bartz', 'Bennie Maupin',
  'Joe Chambers', 'Reggie Workman', 'Richard Davis', 'Cecil McBee', 'Buster Williams', 'Charlie Haden', 'Dave Holland', 'Gary Peacock',
  'Jack DeJohnette', 'Tony Williams', 'Billy Higgins', 'Billy Hart', 'Paul Motian', 'Idris Muhammad', 'Roy Haynes', 'Keith Jarrett', 'Chick Corea',
  'John McLaughlin', 'Airto Moreira', 'Hubert Laws', 'Kenny Barron', 'Cedar Walton', 'Ron Carter', 'Joe Zawinul', 'Billy Cobham', 'Lenny White',
  'Stanley Clarke', 'John Abercrombie', 'Eddie Gomez', 'Larry Coryell', 'Jaco Pastorius', 'Joe Farrell', 'George Coleman', 'Gil Evans',
  'Donald Byrd', 'Mal Waldron',
  // フリー・スピリチュアル・AACM・ECM・ヨーロッパ・南アフリカ・日本のフリー系など
  'Sun Ra', 'Cecil Taylor', 'Albert Ayler', 'Rashied Ali', 'Andrew Cyrille', 'Ed Blackwell', 'Sunny Murray', 'Beaver Harris', 'Dave Burrell',
  'John Gilmore', 'Marshall Allen', 'Pat Patrick', 'Roscoe Mitchell', 'Lester Bowie', 'Famoudou Don Moye', 'Joseph Jarman', 'Malachi Favors',
  'Anthony Braxton', 'Steve Lacy', 'Roswell Rudd', 'Grachan Moncur III', 'Henry Grimes', 'Charles Davis', 'Paul Bley', 'Carla Bley',
  'Michael Mantler', 'Barre Phillips', 'Steve McCall', 'Fred Hopkins', 'Henry Threadgill', 'David Murray', 'Hamiet Bluiett', 'Oliver Lake',
  'Julius Hemphill', 'Don Pullen', 'Stanley Cowell', 'Charles Tolliver', 'Billy Harper', 'James Spaulding', 'Julian Priester', 'Joe Bonner',
  'Stafford James', 'Guilherme Franco', 'Hannibal Marvin Peterson', 'Sonny Fortune', 'Clifford Jordan', 'Harold Mabern', 'Jan Garbarek',
  'Terje Rypdal', 'Jon Christensen', 'Arild Andersen', 'John Surman', 'Eberhard Weber', 'Palle Danielsson', 'Abdullah Ibrahim', 'Horace Tapscott',
  'Masahiko Togashi', 'Masahiko Satoh', 'Masayuki Takayanagi', 'Aki Takase', 'Terumasa Hino', 'Masabumi Kikuchi', 'Yosuke Yamashita',
  'Chico Freeman', 'Kiane Zawadi', 'Warren Smith', 'James Mtume', 'Lawrence Killian', 'Juni Booth', 'Steve Grossman', 'Clifford Jarvis', 'Sam Brown',
  'Bob Stewart', 'Howard Johnson', 'Andy Bey', 'Freddie Waits', 'Herbie Lewis', 'Eddie Henderson', 'Onaje Allan Gumbs', 'Richard Landrum',
  'Ronnie Mathews', 'Walter Booker', 'Alphonse Mouzon', 'Leon Ndugu Chancler', 'Reggie Johnson', 'Cecil Bridgewater', 'Kenneth Nash', 'Jimmy Hopps',
  'Jimmy Owens', 'Lonnie Liston Smith', 'Leon Thomas', 'Marion Brown', 'Noah Howard', 'Frank Lowe', 'Byard Lancaster', 'Phil Ranelin',
  'Wendell Harrison', 'Marcus Belgrave', 'Doug Hammond', 'Kenny Cox', 'Joe McPhee', 'Muhal Richard Abrams', 'Leroy Jenkins', 'Wadada Leo Smith',
  'Kalaparusha Maurice McIntyre', 'Bobby Bradford', 'John Carter', 'Arthur Blythe', 'Azar Lawrence', 'Harold Land', 'Bobby Few', 'Alan Silva',
  'Burton Greene', 'Frank Wright', 'Charles Gayle', 'William Parker', 'Billy Bang', 'Norman Connors', 'Carlos Garnett', 'Gene Perla',
  'Michael Carvin', 'Art Ensemble of Chicago', 'Don Ayler', 'Charles Moffett', 'Ted Daniel', 'Jerome Cooper', 'Andrew White', 'Hilton Ruiz',
  'Joanne Brackeen', 'Dave Liebman', 'Richie Beirach', 'Jim Pepper', 'Mike Nock', 'Albert Mangelsdorff', 'Alexander von Schlippenbach',
  'Peter Brötzmann', 'Han Bennink', 'Evan Parker', 'Misha Mengelberg', 'Willem Breuker', 'Manfred Schoof', 'Gunter Hampel', 'Jeanne Lee',
  'Karl Berger', 'Dollar Brand', 'Johnny Dyani', 'Louis Moholo', 'Chris McGregor', 'Dudu Pukwana', 'Mongezi Feza', 'Elton Dean', 'Keith Tippett',
  'Harry Miller', 'John Stevens', 'Trevor Watts', 'Kazutoki Umezu', 'Akira Sakata', 'Takeo Moriyama', 'Kaoru Abe', 'Motoharu Yoshizawa',
  'Toshiyuki Miyama', 'Isao Suzuki', 'Kohsuke Mine', 'Hideto Kanai', 'Yoshio Suzuki', 'Masaru Imada', 'Jimmy Lyons', 'Sam Rivers', 'Olu Dara',
  'David Izenzon', 'Clifford Thornton', 'George Lewis', 'Nathaniel Bettis', 'Baikida Carroll', 'Phillip Wilson', 'Lawrence D. “Butch” Morris',
  'Jean-François Jenny-Clark', 'Stu Martin', 'Cameron Brown', 'Lisle Atkinson', 'Bill Lee', 'Joachim Kühn', 'Wilber Morris', 'J.C. Moses',
  'René McLean', 'Ronnie Boykins', 'Sonny Brown', 'Geri Allen', 'Carlos Ward', 'Makaya Ntshoko', 'Craig Harris', 'Earl Freeman', 'Steve Turre',
  'Eddie Moore', 'Ted Dunbar', 'Tony Waters', 'John Stubblefield',
];
// 同じ名前の人が複数いるときは、作品の多いほう
const byName = new Map();
for (const m of Object.values(M)) { const o = byName.get(m.name); if (!o || recsOf(m.id).length > recsOf(o).length) byName.set(m.name, m.id); }
// ホームを開いたら、画面を描く前（<head> の先頭）に候補からランダムに 1 人選んでそのページへ移る。
// 開くたびに選び直す（直前に出した人は避ける）。検索エンジンのロボットには移動しない（ホームを Miles Davis のページとして登録してもらうため）。Miles Davis が選ばれたときはそのまま（ホーム自体が Miles Davis のページ）
const homeGo = () => `<script>(function(){var pool=${JSON.stringify(POOL.map(id => href(pA(id))))},top=${JSON.stringify(href(pA(ROOT)))},last=null;
try{last=localStorage.getItem('lastHome2');}catch(e){}
var c=pool.length>1?pool.filter(function(x){return x!==last;}):pool,pick=c[Math.floor(Math.random()*c.length)];
try{localStorage.setItem('lastHome2',pick);}catch(e){}
if(pick&&pick!==top&&!/bot|crawl|spider|slurp|preview|lighthouse|headless/i.test(navigator.userAgent)){document.documentElement.style.visibility='hidden';location.replace(pick);}})();</script>
`;
// 作品が少ない人は外す: 共演者が 20 人以上（ホームの図が寂しくならない）で、参加作（リーダー・グループ・サイドマン）が 8 作以上ある人だけ
const POOL = FAMOUS.map(n => byName.get(n)).filter(id => id && GIX.has(id) && GRAPH.a[GIX.get(id)].length >= 20 && M[id].lead.length + M[id].grp.length + M[id].side.length >= 8).sort();
console.log(`home pool: ${POOL.length} / ${FAMOUS.length}`);
const rel = target => { const r = P.relative(P.dirname(cur), target); return r || P.basename(target); };
// サイト内リンクは拡張子なし（/x.html は Cloudflare で /x へ転送されるので、転送を挟まない形で書く）
const tidy = u => u.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '') || './';
const href = p => tidy(rel(p));
// 外向けの正式な URL は拡張子なし（Cloudflare は /x.html を /x へ転送するので、canonical もそれに合わせる）
const clean = p => p.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
const abs = p => `${SITE}/${encodeURI(clean(p))}`;

// ---- 部品 ----
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const nameOf = id => (M[id] || G[id] || {name: id}).name;
// 同じ名前の別人がいるときは、ページのタイトルに楽器（それでも重なれば最初の作品の年）を添えて区別する
const sameName = new Map();
for (const m of Object.values(M)) sameName.set(m.name, [...(sameName.get(m.name) || []), m.id]);
const tName = id => {
  const m = M[id], others = sameName.get(m.name);
  if (others.length < 2) return m.name;
  const inst = k => instName((M[k].inst.split(/,\s*/)[0]) || '');
  const year = k => Math.min(...[...M[k].lead, ...M[k].grp, ...M[k].side].map(r => +R[r]?.year || +r.year || 9999));
  const tag = k => others.filter(o => inst(o) === inst(k)).length > 1 ? `${inst(k)}, ${year(k)}` : inst(k);
  return `${m.name} (${tag(id)})`;
};
const leaderNames = r => r.lead.map(nameOf).join(' & ');
// Amazon アソシエイトのストア ID（Amazon.com と Amazon.co.jp。ほかの国の Amazon に書き換えるときは app.js が外す）
const AMZ_TAG = {com: 'yamanekosite-20', jp: 'yamanekosite-22'};
// 販売サイトへのリンク（各サイトの検索結果を開く。Apple Music はジャケット検索で見つかれば作品ページに差し替える）
// region: intl = 海外向け、jp = ブラウザが日本語設定のとき、all = 共通
const SHOPS = [
  ['apple', 'Apple Music', 'intl', q => `https://music.apple.com/us/search?term=${q}`],
  ['amazon', 'Amazon', 'intl', q => `https://www.amazon.com/s?k=${q}&i=popular&tag=${AMZ_TAG.com}`],
  ['apple', 'Apple Music', 'jp', q => `https://music.apple.com/jp/search?term=${q}`],
  ['amazon', 'Amazon.co.jp', 'jp', q => `https://www.amazon.co.jp/s?k=${q}&i=popular&tag=${AMZ_TAG.jp}`],
  ['tower', 'Tower Records', 'jp', q => `https://tower.jp/search/item/${q}`],
  ['hmv', 'HMV', 'jp', q => `https://www.hmv.co.jp/search/keyword_${q}/sort_datedesc/target_ALL/type_sr/`],
  ['diskunion', 'disk union', 'jp', q => `https://diskunion.net/search/product?base_search%5Bkeyword_search%5D=${q}`],
  ['rakuten', 'Rakuten Books', 'jp', q => `https://books.rakuten.co.jp/search?sitem=${q}&g=002`],
  ['discogs', 'Discogs (used copies)', 'all', q => `https://www.discogs.com/search/?q=${q}&type=release`],
  // Apple Music に無いレアな作品も聴けることがあるので、「Listen」の段に YouTube の検索結果へのリンクも出す（作品があるかは確かめない）
  ['youtube', 'Search on YouTube', 'all', q => `https://www.youtube.com/results?search_query=${q}`]
];
// 「Listen」の段に縦に並べる再生系のボタン
const PLAY = new Set(['apple', 'youtube']);
// at: PC 用（ジャケットの下）は pc、スマホ用（共演者の表の下）は sp。どちらか一方だけ見せる（site.css）
const shopLinks = (r, at) => {
  const q = encodeURIComponent(`${leaderNames(r)} ${r.title}`);
  // 試聴できる Apple Music は「Listen」の段に目立つボタンで、販売サイトは「Buy」の段に並べる
  const a = ([k, name, g, u]) => `<a href="${esc(k === 'apple' && COVERS[r.id]?.k === 'it' ? COVERS[r.id].l.replace('/us/', g === 'jp' ? '/jp/' : '/us/') : u(q))}" data-shop="${k}" data-region="${g}" data-r="${esc(r.id)}"${PLAY.has(k) ? ' class="play"' : ''} target="_blank" rel="noopener nofollow"${g === 'jp' ? ' hidden' : ''}>${PLAY.has(k) ? '<svg viewBox="0 0 10 12" width="10" height="12" aria-hidden="true"><path d="M0 0v12l10-6z" fill="currentColor"/></svg>' : ''}${PLAY.has(k) ? `<b>${esc(name)}</b>` : esc(name)}</a>`;
  return `<div class="shop ${at}"><div class="btns listen" role="group" aria-label="${esc(L('listen'))}">${SHOPS.filter(x => PLAY.has(x[0])).map(a).join('')}</div><div class="btns" role="group" aria-label="${esc(L('buy'))}">${SHOPS.filter(x => !PLAY.has(x[0])).map(a).join('')}</div></div>`;
};

const mlink = id => hasPage(id) ? `<a href="${href(pA(id))}">${esc(M[id].name)}</a>` : `<span class="nolink">${esc(M[id].name)}</span>`;
const glink = id => `<a href="${href(pG(id))}">${esc(G[id].name)}</a>`;
// 共有ボタン（スマホは OS の共有画面、パソコンはリンクをコピー。app.js が動かすので、JavaScript が無いときは隠したまま）
const shareBtn = () => `<button type="button" class="share" data-share hidden><svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M9.3 2.6 2.7 6l6.6 3.4" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="9.3" cy="2.6" r="1.9" fill="currentColor"/><circle cx="2.7" cy="6" r="1.9" fill="currentColor"/><circle cx="9.3" cy="9.4" r="1.9" fill="currentColor"/></svg><span>Share</span></button>`;
const nlink = id => G[id] ? glink(id) : M[id] ? mlink(id) : esc(id);
// 前もって調べたジャケット画像（mb/covers.json、tools/covers.js が作る）。画像そのものは置かず、配信元の URL を埋め込む
// レコード（アナログ盤）の発売の一覧（tools/vinyl.js が作る）。作品 ID → {at, v: [[発売日, 国, レーベル, 品番, 注記, 盤の MBID, バーコード], ...]}
const VINYL = fs.existsSync(path.join(__dirname, 'mb', 'vinyl.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'mb', 'vinyl.json'), 'utf8')) : {};
// Discogs の毎月のデータダンプ（CC0）から集めたレコード盤（node tools/discogs.js で作る）。MusicBrainz に無い最近の再発を補う
const DISCOGS = fs.existsSync(path.join(__dirname, 'mb', 'discogs.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'mb', 'discogs.json'), 'utf8')).albums : {};
const COVERS = fs.existsSync(path.join(__dirname, 'mb', 'covers.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'mb', 'covers.json'), 'utf8')) : {};
const coverHit = id => COVERS[id] && COVERS[id].k !== 'none' ? COVERS[id] : null;
// 「見つからない」は 90 日たったら調べ直す（ブラウザ側と tools/covers.js の対象に戻す）
const coverKnown = id => COVERS[id] && (COVERS[id].k !== 'none' || Date.now() - Date.parse(COVERS[id].t) < 90 * 864e5);
// 連絡先のメールアドレス。業者のプログラムに集められにくいよう、HTML には分けて書き、画面では app.js がリンクに組み立てる（JavaScript が動かないときは「[at]」表記のまま）
const MAIL = ['sessionmapnet', 'gmail.com'];
const mailHtml = `<span class="mail" data-u="${MAIL[0]}" data-d="${MAIL[1]}">${MAIL[0]} [at] ${MAIL[1]}</span>`;
const coverImg = (r, big) => { const e = coverHit(r.id); return e ? `<img src="${esc(Covers.src(e, big))}" alt=""${big ? '' : ' loading="lazy"'} decoding="async" referrerpolicy="no-referrer" onload="this.classList.add('ok')" onerror="this.remove()">` : ''; };
const coverCredit = r => { const e = COVERS[r.id]; if (!coverKnown(r.id)) return '';
  return e.k === 'none' ? esc(L('coverNone')) : `${esc(L('coverFrom'))}<a href="${esc(e.k === 'it' ? e.l : 'https://musicbrainz.org/release-group/' + e.id)}" target="_blank" rel="noopener">${e.k === 'it' ? 'Apple Music' : 'Cover Art Archive'}</a>`; };
// リンクカード（og:image）に出すジャケット。サイト内の /cover/ は絶対 URL にする。見つかっていない作品はサイト共通の画像（og.png）のまま
const ogCover = id => { const e = coverHit(id); if (!e) return null; const u = Covers.src(e, true); return u.startsWith('/') ? SITE + u : u; };
const cover = (r, big) => { const h = hash(r.id); return `<span class="cov p${h % 7} v${(h >> 3) % 5}${big ? ' big' : ''}" data-r="${esc(r.id)}"><span class="ld">${esc(leaderNames(r))}</span><span class="t">${esc(r.title)}</span>${coverImg(r, big)}</span>`; };
const pY = y => `year/${y}.html`, pL = l => `label/${urlSlug(l)}.html`, pC = c => `country/${slugify(cName(c))}.html`;
// カードはジャケット（作品へのリンク）と、年・レーベルのリンクを分けて持つ（リンクの入れ子を避ける）
const card = (r, note) => `<div class="cw"><a class="cwa" href="${href(pR(r.id))}">${cover(r)}</a><span class="cap">${ylink(r.year, `<b>${esc(yr(r.year))}</b>`)}${r.label ? ` · ${llink(r.label)}` : ''}${note ? `<br>${note}` : ''}</span></div>`;
// 長い一覧は最初の数件だけ見せ、「Show all」で全部を開く（HTML には全件を書くので検索エンジンには全部見える）
const more = n => `<button type="button" class="more" data-more>${esc(L('showAll', n))}</button>`;
const clip = (cls, items, over) => items.length > over ? `<div class="${cls} clip">${items.join('')}</div>${more(items.length)}` : `<div class="${cls}">${items.join('')}</div>`;
const covers = (list, note) => clip('covers', list.map(r => card(r, note && note(r))), 32);
// ページ内の目次（見出しへジャンプ）
const toc = secs => `<nav class="chips toc" aria-label="${esc(L('onPage'))}">${secs.filter(Boolean).map(([id, t, n]) => `<a href="#${id}" data-jump="${id}">${esc(t)}${n != null ? ` <small>${n.toLocaleString('en')}</small>` : ''}</a>`).join('')}</nav>`;
// 年の並べ替え: 年が不明（0）の作品は最後に回す
const yk = y => y || 1e4;
// 年の表示: 不明（0）は「—」
const yr = y => y ? String(y) : '—';
const byYear = ids => ids.map(id => R[id]).sort((a, b) => yk(a.year) - yk(b.year));
const stat = (n, k) => `<div><b>${n}</b>${esc(L(k))}</div>`;
// 数字をクリックすると、同じページの該当セクションへ移動する（0件のときはリンクにしない）
const jstat = (n, k, id) => n ? `<a href="#${id}" data-jump="${id}"><b>${n}</b>${esc(L(k))}</a>` : stat(n, k);
// 楽器の略号 → 名前（楽器ページの見出しとURLに使う）
const INST = {tp: 'Trumpet', flh: 'Flugelhorn', tb: 'Trombone', frh: 'French horn', tuba: 'Tuba', ss: 'Soprano saxophone', sopranino: 'Sopranino saxophone', as: 'Alto saxophone', ts: 'Tenor saxophone', bs: 'Baritone saxophone',
  sax: 'Saxophone', fl: 'Flute', cl: 'Clarinet', bcl: 'Bass clarinet', whistle: 'Whistle', p: 'Piano', ep: 'Electric piano', key: 'Keyboards', org: 'Organ', vib: 'Vibraphone', g: 'Guitar', b: 'Bass', ds: 'Drums', perc: 'Percussion',
  vln: 'Violin', cello: 'Cello', harp: 'Harp', vo: 'Vocals', arr: 'Arranger', cond: 'Conductor', multi: 'Multi-instruments'};
const instKeys = m => m.inst.split(/,\s*/).filter(Boolean);
const pI = k => `instrument/${slugify(instName(k))}.html`;
const instName = k => INST[k] || k;
const playersOf = k => Object.values(M).filter(m => instKeys(m).includes(k)).sort((a, b) => recsOf(b.id).length - recsOf(a.id).length || a.name.localeCompare(b.name));
const INSTS = Object.keys(INST).filter(k => playersOf(k).length);

const coRows = (list, max, sub) => clip('co', list.map(([cid, n]) => { const tag = hasPage(cid) ? `a class="cr" href="${href(pA(cid))}"` : 'div class="cr nolink"'; return `<${tag}><span class="nm">${esc(M[cid].name)}<small>${esc(sub(cid))}</small></span><span class="tr"><i style="width:${(n / max * 100).toFixed(1)}%"></i></span><span class="n">${n}</span></${tag.split(' ')[0]}>`; }), 40);
const list3 = arr => arr.slice(0, 6).join(', ') + (arr.length > 6 ? ', …' : '');

// ---- 共演ネットワーク図 ----
const netKey = `<div class="netkey"><span><i style="background:var(--npk)"></i>Horns and voice</span><span><i style="background:var(--nbl)"></i>Piano and keyboards</span><span><i style="background:var(--ngr)"></i>Guitar and bass</span><span><i style="background:var(--nor)"></i>Drums and percussion</span></div>`;
const netSection = id => hasNet(id) ? `<section class="band netb" id="map"><div class="in">
    <h2 class="disp">${esc(L('mapTitle'))} <small>${esc(L('mapSub', '\u0000')).replace('\u0000', `<span data-netcount>${Math.min(25, GRAPH.a[GIX.get(id)].length)}</span>`)}</small></h2>
    <div data-net="${esc(id)}" data-mode="page"></div>${netKey}
  </div></section>` : '';

// ---- 各ページの本文 ----
// ページ冒頭の説明文（検索結果と検索エンジン向けに、何のページかを自然な英文 1〜2 文で）
const andList = a => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const lede = t => `<p class="lede">${esc(t)}</p>`;
const artistLede = (m, lead, grp, side, co) => {
  const parts = [lead.length && `${lead.length} as leader`, grp.length && `${grp.length} with groups`, side.length && `${side.length} as sideman`].filter(Boolean);
  const insts = instKeys(m).map(k => INST[k] ? instName(k).toLowerCase() : k).filter(Boolean);
  const top = co.slice(0, 3).map(c => nameOf(c[0]));
  return lede(`${m.name}${insts.length ? ` (${andList(insts)})` : ''} appears on ${pl(lead.length + grp.length + side.length, 'album')} here${parts.length ? ` — ${andList(parts)}` : ''}${top.length ? `, most often with ${andList(top)}` : ''}. Below are the discography, sideman credits and the musicians they recorded with.`);
};
const albumLede = r => {
  const others = r.people.filter(p => !r.lead.includes(p.id)).map(p => nameOf(p.id));
  const feat = others.length ? `, featuring ${others.length > 4 ? others.slice(0, 4).join(', ') + ' and others' : andList(others)}` : '';
  const st = stylesOf(r)[0];
  const what = [r.year && String(r.year), st && st.toLowerCase(), 'album'].filter(Boolean).join(' ');
  const parts = ['personnel', r.tracks.length && 'tracklist', vinylList(r) && 'vinyl editions (original and reissues)'].filter(Boolean);
  return lede(`${r.title} is ${/^[aeiou]/i.test(what) ? 'an' : 'a'} ${what} by ${r.grp ? 'the group ' : ''}${leaderNames(r)}${r.label ? ` on ${r.label}` : ''}${feat}. Below are the ${andList(parts)}, and albums connected by the same players.`);
};
const artistBody = (id, home = false) => {
  const m = M[id], co = coOf(id), max = co.length ? co[0][1] : 1;
  const lead = byYear(m.lead), grp = byYear(m.grp), side = byYear(m.side);
  const roleIn = r => esc(r.people.find(p => p.id === id).role);
  return `
  <section class="band top"><div class="in">
    <div class="headrow"><div class="namecol">
    <div class="nameline">
      <${home ? 'h2' : 'h1'} class="disp"><a class="restart" href="${href(pA(id))}" data-restart>${esc(m.name)}</a></${home ? 'h2' : 'h1'}>
    </div>
    </div>
    <div class="hmeta">${flags(m.cc)}${wikiTitle(id) ? `<a class="wiki" href="${esc(wikiUrl(wikiTitle(id)))}"${wikiLang(wikiTitle(id))[0] === 'en' ? ` data-wiki="${esc(wikiTitle(id))}"` : ` hreflang="${wikiLang(wikiTitle(id))[0]}"`} target="_blank" rel="noopener">Wikipedia</a>` : ''}${shareBtn()}</div></div>
    <div class="statrow"><div class="stats"><div><b>${instKeys(m).map(k => INST[k] ? `<a href="${href(pI(k))}" title="${esc(instName(k))}">${esc(k)}</a>` : esc(k)).join(', ')}</b>${esc(L('inst'))}</div>${jstat(lead.length, 'leadWorks', 'lead')}${jstat(grp.length, 'groupWorks', 'grp')}${jstat(side.length, 'sideWorks', 'side')}${jstat(co.length, 'coPlayers', 'co')}</div>${m.groups.length ? `<div class="chips">${m.groups.map(g => `<a href="${href(pG(g))}">${esc(G[g].name)} <small>${esc(G[g].members.find(p => p.id === id).years)}</small></a>`).join('')}</div>` : ''}</div>
    ${home ? '' : artistLede(m, lead, grp, side, co)}
  </div></section>
  ${home ? '' : netSection(id)}
  <section class="band" id="lead"><div class="in">
    <h2 class="disp">${esc(L('leadWorks'))} <small>${esc(L('nAlbums', lead.length))}</small></h2>
    ${lead.length ? covers(lead, r => r.lead.length > 1 ? `with ${esc(r.lead.filter(x => x !== id).map(nameOf).join(', '))}` : '') : `<p class="empty">${esc(L('noLead'))}</p>`}
  </div></section>
  ${grp.length ? `<section class="band" id="grp"><div class="in">
    <h2 class="disp">${esc(L('groupWorks'))} <small>${esc(L('nAlbums', grp.length))} · ${esc(L('asMember'))}</small></h2>
    ${covers(grp, r => `${esc(G[r.grp].name)} / ${roleIn(r)}`)}
  </div></section>` : ''}
  <section class="band" id="side"><div class="in">
    <h2 class="disp">${esc(L('sideWorks'))} <small>${esc(L('nAlbums', side.length))}</small></h2>
    ${side.length ? covers(side, r => `${esc(leaderNames(r))} / ${roleIn(r)}`) : `<p class="empty">${esc(L('noSide'))}</p>`}
  </div></section>
  <section class="band sec" id="co"><div class="in">
    <h2 class="disp">${esc(L('coPlayers'))} <small>${esc(L('coNote', co.length))}</small></h2>
    ${coRows(co, max, cid => `${M[cid].inst} · ${L('worksN', recsOf(cid).length)}`)}
  </div></section>`;
};

const instBody = k => {
  const ps = playersOf(k), recs = new Set(ps.flatMap(m => recsOf(m.id)));
  const rows = ps.map(m => [m.id, recsOf(m.id).length]);
  return `
  <section class="band top"><div class="in">
    <p class="where">${esc(L('instrument'))} · ${esc(k)}</p>
    <h1 class="disp">${esc(instName(k))}</h1>
    <div class="stats">${stat(ps.length, 'musicians')}${stat(recs.size, 'albums')}</div>
  </div></section>
  <section class="band"><div class="in">
    <h2 class="disp">${esc(L('musicians'))} <small>${esc(L('instNote', ps.length))}</small></h2>
    ${coRows(rows, rows[0][1] || 1, cid => `${M[cid].inst} · ${L('worksN', recsOf(cid).length)}`)}
  </div></section>
  <section class="band sec"><div class="in">
    <h2 class="disp">${esc(L('otherInst'))}</h2>
    <div class="chips">${INSTS.filter(x => x !== k).map(x => `<a href="${href(pI(x))}">${esc(instName(x))} <small>${playersOf(x).length}</small></a>`).join('')}</div>
  </div></section>`;
};

// 国籍（ISO国コード → 英語の国名）
const CNAME = {US: 'United States', JP: 'Japan', BR: 'Brazil', GB: 'United Kingdom', FR: 'France', AT: 'Austria', CZ: 'Czech Republic', IE: 'Ireland', CA: 'Canada', PA: 'Panama'};
const cName = c => CNAME[c] || new Intl.DisplayNames(['en'], {type: 'region'}).of(c);
// 国旗（flag-icons, MIT License の SVG を同梱）。国名はマウスを載せたとき・読み上げ用に付ける
const flagImg = (c, cls = '') => `<img class="flagimg${cls ? ' ' + cls : ''}" src="${href(`assets/flags/${c.toLowerCase()}.svg`)}" alt="" width="40" height="30">`;
const flags = cc => cc.length ? `<span class="flags">${cc.map(c => `<a class="flag" href="${esc(href(pC(c)))}" title="${esc(cName(c))}" aria-label="${esc(cName(c))}">${flagImg(c)}</a>`).join('')}</span>` : '';
const COUNTRIES = [...new Set(Object.values(M).flatMap(m => m.cc))].sort((a, b) => cName(a).localeCompare(cName(b)));
const playersFrom = c => Object.values(M).filter(m => m.cc.includes(c)).sort((a, b) => recsOf(b.id).length - recsOf(a.id).length || a.name.localeCompare(b.name));
const recsLedFrom = c => Object.values(R).filter(r => r.lead.some(x => M[x] && M[x].cc.includes(c))).sort((a, b) => yk(a.year) - yk(b.year) || a.title.localeCompare(b.title));
// 母語での表記（日本語など）。文字種から lang 属性を決める
const nativeLang = s => /[\u3040-\u30ff\u3400-\u9fff]/.test(s) ? 'ja' : '';
// 日本語の名前・題名を添える（アルバムのみ。人の日本語表記は出さない。検索では日本語でも見つかる）
const native = s => s ? `<p class="native"${nativeLang(s) ? ` lang="${nativeLang(s)}"` : ''}>${esc(s)}</p>` : '';

// 年別・レーベル別の一覧（アルバムの年・レーベルのリンク先）
const YEARS = [...new Set(Object.values(R).map(r => r.year))].sort((a, b) => yk(a) - yk(b));
// レーベルは作品数の多い順（同数なら名前順）。一覧と各レーベルページの「ほかのレーベル」で使う
const LABEL_N = Object.values(R).reduce((o, r) => (r.label && (o[r.label] = (o[r.label] || 0) + 1), o), {});
const LABELS = Object.keys(LABEL_N).sort((a, b) => LABEL_N[b] - LABEL_N[a] || a.localeCompare(b));
const recsInYear = y => Object.values(R).filter(r => r.year === y).sort((a, b) => a.title.localeCompare(b.title));
const recsOnLabel = l => Object.values(R).filter(r => r.label === l).sort((a, b) => yk(a.year) - yk(b.year) || a.title.localeCompare(b.title));
// スタイル（Discogs の作品に付いた Hard Bop・Soul-Jazz など）。3 作以上あるスタイルだけ一覧ページを作る
// 共演者を Discogs のクレジットから補った作品（MusicBrainz に演奏者の記載が無いもの。tools/mbimport.js が data.mb.js に書く）
const DGCREW = new Set(D.dgCrew || []);
// 手で入れた共演者（mb/credits.json。ジャケットなどから）。Discogs より優先されるので、出典もこちらを出す
const HANDCREW = fs.existsSync(path.join(__dirname, 'mb', 'credits.json')) ? JSON.parse(fs.readFileSync(path.join(__dirname, 'mb', 'credits.json'), 'utf8')) : {};
const stylesOf = r => (DISCOGS[r.id] || {}).s || [];
const STYLE_N = {};
for (const r of Object.values(R)) for (const st of stylesOf(r)) STYLE_N[st] = (STYLE_N[st] || 0) + 1;
const STYLES = Object.keys(STYLE_N).filter(st => STYLE_N[st] >= 3).sort((a, b) => a.localeCompare(b));
const hasStylePage = st => STYLE_N[st] >= 3;
const pSt = st => `style/${slugify(st)}.html`;
const recsInStyle = st => Object.values(R).filter(r => stylesOf(r).includes(st)).sort((a, b) => yk(a.year) - yk(b.year) || a.title.localeCompare(b.title));
// 一覧ページの題名は「Hard Bop Albums」「Cool Jazz Albums」のようにスタイル名＋ Albums
const styleAlbums = st => `${st} Albums`;
const stlink = st => hasStylePage(st) ? `<a href="${href(pSt(st))}">${esc(st)}</a>` : `<span>${esc(st)}</span>`;
const ylink = (y, inner) => `<a href="${href(pY(y))}">${inner || esc(y)}</a>`;
const llink = (l, inner) => l ? `<a href="${href(pL(l))}">${inner || esc(l)}</a>` : '';
const listBody = (where, h1, rs, statsHtml, note, otherTitle, chips) => `
  <section class="band top"><div class="in">
    <p class="where">${where}</p>
    <h1 class="disp">${esc(h1)}</h1>
    <div class="stats">${statsHtml}</div>
  </div></section>
  <section class="band"><div class="in">
    <h2 class="disp">${esc(L('albums'))}</h2>
    ${covers(rs, note)}
  </div></section>
  <section class="band sec"><div class="in">
    <h2 class="disp">${otherTitle}</h2>
    <div class="chips">${chips}</div>
  </div></section>`;
const yearBody = y => {
  const rs = recsInYear(y);
  return listBody(`<a href="${href('list.html')}#ix-years">${esc(L('yearWord'))}</a>`, yr(y), rs, stat(rs.length, rs.length === 1 ? 'albumOne' : 'albums'), r => `${esc(leaderNames(r))}`,
    esc(L('otherYears')), YEARS.filter(x => x !== y).map(x => `<a href="${href(pY(x))}">${yr(x)} <small>${recsInYear(x).length}</small></a>`).join(''));
};
const countryBody = c => {
  const ps = playersFrom(c), rs = recsLedFrom(c), rows = ps.map(m => [m.id, recsOf(m.id).length]);
  return `
  <section class="band top"><div class="in">
    <p class="where">${esc(L('countryWord'))}</p>
    <div class="nameline"><h1 class="disp">${esc(cName(c))}</h1>${flagImg(c, 'big')}</div>
    <div class="stats">${stat(ps.length, 'musicians')}</div>
    ${toc([['c-mus', L('musicians'), ps.length], rs.length && ['c-alb', L('ledAlbums'), rs.length], ['c-oth', L('otherCountries'), null]])}
  </div></section>
  <section class="band" id="c-mus"><div class="in">
    <h2 class="disp">${esc(L('musicians'))} <small>${esc(L('countryNote', ps.length))}</small></h2>
    ${coRows(rows, Math.max(1, ...rows.map(x => x[1])), cid => `${M[cid].inst} · ${L('worksN', recsOf(cid).length)}`)}
  </div></section>
  ${rs.length ? `<section class="band" id="c-alb"><div class="in">
    <h2 class="disp">${esc(L('ledAlbums'))} <small>${esc(L('nAlbums', rs.length))}</small></h2>
    ${covers(rs, r => esc(leaderNames(r)))}
  </div></section>` : ''}
  <section class="band sec" id="c-oth"><div class="in">
    <h2 class="disp">${esc(L('otherCountries'))}</h2>
    <div class="chips">${COUNTRIES.filter(x => x !== c).map(x => `<a href="${href(pC(x))}">${flagImg(x, 'chip')}${esc(cName(x))} <small>${playersFrom(x).length}</small></a>`).join('')}</div>
  </div></section>`;
};
const labelBody = l => {
  const rs = recsOnLabel(l);
  return listBody(`<a href="${href('list.html')}#ix-labels">${esc(L('labelWord'))}</a>`, l, rs, stat(rs.length, rs.length === 1 ? 'albumOne' : 'albums'), r => `${esc(leaderNames(r))}`,
    esc(L('otherLabels')), LABELS.filter(x => x !== l).map(x => `<a href="${href(pL(x))}">${esc(x)} <small>${LABEL_N[x]}</small></a>`).join(''));
};

const styleBody = st => {
  const rs = recsInStyle(st);
  return listBody(`<a href="${href('list.html')}#ix-styles">${esc(L('styleWord'))}</a>`, st, rs, stat(rs.length, rs.length === 1 ? 'albumOne' : 'albums'), r => `${esc(leaderNames(r))}`,
    esc(L('otherStyles')), STYLES.filter(x => x !== st).map(x => `<a href="${href(pSt(x))}">${esc(x)} <small>${STYLE_N[x]}</small></a>`).join(''));
};

const groupBody = id => {
  const g = G[id], recs = byYear(g.recs);
  return `
  <section class="band top"><div class="in">
    <p class="where">${esc(L('group'))}</p>
    <h1 class="disp">${esc(g.name)}</h1>
    <div class="stats">${stat(g.members.length, 'members')}${stat(recs.length, 'groupWorksStat')}</div>
    ${lede(`${g.name} is a jazz group${g.members.length ? ` whose members include ${g.members.length > 5 ? g.members.slice(0, 5).map(p => nameOf(p.id)).join(', ') + ' and others' : andList(g.members.map(p => nameOf(p.id)))}` : ''}. Below are their ${pl(recs.length, 'album')} and the members with their years in the group.`)}
  </div></section>
  <section class="band"><div class="in">
    <h2 class="disp">${esc(L('albums'))} <small>${esc(L('nAlbums', recs.length))}</small></h2>
    ${recs.length ? covers(recs, r => esc(L('membersOnRec', r.people.filter(p => isMember(id, p.id)).length))) : `<p class="empty">${esc(L('noGroupWorks'))}</p>`}
  </div></section>
  <section class="band sec"><div class="in">
    <h2 class="disp">${esc(L('members'))} <small>${esc(L('memberOrder'))}</small></h2>
    <div class="scroll"><table>
      <thead><tr><th>${esc(L('thMusician'))}</th><th>${esc(L('thRole'))}</th><th>${esc(L('thYears'))}</th><th class="num">${esc(L('thInDb'))}</th></tr></thead>
      <tbody>${g.members.map(p => `<tr><td>${mlink(p.id)}</td><td><span class="role">${esc(p.role)}</span></td><td class="yr">${esc(p.years || '—')}</td><td class="num">${recsOf(p.id).length}</td></tr>`).join('')}</tbody>
    </table></div>
  </div></section>`;
};

// アルバムのページの「On vinyl」: 初出盤と再発盤を古い順に。最初の盤が録音年の翌年までなら「Original」、ここ 5 年の盤は「Recent」
// どの盤にも Discogs（品番で検索。中古の出品にもたどり着ける）、Recent の盤には Buy（Amazon の CD・レコードをアーティスト名とタイトルで検索。品番では見つからないことが多い。日本語のブラウザなら Amazon.co.jp）のリンク
// 雑誌の付録として出たレコード（お店では買えない）には Buy を付けない
const PARTWORK = /Jazz на виниле|Jazz (at|@) 33/i;
const vkey = (date, label, cat, cc) => date.slice(0, 4) + '|' + (cat ? cat.toLowerCase().replace(/[^a-z0-9]/g, '') : label.toLowerCase().replace(/[^a-z0-9]/g, '') + cc);
const vinylList = r => {
  const now = new Date().getFullYear();
  // MusicBrainz の盤
  const mb = ((VINYL[r.id] || {}).v || []).map(([date, cc, label, cat, note, mbid, bc]) => ({date, cc, label, cat, note, bc, url: `https://musicbrainz.org/release/${mbid}`}));
  // Discogs の盤は、MusicBrainz と同じ年・品番のものを除いたうえで、ここ 5 年の盤・（MusicBrainz に無ければ）初出の頃の盤・（MusicBrainz に 1 枚も無く数が多すぎなければ）全部
  const dg0 = DISCOGS[r.id] || {v: []};
  const seen = new Set(mb.map(o => vkey(o.date, o.label, o.cat, o.cc)));
  const orig = o => +o.date.slice(0, 4) && r.year && +o.date.slice(0, 4) <= r.year + 1;
  const mbOrig = mb.some(orig);
  const dg = dg0.v.map(([date, cc, label, cat, note, rid]) => ({date, cc, label, cat, note, dg: rid, url: `https://www.discogs.com/release/${rid}`}))
    .filter(o => { const k = vkey(o.date, o.label, o.cat, o.cc); if (seen.has(k)) return false; seen.add(k); return true; })
    .filter(o => +o.date.slice(0, 4) >= now - 5 || (!mbOrig && orig(o)) || (!mb.length && dg0.v.length <= 40));
  const v = [...mb, ...dg].sort((a, b) => (a.date.slice(0, 4) || '9999').localeCompare(b.date.slice(0, 4) || '9999'));
  if (!v.length) return '';
  const items = v.map(({date, cc, label, cat, note, bc, url, dg: rid}, i) => {
    const y = +date.slice(0, 4);
    const dq = encodeURIComponent(cat ? `${label} ${cat}` : `${leaderNames(r)} ${r.title}`), bq = encodeURIComponent(`${leaderNames(r)} ${r.title}`);
    const dhref = rid ? url : `https://www.discogs.com/search/?q=${dq}&type=release&format_exact=Vinyl`;
    const links = `<span class="vlinks">${y >= now - 5 && !PARTWORK.test(note) ? `<a class="vbuy" data-region="intl" href="https://www.amazon.com/s?k=${bq}&i=popular&tag=${AMZ_TAG.com}" target="_blank" rel="noopener nofollow">${esc(L('vinylBuy'))}</a><a class="vbuy" data-region="jp" href="https://www.amazon.co.jp/s?k=${bq}&i=popular&tag=${AMZ_TAG.jp}" target="_blank" rel="noopener nofollow" hidden>${esc(L('vinylBuy'))}</a>` : ''}<a href="${esc(dhref)}" target="_blank" rel="noopener${rid ? '' : ' nofollow'}">${esc(L('vinylDiscogs'))}</a></span>`;
    const tag = i === 0 && y && r.year && y <= r.year + 1 ? `<span class="vtag">${esc(L('vinylOrig'))}</span>` : y >= now - 5 ? `<span class="vtag new">${esc(L('vinylNew'))}</span>` : '';
    return `<li><a class="vy" href="${esc(url)}" target="_blank" rel="noopener${rid ? '' : ' nofollow'}">${esc(date ? date.slice(0, 4) : '—')}</a><span class="vl"><b>${esc(label || '—')}</b>${cat ? ` <small>${esc(cat)}</small>` : ''}${tag}${note ? `<em>${esc(note)}</em>` : ''}</span><span class="vc"><span${cc ? ` title="${esc(cName(cc))}"` : ''}>${esc(cc)}</span>${links}</span></li>`;
  });
  const src = dg.length ? `${esc(L('vinylSrc2'))} (<a href="https://www.discogs.com/master/${dg0.m}" target="_blank" rel="noopener">data provided by Discogs</a>)` : esc(L('vinylSrc'));
  return `<section class="band sec"><div class="in">
    <h2 class="disp">${esc(L('vinyl'))} <small>${esc(L('vinylSub', v.length))}</small></h2>
    ${clip('vinyl', items, 30)}
    <p class="vsrc">${src}</p>
  </div></section>`;
};
const trackList = r => {
  if (!r.tracks.length) return '';
  const shared = r.tracks.filter(t => hasSongPage(t.key)).length;
  return `<section class="band sec"><div class="in">
    <h2 class="disp">${esc(L('tracks'))} <small>${esc(L('tracksSub', r.tracks.length, shared))}</small></h2>
    <ol class="tracks${r.tracks.length > 8 ? ' two' : ''}">${r.tracks.map(t => {
      const others = songRecs(t.key).filter(x => x !== r.id).length;
      const name = others ? `<a href="${href(pS(t.key))}">${esc(t.title)}</a>` : `<span class="plain">${esc(t.title)}</span>`;
      return `<li><span class="no">${t.no}</span><span class="tt">${name}${t.note ? ` <small>${esc(t.note)}</small>` : ''}${others ? ` <a class="also" href="${href(pS(t.key))}">${esc(L('also', others))}</a>` : ''}</span></li>`;
    }).join('')}</ol>
  </div></section>`;
};

const albumBody = id => {
  const r = R[id], ids = new Set(r.people.map(p => p.id));
  const rel2 = Object.values(R).filter(o => o.id !== id).map(o => [o, o.people.filter(p => ids.has(p.id)).length]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1] || yk(a[0].year) - yk(b[0].year));
  return `
  <section class="band"><div class="in rec">
    <div>${cover(r, true)}<p class="credit" data-credit="${esc(r.id)}"${coverKnown(r.id) ? ' data-fixed' : ''}>${coverCredit(r)}</p>${shopLinks(r, 'pc')}</div>
    <div>
      <p class="where">${r.lead.map(nlink).join(' &amp; ')}${r.grp ? esc(L('groupCredit')) : ''}</p>
      <h1 class="disp">${esc(r.title)}</h1>
      ${native(r.native)}
      <div class="facts"><span>${ylink(r.year, esc(L('year', yr(r.year))))}</span>${r.label ? `<span>${llink(r.label)}</span>` : ''}<span>${esc(L('nPlayers', r.people.length))}</span>${shareBtn()}</div>
      ${stylesOf(r).length ? `<p class="stytags" title="${esc(L('styleSrc'))}">${stylesOf(r).map(stlink).join('')}</p>` : ''}
      ${albumLede(r)}
      <table>
        <thead><tr><th>${esc(L('thMusician'))}</th><th>${esc(L('thRole'))}</th><th class="num">${esc(L('thInDb'))}</th></tr></thead>
        <tbody>${r.people.map(p => `<tr><td>${mlink(p.id)}${r.lead.includes(p.id) ? `<span class="ldr">${esc(L('leader'))}</span>` : isMember(r.grp, p.id) ? `<span class="ldr mem">${esc(L('member'))}</span>` : ''}</td><td><span class="role">${esc(p.role)}</span></td><td class="num">${recsOf(p.id).length}</td></tr>`).join('')}</tbody>
      </table>
      ${DGCREW.has(id) && HANDCREW[id] && HANDCREW[id].p ? `<p class="vsrc">${esc(L('crewSrcHand'))}</p>` : DGCREW.has(id) && (DISCOGS[id] || {}).pr ? `<p class="vsrc">${esc(L('crewSrc'))} (<a href="https://www.discogs.com/release/${DISCOGS[id].pr}" target="_blank" rel="noopener">data provided by Discogs</a>)</p>` : ''}
      ${shopLinks(r, 'sp')}
    </div>
  </div></section>
  ${trackList(r)}
  ${vinylList(r)}
  <section class="band sec"><div class="in">
    <h2 class="disp">${esc(L('related'))} <small>${esc(L('relatedSub', rel2.length))}</small></h2>
    ${rel2.length ? covers(rel2.map(x => x[0]), o => esc(L('sharedPlayers', rel2.find(x => x[0] === o)[1]))) : `<p class="empty">${esc(L('noRelated'))}</p>`}
  </div></section>`;
};

const songBody = key => {
  const s = S[key], recs = byYear(songRecs(key)), players = new Map();
  for (const r of recs) for (const p of r.people) players.set(p.id, (players.get(p.id) || 0) + 1);
  const list = [...players].sort((a, b) => b[1] - a[1] || M[a[0]].name.localeCompare(M[b[0]].name));
  return `
  <section class="band top"><div class="in">
    <p class="where">${esc(L('song'))}</p>
    <h1 class="disp">${esc(s.title)}</h1>
    <div class="stats">${stat(recs.length, recs.length === 1 ? 'albumOne' : 'onAlbums')}</div>
  </div></section>
  <section class="band"><div class="in">
    <h2 class="disp">${esc(L('onAlbums'))} <small>${esc(L('chrono'))}</small></h2>
    ${covers(recs, r => { const a = s.apps.filter(x => x.rid === r.id); return `${esc(leaderNames(r))} · ${esc(L('trackNo', a.map(x => x.no).join(', '), a.length))}`; })}
  </div></section>
  <section class="band sec"><div class="in">
    <h2 class="disp">${esc(L('playedThis'))} <small>${esc(L('playedNote'))}</small></h2>
    ${coRows(list, recs.length, cid => M[cid].inst)}
  </div></section>`;
};

const indexBody = () => {
  // 並べ替えは記号（‘Doc’ などの引用符）とアクセントを無視して、頭文字ごとにまとまるようにする
  const sk = n => n.normalize('NFD').replace(/[^\p{L}\p{N} ]/gu, '').trim();
  // ミュージシャンとグループは A–Z の後に、数字や日本語などで始まるもの（A–Z の「#」）を並べる
  // 分解しても A–Z にならない文字（Ł・Ø など）は、近いローマ字に寄せてから頭文字を決める（Łukasz は L、Øyvind は O）
  const fold = n => n.normalize('NFD').replace(/[Łł]/g, 'L').replace(/[Øø]/g, 'O').replace(/[Ææ]/g, 'A').replace(/[Œœ]/g, 'O').replace(/[ĐđÐð]/g, 'D').replace(/[Þþ]/g, 'T').replace(/ß/g, 's');
  const notAz = n => !/^[A-Za-z]/.test(fold(n).replace(/[^A-Za-z0-9]/g, ''));
  const ms = Object.values(M).filter(m => hasPage(m.id)).sort((a, b) => notAz(a.name) - notAz(b.name) || sk(a.name).localeCompare(sk(b.name), 'en', {sensitivity: 'base'}));
  const rs = Object.values(R).sort((a, b) => yk(a.year) - yk(b.year) || a.title.localeCompare(b.title));
  const gs = Object.values(G).sort((a, b) => notAz(a.name) - notAz(b.name) || a.name.localeCompare(b.name));
  const ss = Object.values(S).filter(s => hasSongPage(s.key)).sort((a, b) => songRecs(b.key).length - songRecs(a.key).length || a.title.localeCompare(b.title));
  const item = (p, name, sub, id) => `<a href="${href(p)}"${id ? ` id="${id}"` : ''}><b>${esc(name)}</b><small>${esc(sub)}</small></a>`;
  const ini = n => { const c = fold(n).replace(/[^A-Za-z0-9]/g, '')[0]; return c && /[A-Za-z]/.test(c) ? c.toUpperCase() : '#'; };
  // A–Z の絞り込み（レーベル・グループ・曲・アルバム）: 並び順はそのままで、押した頭文字の項目だけを出す（app.js）
  const azf = names => { const cs = [...new Set(names.map(ini))].sort((x, y) => (x === '#') - (y === '#') || x.localeCompare(y)); return `<nav class="az" aria-label="A–Z" data-azf><button type="button" class="on" data-az="">All</button>${cs.map(c => `<button type="button" data-az="${c}">${c}</button>`).join('')}</nav>`; };
  const azi = (html, name) => html.replace('<a ', `<a data-i="${ini(name)}" `);
  const seen = new Set(), firstOf = m => { const c = ini(m.name); if (seen.has(c)) return ''; seen.add(c); return `m-${c === '#' ? 'num' : c}`; };
  // 頭文字が変わるところに見出しを入れる（A–Z の飛び先）
  const msHtml = ms.flatMap(m => { const id = firstOf(m), row = item(pA(m.id), m.name, L('worksShort', recsOf(m.id).length)); return id ? [`<h3 class="ltr" id="${id}">${id === 'm-num' ? '#' : id.slice(2)}</h3>`, row] : [row]; });
  const az = `<nav class="az" aria-label="A–Z">${[...seen].sort((x, y) => (x === "#") - (y === "#") || x.localeCompare(y)).map(c => `<a href="#m-${c === '#' ? 'num' : c}" data-jump="m-${c === '#' ? 'num' : c}">${c}</a>`).join('')}</nav>`;
  return `
  <section class="band top"><div class="in"><h1 class="disp">${esc(L('index'))}</h1>
    <div class="stats">${stat(ms.length, 'musicians')}${stat(gs.length, 'groups')}${stat(rs.length, 'albums')}</div>
    ${toc([['ix-musicians', L('musicians'), ms.length], ['ix-years', L('years'), YEARS.length], ['ix-labels', L('labels'), LABELS.length], ['ix-styles', L('styles'), STYLES.length], ['ix-countries', L('countries'), COUNTRIES.length], ['ix-instruments', L('instruments'), INSTS.length], ['ix-groups', L('groups'), gs.length], ['ix-sharedSongs', L('sharedSongs'), ss.length], ['ix-albums', L('albums'), rs.length]])}
  </div></section>
  <section class="band" id="ix-musicians"><div class="in"><h2 class="disp">${esc(L('musicians'))}</h2>
    ${az}${clip('list rows', msHtml, 40)}
  </div></section>
  <section class="band sec" id="ix-years"><div class="in"><h2 class="disp">${esc(L('years'))}</h2>
    ${clip('list', YEARS.map(y => item(pY(y), yr(y), L('worksShort', recsInYear(y).length))), 40)}
  </div></section>
  <section class="band sec" id="ix-labels"><div class="in"><h2 class="disp">${esc(L('labels'))}</h2>
    ${azf(LABELS)}${clip('list', LABELS.map(l => azi(item(pL(l), l, L('worksShort', LABEL_N[l])), l)), 40)}
  </div></section>
  <section class="band sec" id="ix-styles"><div class="in"><h2 class="disp">${esc(L('styles'))}</h2>
    ${clip('list', STYLES.map(st => item(pSt(st), st, L('worksShort', STYLE_N[st]))), 40)}
  </div></section>
  <section class="band sec" id="ix-countries"><div class="in"><h2 class="disp">${esc(L('countries'))}</h2>
    ${clip('list', COUNTRIES.map(c => `<a href="${href(pC(c))}"><b>${flagImg(c, 'chip')}${esc(cName(c))}</b><small>${esc(pl(playersFrom(c).length, 'musician'))}</small></a>`), 40)}
  </div></section>
  <section class="band sec" id="ix-instruments"><div class="in"><h2 class="disp">${esc(L('instruments'))}</h2>
    ${clip('list', INSTS.map(k => item(pI(k), instName(k), pl(playersOf(k).length, 'musician'))), 40)}
  </div></section>
  <section class="band sec" id="ix-groups"><div class="in"><h2 class="disp">${esc(L('groups'))}</h2>
    ${azf(gs.map(g => g.name))}${clip('list two', gs.map(g => azi(item(pG(g.id), g.name, `${L('peopleShort', g.members.length)} · ${L('worksShort', g.recs.length)}`), g.name)), 40)}
  </div></section>
  <section class="band sec" id="ix-sharedSongs"><div class="in"><h2 class="disp">${esc(L('sharedSongs'))}</h2>
    ${azf(ss.map(s => s.title))}${clip('list', ss.map(s => azi(item(pS(s.key), s.title, L('worksShort', songRecs(s.key).length)), s.title)), 40)}
  </div></section>
  <section class="band sec" id="ix-albums"><div class="in"><h2 class="disp">${esc(L('albums'))}</h2>
    ${azf(rs.map(r => r.title))}${clip('list two', rs.map(r => azi(item(pR(r.id), r.title, `${yr(r.year)} · ${leaderNames(r)}`), r.title)), 40)}
  </div></section>`;
};

// ---- 構造化データ（schema.org）----
const who = id => G[id] ? {'@type': 'MusicGroup', name: G[id].name, url: abs(pG(id))} : {'@type': 'Person', name: M[id].name, ...(hasPage(id) ? {url: abs(pA(id))} : {})};
const ldArtist = id => ({'@context': 'https://schema.org', '@type': 'Person', name: M[id].name, url: abs(pA(id)), description: `${M[id].inst}`, ...(wikiTitle(id) ? {sameAs: wikiUrl(wikiTitle(id))} : {}), ...(M[id].native ? {alternateName: M[id].native} : {}), ...(M[id].cc.length ? {nationality: M[id].cc.map(c => ({'@type': 'Country', name: cName(c)}))} : {}),
  memberOf: M[id].groups.map(g => ({'@type': 'MusicGroup', name: G[g].name, url: abs(pG(g))}))});
const ldGroup = id => ({'@context': 'https://schema.org', '@type': 'MusicGroup', name: G[id].name, url: abs(pG(id)),
  member: G[id].members.map(p => ({'@type': 'Person', name: M[p.id].name, ...(hasPage(p.id) ? {url: abs(pA(p.id))} : {})})),
  album: G[id].recs.map(r => ({'@type': 'MusicAlbum', name: R[r].title, url: abs(pR(r))}))});
const ldAlbum = id => { const r = R[id]; return {'@context': 'https://schema.org', '@type': 'MusicAlbum', name: r.title, ...(r.native ? {alternateName: r.native} : {}), url: abs(pR(id)), ...(r.year ? {datePublished: String(r.year)} : {}),
  byArtist: r.lead.map(who), contributor: r.people.filter(p => !r.lead.includes(p.id)).map(p => ({'@type': 'Person', name: M[p.id].name, ...(hasPage(p.id) ? {url: abs(pA(p.id))} : {})})),
  numTracks: r.tracks.length, track: r.tracks.length ? {'@type': 'ItemList', numberOfItems: r.tracks.length, itemListElement: r.tracks.map(t => ({'@type': 'ListItem', position: t.no, item: {'@type': 'MusicRecording', name: t.title, duration: isoDur(t.sec)}}))} : undefined}; };
const ldSong = key => ({'@context': 'https://schema.org', '@type': 'MusicComposition', name: S[key].title, url: abs(pS(key)),
  recordedAs: S[key].apps.map(a => ({'@type': 'MusicRecording', name: S[key].title, inAlbum: {'@type': 'MusicAlbum', name: R[a.rid].title, url: abs(pR(a.rid))}}))});

// ---- ページ枠 ----
const CSS_HREF = 'assets/style.css';
const shell = ({p, title, desc, body, label, ld, home = false, lead, net = false, sec, secs, img, card}) => {
  // 年・レーベルなど一覧系のページは「Home > Index > 種類（Index の該当欄）> このページ」にする
  const secK = sec && `list.html#${sec[0]}`, secL = sec && L(sec[1]);
  const asset = f => rel(`assets/${f}`);
  const json = ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : '';
  return `<!DOCTYPE html>
<html lang="${lang}" data-theme="${THEME}" translate="no" data-lang="${lang}" data-root="${p.includes('/') ? '../' : ''}">
<head>
<meta charset="utf-8">
${home ? homeGo() : ''}<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google" content="notranslate">
<link rel="icon" href="${rel('favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${rel('favicon-32.png')}" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="${rel('apple-touch-icon.png')}">
<meta name="theme-color" content="${THEME_COLOR}">
<!-- Cloudflare Web Analytics（訪問者数の計測。Cookie は使わない）--><script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "33b05b8a8afe47a48956f7e7be052c96"}'></script>
<title>${esc(title)}${home ? '' : ' | SessionMap'}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(abs(p))}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="SessionMap">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(abs(p))}">
<meta property="og:locale" content="en_US">
${img ? `<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary">` : `<meta property="og:image" content="${esc(card || SITE + '/og.png')}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">`}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Noto+Sans+JP:wght@400;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${asset('style.css')}">
${json}
</head>
<body>
<header class="band hd">
  <div class="in">
    <div class="bar">
      <div class="logo"><a class="brand disp" translate="no" href="${href('index.html')}">Session<b>Map</b></a><span class="tag">The jazz discography linked by musicians</span></div>
      <form class="sw" action="${href('list.html')}" role="search">
        <input id="q" type="search" autocomplete="off" data-idx="${asset('search.js')}" placeholder="${esc(L('search'))}" aria-label="${esc(L('searchLabel'))}">
        <div id="res" hidden></div>
      </form>
      <nav class="nav"><span id="cst"></span><a href="${href('list.html')}">${esc(L('index'))}</a></nav>
    </div>
    <div class="trail" id="trail" aria-label="${esc(L('trail'))}" data-top="${esc(pA(ROOT))}" data-k="${esc(p)}" data-l="${esc(label)}"${home ? ' data-home="1"' : ''}${sec ? ` data-sec-k="${esc(secK)}" data-sec-l="${esc(secL)}"` : ''}${secs ? ` data-secs="${esc(JSON.stringify(secs))}"` : ''}${lead && (G[lead] || hasPage(lead)) ? ` data-lead-k="${esc(G[lead] ? pG(lead) : pA(lead))}" data-lead-l="${esc(nameOf(lead))}"` : ''}>${
      // 初めから「Home > （リーダー >）このページ」を入れておく（app.js が辿った経路に書き換える。空だと後から行が増えて本文がずれる）
      [`<a href="${href('index.html')}">Home</a>`, ...(sec ? [`<a href="${href('list.html')}">${esc(L('index'))}</a>`, `<a href="${href('list.html')}#${sec[0]}">${esc(secL)}</a>`] : []), ...(lead && (G[lead] || hasPage(lead)) ? [`<a href="${href(G[lead] ? pG(lead) : pA(lead))}">${esc(nameOf(lead))}</a>`] : []), `<span class="now">${esc(label)}</span>`].join('<i>&gt;</i>')}</div>
  </div>
</header>
<main>${body}</main>
<footer class="band sec"><div class="in"><p>${esc(L('footer'))}</p><p class="rights">${esc(L('rights'))}</p><p class="rights amz">As an Amazon Associate, SessionMap earns from qualifying purchases.</p><p class="contact"><b>${esc(L('contact'))}:</b> ${mailHtml} — ${esc(L('contactFor'))}</p></div></footer>
<script src="${asset('covers.js')}"></script>
<script src="${asset('covers-meta.js')}"></script>
${net ? `<script src="${asset('net.js')}"></script>
<script src="${asset('graph.js')}"></script>
` : ''}<script src="${asset('app.js')}"></script>
</body>
</html>
`;
};

// ---- 書き出し ----
fs.rmSync(OUT, {recursive: true, force: true});
const written = [];
const write = (p, html) => {
  const f = path.join(OUT, p);
  fs.mkdirSync(path.dirname(f), {recursive: true});
  fs.writeFileSync(f, html);
  written.push(p);
};
const ctx = {M, G};
{
  // 同じタイトルが2つ目以降に出たら（同じ年・同じ名義の同名作品など）、区別の言葉（dis。無ければ番号）をタイトルに添える
  const seenTitle = new Map();
  const page = o => {
    const n = (seenTitle.get(o.title) || 0) + 1;
    seenTitle.set(o.title, n);
    if (n > 1) { const tag = o.dis && !seenTitle.has(o.title.replace(' – ', ` [${o.dis}] – `)) ? o.dis : `#${n}`; o = {...o, title: o.title.includes(' – ') ? o.title.replace(' – ', ` [${tag}] – `) : `${o.title} [${tag}]`}; seenTitle.set(o.title, 1); }
    cur = o.p; write(o.p, shell(o));
  };
  // TOP: 紹介文 + 起点ミュージシャンのページ
  cur = 'index.html';
  page({p: 'index.html', title: L('tHome'), desc: `${L('intro')} ${L('dIndex', Object.keys(M).length)}`, label: M[ROOT].name, home: true,
    body: artistBody(ROOT), net: true,
    ld: {'@context': 'https://schema.org', '@type': 'WebSite', name: 'SessionMap', url: abs('index.html'), inLanguage: lang}});
  cur = 'list.html';
  page({p: 'list.html', title: L('tIndex'), desc: L('dIndex', Object.keys(M).length), label: L('index'), body: indexBody(),
    // 欄へのリンク（list#ix-labels など）で開いたときのパンくず「Home > Index > Label」用
    // 目次の各欄（Labels など）も同じ名前でパンくずに出す
    secs: Object.fromEntries(['musicians', 'years', 'labels', 'styles', 'countries', 'instruments', 'groups', 'sharedSongs', 'albums'].map(x => [`ix-${x}`, x === 'sharedSongs' ? 'Songs' : L(x)]))});
  for (const id of Object.keys(M).filter(hasPage)) {
    cur = pA(id);
    const m = M[id];
    page({p: pA(id), title: L('tArtist', tName(id)), desc: L('dArtist', m, m.lead.length, m.grp.length, m.side.length, coOf(id).length), label: m.name, body: artistBody(id), ld: ldArtist(id), net: hasNet(id), card: cardImg(id)});
  }
  for (const id of Object.keys(G)) {
    cur = pG(id);
    page({p: pG(id), title: L('tGroup', G[id].name), desc: L('dGroup', G[id].name, G[id].members.length, G[id].recs.length), label: G[id].name, body: groupBody(id), ld: ldGroup(id)});
  }
  for (const id of Object.keys(R)) {
    cur = pR(id);
    const r = R[id];
    page({p: pR(id), dis: r.label, title: L('tAlbum', r.title, leaderNames(r), r.year), desc: L('dAlbum', r.title, leaderNames(r), r.year, r.label, list3(r.people.map(x => M[x.id].name))), label: r.title, body: albumBody(id), ld: ldAlbum(id), lead: r.lead[0], img: ogCover(id)});
  }
  for (const y of YEARS) {
    cur = pY(y);
    page({p: pY(y), title: L('tYear', y), desc: L('dYear', y, recsInYear(y).length, list3(recsInYear(y).map(r => `${r.title} (${leaderNames(r)})`))), label: yr(y), body: yearBody(y), sec: ['ix-years', 'years']});
  }
  for (const l of LABELS) {
    cur = pL(l);
    page({p: pL(l), title: L('tLabel', l), desc: L('dLabel', l, recsOnLabel(l).length, list3(recsOnLabel(l).map(r => `${r.title} (${yr(r.year)})`))), label: l, body: labelBody(l), sec: ['ix-labels', 'labels']});
  }
  for (const st of STYLES) {
    cur = pSt(st);
    const rs = recsInStyle(st);
    page({p: pSt(st), title: L('tStyle', st), desc: L('dStyle', st, rs.length, list3(rs.map(r => `${r.title} (${leaderNames(r)})`))), label: st, body: styleBody(st), sec: ['ix-styles', 'styles']});
  }
  for (const c of COUNTRIES) {
    cur = pC(c);
    page({p: pC(c), title: L('tCountry', cName(c)), desc: L('dCountry', cName(c), playersFrom(c).length, list3(playersFrom(c).map(m => m.name))), label: cName(c), body: countryBody(c), sec: ['ix-countries', 'countries']});
  }
  for (const k of INSTS) {
    cur = pI(k);
    page({p: pI(k), title: L('tInst', instName(k)), desc: L('dInst', instName(k), playersOf(k).length, list3(playersOf(k).map(m => m.name))), label: instName(k), body: instBody(k), sec: ['ix-instruments', 'instruments']});
  }
  for (const key of Object.keys(S).filter(hasSongPage)) {
    cur = pS(key);
    const recs = byYear(songRecs(key));
    page({p: pS(key), title: L('tSong', S[key].title), desc: L('dSong', S[key].title, recs.length, list3(recs.map(r => `${r.title} (${leaderNames(r)}${r.year ? `, ${r.year}` : ''})`))), label: '♪ ' + S[key].title, body: songBody(key), ld: ldSong(key)});
  }
  // 検索用の索引（パスは言語ルートからの相対）
  const idx = [
    // ページの無い人（1 作だけ）は、その作品のページへ
    ...Object.values(M).filter(m => hasPage(m.id) || recsOf(m.id).length).map(m => hasPage(m.id) ? ['a', pA(m.id), m.name, `${m.inst} · ${L('worksShort', recsOf(m.id).length)}`, m.native || ''] : ['a', pR(recsOf(m.id)[0]), m.name, `${m.inst} · ${R[recsOf(m.id)[0]].title}`, m.native || '']),
    ...Object.values(G).map(g => ['g', pG(g.id), g.name, `${L('group')} · ${L('worksShort', g.recs.length)}`]),
    ...Object.values(R).map(r => ['r', pR(r.id), r.title, `${yr(r.year)} · ${leaderNames(r)}`, r.native || '']),
    ...Object.keys(S).filter(hasSongPage).map(k => ['s', pS(k), '♪ ' + S[k].title, `${L('song')} · ${L('worksShort', songRecs(k).length)}`])
  ];
  fs.mkdirSync(path.join(OUT, 'assets'), {recursive: true});
  fs.writeFileSync(path.join(OUT, 'assets', 'search.js'), `window.SEARCH=${JSON.stringify(idx)};\n`);
}

// 共有アセット
const css = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
fs.writeFileSync(path.join(OUT, 'assets', 'style.css'), css + fs.readFileSync(path.join(__dirname, 'site.css'), 'utf8'));
fs.copyFileSync(path.join(__dirname, 'covers.js'), path.join(OUT, 'assets', 'covers.js'));
fs.copyFileSync(path.join(__dirname, 'app.js'), path.join(OUT, 'assets', 'app.js'));
// タブ・ホーム画面のアイコン（icons/icon.svg が元。PNG は icon.svg から書き出したもの。favicon.ico は 32px の PNG をそのまま使う）
for (const [from, to] of [['icon.svg', 'favicon.svg'], ['favicon-32.png', 'favicon-32.png'], ['favicon-32.png', 'favicon.ico'], ['apple-touch-icon.png', 'apple-touch-icon.png'], ['og.png', 'og.png']]) fs.copyFileSync(path.join(__dirname, 'icons', from), path.join(OUT, to));
fs.copyFileSync(path.join(__dirname, 'net.js'), path.join(OUT, 'assets', 'net.js'));
// パスは言語ルートからの相対（app.js が root を付ける）
fs.writeFileSync(path.join(OUT, 'assets', 'graph.js'), `window.GRAPH=${JSON.stringify(GRAPH)};\n`);
// 国旗: データに出てくる国の分だけコピー（SVG が無ければ生成を止める）
fs.mkdirSync(path.join(OUT, 'assets', 'flags'), {recursive: true});
for (const c of COUNTRIES) {
  const f = path.join(__dirname, 'flags', c.toLowerCase() + '.svg');
  if (!fs.existsSync(f)) throw new Error(`flags/${c.toLowerCase()}.svg がありません（flag-icons の flags/4x3 から追加してください）`);
  fs.copyFileSync(f, path.join(OUT, 'assets', 'flags', c.toLowerCase() + '.svg'));
}
fs.copyFileSync(path.join(__dirname, 'flags', 'LICENSE.txt'), path.join(OUT, 'assets', 'flags', 'LICENSE.txt'));
const meta = {};
for (const r of Object.values(R)) if (!coverKnown(r.id)) meta[r.id] = {t: r.title, q: Covers.term(r, ctx), k: Covers.artistKeys(r, ctx), ...(r.native ? {n: r.native} : {}), ...(Covers.nativeTerm(r, ctx) ? {j: Covers.nativeTerm(r, ctx)} : {})};
fs.writeFileSync(path.join(OUT, 'assets', 'covers-meta.js'), `window.COVER_META=${JSON.stringify(meta)};\n`);

// sitemap.xml / robots.txt
const uniqPaths = [...new Set(written)];
// 更新日（lastmod）は書かない。ビルドのたびに全ページが「今日」になり、あてにならない日付だと Google に判断されるため
const urls = uniqPaths.map(p => `  <url><loc>${esc(abs(p))}</loc></url>`);
// 1 ファイルの上限は 5 万件。余裕をみて 2 万 5 千件ずつ sitemap-N.xml に分け、sitemap.xml はそれらの目次（サイトマップインデックス）にする
const SM_SIZE = 25000, smFiles = [];
for (let i = 0; i < urls.length; i += SM_SIZE) {
  const name = `sitemap-${smFiles.length + 1}.xml`; smFiles.push(name);
  fs.writeFileSync(path.join(OUT, name), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.slice(i, i + SM_SIZE).join('\n')}\n</urlset>\n`);
}
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${smFiles.map(n => `  <sitemap><loc>${esc(abs(n))}</loc></sitemap>`).join('\n')}\n</sitemapindex>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);

// ---- X に手で投稿するための「今日の投稿」ページ（/post）----
// 毎日 1 人（HOME の候補 POOL から日付で決める）の相関図の画像と本文を出し、スマホでは画像と本文をそのまま共有画面へ渡せる。
// 運営者が使うだけのページなので、検索エンジンには出さない（noindex。sitemap にも入れない）
{
  const h = id => require('crypto').createHash('sha1').update('post:' + id).digest('hex');
  // 並びは id から決める（候補が増減しても、ほかの人の順番が大きく崩れない）
  const order = POOL.filter(hasNet).sort((a, b) => h(a) < h(b) ? -1 : 1);
  const posts = order.map(id => {
    const nb = GRAPH.a[GIX.get(id)].slice(0, 25), name = i => GRAPH.n[i][1];
    return {n: M[id].name, u: abs(pA(id)).replace(/\.html$/, ''), img: cardImg(id).replace(SITE, ''),
      top: nb.slice(0, 5).map(([i, w]) => [name(i), w]), more: Math.max(0, nb.length - 5), all: nb.map(([i]) => name(i))};
  });
  fs.writeFileSync(path.join(OUT, 'post.html'), `<!DOCTYPE html>
<html lang="en" data-theme="${THEME}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Today's post | SessionMap</title>
<link rel="stylesheet" href="assets/style.css">
<style>
body{max-width:640px;margin:0 auto;padding:16px}
.pd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:8px 0 14px}
.pd b{font-size:18px}
.pd button,.pa button,.pa a{font:inherit;font-weight:700;font-size:15px;padding:10px 16px;border-radius:99px;border:1px solid currentColor;background:none;color:inherit;cursor:pointer;text-decoration:none;text-align:center}
.pa{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
.pa .main{grid-column:1/-1;background:var(--mus);border-color:var(--mus);color:#111}
img.pc{width:100%;height:auto;aspect-ratio:1200/630;border-radius:8px;display:block;background:#000}
textarea{width:100%;box-sizing:border-box;font:inherit;font-size:15px;line-height:1.5;padding:12px;border-radius:8px;background:rgba(255,255,255,.05);color:inherit;border:1px solid rgba(255,255,255,.2);resize:vertical}
h2{font-size:14px;margin:18px 0 6px;opacity:.7}
#msg{min-height:1.4em;font-weight:700;color:var(--mus)}
</style>
</head>
<body>
<div class="pd"><button type="button" id="prev" aria-label="Previous day">←</button><b id="day"></b><button type="button" id="next" aria-label="Next day">→</button></div>
<img class="pc" id="img" alt="" width="1200" height="630">
<div class="pa">
  <button type="button" class="main" id="share">Share image + text</button>
  <button type="button" id="copy">Copy text</button>
  <a id="save" download target="_blank">Save image</a>
  <a id="intent" target="_blank" rel="noopener">Open X (text)</a>
  <button type="button" id="copyalt">Copy ALT text</button>
</div>
<p id="msg"></p>
<h2>Text</h2>
<textarea id="text" rows="11" readonly></textarea>
<h2>ALT text (image description)</h2>
<textarea id="alt" rows="5" readonly></textarea>
<script>
// 1 日 1 人。日本時間の日付で、2026-12-21 を 1 人目として順番に回る。?d=2027-01-05 でほかの日も見られる
var P = ${JSON.stringify(posts)};
var START = Date.UTC(2026, 11, 21), DAY = 864e5, blob = null;
var jst = function () { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); };
var q = new URLSearchParams(location.search).get('d');
var cur = Date.parse((q && /^\\d{4}-\\d{2}-\\d{2}$/.test(q) ? q : jst()) + 'T00:00:00Z');
var $ = function (id) { return document.getElementById(id); };
var say = function (t) { $('msg').textContent = t; clearTimeout(say.t); say.t = setTimeout(function () { $('msg').textContent = ''; }, 2500); };
var copy = function (t) { return navigator.clipboard.writeText(t).then(function () { return true; }, function () { var a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); var ok = document.execCommand('copy'); a.remove(); return ok; }); };
var post = function () { var n = P.length, i = ((Math.round((cur - START) / DAY) % n) + n) % n; return P[i]; };
var show = function () {
  var p = post(), d = new Date(cur).toISOString().slice(0, 10);
  $('day').textContent = d + (d === jst() ? ' (today)' : '');
  history.replaceState(null, '', d === jst() ? location.pathname : '?d=' + d);
  var text = 'Musicians who recorded most with ' + p.n + '\\n\\n' + p.top.map(function (x) { return x[0] + ' (' + x[1] + ')'; }).join('\\n') + (p.more ? '\\n\\u2026and ' + p.more + ' more' : '') + '\\n\\n' + p.u;
  $('text').value = text;
  $('alt').value = 'Session map of ' + p.n + ': the musicians who recorded most with ' + p.n + ' \\u2014 ' + p.all.join(', ') + '.';
  $('img').src = p.img; $('img').alt = $('alt').value;
  $('save').href = p.img; $('save').setAttribute('download', p.u.split('/').pop() + '.png');
  $('intent').href = 'https://x.com/intent/post?text=' + encodeURIComponent(text);
  // 共有のときにすぐ渡せるよう、画像は先に読み込んでおく（読み込みを待つと、スマホでは共有画面が開かないことがある）
  blob = null; var want = p.img;
  fetch(p.img).then(function (r) { return r.blob(); }).then(function (b) { if (post().img === want) blob = b; });
};
$('prev').onclick = function () { cur -= DAY; show(); };
$('next').onclick = function () { cur += DAY; show(); };
$('copy').onclick = function () { copy($('text').value).then(function (ok) { say(ok ? 'Text copied' : 'Could not copy'); }); };
$('copyalt').onclick = function () { copy($('alt').value).then(function (ok) { say(ok ? 'ALT text copied' : 'Could not copy'); }); };
$('share').onclick = function () {
  var text = $('text').value;
  if (!blob) { say('Image is still loading\\u2026'); return; }
  var file = new File([blob], $('save').getAttribute('download'), {type: 'image/png'});
  // canShare が無い・false を返すブラウザでも、share が使えるなら試す（失敗したら理由を出す）
  var why = function (e) { $('msg').textContent = 'Could not share the image (' + (e && e.name || e) + ', canShare: ' + (navigator.canShare ? navigator.canShare({files: [file]}) : 'none') + '). Use "Save image" and "Copy text".'; };
  if (!navigator.share) { why('no share'); return; }
  navigator.share({files: [file], text: text}).catch(function (e) { if (e.name !== 'AbortError') why(e); });
  // 本文のコピーはここではしない（Safari では、共有画面を開いた直後にクリップボードへ書き込むと共有が止まる。
  // X のアプリが本文を受け取らなかったときは「Copy text」で貼り付ける）
};
show();
</script>
</body>
</html>
`);
  console.log(`post: ${posts.length} 人（/post）`);
}

console.log(`pages: ${written.length}`);
console.log(`site url: ${SITE}${SITE === 'https://example.com' ? '  (仮のURL。公開時は SITE_URL を指定して再生成)' : ''}`);
