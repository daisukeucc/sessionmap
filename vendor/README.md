# vendor

worker.js がリンクカードの画像（/og/artist/〜.png）を描くのに使う外部のファイル。npm を使わずにそのまま置いている。

- `resvg/index.mjs`・`resvg/index_bg.wasm`: [@resvg/resvg-wasm](https://github.com/yisibl/resvg-js) 2.6.2（SVG を PNG にする。MPL-2.0。npm の配布物をそのまま。ソースは同リポジトリ）
- `SourceSans3-Bold.ttf`: [Source Sans 3](https://github.com/adobe-fonts/source-sans) Bold（SIL Open Font License 1.1。Google Fonts の配布物）。サイトの文字（Noto Sans JP）の英字と同じ形

ロゴの画像（`icons/og-logo.png`）は、サイトのロゴを Chrome で写したもの（Archivo は SVG の描画では幅と太さを変えられないため）。
