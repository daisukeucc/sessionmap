// Cloudflare Workers の入口。ふだんのページは dist/ の静的ファイルをそのまま返す（ASSETS）。
// /cover/<release-group MBID>/<250|500> だけここで処理する: Cover Art Archive のジャケット画像を中継し、
// Cloudflare のキャッシュにためておく。Cover Art Archive は archive.org へ 2 回転送するうえ遅く（1 枚 3 秒前後）、
// 一度ためた画像は Apple の画像と同じくらいの速さで返せる。
// /og/artist/<slug>.png もここで処理する: アーティストページのリンクカード（og:image）の相関図の画像を、
// 初めて読まれたときに描いて（net.js の SessionNet.card → resvg で PNG）Cloudflare のキャッシュにためる
import {initWasm, Resvg} from './vendor/resvg/index.mjs';
import resvgWasm from './vendor/resvg/index_bg.wasm';
import fontData from './vendor/SourceSans3-Bold.ttf';
import logoData from './icons/og-logo.png';
import './net.js';

const TTL = 60 * 60 * 24 * 365;

let wasmReady = null, graph = null, logo = null;
const dataUri = (buf, type) => { const b = new Uint8Array(buf); let s = ''; for (let i = 0; i < b.length; i += 0x8000) s += String.fromCharCode(...b.subarray(i, i + 0x8000)); return `data:${type};base64,${btoa(s)}`; };
// 共演のデータは、配信している assets/graph.js（window.GRAPH={...};）を読む。公開し直すまで同じなので、一度読んだら使い回す
const loadGraph = async (env, origin) => {
  if (graph) return graph;
  const t = await (await env.ASSETS.fetch(new Request(origin + '/assets/graph.js'))).text();
  return graph = JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
};
const ogCard = async (req, env, ctx, url, slug) => {
  const cache = caches.default, key = new Request(url.origin + url.pathname + url.search);
  const hit = await cache.match(key);
  if (hit) return hit;
  const g = await loadGraph(env, url.origin);
  const node = g.n.find(x => x[4] === `artist/${slug}.html`);
  const svg = node && SessionNet.card(g, node[0], {logo: logo || (logo = dataUri(logoData, 'image/png'))});
  // 図の無い人（共演者が少ない人など）は、サイト共通の画像にする
  if (!svg) return Response.redirect(url.origin + '/og.png', 302);
  await (wasmReady || (wasmReady = initWasm(resvgWasm)));
  const png = new Resvg(svg, {font: {fontBuffers: [new Uint8Array(fontData)], defaultFontFamily: 'Source Sans 3', loadSystemFonts: false}}).render().asPng();
  // URL の ?v= は図の中身から作っている（build.js）ので、同じ URL の画像は変わらない。v の無い URL は 1 日だけためる
  const res = new Response(png, {headers: {'Content-Type': 'image/png', 'Cache-Control': url.searchParams.has('v') ? `public, max-age=${TTL}, immutable` : 'public, max-age=86400'}});
  ctx.waitUntil(cache.put(key, res.clone()));
  return res;
};

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const og = url.pathname.match(/^\/og\/artist\/([^/]+)\.png$/);
    if (og) {
      if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, {status: 405});
      return ogCard(req, env, ctx, url, decodeURIComponent(og[1]));
    }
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
