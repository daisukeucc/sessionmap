// 共演ネットワーク図（ブラウザと Node の両方で使える。外部ライブラリなし）
//   SessionNet.build(nodes, recs, K)  共演グラフを作る（build.js と 1 ファイル版の両方で使う）
//     nodes: [{id, name, inst, count, path}]   recs: [[参加者id, ...], ...]   K: 1 人あたり残す共演者の数
//     返り値 {n: [[id, name, 主な楽器, 作品数, path], ...], a: [[[相手の番号, 共演作数], ...], ...]}
//   SessionNet.mount(el, graph, centerId, opt)  el の中に図を描く
//     opt.mode: 'page'（名前はその人のページへのリンク）/ 'explore'（名前を押すと図の中心が移る）
//     opt.href: path -> URL、opt.onCenter: 中心が変わったときに呼ぶ (id) => void
(function (root) {
  const NS = 'http://www.w3.org/2000/svg';

  const build = (nodes, recs, K = 24) => {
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

  // 楽器の系統 → 色（サイトのジャケットと同じ 3 色）
  const fam = i => /^(ds|perc)$/.test(i) ? 'f3' : /^(p|ep|key|org|vib|g|b|cello|harp)$/.test(i) ? 'f2' : 'f1';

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
    const capText = () => mode === 'explore'
      ? `Click a name to move the map · line weight = albums together`
      : `Line weight = albums recorded together · click a name to open their page`;

    const draw = from => {
      const W = Math.round(box.clientWidth) || 680, narrow = W < 600;
      const H = Math.round(opt.height ? opt.height(W) : narrow ? W * 1.2 : Math.min(470, W * .5));
      lastW = W;
      const k = narrow ? 10 : opt.k || 14;
      const e = ego(g, c, k);
      if (e.ids.length < 2) { box.hidden = true; return; }
      box.hidden = false;
      const P = layout(e, W, H, narrow ? {x: 46, y: 24, sx: 1.5} : {x: 150, y: 36});
      const LY = labelY(P, e.ids.map(gi => g.n[gi][1]), W);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.setAttribute('width', W);
      svg.setAttribute('height', H);
      svg.setAttribute('aria-label', `${g.n[c][1]} and the ${e.ids.length - 1} musicians they recorded with most`);
      svg.innerHTML = '';
      const max = Math.max(1, ...e.edges.map(x => x[2]));
      const LG = el('g', {class: 'lks'}, svg), NG = el('g', {class: 'nds'}, svg);
      const adj = e.ids.map(() => new Set());
      const lines = e.edges.map(([a, b, w]) => {
        adj[a].add(b); adj[b].add(a);
        return [el('line', {class: a === 0 ? 'lk hub' : 'lk', 'stroke-width': (0.8 + 7.2 * w / max).toFixed(1)}, LG), a, b, w];
      });
      const nodes = e.ids.map((gi, i) => {
        const [id, name, inst, cnt, path] = g.n[gi];
        const r = i ? Math.max(5, Math.min(15, 3 + Math.sqrt(cnt) * 2)) : narrow ? 16 : 22;
        const tag = i === 0 || mode === 'explore' && !(opt.canCenter ? opt.canCenter(id) : true) ? null : 'a';
        const a = tag ? el('a', {href: mode === 'page' ? href(path) : '#', class: 'nd ' + fam(inst)}, NG) : el('g', {class: 'nd hubn ' + fam(inst)}, NG);
        if (tag && mode === 'explore') a.setAttribute('role', 'button');
        const ci = el('circle', {r}, a);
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
        if (tag && mode === 'explore') a.addEventListener('click', ev => { ev.preventDefault(); recenter(gi); });
        return {a, ci, t, r, i, gi};
      });
      cap.textContent = capText();

      // 位置を置く（中心が移ったときは、前の位置から動かす）
      const place = q => {
        const at = nodes.map((n, j) => {
          const to = P[j], fr = from && (prev.get(n.gi) || from);
          return fr ? {x: fr.x + (to.x - fr.x) * q, y: fr.y + (to.y - fr.y) * q} : to;
        });
        lines.forEach(([l, a2, b2]) => { l.setAttribute('x1', at[a2].x.toFixed(1)); l.setAttribute('y1', at[a2].y.toFixed(1)); l.setAttribute('x2', at[b2].x.toFixed(1)); l.setAttribute('y2', at[b2].y.toFixed(1)); });
        nodes.forEach((n, j) => {
          const p = at[j];
          n.ci.setAttribute('cx', p.x.toFixed(1)); n.ci.setAttribute('cy', p.y.toFixed(1));
          if (j === 0) { n.t.setAttribute('x', p.x.toFixed(1)); n.t.setAttribute('y', (p.y + n.r + 18).toFixed(1)); n.t.setAttribute('text-anchor', 'middle'); }
          else if (narrow) { // スマホでは名前を点の下に置く（左右に余白を取れないため）
            n.t.setAttribute('x', p.x.toFixed(1)); n.t.setAttribute('y', (p.y + n.r + 13).toFixed(1)); n.t.setAttribute('text-anchor', 'middle');
          } else {
            const left = P[j].x < W / 2;
            n.t.setAttribute('x', (p.x + (left ? -(n.r + 6) : n.r + 6)).toFixed(1));
            n.t.setAttribute('y', (p.y + LY[j] - P[j].y).toFixed(1));
            n.t.setAttribute('text-anchor', left ? 'end' : 'start');
          }
        });
      };
      cancelAnimationFrame(anim);
      if (from && !reduce) {
        const t0 = performance.now(), step = now => { const q = Math.min(1, (now - t0) / 520); place(1 - (1 - q) ** 3); if (q < 1) anim = requestAnimationFrame(step); };
        place(0); anim = requestAnimationFrame(step);
      } else place(1);
      prev = new Map(nodes.map((n, j) => [n.gi, P[j]]));
    };

    const recenter = gi => {
      const from = prev.get(gi) || {x: box.clientWidth / 2, y: 200};
      c = gi;
      draw(from);
      if (opt.onCenter) opt.onCenter(g.n[c][0]);
    };

    draw();
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => { if (Math.abs(Math.round(box.clientWidth) - lastW) > 24) draw(); });
      ro.observe(box);
    }
    return {center: id => { if (byId.has(id) && byId.get(id) !== c) recenter(byId.get(id)); }};
  };

  root.SessionNet = {build, ego, mount};
})(typeof window !== 'undefined' ? window : globalThis);
