# drop-glass-style（日本語訳）

原文: [SKILL.md](../../skills/drop-glass-style/SKILL.md)

- name: drop-glass-style
- description: ページを「しずくガラス」のデザインの決まりに沿わせたいときに使う。アクア・コーラル・青の柔らかいにじみがある深い水色の地に、透明なガラスのカード、くっきりした輪郭、ヘッダーを漂うしずく、小さく弾む動き。ほかの部品が従うデザインのトークン、デザインの決まり、素の HTML 要素とカードのスタイルを持つ。
- category: design

---

# しずくガラスのデザイン

構成ではなく、デザインの決まり（デザインシステム）。見た目を1か所にまとめて持つ: どの部品も読む**トークン**（色、角丸、影、動き、文字）、その裏にある**決まり**、素の HTML 要素の**スタイル**。`swipe-panels`、`card-sheet`、`news-cards`、`fact-figure` などの部品はこのデザインを知らず、共通のトークン名だけを読む。だから別のデザインの決まりに差し替えられる。

## 入力
どんな HTML ページでも。任意で、カードやセクションごとのアクセントの色。

## 出力
ページに足す2つの CSS と、任意でヘッダーの HTML。

## 使い方
1. [tokens.css](../../skills/drop-glass-style/references/tokens.css) をページの `<style>` の**最初**に入れる。
2. 次に部品の CSS、そのあとに [elements.css](../../skills/drop-glass-style/references/elements.css) を入れる。
3. ヘッダー（任意）: [header-drops.html](../../skills/drop-glass-style/references/header-drops.html) を写し、タイトルとサブタイトルを入れる。
4. ガラスに見せたいかたまりに `class="card"` を付ける。カードやセクションのアクセントは `style="--accent:#xxxxxx"` で渡す。

## トークン
ここで決め、部品が読む共通の名前:

| トークン | 中身 |
| --- | --- |
| `--ds-font` | 本文の書体 |
| `--ds-ground`、`--ds-on-ground`、`--ds-on-ground-sub` | ページの地と、その上の文字 |
| `--ds-surface`、`--ds-surface-solid`、`--ds-well` | カード、不透明な面、くぼんだ所 |
| `--ds-ink`、`--ds-ink-sub`、`--ds-line` | 面の上の文字、控えめな文字、細い線 |
| `--ds-accent`、`--ds-accent-fill`、`--ds-on-accent` | アクセントの色、アクセントの塗り（グラデーションでもよい）、その上の文字 |
| `--ds-new`、`--ds-alert`、`--ds-follow`、`--ds-good` | 状態の色 |
| `--ds-bar`、`--ds-bar-blur` | 固定の帯（タブなど）と、そのぼかし |
| `--ds-radius`、`--ds-shadow`、`--ds-ease` | 角丸、カードの影、弾む動きの緩急 |

`--dg-` で始まる名前はこのデザインだけのもので、部品は使わない。

## 決まり
デザインの決まりは [design.md](../../skills/drop-glass-style/references/design.md) にある。ページ独自のスタイルを足すときはそれに沿う。
- 外部フォントは使わない。読み手の端末に丸ゴシックが入っていれば使われる。フォントサービスから読み込むなら、ページの Content-Security-Policy でそのサービスを許す必要があるので、先に聞く。
- カードにぼかしを足したり、文字をフェードさせたりしない。ぼかすのは帯だけで、軽く。
- ここで部品のクラスにスタイルを付けない。トークンで言えないことが部品に要るなら、トークンを足す。
