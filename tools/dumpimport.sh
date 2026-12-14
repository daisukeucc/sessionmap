#!/usr/bin/env bash
# MusicBrainz のダンプから作品をまとめて取り込む（Daily import の中で、mb/dump.json の条件に合う回だけ動く）
#   bash tools/dumpimport.sh due   今回ダンプから取り込むなら true、そうでなければ false を出す
#   bash tools/dumpimport.sh run   取り込む（盤のダンプ 21 GB と人のダンプ 2 GB を読む。GitHub Actions で 1〜1.5 時間）
# 設定は mb/dump.json（from〜to 年、1 回に足す作品数の上限 max）。終わると last に使ったダンプと設定を書く
set -euo pipefail
cd "$(dirname "$0")/.."
BASE=https://data.metabrainz.org/pub/musicbrainz/data/json-dumps
conf() { node -e "const c=require('./mb/dump.json');console.log(JSON.stringify(c.$1 ?? null))"; }

case "${1:-}" in
  due)
    latest=$(curl -fsS --retry 3 "$BASE/LATEST" || true)
    [ -z "$latest" ] && { echo false; exit 0; }
    # 前回が無い・設定（from/to/max）を変えた・前回のダンプから 28 日以上たった新しいダンプがある → 取り込む
    node -e "
      const c = require('./mb/dump.json'), l = c.last, latest = '$latest';
      const day = s => Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6, 8));
      const changed = !l || l.from !== c.from || l.to !== c.to || l.max !== c.max;
      console.log(changed || (latest > l.dump && day(latest) - day(l.dump) >= 28 * 864e5) ? 'true' : 'false');"
    ;;
  run)
    latest=$(curl -fsS --retry 3 "$BASE/LATEST")
    from=$(conf from); to=$(conf to); max=$(conf max)
    echo "ダンプ $latest から ${from}〜${to} 年の作品を最大 $max 作"
    node tools/fetchresume.js "$BASE/$latest/release.tar.xz" | xz -dc -T0 | tar -xOf - mbdump/release \
      | node tools/mbdump.js releases --from "$from" --to "$to" --max "$max" | tee "${RUNNER_TEMP:-/tmp}/dump-releases.txt"
    node tools/fetchresume.js "$BASE/$latest/artist.tar.xz" | xz -dc -T0 | tar -xOf - mbdump/artist | node tools/mbdump.js artists
    node tools/mbimport.js build
    node tools/mbdump.js finish
    added=$(sed -n 's/^取り込む作品 \([0-9]*\).*/\1/p' "${RUNNER_TEMP:-/tmp}/dump-releases.txt")
    node -e "
      const fs = require('fs'), c = require('./mb/dump.json');
      c.last = {dump: '$latest', from: c.from, to: c.to, max: c.max, added: +'${added:-0}', at: new Date().toISOString().slice(0, 10)};
      fs.writeFileSync('mb/dump.json', JSON.stringify(c, null, 1) + '\n');"
    if [ -n "${GITHUB_OUTPUT:-}" ]; then
      echo "added=${added:-0}" >> "$GITHUB_OUTPUT"
      echo "summary=ダンプ ${latest%%-*} から取り込み ${added:-0} 作（${from}〜${to} 年）" >> "$GITHUB_OUTPUT"
    fi
    ;;
  *) sed -n '2,5p' "$0"; exit 1 ;;
esac
