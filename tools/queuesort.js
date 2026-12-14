// mb/queue.txt の人の行を、公開できそうな率の高い順に並べ替える（node tools/queuesort.js [--dry] [--all]。--dry は並べ替えずに表示だけ、--all は全行を表示）
//
// 取り込みは 1 秒 1 回の通信で時間いっぱいまで進むので、演奏者の記載が無く保留になる作品（公開されない）が
// 多い人を後ろに回すと、1 回で公開できる作品が増える。
// - 率は、すでに取り込んだその人のリーダー作のうち、公開できた割合（保留は mb/nocredit.json）。
//   取り込んだ作品が 3 作未満の人は、まだ分からないので 0.8 とみなす
// - 国が日本の人は、MusicBrainz に演奏者の記載が少ないので後ろ（率から 0.3 引く）
// - リーダー作の行のあとに参加作の行、の順は変えない。コメント行とレーベルの行はそれぞれの位置のまま
//   （人の行だけを、人の行のあった場所に詰め直す）
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
global.window = globalThis;
require(path.join(ROOT, 'data.js')); require(path.join(ROOT, 'tracks.js')); require(path.join(ROOT, 'data.mb.js'));
const DB = window.DB;
const ids = JSON.parse(fs.readFileSync(path.join(ROOT, 'mb/ids.json'), 'utf8'));
const pend = JSON.parse(fs.readFileSync(path.join(ROOT, 'mb/nocredit.json'), 'utf8'));
const QUEUE = path.join(ROOT, 'mb/queue.txt');

const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9぀-鿿]/g, '');
const pub = {};
for (const r of DB.records) for (const id of r[4].split(',')) pub[id] = (pub[id] || 0) + 1;
const held = {};
for (const v of Object.values(pend)) if (!v[3]) for (const n of new Set(v[0].map(norm))) held[n] = (held[n] || 0) + 1;

const rate = l => {
  const q = l.replace(/^sideman\s+/, '').split('\t')[0].trim();
  const id = ids.artists[q], m = id && DB.musicians[id];
  if (!m) return 0.8;
  const p = pub[id] || 0, h = Math.max(held[norm(m[0])] || 0, m[3] ? held[norm(m[3])] || 0 : 0);
  return (p + h >= 3 ? p / (p + h) : 0.8) - (m[2] === 'JP' ? 0.3 : 0);
};

const lines = fs.readFileSync(QUEUE, 'utf8').split('\n');
const isPerson = l => l.trim() && !l.startsWith('#') && !l.startsWith('label');
const slots = lines.map((l, i) => isPerson(l) ? i : -1).filter(i => i >= 0);
const people = slots.map((i, k) => ({l: lines[i], k, side: lines[i].startsWith('sideman'), r: rate(lines[i])}));
// 同じ率なら元の順（安定ソート）
people.sort((a, b) => (a.side - b.side) || (b.r - a.r) || (a.k - b.k));
slots.forEach((i, k) => { lines[i] = people[k].l; });

const show = people.map(x => `${x.side ? '参加' : 'リーダー'} ${x.r.toFixed(2)} ${x.l.split('\t')[1] || x.l}`);
if (process.argv.includes("--all")) console.log(show.join("\n")); else console.log(show.slice(0, 10).join('\n') + '\n…\n' + show.slice(-10).join('\n'));
if (!process.argv.includes('--dry')) { fs.writeFileSync(QUEUE, lines.join('\n')); console.log(`${people.length} 行を並べ替えました（mb/queue.txt）`); }
