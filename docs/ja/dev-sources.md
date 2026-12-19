# dev-sources（日本語訳）

原文: [SKILL.md](../../skills/dev-sources/SKILL.md)

- name: dev-sources
- description: ソフトウェア開発のアップデート（リリース、changelog、廃止予定、セキュリティ情報、流行り）を、AI ツール、ローカル LLM、JavaScript、クラウド、Web3 などの分野ごとにどこで探し、そこで何を確かめるかを知りたいときに使う。分野ごとの公式の情報源、見落としやすい点、確認の決まりを、必要なら見張りリストも使って、確認の段取りとして返す。
- category: dev

---

# 開発の情報源

開発の分野ごとに、どこを見て何を確かめるかを伝える。このスキルは検索もページの読み込みもしない。`web-search`、`web-page-summary`、`fact-verify` と組み合わせて使う。

## 入力
- **分野**。指定がなければ見張りリストの見出し。見張りリストもなければ表の全分野。
- **見張りリスト**（任意）: ユーザーが指定したファイル、なければ `~/.config/dev-updates/watchlist.md` があればそれ。書き方は[サンプル](../../skills/dev-sources/references/watchlist.example.md)。どこから見始めるかを示すもので、何を残すかを決めるものではない。リストに無いものも対象になる。

## 分野
頼まれた分野のファイルだけを読む。

| 分野 | ファイル |
| --- | --- |
| GitHub | [github.md](../../skills/dev-sources/references/genres/github.md) |
| LLM プロバイダー | [llm-providers.md](../../skills/dev-sources/references/genres/llm-providers.md) |
| AI コーディングツール、MCP、エージェント SDK | [ai-coding-tools.md](../../skills/dev-sources/references/genres/ai-coding-tools.md) |
| スキル集とプラグイン | [skill-packs.md](../../skills/dev-sources/references/genres/skill-packs.md) |
| AI 開発の流行り | [ai-dev-trends.md](../../skills/dev-sources/references/genres/ai-dev-trends.md) |
| ローカル LLM | [local-llm.md](../../skills/dev-sources/references/genres/local-llm.md) |
| エディタと IDE | [editors.md](../../skills/dev-sources/references/genres/editors.md) |
| JavaScript と TypeScript | [js-ts.md](../../skills/dev-sources/references/genres/js-ts.md) |
| その他の言語 | [other-languages.md](../../skills/dev-sources/references/genres/other-languages.md) |
| クラウド | [cloud.md](../../skills/dev-sources/references/genres/cloud.md) |
| インフラ | [infra.md](../../skills/dev-sources/references/genres/infra.md) |
| Web プラットフォーム | [web-platform.md](../../skills/dev-sources/references/genres/web-platform.md) |
| Web3 | [web3.md](../../skills/dev-sources/references/genres/web3.md) |
| ゲーム開発 | [game-dev.md](../../skills/dev-sources/references/genres/game-dev.md) |
| セキュリティ | [security.md](../../skills/dev-sources/references/genres/security.md) |

ファイルが無い分野は、同じやり方で公式の情報源を自分で選ぶ。

## どの分野でも探すもの
- 廃止予定とサポート終了日。
- 価格、割り当て、ライセンスの変更。
- 既定値の変更。
- 見張りリストの各項目について、公式の changelog、リリースページ、ブログ。

## 新しいものが最初に出る場所
どの一覧にも無いもののために: Hacker News、GitHub Trending、Product Hunt、Zenn・Qiita のトレンド、開発者向けニュースサイト、X で注目されている発表。

## 出力
分野ごとに1ブロック:

```markdown
## <分野>
- sources: <確認する公式の情報源。分野のファイルと見張りリストから>
- watch: <この分野の見張りリストの項目>
- look-for: <この分野の見落としやすい点と、上の共通の点>
- verify: <この分野の確認の決まり>
- procedure: <分野のファイルに決まった確認の順番があれば、それ>
- discover: <この分野で新しいものを探す場所>
```

## 使い終わったら
呼び出し側が見張りリストに無いものを見つけたら、追加を提案し、足す行をそのまま見せる。見張りリストが無ければ、サンプルから作ることを勧める。ユーザーの了承なしに見張りリストを書き換えない。
