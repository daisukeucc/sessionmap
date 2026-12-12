# SessionMap — 作業ルール

ジャズのディスコグラフィを静的サイトとして生成し、https://sessionmap.net で公開している（Cloudflare Workers。main に push すると自動でビルド・公開）。
ファイル構成・データの取り込み・自動ワークフローの説明は README.md を読むこと。

## やりとり

- 返事・説明は日本語で。コード中のコメントも日本語
- 変更を頼まれたら、確認できたらそのまま公開（main に push）まで進めてよい。大きな方針の選択だけ先に聞く

## 変更のたびの手順

1. 編集
2. `node build.js` → `node tools/checksite.js dist`（リンク切れ 0 を確認。依存パッケージなし、Node 22）
3. 表示を変えたときは `dist/` をローカルサーバ（例 `cd dist && python3 -m http.server 8765`）で開き、スマホ幅と PC 幅の両方で確認する。ページは `.html` 付きでも開ける
4. コミット（メッセージは日本語）
5. `git fetch` → GitHub Actions の bot が自動取り込みのコミットを積んでいることが多いので、あれば `git pull --rebase origin main` してから push
6. 公開の確認は `curl -L https://sessionmap.net/...`（`.html` は拡張子なしの URL に 307 リダイレクトされるので `-L` が要る）

## 守ること

- 個人情報を書かない・送らない。公開リポジトリなので、コミット前に差分に個人のメールアドレスや手元のパスが入っていないか確認する
- 外部 API に送る連絡先は `MB_CONTACT=https://github.com/daisukeucc/sessionmap` を使う
- サイトに載せる連絡先は `sessionmapnet@gmail.com`（HTML では分割して app.js で mailto を組み立てる）。GitHub リポジトリへのリンクはサイトに載せない
- アカウント登録・API キーの発行（Amazon アソシエイト、Discogs、Cloudflare の設定など）は持ち主が自分で行う
- MusicBrainz への問い合わせは 1.1 秒に 1 回まで。Discogs は API を使わず毎月のデータダンプ（CC0）を使う（API の利用規約がこのサイトの作りと合わないため）
- Cloudflare の無料プランのファイル数の上限は 2 万（`find dist -type f | wc -l`）。持ち主は有料プランに上げてでもデータを増やしたい方針なので、超えそうになったら知らせる

## 主な決めごと

- アルバムのネイティブ表記（原題）は残す。日本人アーティストの日本語表記は出さない
- ホームのランダム表示は `<head>` 内で決める（クローラーには出さない）
- ミュージシャンのページは「2作以上に参加」か「グループに所属」の人だけ作る（build.js の `hasPage`）。1作だけの人は名前だけ表示し、検索ではその作品へ飛ぶ。2作目が入ればページができる
- 販売リンクは日本語ブラウザなら日本のお店、それ以外は言語・地域に合う国の Amazon（app.js）
- 自動取り込みは `.github/workflows/daily-import.yml`（1回終わると次の回を自分で起動して続ける）、Discogs は `discogs-monthly.yml`（毎月6日）
