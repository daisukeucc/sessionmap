// 共演ネットワーク図（ブラウザと Node の両方で使える。外部ライブラリなし）
//   SessionNet.build(nodes, recs, K)  共演グラフを作る（build.js と 1 ファイル版の両方で使う）
//     nodes: [{id, name, inst, count, path}]   recs: [[参加者id, ...], ...]   K: 1 人あたり残す共演者の数
//     返り値 {n: [[id, name, 主な楽器, 作品数, path], ...], a: [[[相手の番号, 共演作数], ...], ...]}
//   SessionNet.mount(el, graph, centerId, opt)  el の中に図を描く
//     opt.mode: 'page'（名前はその人のページへのリンク）/ 'explore'（名前を押すと図の中心が移る）
//     opt.href: path -> URL、opt.onCenter: 中心が変わったときに呼ぶ (id) => void
(function (root) {
  const NS = 'http://www.w3.org/2000/svg';

  const build = (nodes, recs, K = 25) => {
    const ix = new Map(nodes.map((n, i) => [n.id, i]));
    const w = nodes.map(() => new Map());
    for (const ids of recs) {
      const p = [...new Set(ids)].filter(id => ix.has(id)).map(id => ix.get(id));
      for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) {
        w[p[i]].set(p[j], (w[p[i]].get(p[j]) || 0) + 1);
        w[p[j]].set(p[i], (w[p[j]].get(p[i]) || 0) + 1);
      }
    }
    return {
      n: nodes.map(n => [n.id, n.name, n.inst, n.count, n.path]),
      a: w.map(m => [...m].sort((x, y) => y[1] - x[1] || nodes[y[0]].count - nodes[x[0]].count).slice(0, K))
    };
  };

  // 中心と共演の多い k 人、その間の線
  const ego = (g, c, k) => {
    const nb = g.a[c].slice(0, k).map(x => x[0]);
    const ids = [c, ...nb], at = new Map(ids.map((x, i) => [x, i]));
    const edges = [];
    ids.forEach((x, i) => { for (const [y, w] of g.a[x]) { const j = at.get(y); if (j > i) edges.push([i, j, w]); } });
    // 相手側の一覧にしか無い線も拾う（上位 K 人で切っているため）
    ids.forEach((x, i) => { for (const [y, w] of g.a[x]) { const j = at.get(y); if (j !== undefined && j < i && !edges.some(e => e[0] === j && e[1] === i)) edges.push([j, i, w]); } });
    return {ids, edges};
  };

  // 楽器の系統 → 色（Gary Bartz『Another Earth』の裏ジャケットの 4 色）
  const fam = i => /^(ds|perc)$/.test(i) ? 'f3' : /^(g|b|cello|harp)$/.test(i) ? 'f4' : /^(p|ep|key|org|vib)$/.test(i) ? 'f2' : 'f1';

  // 配置: 中心からの距離は共演作の数で決め（多いほど近い）、楕円の上でその距離に引き寄せる。
  // 全員が反発し合い（名前は横に長いので、横方向の距離は短めに見積もる）、共演者どうしは弱く引き合う
  const layout = (e, W, H, R) => {
    const n = e.ids.length, cx = W / 2, cy = H / 2, rx = W / 2 - R.x, ry = H / 2 - R.y;
    const w0 = e.ids.map(() => 0);
    for (const [a, b, w] of e.edges) if (a === 0) w0[b] = w;
    // 一番多い人を内側（0.4）、一番少ない人を外周（1）にして、図の広さを使い切る
    const ws = w0.slice(1), max = Math.max(...ws), min = Math.min(...ws);
    const lo = R.sx ? .52 : .4, t = w0.map(w => max === min ? .75 : lo + (1 - lo) * (max - w) / (max - min));
    // 初期の角度は黄金角で配る（共演の多い順に並んでいるので、順番に一周させると強弱が片側に偏る）
    const P = e.ids.map((_, i) => i ? {x: cx + rx * t[i] * Math.cos(i * 2.39996 + .5), y: cy + ry * t[i] * Math.sin(i * 2.39996 + .5)} : {x: cx, y: cy});
    const K = Math.min(W, H) * 5, SX = R.sx || 2.6;
    for (let it = 0; it < 400; it++) {
      const F = P.map(() => ({x: 0, y: 0}));
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const dx = (P[j].x - P[i].x) / SX, dy = P[j].y - P[i].y, d2 = Math.max(36, dx * dx + dy * dy), d = Math.sqrt(d2), f = K / d2;
        F[i].x -= dx / d * f * SX; F[i].y -= dy / d * f; F[j].x += dx / d * f * SX; F[j].y += dy / d * f;
      }
      for (const [a, b, w] of e.edges) if (a) {
        const dx = P[b].x - P[a].x, dy = P[b].y - P[a].y, f = .0005 * Math.min(w, 4);
        F[a].x += dx * f; F[a].y += dy * f; F[b].x -= dx * f; F[b].y -= dy * f;
      }
      const cool = 1 - it / 400;
      for (let i = 1; i < n; i++) {
        P[i].x += Math.max(-10, Math.min(10, F[i].x)) * cool;
        P[i].y += Math.max(-10, Math.min(10, F[i].y)) * cool;
        const u = (P[i].x - cx) / rx, v = (P[i].y - cy) / ry, r = Math.hypot(u, v) || .01, c = (t[i] - r) * .3;
        P[i].x += u / r * c * rx; P[i].y += v / r * c * ry;
        P[i].x = Math.max(R.x, Math.min(W - R.x, P[i].x)); P[i].y = Math.max(R.y, Math.min(H - R.y, P[i].y));
      }
    }
    return P;
  };

  // 名前の重なりを避ける: 同じ側（左右）の名前が縦に近すぎたら、上下にずらす
  const labelY = (P, names, W) => {
    const y = P.map(p => p.y + 4);
    for (const left of [true, false]) {
      const ix = P.map((p, i) => i).filter(i => i && (P[i].x < W / 2) === left).sort((a, b) => P[a].y - P[b].y);
      for (let pass = 0; pass < 4; pass++) for (let k = 1; k < ix.length; k++) {
        const a = ix[k - 1], b = ix[k];
        const wa = names[a].length * 7.4, wb = names[b].length * 7.4;
        const overlapX = left ? !(P[a].x - wa > P[b].x || P[b].x - wb > P[a].x) : !(P[a].x + wa < P[b].x || P[b].x + wb < P[a].x);
        if (overlapX && y[b] - y[a] < 16) { const m = (16 - (y[b] - y[a])) / 2; y[a] -= m; y[b] += m; }
      }
    }
    return y;
  };

  // スマホの名前の置き場所: 点の下 → 上 → 右 → 左 の順に試し、ほかの名前・点・図の端とぶつからない所を選ぶ。
  // どこもぶつかるときは、重なりが一番小さい所。返すのは点からのずれ {dx, dy, anchor}
  const labelSpots = (nodes, P, W, H) => {
    const FS = 11, M = 4; // 名前の文字の大きさ（.nl.sm）と、名前どうしの最小のすき間（揺れる分も見込む）
    const wOf = n => { let w = 0; try { w = n.t.getComputedTextLength(); } catch (e) {} return (w || n.t.textContent.length * 6.2) * 1.04; };
    const box = (x, y, w, anchor) => { const l = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x; return {l: l - M, r: l + w + M, t: y - FS + 1 - M / 2, b: y + 3 + M / 2}; };
    const hit = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));
    const taken = [];
    // 点（中心も含む）と中心の名前は先に場所を取っておく
    nodes.forEach((n, j) => taken.push({l: P[j].x - n.r - 1, r: P[j].x + n.r + 1, t: P[j].y - n.r - 1, b: P[j].y + n.r + 1}));
    const c0 = nodes[0], cw = (() => { let w = 0; try { w = c0.t.getComputedTextLength(); } catch (e) {} return w || c0.t.textContent.length * 10.5; })();
    taken.push({l: P[0].x - cw / 2 - 10, r: P[0].x + cw / 2 + 10, t: P[0].y + c0.r + 18 - 20, b: P[0].y + c0.r + 18 + 8}); // 中心の名前は大きく、揺れもあるので広めに
    const out = nodes.map(() => null);
    // 上にある人から順に決める
    const order = nodes.map((n, j) => j).filter(j => j).sort((a, b) => P[a].y - P[b].y);
    for (const j of order) {
      const n = nodes[j], w = wOf(n), r = n.r, x = P[j].x, y = P[j].y;
      // 候補: 真下・真上・右・左を先に、続いて少し左右や上下にずらした位置（前にあるほど優先）
      const spots = [{dx: 0, dy: r + 13, anchor: 'middle'}, {dx: 0, dy: -(r + 5), anchor: 'middle'}, {dx: r + 5, dy: 4, anchor: 'start'}, {dx: -(r + 5), dy: 4, anchor: 'end'}];
      for (const k of [0.3, 0.5]) for (const sg of [1, -1]) { spots.push({dx: sg * w * k, dy: r + 13, anchor: 'middle'}, {dx: sg * w * k, dy: -(r + 5), anchor: 'middle'}); }
      for (const ey of [-9, 9]) spots.push({dx: r + 5, dy: 4 + ey, anchor: 'start'}, {dx: -(r + 5), dy: 4 + ey, anchor: 'end'});
      for (const ey of [11, 22, 33]) spots.push({dx: 0, dy: r + 13 + ey, anchor: 'middle'}, {dx: 0, dy: -(r + 5 + ey), anchor: 'middle'});
      let best = null, bestCost = Infinity;
      for (const s0 of spots) {
        let s = s0, bx = box(x + s.dx, y + s.dy, w, s.anchor);
        // 左右が図の端からはみ出すときは、先に内側へ寄せてから比べる
        const sh = bx.l < 0 ? -bx.l : bx.r > W ? W - bx.r : 0;
        if (sh) { s = {...s, dx: s.dx + sh}; bx = {...bx, l: bx.l + sh, r: bx.r + sh}; }
        // 図の端からはみ出す分もぶつかりとして数える
        const edge = Math.max(0, -bx.l) + Math.max(0, bx.r - W) + Math.max(0, -bx.t) + Math.max(0, bx.b - H);
        const cost = taken.reduce((sum, t) => sum + hit(bx, t), 0) + edge * 40;
        if (cost < bestCost) { best = {s, bx}; bestCost = cost; }
        if (cost === 0) break;
      }
      out[j] = best.s; taken.push(best.bx);
    }
    return out;
  };

  let softN = 0;
  const el = (tag, attrs, parent) => {
    const x = document.createElementNS(NS, tag);
    for (const k in attrs) x.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(x);
    return x;
  };

  const mount = (box, g, centerId, opt = {}) => {
    const byId = new Map(g.n.map((x, i) => [x[0], i]));
    if (!byId.has(centerId)) return null;
    const mode = opt.mode || 'page', href = opt.href || (p => p);
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.classList.add('net');
    box.innerHTML = '';
    const svg = el('svg', {role: 'group'}, box);
    const cap = document.createElement('p');
    cap.className = 'netcap';
    box.appendChild(cap);
    let c = byId.get(centerId), prev = new Map(), anim = 0, lastW = 0;
    // ゆらぎ（各点がゆっくり漂う）: 図が画面外にある間は止める
    let visible = true, drift = null;
    if (typeof IntersectionObserver === 'function') new IntersectionObserver((es, io) => {
      if (!box.isConnected) { io.disconnect(); return; }
      visible = es[0].isIntersecting;
      if (visible && drift && !drift.raf) drift.raf = requestAnimationFrame(drift.tick);
    }).observe(box);
    const capText = () => mode === 'explore'
      ? `Click a name to move the map · click the center to open their page · line weight = albums together`
      : `Line weight = albums recorded together · click a name to open their page · click the center to go back up`;

    const draw = from => {
      const W = Math.round(box.clientWidth) || 680, narrow = W < 600;
      // PC では、最初に開いた画面の下端に図が収まる高さにする（380〜600）
      const fit = () => { const top = box.getBoundingClientRect().top + scrollY; return innerHeight - top - 84; };
      let H = Math.round(opt.height ? opt.height(W) : narrow ? W * 1.7 : Math.min(600, Math.max(380, Math.min(W * .58, fit()))));
      lastW = W;
      const k = narrow ? 20 : opt.k || 25;
      const e = ego(g, c, k);
      if (e.ids.length < 2) { box.hidden = true; return; }
      box.hidden = false;
      // 見出しの人数（スマホでは少なめに出すので、実際に描いた人数に合わせる）
      const nEl = box.closest('section') && box.closest('section').querySelector('[data-netcount]');
      if (nEl) nEl.textContent = e.ids.length - 1;
      const P = layout(e, W, H, narrow ? {x: 46, y: 16, sx: 1.5} : {x: 150, y: 22});
      // スマホは縦長に配置するので上下に空きが出やすい。名前が並ぶ範囲に合わせて図の上下を詰める
      if (narrow && !opt.height) {
        const ys = P.map(p => p.y), d = Math.max(0, Math.min(...ys) - 30);
        P.forEach(p => { p.y -= d; });
        H = Math.round(Math.min(H, Math.max(...ys) - d + 34));
      }
      const LY = labelY(P, e.ids.map(gi => g.n[gi][1]), W);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.setAttribute('width', W);
      svg.setAttribute('height', H);
      svg.setAttribute('aria-label', `${g.n[c][1]} and the ${e.ids.length - 1} musicians they recorded with most`);
      svg.innerHTML = '';
      // 点の縁をぼかすフィルター（図ごとに別の id）
      const fid = 'ndsoft' + (++softN);
      const flt = el('filter', {id: fid, x: '-60%', y: '-60%', width: '220%', height: '220%'}, el('defs', {}, svg));
      el('feGaussianBlur', {stdDeviation: narrow ? .6 : .8}, flt);
      const max = Math.max(1, ...e.edges.map(x => x[2]));
      const LG = el('g', {class: 'lks'}, svg), NG = el('g', {class: 'nds'}, svg);
      const adj = e.ids.map(() => new Set());
      const lines = e.edges.map(([a, b, w]) => {
        adj[a].add(b); adj[b].add(a);
        return [el('line', {class: a === 0 ? 'lk hub' : 'lk', 'stroke-width': (0.8 + 7.2 * w / max).toFixed(1)}, LG), a, b, w];
      });
      const nodes = e.ids.map((gi, i) => {
        const [id, name, inst, cnt, path] = g.n[gi];
        const r = i ? Math.max(3.5, Math.min(10, 2.5 + Math.sqrt(cnt) * 1.3)) : narrow ? 9 : 11.5;
        // 探索モードの中心はその人のページへのリンク、まわりは押すと中心が移る。ページの図の中心はリンクなし（今いるページ）
        const toPage = mode === 'page' ? i > 0 : i === 0;
        // ページの図の中心（今いるページの人）は、押すとページの先頭までなめらかに戻る
        const toTop = mode === 'page' && i === 0;
        const tag = toPage || toTop || i > 0 && (opt.canCenter ? opt.canCenter(id) : true) ? 'a' : null;
        const a = tag ? el('a', {href: toPage ? href(path) : '#', class: 'nd ' + (i ? '' : 'hubn ') + fam(inst)}, NG) : el('g', {class: 'nd hubn ' + fam(inst)}, NG);
        if (tag && !toPage) a.setAttribute('role', 'button');
        if (toTop) {
          a.setAttribute('aria-label', `Back to the top of ${name}'s page`);
          a.addEventListener('click', ev => { ev.preventDefault(); window.scrollTo({top: 0, behavior: reduce ? 'auto' : 'smooth'}); });
        }
        const rings = i ? [] : [0, 1, 2].map(k => el('circle', {r, class: 'ring r' + k}, a)); // 中心の波紋（3 本を時間差で）
        const ci = el('circle', {r, filter: `url(#${fid})`}, a);
        const t = el('text', {class: i ? narrow ? 'nl sm' : 'nl' : 'nl hubl'}, a);
        t.textContent = name;
        const w0 = (e.edges.find(x => x[0] === 0 && x[1] === i) || [])[2] || 0;
        const tip = i ? `${name} (${inst}) · ${w0} album${w0 === 1 ? '' : 's'} with ${g.n[c][1]}` : `${name} (${inst}) · ${cnt} album${cnt === 1 ? '' : 's'} in the database`;
        const on = () => {
          lines.forEach(([l, a2, b2]) => l.classList.toggle('dim', a2 !== i && b2 !== i));
          nodes.forEach((n, j) => n.a.classList.toggle('dim', j !== i && !adj[i].has(j)));
          cap.textContent = tip;
        };
        const off = () => { lines.forEach(([l]) => l.classList.remove('dim')); nodes.forEach(n => n.a.classList.remove('dim')); cap.textContent = capText(); };
        a.addEventListener('mouseenter', on); a.addEventListener('focus', on);
        a.addEventListener('mouseleave', off); a.addEventListener('blur', off);
        if (tag && !toPage && !toTop) a.addEventListener('click', ev => { ev.preventDefault(); recenter(gi); });
        return {a, ci, t, r, i, gi, rings};
      });
      // 中心の人は最後に置き直して一番上に描く（まわりの点や名前に隠れないように）
      NG.appendChild(nodes[0].a);
      // スマホ: 名前は点の下が基本。ほかの名前や点とぶつかるときは、上・右・左のうち空いている所に置く
      let LP = narrow ? labelSpots(nodes, P, W, H) : null;
      // 文字（Web フォント）の読み込みが終わると名前の幅が変わるので、そのとき測り直す
      if (narrow && document.fonts && document.fonts.status !== 'loaded') document.fonts.ready.then(() => { if (svg.contains(nodes[0].a)) LP = labelSpots(nodes, P, W, H); });
      cap.textContent = capText();

      // 位置を置く（中心が移ったときは、前の位置から動かす）
      // q: 移動の進み具合（0〜1。数値なら全員同じ、関数なら点ごと）、off: 揺らぎのずれ
      const place = (q, off) => {
        const at = nodes.map((n, j) => {
          const to = P[j], fr = from && (prev.get(n.gi) || from), qq = typeof q === 'function' ? q(j) : q;
          const p = fr ? {x: fr.x + (to.x - fr.x) * qq, y: fr.y + (to.y - fr.y) * qq} : {x: to.x, y: to.y};
          if (off) { const d = off(j); p.x += d.x; p.y += d.y; }
          return p;
        });
        lines.forEach(([l, a2, b2]) => { l.setAttribute('x1', at[a2].x.toFixed(1)); l.setAttribute('y1', at[a2].y.toFixed(1)); l.setAttribute('x2', at[b2].x.toFixed(1)); l.setAttribute('y2', at[b2].y.toFixed(1)); });
        nodes.forEach((n, j) => {
          const p = at[j];
          n.ci.setAttribute('cx', p.x.toFixed(1)); n.ci.setAttribute('cy', p.y.toFixed(1));
          for (const rg of n.rings) { rg.setAttribute('cx', p.x.toFixed(1)); rg.setAttribute('cy', p.y.toFixed(1)); }
          if (j === 0) { n.t.setAttribute('x', p.x.toFixed(1)); n.t.setAttribute('y', (p.y + n.r + 18).toFixed(1)); n.t.setAttribute('text-anchor', 'middle'); }
          else if (narrow) { // スマホでは名前を点の下に置く（ぶつかるときは labelSpots が選んだ場所）
            const s = LP[j];
            n.t.setAttribute('x', (p.x + s.dx).toFixed(1)); n.t.setAttribute('y', (p.y + s.dy).toFixed(1)); n.t.setAttribute('text-anchor', s.anchor);
          } else {
            const left = P[j].x < W / 2;
            n.t.setAttribute('x', (p.x + (left ? -(n.r + 6) : n.r + 6)).toFixed(1));
            n.t.setAttribute('y', (p.y + LY[j] - P[j].y).toFixed(1));
            n.t.setAttribute('text-anchor', left ? 'end' : 'start');
          }
        });
      };
      cancelAnimationFrame(anim);
      if (drift) { cancelAnimationFrame(drift.raf); drift = null; }
      // 揺らぎ: 点ごとに周期と位相を変える（番号から決めるので毎回同じ動き）。始めは振れ幅 0 から 1.5 秒かけて大きくする
      const amp = narrow ? 3.5 : 6;
      const off = (j, t, ramp) => {
        const s1 = 0.55 + (nodes[j].gi * 37 % 23) / 60, s2 = 0.5 + (nodes[j].gi * 53 % 19) / 55, ph = nodes[j].gi * 1.7, A = (j ? amp : amp * .35) * ramp;
        return {x: A * Math.sin(t * s1 + ph), y: A * Math.cos(t * s2 + ph * .7)};
      };
      const startDrift = () => {
        if (reduce) return;
        let t = 0, last = performance.now();
        drift = {raf: 0, tick: now => {
          if (!box.isConnected) { drift.raf = 0; return; } // 画面を書き換えて図が消えたら止める（1 ファイル版）
          const dt = Math.min(.05, (now - last) / 1000); last = now;
          t += dt;
          place(1, j => off(j, t, Math.min(1, t / 1.5)));
          drift.raf = visible ? requestAnimationFrame(drift.tick) : 0;
          if (!visible) last = performance.now();
        }};
        drift.raf = requestAnimationFrame(drift.tick);
      };
      if (from && !reduce) {
        // 最初の表示: 中心から少しずつずらして広がる。中心が移ったとき: 前の位置から移動する
        const enter = from === 'enter', dur = enter ? 700 : 520, gap = enter ? 40 : 0;
        if (enter) from = {x: W / 2, y: H / 2};
        const t0 = performance.now(), step = now => {
          const el2 = now - t0, done = el2 >= dur + gap * nodes.length;
          place(j => { const q = Math.max(0, Math.min(1, (el2 - gap * j) / dur)); return 1 - (1 - q) ** 3; });
          if (!done) anim = requestAnimationFrame(step); else startDrift();
        };
        place(0); anim = requestAnimationFrame(step);
      } else { from = null; place(1); startDrift(); } // 動きを減らす設定のとき: 最初から最終の位置に置く（from が "enter" のままだと位置が計算できない）
      prev = new Map(nodes.map((n, j) => [n.gi, P[j]]));
    };

    const recenter = gi => {
      const from = prev.get(gi) || {x: box.clientWidth / 2, y: 200};
      c = gi;
      draw(from);
      if (opt.onCenter) opt.onCenter(g.n[c][0]);
    };

    draw('enter');
    if (typeof ResizeObserver === 'function') {
      // 幅が変わったら描き直す。ただし幅が落ち着いてから（0.2 秒動かなければ）にし、描き直しが続くとき（スクロールバーの出入りなどで幅が行き来する）は
      // 2 秒に 1 回までにする（何度も描き直して読み込み直しているように見えるのを防ぐ）
      let wait = 0, lastDraw = performance.now();
      const check = () => {
        if (!box.isConnected || Math.abs(Math.round(box.clientWidth) - lastW) <= 24) return;
        const since = performance.now() - lastDraw;
        if (since < 2000) { wait = setTimeout(check, 2000 - since); return; }
        lastDraw = performance.now(); draw();
      };
      const ro = new ResizeObserver(() => {
        if (!box.isConnected) { ro.disconnect(); return; }
        clearTimeout(wait); wait = setTimeout(check, 200);
      });
      ro.observe(box);
    }
    return {center: id => { if (byId.has(id) && byId.get(id) !== c) recenter(byId.get(id)); }};
  };

  // ---- リンクカード（og:image）の図: 1200×630 の SVG を文字列で作る（DOM を使わない。worker.js が PNG にする）----
  // 上にロゴ（画像。opt.logo に data URI）と「Musicians who recorded most with 〜」、その下にページと同じ配置の相関図（25 人）。
  // 色は deep テーマ、文字は Source Sans 3 Bold（サイトの Noto Sans JP の英字と同じ形）
  // v: カードの見た目を変えたら上げる（URL の版が変わり、ためてある古い画像を使わなくなる）
  const CARD = {v: 1, W: 1200, H: 630, mapW: 1000, mapH: 468, mapY: 112, k: 25,
    bg: '#05070a', bg2: '#0c1c24', glow: '#38c8e4', ink: '#e9f7fa', mute: '#8ba3aa', f1: '#b64a97', f2: '#3f95c8', f3: '#e2832e', f4: '#83ad3c', font: 'Source Sans 3'};
  const xmlEsc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'}[c]));
  // 図の中身（中心と共演者・線・楽器・作品数）と見た目の版。これが変わったときだけカードを描き直せばよい（build.js が URL の版に使う）
  const cardKey = (g, centerId) => {
    const c = g.n.findIndex(x => x[0] === centerId);
    if (c < 0) return null;
    const e = ego(g, c, CARD.k);
    return JSON.stringify([CARD.v, e.ids.map(gi => g.n[gi].slice(0, 4)), e.edges]);
  };
  const card = (g, centerId, opt = {}) => {
    const c = g.n.findIndex(x => x[0] === centerId);
    if (c < 0) return null;
    const e = ego(g, c, CARD.k);
    if (e.ids.length < 2) return null;
    const {W, H, mapW, mapH, mapY} = CARD, ox = (W - mapW) / 2;
    const P = layout(e, mapW, mapH, {x: 150, y: 22});
    const names = e.ids.map(gi => g.n[gi][1]), LY = labelY(P, names, mapW);
    const max = Math.max(1, ...e.edges.map(x => x[2]));
    const X = v => (ox + v).toFixed(1), Y = v => (mapY + v).toFixed(1);
    const out = [];
    out.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`);
    // 背景: 図を囲む光の輪。輪の下側と上寄りの左右が明るく、上の真ん中は光がにじんで輪の内側の上半分を照らす。下側は細く薄い線だけ。
    // 輪の芯の線もぼかして、まわりの光と一体に見せる（くっきりした線にしない）
    const G = CARD.glow, rcx = W / 2, rcy = mapY + mapH / 2, rrx = 415, rry = 197;
    // 輪に沿った明るさ（グラデーションは下から上へ。a は下 → 上の順）: 下は細い線だけ、上寄りの左右が明るく、上の真ん中はにじませる
    const band = (id, color, a) => `<linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0">`
      + [[0, a[0]], [.3, a[1]], [.55, a[2]], [.8, a[3]], [1, a[4]]].map(([o, v]) => `<stop offset="${o}" stop-color="${color}" stop-opacity="${v}"/>`).join('') + '</linearGradient>';
    const blur = (id, d) => `<filter id="${id}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${d}"/></filter>`;
    out.push('<defs>' + `<filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation=".8"/></filter>`
      + blur('g1', 30) + blur('g2', 9) + blur('g3', 3) + blur('g4', .5)
      + `<radialGradient id="bgg" cx="50%" cy="55%" r="80%"><stop offset="0" stop-color="${CARD.bg2}"/><stop offset="1" stop-color="${CARD.bg}"/></radialGradient>`
      // 輪の内側の上半分を照らす光（輪の上端から下へ薄れる）
      + `<radialGradient id="haze" cx="50%" cy="0%" r="100%" fx="50%" fy="0%"><stop offset="0" stop-color="${G}" stop-opacity=".22"/><stop offset=".45" stop-color="${G}" stop-opacity=".06"/><stop offset="1" stop-color="${G}" stop-opacity="0"/></radialGradient>`
      + `<clipPath id="inside"><ellipse cx="${rcx}" cy="${rcy}" rx="${rrx}" ry="${rry}"/></clipPath>`
      + band('rc', '#fff', [.02, .04, .05, .22, .1]) + band('rw', G, [.02, .04, .06, .3, .28]) + band('rf', G, [.02, .03, .05, .22, .3]) + band('rt', '#fff', [.2, .06, 0, 0, 0])
      + '</defs>');
    out.push(`<rect width="${W}" height="${H}" fill="url(#bgg)"/>`);
    out.push(`<ellipse cx="${rcx}" cy="${rcy - rry * .5}" rx="${rrx}" ry="${rry * .9}" fill="url(#haze)" clip-path="url(#inside)" filter="url(#g2)"/>`);
    out.push(`<ellipse cx="${rcx}" cy="${rcy - rry * .95}" rx="${rrx * .9}" ry="${rry * .35}" fill="${G}" fill-opacity=".05" filter="url(#g1)"/>`);
    out.push(`<ellipse cx="${rcx}" cy="${rcy}" rx="${rrx}" ry="${rry}" fill="none" stroke="url(#rf)" stroke-width="34" filter="url(#g1)"/>`);
    out.push(`<ellipse cx="${rcx}" cy="${rcy}" rx="${rrx}" ry="${rry}" fill="none" stroke="url(#rw)" stroke-width="10" filter="url(#g2)"/>`);
    out.push(`<ellipse cx="${rcx}" cy="${rcy}" rx="${rrx}" ry="${rry}" fill="none" stroke="url(#rc)" stroke-width="4" filter="url(#g3)"/>`);
    // 下側は細い線だけにする（太い光は下では消してある）
    out.push(`<ellipse cx="${rcx}" cy="${rcy}" rx="${rrx}" ry="${rry}" fill="none" stroke="url(#rt)" stroke-width=".8" filter="url(#g4)"/>`);
    if (opt.logo) out.push(`<image x="${(W - 265) / 2}" y="41" width="265" height="66" xlink:href="${opt.logo}" href="${opt.logo}"/>`);
    out.push(`<text x="${W / 2}" y="124" text-anchor="middle" font-family="${CARD.font}" font-weight="700" font-size="24"><tspan fill="${CARD.mute}">Musicians who recorded most with </tspan><tspan fill="${CARD.ink}">${xmlEsc(names[0])}</tspan></text>`);
    // 線（中心から出る線は少し濃く）
    out.push(`<g stroke="${CARD.mute}" stroke-linecap="round">`);
    for (const [a, b, w] of e.edges) out.push(`<line x1="${X(P[a].x)}" y1="${Y(P[a].y)}" x2="${X(P[b].x)}" y2="${Y(P[b].y)}" stroke-width="${(0.8 + 7.2 * w / max).toFixed(1)}" stroke-opacity="${a === 0 ? .2 : .07}"/>`);
    out.push('</g>');
    // 点と名前（中心は最後に描いて一番上に）
    const order = [...e.ids.keys()].slice(1).concat(0);
    for (const i of order) {
      const [, name, inst, cnt] = g.n[e.ids[i]];
      const r = i ? Math.max(3.5, Math.min(10, 2.5 + Math.sqrt(cnt) * 1.3)) : 11.5, x = P[i].x, y = P[i].y;
      if (!i) out.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="${r + 7}" fill="none" stroke="${CARD.ink}" stroke-width="2" stroke-opacity=".12"/>`);
      out.push(`<circle cx="${X(x)}" cy="${Y(y)}" r="${r}" fill="${CARD[fam(inst)]}" filter="url(#soft)"/>`);
      const t = i
        ? (() => { const left = x < mapW / 2; return `x="${X(x + (left ? -(r + 6) : r + 6))}" y="${Y(LY[i])}" text-anchor="${left ? 'end' : 'start'}" font-size="14.5"`; })()
        : `x="${X(x)}" y="${Y(y + r + 18)}" text-anchor="middle" font-size="21" letter-spacing=".21"`;
      out.push(`<text ${t} font-family="${CARD.font}" font-weight="700" fill="${CARD.ink}">${xmlEsc(name)}</text>`);
    }
    out.push('</svg>');
    return out.join('');
  };

  root.SessionNet = {build, ego, mount, card, cardKey};
})(typeof window !== 'undefined' ? window : globalThis);
