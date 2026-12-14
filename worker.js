// Cloudflare Workers の入口。ふだんのページは dist/ の静的ファイルをそのまま返す（ASSETS）。
// /cover/<release-group MBID>/<250|500> だけここで処理する: Cover Art Archive のジャケット画像を中継し、
// Cloudflare のキャッシュにためておく。Cover Art Archive は archive.org へ 2 回転送するうえ遅く（1 枚 3 秒前後）、
// 一度ためた画像は Apple の画像と同じくらいの速さで返せる。
const TTL = 60 * 60 * 24 * 365;

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const m = url.pathname.match(/^\/cover\/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\/(250|500)$/);
    if (!m) return env.ASSETS.fetch(req);
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, {status: 405});

    const cache = caches.default, key = new Request(url.origin + url.pathname);
    const hit = await cache.match(key);
    if (hit) return hit;

    // 取ってきた画像は Cloudflare にためるが、エラー（archive.org の一時的な混雑など）はためない。
    // 末尾の ?v=2 は、以前の設定でエラーまでためてしまった分を使わないための目印
    const up = await fetch(`https://coverartarchive.org/release-group/${m[1]}/front-${m[2]}?v=2`, {
      headers: {'User-Agent': 'SessionMap/1.0 (https://github.com/daisukeucc/sessionmap)'},
      cf: {cacheEverything: true, cacheTtlByStatus: {'200-299': TTL, '400-403': 0, '404': 86400, '405-599': 0}},
    });
    // 画像が無いときは 1 日だけ覚えておく（ブラウザ側は onerror で仮ジャケットのままにする）
    if (up.status === 404) return new Response(null, {status: 404, headers: {'Cache-Control': 'public, max-age=86400'}});
    // 取れないとき（archive.org が Cloudflare 経由の取得を断る 460 など）は、ブラウザに元の場所から直接読んでもらう（遅いが画像は出る）
    if (!up.ok) return new Response(null, {status: 302, headers: {Location: `https://coverartarchive.org/release-group/${m[1]}/front-${m[2]}`, 'Cache-Control': 'no-store', 'X-Upstream-Status': String(up.status)}});

    const res = new Response(up.body, {headers: {
      'Content-Type': up.headers.get('Content-Type') || 'image/jpeg',
      'Cache-Control': `public, max-age=${TTL}, immutable`,
    }});
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  },
};
