// 毎日の自動取り込みの push で、手元から先に push された変更とぶつかったときに自動でまとめる
//   （.github/workflows/daily-import.yml の「Commit and push」が git pull --rebase に失敗したときに呼ぶ）
//
// rebase の途中なので、:2: が main にある版（手元から push された側）、:3: が取り込みの版、:1: が元の版。
// - mb/covers.json: 両方の記録を合わせる（同じ作品は取り込みの版を使う）
// - mb/queue.txt: main の版から、取り込みで扱い終わって消した行だけを消す（手元で足した行は残す）
// - そのほか（data.mb.js など取り込みが作るファイル）: 取り込みの版を使う
const fs = require('fs');
const {execSync} = require('child_process');
const sh = cmd => execSync(cmd, {encoding: 'utf8', maxBuffer: 1 << 30});
const show = (stage, f) => { try { return sh(`git show :${stage}:${f}`); } catch (e) { return null; } };

const files = sh('git diff --name-only --diff-filter=U').split('\n').filter(Boolean);
if (!files.length) { console.log('ぶつかったファイルはありません'); process.exit(0); }
for (const f of files) {
  const main = show(2, f), mine = show(3, f), base = show(1, f);
  let out;
  if (f === 'mb/covers.json' && main && mine) {
    const all = {...JSON.parse(main), ...JSON.parse(mine)};
    const sorted = Object.fromEntries(Object.keys(all).sort().map(k => [k, all[k]]));
    out = JSON.stringify(sorted, null, 0).replace(/^\{/, '{\n').replace(/\},"/g, '},\n"').replace(/\}$/, '\n}') + '\n';
  } else if (f === 'mb/queue.txt' && main && mine && base) {
    const kept = new Set(mine.split('\n')), removed = new Set(base.split('\n').filter(l => l.trim() && !l.startsWith('#') && !kept.has(l)));
    out = main.split('\n').filter(l => !removed.has(l)).join('\n');
  } else if (mine !== null) {
    out = mine;
  } else {
    sh(`git rm -q -- "${f}"`); console.log(`${f}: 取り込みの側で消えたので消す`); continue;
  }
  fs.writeFileSync(f, out);
  sh(`git add -- "${f}"`);
  console.log(`${f}: まとめました`);
}
