// 大きなファイルを標準出力へ流す。途中で接続が切れたら、続きの位置から取り直してつなぐ（Range 指定）
//   node tools/fetchresume.js <URL> | xz -dc | ...
// MusicBrainz のダンプ（数十 GB）は 1 本の接続では途中で切られることがあるため
const https = require('https');
const url = process.argv[2];
if (!url) { console.error('使い方: node tools/fetchresume.js <URL>'); process.exit(1); }
let got = 0, total = null, tries = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const once = () => new Promise((resolve, reject) => {
  const req = https.get(url, {headers: got ? {Range: `bytes=${got}-`} : {}}, res => {
    if (got && res.statusCode !== 206) { res.resume(); return reject(new Error(`続きから取れません（HTTP ${res.statusCode}）`)); }
    if (!got && res.statusCode !== 200) { res.resume(); return reject(new Error(`HTTP ${res.statusCode}`)); }
    if (total === null) total = +res.headers['content-length'];
    res.on('data', c => { got += c.length; if (!process.stdout.write(c)) { res.pause(); process.stdout.once('drain', () => res.resume()); } });
    res.on('end', () => resolve());
    res.on('error', reject);
  });
  req.on('error', reject);
  req.setTimeout(120000, () => req.destroy(new Error('2 分間応答がありません')));
});
process.stdout.on('error', () => process.exit(0)); // 読む側が先に終わったとき
(async () => {
  while (true) {
    try { await once(); } catch (e) { console.error(`  （${e.message}。${got} バイト目から取り直します）`); }
    if (total !== null && got >= total) break;
    if (++tries > 30) { console.error(`取得できませんでした（${got} / ${total} バイト）`); process.exit(1); }
    await sleep(Math.min(60, 5 * tries) * 1000);
  }
  console.error(`取得しました: ${url}（${got} バイト、取り直し ${tries} 回）`);
})();
