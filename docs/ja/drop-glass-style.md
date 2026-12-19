# drop-glass-style（日本語訳）

原文: [SKILL.md](../../skills/drop-glass-style/SKILL.md)

- name: drop-glass-style
- description: ページに「しずくガラス」の見た目を付けたいときに使う。アクア・コーラル・青の柔らかいにじみがある深い水色の地に、透明なガラスのカード、くっきりした輪郭、ヘッダーを漂うしずく、小さく弾む動き。カード、見出し、詳細、図、表のあるどの HTML ページにも使える。

---

# しずくガラスの見た目

構成ではなく見た目。どのページにも足せて、よく使う要素とほかのスキルの部品に見た目を付ける。

## 入力
どんな HTML ページでも。任意で、カードやセクションごとのアクセントの色。

## 出力
ページに足す CSS と、任意でヘッダーの HTML。

## 使い方
1. [drop-glass.css](../../skills/drop-glass-style/references/drop-glass.css) をページの `<style>` に、部品の CSS の**あと**に入れる。
2. ヘッダー（任意）: [header-drops.html](../../skills/drop-glass-style/references/header-drops.html) をページのヘッダーとして写し、タイトルとサブタイトルを入れる。
3. ガラスに見せたいかたまりに `class="card"` を付ける。カードやセクションのアクセントの色は `style="--accent:#xxxxxx"` で渡す。

見た目が付くもの:
- `body`: 動かないにじみのある深い水色の地。地の上の文字は明るい色。
- 地の上の `h2`: 見出しの前に `--accent` の色の小さなしずく。
- `.card`: 濃い文字のガラスのカード。角丸 26px、1px の明るい縁、小さく濃いめの影。スクロールで入ってくるとき少し浮き上がる。
- `.label`、`.flag`（`new`、`action-needed`、`follow-up`、`unverified`）: `news-cards` が書く形の丸いラベル。
- `details` / `summary`、`figure`、`pre`、`code`、`table`。
- `swipe-panels` のタブの帯としずく、`card-sheet` の詳細の画面: それぞれの変数を通して。

見た目の決まりは [design.md](../../skills/drop-glass-style/references/design.md) にある。ページ独自のスタイルを足すときはそれに沿う。

## 決まり
- 外部フォントは使わない。読み手の端末に丸ゴシックが入っていれば使われる。フォントサービスから読み込むなら、ページの Content-Security-Policy でそのサービスを許す必要があるので、先に聞く。
- カードにぼかしを足したり、文字をフェードさせたりしない。ぼかすのはタブの帯だけで、軽く。
