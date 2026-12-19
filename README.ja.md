# agent-skills

[English](README.md)

AI エージェント向けの自作スキルを、仕事や暮らしの分野を問わず置いておく場所です。[Agent Skills](https://agentskills.io/) のオープン規格に沿っています。

## このリポジトリの方針

ここのスキルはすべて**部品（コンポーネント）**です。

- **1スキル1役割。** 検索、ページの要約、図を描く、ページに見た目を付ける、はそれぞれ別のスキルです。
- **入力と出力がはっきり。** どの `SKILL.md` にも入力と出力の節があり、あるスキルの出力を次のスキルの入力にできます。
- **単独で動く。** どのフォルダも1つだけコピーして使えます。組み合わせやすいスキルは名前を挙げますが、ほかのスキルを必須にはしません。
- **デザインは1か所に。** デザインの決まりのスキルが、見た目のトークンと決まりを持ちます。ページの部品は共通のトークン名を読むだけなので、見た目を差し替えられます。
- **手順は決めつけずに聞く。** 手順（ワークフロー）のスキルは、大きな仕事の手順と原則を持ちます。テーマ、デザイン、構成、予定など人によって違うことは、準備のときに聞いて本人の設定として残します。
- **レシピは例。** 1人分の答えや、スキルの組み合わせ方の一例を `recipes/` に書きます。
- **分野を問わない。** 関係のない分野のスキルも、分類ごとに並べて置きます。

スキルやレシピを足すときは [CONTRIBUTING の日本語訳](docs/ja/CONTRIBUTING.md) に沿ってください。

## 分類ごとのスキル

### workflow: 聞いて準備する大きめの仕事
| スキル | 受け取るもの | 返すもの |
| --- | --- | --- |
| [update-digest](skills/update-digest/SKILL.md)（[日本語訳](docs/ja/update-digest.md)） | 準備の質問への答え | 選んだテーマの更新を定期的にまとめ、直近数日分をためるページ |
| [tool-radar](skills/tool-radar/SKILL.md)（[日本語訳](docs/ja/tool-radar.md)） | 使っている道具と大事なこと | 裏付けで見極めた乗り換え候補と、最新に保つガイド |

### research: 情報を探し、読み、確かめる
| スキル | 受け取るもの | 返すもの |
| --- | --- | --- |
| [web-search](skills/web-search/SKILL.md)（[日本語訳](docs/ja/web-search.md)） | テーマ、期間 | 候補のページ |
| [web-page-summary](skills/web-page-summary/SKILL.md)（[日本語訳](docs/ja/web-page-summary.md)） | URL | ページごとの正確な要約と大事な事実 |
| [fact-verify](skills/fact-verify/SKILL.md)（[日本語訳](docs/ja/fact-verify.md)） | 主張 | 確認済み・未確認・食い違いと、確かめた情報源 |
| [info-digest](skills/info-digest/SKILL.md)（[日本語訳](docs/ja/info-digest.md)） | 集めた情報 | 分けて順位づけした、一行の結論つきの項目と全体のまとめ |

### dev: ソフトウェア開発
| スキル | 受け取るもの | 返すもの |
| --- | --- | --- |
| [dev-sources](skills/dev-sources/SKILL.md)（[日本語訳](docs/ja/dev-sources.md)） | 開発の分野、見張りリスト | 分野ごとの見る場所と確かめること |

### design: デザインの決まり
| スキル | 受け取るもの | 返すもの |
| --- | --- | --- |
| [drop-glass-style](skills/drop-glass-style/SKILL.md)（[日本語訳](docs/ja/drop-glass-style.md)） | どんなページでも | 「しずくガラス」のトークン、決まり、要素のスタイル |

### ui: ページの部品
| スキル | 受け取るもの | 返すもの |
| --- | --- | --- |
| [html-page-shell](skills/html-page-shell/SKILL.md)（[日本語訳](docs/ja/html-page-shell.md)） | 中身、部品の CSS とスクリプト | 安全で1ファイルで完結する HTML |
| [news-cards](skills/news-cards/SKILL.md)（[日本語訳](docs/ja/news-cards.md)） | 項目 | 見出しと結論だけを見せ、残りを折りたたむ HTML のカード |
| [fact-figure](skills/fact-figure/SKILL.md)（[日本語訳](docs/ja/fact-figure.md)） | 確かな事実 | 小さな図1つ（コード、差分、流れ、やりとり、ツリー、表、棒、年表） |
| [swipe-panels](skills/swipe-panels/SKILL.md)（[日本語訳](docs/ja/swipe-panels.md)） | セクション | 横に並ぶ面と、スワイプに合わせて動くタブ |
| [card-sheet](skills/card-sheet/SKILL.md)（[日本語訳](docs/ja/card-sheet.md)） | 詳細つきのカード | タップで全面の詳細が開くカード |

## レシピ
スキルを組み合わせて大きなものを作る方法。予定、構成などの決まりはスキルではなく、ここに書きます。

| レシピ | 使うスキル |
| --- | --- |
| [開発アップデート](recipes/dev-updates.md)（[日本語訳](docs/ja/recipes/dev-updates.md)）: ソフトウェア開発と LLM の道具を追いかける人の答えの例。1日3回、1週間分をためる | update-digest、tool-radar と、それらを通じて research・ui・design のスキル |

## ほかの AI で使う

スキルは Agent Skills 形式のふつうの Markdown なので、どのエージェントでも使えます。

- **スキルのフォルダを読むエージェント**（Claude Code、Codex CLI、Gemini CLI、Antigravity CLI など）: 下のとおりフォルダをコピーします。
- **ほかのアシスタントやエージェント:** 使いたいスキルの `SKILL.md` を指示として渡し、求められたら `references/` のファイルも渡します。手順のスキルは「準備して」と頼めば質問を始めます。

定期実行やページの公開ができるかは、使うエージェント次第です。手順のスキルが聞いて、できないことは伝えます。

## 必要なもの

`research` と `workflow` のスキルには、Web 検索か Web ページの取得ができるエージェントが必要です。

## 入れ方

### Claude Code（プラグインマーケットプレイス）

```
/plugin marketplace add morichikawa/agent-skills
/plugin install components@morichikawa-agent-skills
```

入れると `/components:<スキル名>` として使えます。例: `/components:web-search`。前の `dev-news` プラグインを入れていた場合は、アンインストールしてください。

### Codex CLI、Gemini CLI、Antigravity CLI など（フォルダをコピー）

`~/.agents/skills/` は、Codex CLI、Gemini CLI、Antigravity CLI が読み込みます。

```bash
git clone https://github.com/morichikawa/agent-skills.git
mkdir -p ~/.agents/skills
cp -r agent-skills/skills/. ~/.agents/skills/
```

使いたいフォルダだけをコピーしても構いません。どれも単独で動きます。1つのプロジェクトだけで使う場合は、`<project>/.agents/skills/` にコピーします。ほかのツールでは、そのツールが読むスキル用フォルダにコピーします。

なお Google は 2026年6月に、無料枠と Google One の利用者向けの Gemini CLI を Antigravity CLI に置き換えました。

## 見張りリスト（任意）

追いかけている製品を `dev-sources` に伝えられます。[サンプル](skills/dev-sources/references/watchlist.example.md)を `~/.config/dev-updates/watchlist.md` にコピーして編集してください。

## 使い方の例

> 今週のローカル LLM の実行環境のニュースを検索して、ページを要約し、版を確かめて。

> このページをしずくガラスのデザインにして、セクションごとに横スワイプの面にして。

## ライセンス

[MIT](LICENSE)
