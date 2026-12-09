# SessionMap

The jazz discography linked by musicians.

ジャズの作品・参加ミュージシャン・グループ・曲をリンクで辿るディスコグラフィ。

## ファイル

| ファイル | 役割 |
|---|---|
| `data.js` | ミュージシャン・グループ・作品（参加者）のデータ |
| `tracks.js` | 曲目データ（iTunes / MusicBrainz から取得して整形）と曲名の表記ゆれ対応表 |
| `covers.js` | ジャケット画像の検索・照合ロジック |
| `build.js` | 静的サイト生成スクリプト（`dist/` に出力） |
| `app.js` / `site.css` | 静的サイト用のクライアント処理と追加スタイル |
| `index.html` | 1ファイル版（URLの `#` で画面を切り替える旧方式。スタイルの元でもある） |

## 生成

```bash
SITE_URL=https://your.domain node build.js
```

`dist/` に次のものが出力されます。

- ページは英語のみ（サイト直下）。アルバムページの販売リンクだけは、ブラウザが日本語設定なら日本のお店（タワーレコード・HMV・ディスクユニオン・楽天ブックスなど）に切り替わる
- `artist/` `album/` `group/` `song/` `instrument/` `year/` `label/` `country/` のページ（曲のページは、複数の作品に収録された曲だけ）
- `sitemap.xml` と `robots.txt`

`SITE_URL` を省略すると、canonical・サイトマップのURLが仮の `https://example.com` になります。

## 生成結果のチェック

```bash
node tools/checksite.js dist
```

リンク切れ・SEO用のタグ・JSON-LD の書式・タイトルや説明文の重複を検査します。

## 公開

`dist/` の中身を、GitHub Pages・Cloudflare Pages・Netlify などの静的ホスティングにそのまま置けば公開できます。
公開後は Google Search Console に `sitemap.xml` を登録してください。

## 国旗の素材
`flags/` の SVG は [flag-icons](https://github.com/lipis/flag-icons)（MIT License、`flags/LICENSE.txt`）の `flags/4x3` から、使う国の分だけ取り込んだもの。新しい国のミュージシャンを追加したら、その国の SVG（ISO国コードの小文字.svg）を足す。足し忘れると `node build.js` がエラーで止まる。
