// ジャケット画像の検索・照合ロジック（ブラウザと Node の両方で使える純粋関数）
// 1) iTunes Search API でアーティストのアルバム一覧を取り、タイトルとアーティスト名で照合
// 2) 見つからなければ MusicBrainz で release-group を検索し、Cover Art Archive の画像を使う
(function (root) {
  const tn = s => String(s)
    .replace(/\s*[\(\[][^\)\]]*[\)\]]/g, '')
    .toLowerCase().normalize('NFKD')
    .replace(/[^\p{L}\p{N}]/gu, '');
  const surname = name => name.toLowerCase().split(/\s+/).pop();

  // 検索語: 先頭リーダー。グループ名にメンバーの姓が入っていればその人の名前で検索
  const term = (r, ctx) => {
    const id = r.lead[0];
    const g = ctx.G[id];
    if (!g) return ctx.M[id].name;
    const first = g.members[0] && ctx.M[g.members[0].id];
    return first && g.name.toLowerCase().includes(surname(first.name)) ? first.name : g.name;
  };

  // アーティスト名の照合キー（リーダーの姓、グループ名、グループメンバーの姓）
  const artistKeys = (r, ctx) => r.lead.flatMap(id => {
    const g = ctx.G[id];
    if (g) return [g.name.toLowerCase(), ...g.members.map(p => surname(ctx.M[p.id].name))];
    // 日本語名などを持つ人は、その表記もアーティスト名の照合に使う（日本のストアでは日本語名で登録されている）
    return ctx.M[id] ? [surname(ctx.M[id].name), ...(ctx.M[id].native ? [ctx.M[id].native.toLowerCase()] : [])] : [];
  });

  const pickItunes = (list, r, ctx) => pickByKeys(list, r.title, artistKeys(r, ctx), r.native);
  // タイトルとアーティスト照合キーだけで選ぶ（静的サイトではキーを事前計算して渡す）
  // alt: 原題（日本語など）。配信ストアでは原題で登録されていることがある
  const pickByKeys = (list, title, keys, alt) => {
    const cands = list.filter(x => x.collectionName && x.artworkUrl100 && keys.some(k => String(x.artistName || '').toLowerCase().includes(k)));
    for (const want of [tn(title), alt && tn(alt)].filter(Boolean)) {
      const hit = cands.find(x => tn(x.collectionName) === want) || (want.length >= 5 ? cands.find(x => tn(x.collectionName).startsWith(want)) : null);
      if (hit) return hit;
    }
    return null;
  };

  const itunesUrl = (t, cc) => `https://itunes.apple.com/search?term=${encodeURIComponent(t)}&media=music&entity=album&limit=200${cc ? '&country=' + cc : ''}`;
  // 母語での表記があるリーダーは、その国のストアでも探す（日本盤だけ配信されている作品など）
  const nativeTerm = (r, ctx) => { const m = ctx.M[r.lead[0]]; return m && m.native ? m.native : null; };

  const mbUrlFor = (title, artist) => {
    const q = `releasegroup:"${title.replace(/"/g, '')}" AND artist:"${artist.replace(/"/g, '')}"`;
    return `https://musicbrainz.org/ws/2/release-group/?fmt=json&limit=5&query=${encodeURIComponent(q)}`;
  };
  const mbUrl = (r, ctx) => mbUrlFor(r.title, term(r, ctx));
  const pickMb = (json, r) => (json['release-groups'] || []).find(x => x.score >= 90 && tn(x.title) === tn(r.title)) || null;

  // 画像URL（サムネイル/大）
  const src = (e, big) => e.k === 'it'
    ? e.a.replace(/\d+x\d+bb/, big ? '600x600bb' : '300x300bb')
    // Cover Art Archive の画像はサイト経由で配信する（worker.js が中継して Cloudflare にためておく。直接だと 1 枚 3 秒前後かかる）
    : `/cover/${e.id}/${big ? 500 : 250}`;

  root.Covers = {term, nativeTerm, artistKeys, pickItunes, pickByKeys, itunesUrl, mbUrl, mbUrlFor, pickMb, src};
})(typeof window !== 'undefined' ? window : globalThis);
