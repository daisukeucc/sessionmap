# SessionMap

The jazz discography linked by musicians.

ジャズの作品・参加ミュージシャン・グループ・曲をリンクで辿るディスコグラフィ。

## ファイル

| ファイル | 役割 |
|---|---|
| `data.js` | ミュージシャン・グループ・作品（参加者）のデータ |
| `tracks.js` | 曲目データ（iTunes / MusicBrainz から取得して整形）と曲名の表記ゆれ対応表 |
| `data.mb.js` | MusicBrainz から取り込んだ作品・参加者・曲目（`tools/mbimport.js` が生成。手で編集しない） |
| `mb/` | 取り込む作品の一覧（`albums.json`）と MBID ↔ サイト内 id の対応表（`ids.json`）。`mb/cache/` は API 応答のキャッシュ（Git 管理外） |
| `covers.js` | ジャケット画像の検索・照合ロジック |
| `net.js` | 共演ネットワーク図（トップの図とミュージシャンのページの図）。グラフの作成と描画。外部ライブラリなし |
| `build.js` | 静的サイト生成スクリプト（`dist/` に出力） |
| `app.js` / `site.css` | 静的サイト用のクライアント処理と追加スタイル |
| `index.html` | 1ファイル版（URLの `#` で画面を切り替える旧方式。スタイルの元でもある） |

## 同じ人が2人に分かれたとき

MusicBrainz の名前の表記が手入力と違う（例: Eric Kamau Grávátt と Eric Gravatt）と、別人として登録される。`mb/same.json` に「MusicBrainz の MBID: 手入力の id」を足すと、次の取り込みから1人にまとまる。

## ミュージシャンのページ

ページを作るのは、2作以上に参加している人か、グループに所属している人だけ（`build.js` の `hasPage`）。参加作が1作だけの人は、作品のページなどに名前だけ出し（リンクなし）、検索ではその作品のページへ飛ぶ。取り込みで2作目が入ると、次のビルドでページができる。ファイル数を抑えるため（Cloudflare の上限）。

## MusicBrainz からの取り込み

```bash
node tools/mbimport.js artist "Gary Bartz" --max 20   # リーダー作を古い順に最大20作
node tools/mbimport.js album <release-group MBID>      # 1作だけ
node tools/mbimport.js expand --limit 30 --max 5       # 参加者のうちリーダー作がまだ無い30人について、各5作
node tools/mbimport.js sideman "Paul Chambers" --max 10  # 参加作（演奏者として記録された作品）を最大10作
node tools/mbimport.js list mb/leaders-1.txt --max 15  # 一覧の人をまとめて取り込む（1行1人。--sideman で参加作）
node tools/mbimport.js more --min 3 --limit 50 --max 10  # 登場3回以上でリーダー作が10作未満の人（多い順に50人）のリーダー作を各10作追加
node tools/mbimport.js label <レーベルMBID> 1951-1979 --max 50  # レーベルの作品を古い順に（他レーベル作品の再発は除く）
node tools/mbimport.js daily --albums 60 --minutes 300  # 毎日の自動取り込み（下の「毎日の自動取り込み」）
node tools/mbimport.js build                           # キャッシュから data.mb.js を作り直す（キャッシュに無い分だけ通信）
```

- API は1秒に1回までなので、1作あたり2〜4秒かかる。応答は `mb/cache/` に保存し、2回目以降は通信しない
- 作品は公式盤のうち最も古いものを使い、演奏者（楽器・ボーカル・編曲・指揮）の記載が無い作品は取り込まない。コンピレーションは除く
- 手入力の `data.js` が優先。同じ名前の人・同じタイトルで年の差が1年以内の作品は、手入力のほうを使う
- 名前がラテン文字でない人（例: 日野皓正）は、MusicBrainz の並べ替え用の名前（Hino, Terumasa）から英語表記と id を作る
- 同じ名前の別人は、ページのタイトルに楽器（それでも重なれば最初の作品の年）を添えて区別する
- 表記が違う同一人物（例: Juini Booth / Juni Booth）や、MusicBrainz で別人にリンクされている演奏者は、`mb/ids.json` の `artists` でその MBID の値を手入力の id に書き換えて `build` し直す。姓と名の頭が同じ人は `build` のときに「同じ人かも」と表示される
- 国旗の SVG が無い国の人は国籍を空にする（表示された国の SVG を `flags/` に足して `build` し直す）
- Wikipedia へのリンクは MusicBrainz / Wikidata に英語版の記事があるときだけ付ける
- 連絡先を User-Agent に入れるときは `MB_CONTACT=連絡先 node tools/mbimport.js ...`（MusicBrainz の推奨）
- `index.html`（1ファイル版）も `data.mb.js` を読み込む。アーティファクトを更新するときは `data.mb.js` と、増えた国旗も一緒に publish する

## ジャケット画像

画像そのものはサイトに置かず、配信元（Apple Music / Cover Art Archive）の画像を、その URL のまま表示する。

```bash
node build.js && node tools/covers.js --minutes 60   # まだ調べていない作品の画像の場所を調べ、mb/covers.json に足す
node build.js                                        # 見つかった画像の URL をページの HTML に埋め込む
```

- 探し方は iTunes Search API → MusicBrainz 検索（Cover Art Archive）。iTunes の制限に合わせて3秒おきなので、1時間で約1,000作
- `mb/covers.json` に記録した作品は、ページを開いた時点で画像が出る（ブラウザでの検索なし）。出典とリンクも HTML に書く
- まだ記録の無い作品だけ、これまでどおりブラウザが検索する（`covers-meta.js` に載るのはその作品だけ）
- 「見つからない」は90日たったら調べ直す。間違った画像が出る作品は、その行を `{"k":"none","t":"9999-12-31"}` にすると以後は使わない

## レコードの盤（初出・再発）

アルバムのページの「On vinyl」は、MusicBrainz に登録された盤のうちフォーマットがレコードのものを、古い順に並べる（`tools/vinyl.js` → `mb/vinyl.json`）。

```bash
node tools/vinyl.js --minutes 60 --max 500   # まだ調べていないアルバム → 60日たったアルバム の順に調べる
node build.js
```

- 1行: 年（MusicBrainz の盤のページへ）・レーベルと品番・注記・国。最初の盤が録音の翌年までなら Original、ここ5年の盤は Recent
- リンク: Discogs（品番で検索）はすべての盤、Buy（Amazon の CD・レコードをアーティスト名とタイトルで検索）は Recent の盤だけ。雑誌の付録（`PARTWORK`）には Buy を付けない
- 手入力の作品は MusicBrainz の ID が無いので対象外。毎日の自動取り込みでも1回25分まで集める

MusicBrainz には最近の再発盤があまり登録されていないので、Discogs の毎月のデータダンプ（CC0、https://data.discogs.com/ ）で補う（`tools/discogs.js` → `mb/discogs.json`。API もトークンも使わない）。

```bash
node tools/discogs.js   # 最新のダンプをダウンロードしながら読む（releases は約10GB、1時間ほど）
```

- 作品（master）を、ジャンル Jazz・主なアーティスト名・タイトル・年（3年以内）でアルバムに対応づける。手入力の作品も対象
- 表示するのは、MusicBrainz と同じ年・品番の盤を除いた残りのうち、ここ5年の盤・（MusicBrainz に無ければ）初出の頃の盤・（MusicBrainz に1枚も無く40枚以下なら）全部。非公式盤は除く
- Discogs の盤は年とリンクから Discogs の盤のページへ。出典に「data provided by Discogs」
- GitHub Actions の Discogs monthly が毎月6日に集め直す
- 作品（master）のスタイル（Hard Bop・Soul-Jazz・Modal など。Discogs が決めた一覧から選ばれる）も `s` に保存し、アルバムのページにタグとして出す。3作以上あるスタイルは一覧ページ（`style/<スタイル>.html`）を作る
- MusicBrainz に演奏者の記載が無い作品（日本の作品に多い）は、取り込みでは「保留」として `mb/albums.json` に入れ、公開しない。保留の一覧は `mb/nocredit.json`（毎日の build で作り直す）
- 保留の作品は、手元の CD・レコードのジャケットなどから共演者を `mb/credits.json` に手で入れると、次の build で公開する（Discogs の共演者より優先。作品ページには「Personnel from the sleeve credits」と出る）
- `tools/discogs.js` は保留の作品の盤のクレジット（全体と曲ごと）から共演者と担当を集め、`p`（と使った盤の `pr`）に書く。作品（master）の無い単独の盤も名義とタイトルで探す。制作・録音・デザインなどの役割は除く
- 次の build で、共演者が見つかった作品を公開する。共演者は名前でこのサイトの人につなぎ（Discogs の ID → id を `mb/ids.json` の `discogs` に記録）、いなければ新しい人を作る（`dgPeople`。国籍・Wikipedia は空。あとで MusicBrainz から同じ名前の人が来たら同じ id になる）。作品ページの共演者の表の下に「Personnel from the Discogs credits」と出典を出す
- 保留の作品が増えたあと、すぐ反映したいときは Discogs monthly を手動で実行する（毎月の実行を待てば自動）
- `node tools/discogs.js --masters-only` は作品のダンプ（約600MB）だけ読み直して、対応づけとスタイルを更新する（盤の一覧は前回のまま）

## 毎日の自動取り込み

`.github/workflows/daily-import.yml` が毎日4回（日本時間 0:17・6:17・12:17・18:17）`node tools/mbimport.js daily` を実行し、`node build.js` と検査に通ったら `main` に push する（Cloudflare が自動で公開し直す）。

GitHub の時刻指定（schedule）がこのリポジトリでは動かなかったため、1回終わるたびに次の回を自分で起動して続ける（ワークフローの `chain`）。1回は1000作・約4時間まで。次の回の始め方: 成功して100作以上取り込んだらすぐ、100作未満なら開始から6時間後、失敗したら20分後（前の回も失敗していたら6時間後。同じ不具合で失敗を繰り返さないため）。止めるときは Actions タブで Daily import を Disable workflow、再開は Enable してから Run workflow。

- 1回あたり1000作・約4時間まで（手動実行では作品数を変えられる）。`mb/queue.txt` に書いたものを上から扱い、空になったら登場回数の多い人（リーダー作10作未満）を自動で選ぶ。扱った人は `mb/done.json` に記録して二度選ばない
- `mb/queue.txt` の書き方: 人のリーダー作は `<MBID>\t<名前>`、参加作は `sideman <MBID>\t<名前>`、レーベルは `label <MBID>\t<名前>\t<年の範囲>`（全部入るまで毎日続き、終わった行は消える）
- 人の行は `node tools/queuesort.js` で、公開できそうな率の高い順（演奏者の記載が無く保留になる作品が少ない順）に並べ替えられる。行を足したあとに使う
- 作品のレーベルは、演奏者の記載がある最初の公式盤のもの。ただしそれがいちばん早い盤で、日本盤で、レーベルが海外の作品を日本で出していた会社（東芝EMI・CBS/Sony・Victor など。`tools/mbimport.js` の `JP_LICENSEE`）なら、その後 1 年以内に出たほかの国の盤のレーベルにする（日本盤は本国より早く出ることが多いため）。DIW のように日本で最初に出すレーベルや、日本盤でも Impulse! など本国のレーベル名が載っている盤はそのまま
- それでも正しく選べない作品は `mb/labels.json`（release-group の MBID → [レーベル名, 作品名]）に手で書く。こちらが最優先
- 自動取り込みのコミットの本文に、その回の内訳（公開・取り込み・保留の作品数と通信の回数）が入る
- 2026-12 時点のキューは、Blue Note・Prestige・Riverside・Impulse! など定番レーベル24の 1940〜80年代の作品
- 応答キャッシュは Actions のキャッシュに保存する。初回はキャッシュが空なので作り直しに数日かかり、その間は時間切れ（`--minutes`）で公開しない
- 国旗の無い国は flag-icons から自動で取ってくる。同じ人の表記ゆれ（「同じ人かも」）は自動では直さないので、ときどき Actions のログを見て `mb/ids.json` で直す
- 手元で作業する前に `git pull` する（自動取り込みのコミットが増えているため）
- 手動で動かすときは GitHub の Actions タブ → Daily import → Run workflow

## ダンプからのまとめての取り込み

API（1 秒 1 回）で 1 作ずつ取る代わりに、MusicBrainz の JSON ダンプ（盤 21 GB・人 2 GB）を読み通して、演奏者の記載がある作品だけをまとめて取り込む（`tools/dumpimport.sh`・`tools/mbdump.js`）。

- 毎日の自動取り込みの中で、`mb/dump.json` の設定（`from`〜`to` 年、1 回に足す作品数の上限 `max`）を変えたとき、または前回のダンプから 28 日以上たった新しいダンプが出たときだけ、その回は API の代わりにダンプから取り込む（GitHub Actions で 1〜1.5 時間）
- 選ぶ作品: アルバムで、ジャズ系のジャンル（jazz・bop・swing・big band など。jazz rock などは除く）の票が半分以上（名義の人がすでにこのサイトでリーダー作を持つときは 3 割以上）、公式盤のどれかに演奏者の記載があるもの。多いときは名義の人がサイトにいる作品 → 古い作品の順
- クラシック・映画音楽は取らない: そのジャンルの票がジャズの票以上ある作品と、ジャンルの票が無くて題名がクラシックの曲名らしい（Symphony・Concerto・BWV など）作品は除く。`mb/notjazz.json` の `albums` の作品は取り込まない（API からの取り込みでも。クラシックのほか、参加作の取り込みで入ったポップス・ロック・アニメ音楽、ブルースや R&B の歌手の作品などもここに足した）。API の取り込みでも、参加作（`sideman`）と自動で選んだ人のリーダー作は、作品か名義の人にジャズ系のタグがあるものだけ取る。API の取り込みはどの経路でも、クラシックの作品は名義の人がサイトにいても取らない（ジャンルの票がクラシック寄り、またはジャズの票が無くて題名がクラシックの曲名らしいか、名義の先頭がバッハなどクラシックの人。Keith Jarrett のバッハなど）。`artists` の人（ベートーヴェン・バッハなど、ジャズの編曲盤でリーダーに数えられている作曲家）は「名義の人がサイトにいる」に数えない
- 非正規盤（放送やライブの無断録音、著作権切れの寄せ集め）は取らない: 作品のいちばん早い公式盤のレーベルが、Jazz Door・West Wind・Jazz Hour・Lone Hill Jazz・Gambit・Giants of Jazz・Essential Jazz Classics・Solar・LaserLight などだけなら、取り込まず、前に取り込んだ作品も build で公開しない（`tools/mbimport.js` の `UNOFFICIAL`）。本来のレーベルの盤が先にあって、後からこれらが再発しただけの作品はそのまま。残したい作品は `mb/labels.json` にレーベルを書くと外れない。ダンプから取り込んだ作品は盤の一覧に 1 枚しか残らないので、その盤が作品の初出より後のものなら判定しない
- レコードの盤（`mb/vinyl.json`）とジャケット（`mb/covers.json`）も、ダンプで分かった分を書く
- サイトのファイル数の上限（Cloudflare Workers Paid で 10 万）に注意。1 作あたりおよそ 3 ファイル。`max` を上げる前に `find dist -type f | wc -l` で確かめる
- ダンプは途中で接続が切れることがあるので、`tools/fetchresume.js` で続きから取り直してつなぐ

## 配色（テーマ）

配色は 3 つあり、`build.js` の `const THEME = …` の 1 行で選ぶ（今は `deep`）。名前を変えて push すれば、次の公開で切り替わる。

- `sessionmap`: 元の配色（灰色がかった黒地に、青・赤・マスタード・緑）
- `deep`: ジャズの 4 色はそのまま、背景・文字・線・ヘッダーなどの土台だけ CityPop 寄りの深い黒
- `citypop`: CityPopMap と同じ黒地に水色

手元で試すだけなら `THEME=citypop node build.js`。色そのものは `site.css` 先頭の `[data-theme=…]`（`sessionmap` は `index.html` の `:root`）にあり、色を変数で書いているので、ここの値を変えればサイト全体に効く。ファビコンとリンクカードの画像（`icons/`）は画像なので、テーマでは変わらない。

## リンクカードの画像（og:image）

note や X などにリンクを貼ったときのカードの画像。

- アーティストページ: その人の相関図（共演の多い 25 人）の画像 `/og/artist/<slug>.png?v=…`。`worker.js` が初めて読まれたときに描き（`net.js` の `SessionNet.card` で SVG を作り、`vendor/resvg` で PNG にする）、Cloudflare のキャッシュにためる。`v` は図の中身と見た目の版（`net.js` の `CARD.v`）から `build.js` が作るので、共演者などが変わったときだけ新しい画像になる。見た目を変えたら `CARD.v` を上げる
- アルバムのページ: ジャケット。見つかっていない作品と、そのほかのページはサイト共通の `icons/og.png`
- 手元で 1 枚試すときは、Node で `SessionNet.card` の SVG を作り、`vendor/resvg` で PNG にする（`wrangler dev` は Node 26 だと esbuild が起動しないことがある）

## X への投稿（/post）

`https://sessionmap.net/post` は、X に手で投稿するための運営用のページ（noindex・sitemap に入れない）。毎日 1 人（HOME の候補 `POOL` から日本時間の日付で決める）の相関図の画像と本文を出す。スマホでは「Share image + text」で画像と本文を共有画面に渡せる（本文はクリップボードにも入る）。`?d=2027-01-05` でほかの日も見られる。作りは `build.js` の「今日の投稿」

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

リンク切れ・SEO用のタグ・JSON-LD の書式・タイトルや説明文の重複を検査します。リンク切れ・タグ抜け・JSON-LD の誤り・タイトルの重複があると終了コード1で終わります（自動取り込みはこのとき公開しない）。

## 公開

`dist/` の中身を、GitHub Pages・Cloudflare Pages・Netlify などの静的ホスティングにそのまま置けば公開できます。
公開後は Google Search Console に `sitemap.xml` を登録してください。

## 国旗の素材
`flags/` の SVG は [flag-icons](https://github.com/lipis/flag-icons)（MIT License、`flags/LICENSE.txt`）の `flags/4x3` から、使う国の分だけ取り込んだもの。新しい国のミュージシャンを追加したら、その国の SVG（ISO国コードの小文字.svg）を足す。足し忘れると `node build.js` がエラーで止まる。
