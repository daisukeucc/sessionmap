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

    const up = await fetch(`https://coverartarchive.org/release-group/${m[1]}/front-${m[2]}`, {
      headers: {'User-Agent': 'SessionMap/1.0 (https://github.com/daisukeucc/sessionmap)'},
      cf: {cacheEverything: true, cacheTtl: TTL},
    });
    // 画像が無い・取れないときは短めにだけ覚えておく（ブラウザ側は onerror で仮ジャケットのままにする）
    if (!up.ok) return new Response(null, {status: up.status === 404 ? 404 : 502, headers: {'Cache-Control': 'public, max-age=3600'}});

    const res = new Response(up.body, {headers: {
      'Content-Type': up.headers.get('Content-Type') || 'image/jpeg',
      'Cache-Control': `public, max-age=${TTL}, immutable`,
    }});
    ctx.waitUntil(cache.put(key, res.clone()));
    return res;
  },
};
