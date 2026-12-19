# agent-skills

[English](README.md)

AI コーディングエージェント向けのスキル集です。[Agent Skills](https://agentskills.io/) のオープン規格に沿っています。

## スキル一覧

| スキル | できること |
| --- | --- |
| [dev-updates-research](skills/dev-updates-research/SKILL.md)（[日本語訳](docs/ja/dev-updates-research.md)） | 開発まわりの最新情報（ツール、言語、クラウド、AI、Web3、セキュリティなど）を調べ、確認済みの項目リストにまとめる |
| [dev-news-page](skills/dev-news-page/SKILL.md)（[日本語訳](docs/ja/dev-news-page.md)） | 項目リストを、項目ごとの図が付いた、横スワイプで読めるニュースアプリ風の HTML ページにする |

## 2つのスキルの関係

```
候補一覧（任意） ──▶ dev-updates-research ──▶ 項目リスト ──▶ dev-news-page ──▶ HTML
```

それぞれ単独でも使えます。

## 必要なもの

`dev-updates-research` には、Web 検索か Web ページの取得ができるエージェントが必要です。

## 入れ方

### Claude Code（プラグインマーケットプレイス）

```
/plugin marketplace add morichikawa/agent-skills
/plugin install dev-news@morichikawa-agent-skills
```

入れると `/dev-news:dev-updates-research` と `/dev-news:dev-news-page` として使えます。

### Codex CLI、Gemini CLI、Antigravity CLI など（フォルダをコピー）

`~/.agents/skills/` は、Codex CLI、Gemini CLI、Antigravity CLI が読み込みます。

```bash
git clone https://github.com/morichikawa/agent-skills.git
mkdir -p ~/.agents/skills
cp -r agent-skills/skills/. ~/.agents/skills/
```

1つのプロジェクトだけで使う場合は、`<project>/.agents/skills/` にコピーします。ほかのツールでは、そのツールが読むスキル用フォルダにコピーします。

なお Google は 2026年6月に、無料枠と Google One の利用者向けの Gemini CLI を Antigravity CLI に置き換えました。

## 候補一覧（任意）

追いかけている製品をエージェントに伝えられます。[サンプル](skills/dev-updates-research/references/watchlist.example.md)を `~/.config/dev-updates/watchlist.md` にコピーして編集してください。

## 使い方の例

> 今週の AI コーディングツールとセキュリティの更新を調べて、ニュースページにして。

## ライセンス

[MIT](LICENSE)
