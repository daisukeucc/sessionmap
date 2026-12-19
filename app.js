// 静的サイト版のクライアント処理: 辿った経路・検索・ジャケット画像。
// ページの中身は HTML に書き出し済みなので、このスクリプトが動かなくても閲覧とリンク移動はできる。
{
const H = document.documentElement, root = H.dataset.root || '', lang = 'en';
const T = {
  en: {index: 'Index', home: 'Home',notFound: 'No matches', coverSearching: 'Searching for cover art…', coverNone: 'No cover art found (generated sleeve shown)', coverFrom: 'Cover art: ', coverLoading: n => `Loading covers ${n}`, coverBlocked: 'Cover art is unavailable here'}
};
const L = (k, ...a) => { const v = T[lang][k]; return typeof v === 'function' ? v(...a) : v; };
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
// 検索の索引や経路は x.html の形で持っているので、リンクにするときに拡張子を外す
const go = p => { const [u, h] = p.split('#'); return ((root + u).replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '') || './') + (h ? '#' + h : ''); };

// ---- 辿った経路（タブごと・言語共通）----
const tr = document.getElementById('trail');
let trailSec = () => {};
if (tr) {
  let t = [];
  try { t = JSON.parse(sessionStorage.getItem('trail2') || '[]'); } catch (e) {}
  if (!Array.isArray(t)) t = [];
  let k = tr.dataset.k, l = tr.dataset.l;
  // TOP・ミュージシャン・年・レーベルのページ、または検索から移動してきたページでは経路を始め直す
  let fromSearch = false;
  try { fromSearch = sessionStorage.getItem('trail-reset') === '1'; sessionStorage.removeItem('trail-reset'); } catch (e) {}
  // ミュージシャンのページは経路を始め直すが、Index から開いたときだけ「Home > Index > ミュージシャン」にする
  const before = t.filter(x => x.k !== k).pop(), fromIndex = k.startsWith('artist/') && !fromSearch && !!before && before.k.startsWith('list.html');
  if (tr.dataset.home === '1' || fromSearch || k === 'list.html' || k.startsWith('artist/') || k.startsWith('year/') || k.startsWith('label/') || k.startsWith('country/')) t = [];
  if (fromIndex) t = [{k: 'list.html', l: L('index')}];
  // Index の年・レーベルなどの欄（パンくずの「Label」など）から来たときは「Home > Index > Label」にする
  let secs = {};
  try { secs = JSON.parse(tr.dataset.secs || '{}'); } catch (e) {}
  const h = decodeURIComponent(location.hash.slice(1));
  if (k === 'list.html' && secs[h]) { t = [{k, l: L('index')}]; k = `list.html#${h}`; l = secs[h]; }
  // 年・レーベル・スタイル・国・楽器のページは「Home > Index > 種類 > このページ」から始める（種類は Index の該当欄へのリンク）
  if (tr.dataset.secK) t = [{k: 'list.html', l: L('index')}, {k: tr.dataset.secK, l: tr.dataset.secL}];
  // アルバムのページは「リーダー（アーティスト / グループ）> アルバム」にする。
  // ただし年・レーベル・スタイルのページから来たときは「Index > 種類 > 年 / レーベル / スタイル > アルバム」
  if (tr.dataset.leadK) {
    const rest = t.filter(x => x.k !== k), prev = rest.pop();
    t = prev && /^(year|label|country|style)\//.test(prev.k) ? [...rest.filter(x => x.k.startsWith('list.html')).slice(-2), prev] : [{k: tr.dataset.leadK, l: tr.dataset.leadL}];
  }
  const i = t.findIndex(x => x.k === k);
  if (i >= 0) t = t.slice(0, i + 1); else t.push({k, l});
  t = t.slice(-14);
  const name = x => x.k === 'list.html' ? L('index') : x.l;
  const draw = () => {
    try { sessionStorage.setItem('trail2', JSON.stringify(t)); } catch (e) {}
    // 先頭にはいつも Home を置く（TOP でも「Home > 起点のアーティスト」）
    const items = t.map(x => x.k === k ? `<span class="now">${esc(name(x))}</span>` : `<a href="${esc(go(x.k))}">${esc(name(x))}</a>`);
    tr.innerHTML = [`<a href="${esc(go('index.html'))}">${esc(L('home'))}</a>`, ...items].join('<i>&gt;</i>');
    tr.scrollLeft = tr.scrollWidth;
  };
  draw();
  // Index の目次（Labels など）を押したら「Home > Index > Labels」にする
  if (tr.dataset.k === 'list.html') trailSec = id => {
    if (!secs[id]) return;
    k = `list.html#${id}`;
    t = [{k: 'list.html', l: L('index')}, {k, l: secs[id]}];
    draw();
    try { history.replaceState(history.state, '', `#${id}`); } catch (e) {}
  };
}

// ---- 販売リンク: ブラウザが日本語設定なら日本のお店に切り替える ----
const JP = (navigator.languages || [navigator.language || '']).some(x => /^ja\b/i.test(x));
if (JP) document.querySelectorAll('.shop a[data-region], .vinyl a[data-region]').forEach(a => { if (a.dataset.region !== 'all') a.hidden = a.dataset.region !== 'jp'; });
// 日本以外は、ブラウザの言語設定の地域（en-GB なら GB）か言語（de なら ドイツ）に合う国の Amazon へ。合う国が無ければ amazon.com のまま
const AMZ_C = {GB: 'co.uk', IE: 'co.uk', DE: 'de', AT: 'de', CH: 'de', LU: 'de', FR: 'fr', BE: 'com.be', IT: 'it', ES: 'es', NL: 'nl', SE: 'se', PL: 'pl', CA: 'ca', AU: 'com.au', BR: 'com.br', MX: 'com.mx', IN: 'in', TR: 'com.tr', SG: 'sg', AE: 'ae', SA: 'sa'};
const AMZ_L = {de: 'de', fr: 'fr', it: 'it', es: 'es', nl: 'nl', sv: 'se', pl: 'pl', tr: 'com.tr'};
const amzHost = (() => {
  const [l, r] = (navigator.languages || [navigator.language || ''])[0].split('-');
  return AMZ_C[(r || '').toUpperCase()] || (r ? '' : AMZ_L[(l || '').toLowerCase()]) || '';
})();
// Amazon アソシエイトの表示（フッター）: 日本語設定なら日本語に
if (JP) document.querySelectorAll('footer .amz').forEach(p => { p.textContent = 'Amazonのアソシエイトとして、SessionMapは適格販売により収入を得ています。'; });
// Global Earning の対象の国（カナダ・英国・ドイツ・フランス・イタリア・スペイン・オランダ・ポーランド・スウェーデン）の Amazon に
// 合う人は書き換えない: ストア ID 付きの Amazon.com のリンクのままにすれば、Amazon が現地の Amazon の同じ商品に案内し、報酬も付く。
// それ以外の国（オーストラリア・インドなど）は、報酬は付かないので、ストア ID を外して現地の Amazon へ
const AMZ_GLOBAL = new Set(['ca', 'co.uk', 'de', 'fr', 'it', 'es', 'nl', 'pl', 'se']);
if (!JP && amzHost && !AMZ_GLOBAL.has(amzHost)) document.querySelectorAll('a[href^="https://www.amazon.com/"]').forEach(a => { a.href = a.href.replace('https://www.amazon.com/', `https://www.amazon.${amzHost}/`).replace(/&tag=[^&]*/, ''); a.textContent = a.textContent.replace(/^Amazon$/, `Amazon.${amzHost}`); });

// ---- Wikipedia: ブラウザの言語設定に合う版の記事へ差し替える（その言語の記事が無ければ英語版のまま）----
const WLANGS = (() => {
  const out = [];
  for (const x of navigator.languages || [navigator.language || 'en']) {
    const [w, ...rest] = x.toLowerCase().split('-');
    if (w === 'en') break; // 英語の方が優先なら英語版のまま
    if (!out.some(o => o.w === w)) out.push({w, r: rest.join('-')});
  }
  return out;
})();
const zhPath = r => /tw|hant/.test(r) ? 'zh-tw' : /hk|mo/.test(r) ? 'zh-hk' : /cn|hans/.test(r) ? 'zh-cn' : /sg/.test(r) ? 'zh-sg' : 'wiki';
const wikiLocalize = scope => {
  if (!WLANGS.length) return;
  const pref = WLANGS.map(o => o.w + (o.r ? '-' + o.r : '')).join(',');
  scope.querySelectorAll('a[data-wiki]').forEach(async a => {
    const t = a.dataset.wiki, ck = `wiki-v1|${pref}|${t}`;
    let v = null;
    try { v = JSON.parse(localStorage.getItem(ck)); } catch (e) {}
    if (!v) {
      try {
        const j = await (await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&origin=*&redirects=1&prop=langlinks&lllimit=max&titles=' + encodeURIComponent(t))).json();
        const ll = (j.query.pages[0] || {}).langlinks || [], o = WLANGS.find(o => ll.some(x => x.lang === o.w));
        v = o ? {lang: o.w, url: `https://${o.w}.wikipedia.org/${o.w === 'zh' ? zhPath(o.r) : 'wiki'}/${encodeURIComponent(ll.find(x => x.lang === o.w).title.replace(/ /g, '_'))}`} : {lang: 'en'};
        try { localStorage.setItem(ck, JSON.stringify(v)); } catch (e) {}
      } catch (e) { return; } // 取得できなければ英語版のまま
    }
    if (v.url && a.isConnected) { a.href = v.url; a.hreflang = v.lang; }
  });
};
wikiLocalize(document);

// ---- 概要の数字 → 同じページの該当セクションへ（固定ヘッダーの高さ分ずらす）----
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-jump]');
  if (!a) return;
  const el = document.getElementById(a.dataset.jump), hd = document.querySelector('header');
  if (!el) return;
  e.preventDefault();
  if (a.closest('.toc')) trailSec(a.dataset.jump);
  openClip(el.closest('.clip'));
  jumpBack(el);
  // 横向きのスマホではヘッダーが隠れるので、その分はずらさない
  const off = hd && !SHORT.matches ? hd.offsetHeight : 0;
  window.scrollTo({top: el.getBoundingClientRect().top + scrollY - off - 10});
  if (hd && SHORT.matches) hd.classList.add('away');
});

// ---- 横向きのスマホ: 下へスクロールしたらヘッダーを隠し、上へスクロールしたら出す ----
const SHORT = matchMedia('(max-height:500px) and (orientation:landscape)');
(() => {
  const hd = document.querySelector('header.hd');
  if (!hd) return;
  let y0 = scrollY;
  // 検索窓に入力中・検索結果を表示中は隠さない
  const busy = () => (document.activeElement && document.activeElement.id === 'q') || !(document.getElementById('res') || {hidden: true}).hidden;
  addEventListener('scroll', () => {
    const y = scrollY, d = y - y0;
    if (!SHORT.matches || y < hd.offsetHeight) hd.classList.remove('away');
    else if (d > 6 && !busy()) hd.classList.add('away');
    else if (d < -6) hd.classList.remove('away');
    if (Math.abs(d) > 6 || y < hd.offsetHeight) y0 = y;
  }, {passive: true});
  if (SHORT.addEventListener) SHORT.addEventListener('change', () => hd.classList.remove('away'));
})();

// ---- 長い一覧の「Show all」: 隠していた残りを開く（A–Z などで隠れた項目へ飛ぶときも開く）----
// 開いた一覧・A–Z の絞り込み・スクロール位置はこのページの履歴に覚えておき、戻るボタンで戻ったときに元に戻す
const clips = [...document.querySelectorAll('.clip')], azfs = [...document.querySelectorAll('[data-azf]')];
const remember = o => { try { history.replaceState({...(history.state || {}), ...o}, ''); } catch (e) {} };
const openClip = box => {
  if (!box || box.classList.contains('open')) return;
  box.classList.add('open');
  const b = box.nextElementSibling;
  if (b && b.matches('[data-more]')) b.remove();
  remember({open: clips.filter(c => c.classList.contains('open')).map(c => clips.indexOf(c))});
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-more]');
  if (b) openClip(b.previousElementSibling);
});

// ---- 共有ボタン: OS の共有画面が使えるとき（主にスマホ）はそれを開き、使えないときはページの URL をコピーする ----
document.querySelectorAll('[data-share]').forEach(b => { b.hidden = false; });
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-share]');
  if (!b) return;
  const url = document.querySelector('link[rel=canonical]')?.href || location.href.split('#')[0];
  const title = document.title.replace(/ \| SessionMap$/, '');
  const touch = matchMedia('(pointer: coarse)').matches;
  if (touch && navigator.share) { try { await navigator.share({title, url}); } catch (err) {} return; }
  const label = b.querySelector('span');
  // クリップボードの API が使えないとき（古いブラウザなど）は、隠した入力欄を使ってコピーする
  let ok = false;
  try { await navigator.clipboard.writeText(url); ok = true; } catch (err) {
    const t = document.createElement('textarea'); t.value = url; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch (err2) {} t.remove();
  }
  if (!ok) return;
  label.textContent = 'Link copied'; b.classList.add('done');
  clearTimeout(b._t); b._t = setTimeout(() => { label.textContent = 'Share'; b.classList.remove('done'); }, 1800);
});

// ---- A–Z の絞り込み（レーベル一覧）: 押した頭文字の項目だけを出す。All で元に戻す ----
const azPick = b => {
  const nav = b.closest('[data-azf]'), box = nav.nextElementSibling, c = b.dataset.az;
  nav.querySelectorAll('[data-az]').forEach(x => x.classList.toggle('on', x === b));
  if (c) openClip(box);
  box.querySelectorAll('a[data-i]').forEach(a => { a.hidden = !!c && a.dataset.i !== c; });
  remember({az: azfs.map(n => n.querySelector('[data-az].on')?.dataset.az || '')});
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-azf] [data-az]');
  if (b) azPick(b);
});

// ---- 戻るボタンで戻ったとき: 開いていた一覧と A–Z の絞り込みを元に戻し、離れたときの位置へスクロールする ----
// （ブラウザがページを丸ごと覚えていたときはそのまま戻るので、何もしない）
addEventListener('pagehide', () => remember({y: Math.round(scrollY)}));
(() => {
  const st = history.state;
  if (!st || !(st.open?.length || st.az?.some(Boolean))) return;
  (st.open || []).forEach(i => openClip(clips[i]));
  (st.az || []).forEach((c, i) => { const b = c && azfs[i]?.querySelector(`[data-az="${CSS.escape(c)}"]`); if (b) azPick(b); });
  if (st.y == null) return;
  const y = st.y, put = () => { if (Math.abs(scrollY - y) > 2) scrollTo(0, y); };
  put(); addEventListener('load', put, {once: true});
})();

// ---- ページの先頭から少しでも下にいるとき（欄へのリンクで途中に着いたときも）右下に「一番上へ」ボタンを出す ----
(() => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'totop'; b.hidden = true; b.setAttribute('aria-label', 'Back to top');
  b.innerHTML = '<svg viewBox="0 0 12 12" width="16" height="16" aria-hidden="true"><path d="M6 11V1.5M1.5 6 6 1.5 10.5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  b.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));
  document.body.append(b);
  let on = false;
  const check = () => { const want = scrollY > 200; if (want !== on) { on = want; b.hidden = !on; } };
  addEventListener('scroll', check, {passive: true}); addEventListener('load', check); check();
})();

// 数字から下へ移動したら、移動先の見出しの行の中央に「元の位置へ戻る」ボタンを出す（自分で上へ戻ったら消す）
const jumpBack = (() => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'jumpback'; b.hidden = true; b.innerHTML = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 11V1.5M1.5 6 6 1.5 10.5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Back</span>';
  b.setAttribute('aria-label', 'Back to where you were');
  let y0 = 0;
  const hide = () => { b.hidden = true; if (b.parentElement) b.parentElement.classList.remove('hasback'); };
  b.addEventListener('click', () => { hide(); window.scrollTo({top: y0}); });
  addEventListener('scroll', () => { if (!b.hidden && scrollY <= y0 + 40) hide(); }, {passive: true});
  addEventListener('hashchange', hide);
  return target => {
    const h = target.querySelector('h2');
    if (!h) return;
    hide(); y0 = scrollY; h.append(b); h.classList.add('hasback'); b.hidden = false;
  };
})();

// ---- 共演ネットワーク図（net.js / graph.js を読み込んだページだけ）----
if (window.SessionNet && window.GRAPH) document.querySelectorAll('[data-net]').forEach(box => {
  const G = window.GRAPH, mode = box.dataset.mode;
  const hist = [];
  let cur = box.dataset.net, going = false;
  const back = document.getElementById('here-back');
  const api = SessionNet.mount(box, G, cur, {
    mode, k: mode === 'explore' ? 16 : 25, href: go,
    height: mode === 'explore' ? W => W < 600 ? W * 1.3 : Math.min(580, Math.max(440, W * .6)) : undefined,
    onCenter: id => {
      if (!going) hist.push(cur);
      going = false; cur = id;
      if (back) back.hidden = !hist.length;
    }
  });
  if (back && api) back.addEventListener('click', () => { if (!hist.length) return; going = true; api.center(hist.pop()); });
});

// ---- 検索 ----
const q = document.getElementById('q'), res = document.getElementById('res');
// 検索用の索引（作品が増えるほど大きくなる）は、ページを開いたときではなく検索欄を使い始めたときに読み込む
let IDX = window.SEARCH || [], idxLoading = null;
const loadIdx = () => idxLoading || (idxLoading = new Promise(ok => {
  const s = document.createElement('script');
  s.src = q.dataset.idx;
  s.onload = () => { IDX = window.SEARCH || []; ok(); };
  s.onerror = () => { idxLoading = null; ok(); };
  document.head.appendChild(s);
}));
let hits = [], sel = 0;
const showHits = () => {
  const s = q.value.trim().toLowerCase();
  if (!s) { res.hidden = true; return; }
  if (!IDX.length) { loadIdx().then(() => { if (IDX.length) showHits(); }); return; }
  const order = {a: 0, g: 1, r: 2, s: 3};
  hits = IDX.filter(x => x[2].toLowerCase().includes(s) || (x[4] || '').toLowerCase().includes(s)).sort((a, b) => order[a[0]] - order[b[0]]).slice(0, 14);
  sel = 0;
  res.innerHTML = hits.length ? hits.map((x, i) => `<a href="${esc(go(x[1]))}" class="${i === sel ? 'on' : ''}"><span>${esc(x[2])}${x[4] && x[0] === 'r' ? ` ${esc(x[4])}` : ''}</span><small>${esc(x[3])}</small></a>`).join('') : `<p class="empty" style="margin:8px 10px">${esc(L('notFound'))}</p>`;
  res.hidden = false;
};
if (q && res) {
  q.addEventListener('input', showHits);
  ['focus', 'pointerdown'].forEach(ev => q.addEventListener(ev, loadIdx, {once: true}));
  q.addEventListener('keydown', e => {
    if (res.hidden || !hits.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length;
      [...res.children].forEach((a, i) => a.classList.toggle('on', i === sel));
    } else if (e.key === 'Escape') res.hidden = true;
  });
  const markSearch = () => { try { sessionStorage.setItem('trail-reset', '1'); } catch (e) {} };
  q.form.addEventListener('submit', e => { if (hits.length) { e.preventDefault(); markSearch(); location.href = go(hits[sel][1]); } });
  res.addEventListener('click', e => { if (e.target.closest('a')) markSearch(); });
  // アーティスト名（見出し）のリンクも、検索から開いたときと同じく経路を始め直す
  document.addEventListener('click', e => { if (e.target.closest('a[data-restart]')) markSearch(); });
  document.addEventListener('click', e => { if (!e.target.closest('.sw')) res.hidden = true; });
}

// ---- ジャケット画像（iTunes Search API → MusicBrainz / Cover Art Archive）----
const META = window.COVER_META || {}, C = window.Covers;
const CKEY = 'covers-v2';
let cache = {};
try { cache = JSON.parse(localStorage.getItem(CKEY) || '{}'); } catch (e) {}
const saveCache = () => { try { localStorage.setItem(CKEY, JSON.stringify(cache)); } catch (e) {} };
const lists = {}, queue = [];
let fails = 0, stopped = false;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const status = t => { const el = document.getElementById('cst'); if (el) el.textContent = t; };
const jsonp = url => new Promise((ok, ng) => {
  const cb = 'itcb' + Math.random().toString(36).slice(2), s = document.createElement('script');
  const done = () => { clearTimeout(t); delete window[cb]; s.remove(); };
  const t = setTimeout(() => { done(); ng(new Error('timeout')); }, 10000);
  window[cb] = d => { done(); ok(d); };
  s.onerror = () => { done(); ng(new Error('blocked')); };
  s.src = url + '&callback=' + cb;
  document.head.appendChild(s);
});
const lookup = async m => {
  if (!lists[m.q]) { lists[m.q] = (await jsonp(C.itunesUrl(m.q))).results || []; await sleep(1500); }
  let hit = C.pickByKeys(lists[m.q], m.t, m.k, m.n);
  if (!hit) { hit = C.pickByKeys((await jsonp(C.itunesUrl(`${m.q} ${m.t}`))).results || [], m.t, m.k, m.n); await sleep(1500); }
  if (!hit && m.j) { hit = C.pickByKeys((await jsonp(C.itunesUrl(m.j, 'jp'))).results || [], m.t, m.k, m.n); await sleep(1500); }
  if (hit) return {k: 'it', a: hit.artworkUrl100, l: hit.collectionViewUrl, from: 'Apple Music'};
  try {
    const r = await fetch(C.mbUrlFor(m.t, m.q), {headers: {Accept: 'application/json'}});
    await sleep(1100);
    const g = r.ok ? C.pickMb(await r.json(), {title: m.t}) : null;
    if (g) return {k: 'mb', id: g.id, l: 'https://musicbrainz.org/release-group/' + g.id, from: 'Cover Art Archive'};
  } catch (e) {}
  return {k: 'none'};
};
const paint = (el, e) => {
  if (!e || e.k === 'none' || el.querySelector('img')) return;
  const img = new Image();
  img.alt = '';
  img.referrerPolicy = 'no-referrer';
  img.onload = () => img.classList.add('ok');
  img.onerror = () => img.remove();
  img.src = C.src(e, el.classList.contains('big'));
  el.appendChild(img);
};
const credit = id => {
  const p = document.querySelector(`[data-credit="${id}"]`), e = cache[id];
  // ジャケット検索で Apple Music の作品が見つかっていれば、検索結果ではなく作品ページへ直接リンクする
  if (e && e.k === 'it' && e.l) document.querySelectorAll(`a[data-shop="apple"][data-r="${id}"]`).forEach(a => { a.href = e.l.replace('/us/', a.dataset.region === 'jp' ? '/jp/' : '/us/'); });
  if (!p || p.hasAttribute('data-fixed')) return; // 前もって調べた作品は build.js が書いた表記のまま
  p.innerHTML = !e ? (stopped ? '' : esc(L('coverSearching')))
    : e.k === 'none' ? esc(L('coverNone'))
    : `${esc(L('coverFrom'))}<a href="${esc(e.l)}" target="_blank" rel="noopener">${esc(e.from)}</a>`;
};
const run = async () => {
  while (queue.length && !stopped) {
    status(L('coverLoading', queue.length));
    const id = queue.shift();
    try { cache[id] = await lookup(META[id]); saveCache(); fails = 0; }
    catch (e) { if (++fails >= 2) { stopped = true; status(L('coverBlocked')); } }
    document.querySelectorAll(`.cov[data-r="${id}"]`).forEach(el => { el.classList.remove('srch'); paint(el, cache[id]); });
    credit(id);
  }
  // 止まったとき（制限など）は、検索待ちの輪も消す
  document.querySelectorAll('.cov.srch').forEach(el => el.classList.remove('srch'));
  if (!stopped) status('');
};
if (C) {
  const seen = new Set();
  document.querySelectorAll('.cov[data-r]').forEach(el => {
    const id = el.dataset.r;
    if (cache[id]) paint(el, cache[id]);
    // まだ調べていない作品は、検索しているあいだも読み込み中の輪を出す（srch）
    else if (META[id]) { el.classList.add('srch'); if (!seen.has(id)) { seen.add(id); queue.push(id); } }
  });
  document.querySelectorAll('[data-credit]').forEach(p => credit(p.dataset.credit));
  run();
}
}

// ---- 連絡先: 分けて書いたメールアドレスを、画面ではクリックできるリンクに組み立てる ----
for (const s of document.querySelectorAll('.mail[data-u]')) {
  const m = s.dataset.u + '@' + s.dataset.d, a = document.createElement('a');
  a.href = 'mailto:' + m; a.textContent = m; s.replaceWith(a);
}

// ---- 別のページから「#見出し」付きで来たとき（Label → 索引の Labels など）も、固定ヘッダーの高さ分ずらして見出しを見せる ----
if (location.hash.length > 1) {
  const goHash = () => {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1))), hd = document.querySelector('header');
    if (!el) return;
    const off = hd && !matchMedia('(max-height:500px) and (orientation:landscape)').matches ? hd.offsetHeight : 0;
    window.scrollTo({top: el.getBoundingClientRect().top + scrollY - off - 10});
  };
  requestAnimationFrame(goHash);
  addEventListener('load', goHash, {once: true});
}
