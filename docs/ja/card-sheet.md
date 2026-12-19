# card-sheet（日本語訳）

原文: [SKILL.md](../../skills/card-sheet/SKILL.md)

- name: card-sheet
- description: ページのカードには短い表だけを見せ、タップするとカードの位置から広がる全面の詳細の画面を開き、閉じるとカードへ戻るようにしたいときに使う（閉じる、ダブルタップ、下に引く、Escape、タブのどれでも閉じる）。
- category: ui

---

# カードの詳細の画面

詳細を隠したカードを、タップで詳細の画面が開くカードにする。

## 入力
下の形のカード（例: `news-cards` のもの）と、ページの言語での「閉じる」のラベル。

## 出力
ページに足す CSS とスクリプト、`<html>` に付ける `data-close` 属性。カード自体は変えない。

## HTML
直下に `<details>` を持つ `class="card"` の要素ならなんでもよい:

```html
<article class="card">
  <h3>{{見出し}}</h3>
  <p class="one">{{一行の結論}}</p>
  <details><summary>{{詳細のラベル}}</summary> {{そのほか全部}} </details>
</article>
```

`news-cards` はこの形でカードを書く。閉じるボタンのラベルは `<html>` に置く: `data-close="{{ページの言語で閉じる}}"`。

詳細の画面は、カードの枠を覆う。枠は `data-sheet-frame` を持ついちばん近い祖先、なければいちばん近い `<main>`、なければ画面全体。

## ページに足すもの
- CSS: [card-sheet.css](../../skills/card-sheet/references/card-sheet.css)。デザインの決まりのトークンのあと、要素のスタイルの前に。
- スクリプト: [card-sheet.js](../../skills/card-sheet/references/card-sheet.js)。変えずに `<body>` の最後に貼る。Content-Security-Policy のハッシュは `'sha256-KNkMuRrtmTQr2cZE9n2vY27+dLNEJkONiDkjPUrYymQ='`。

## スクリプトがすること
- 各カードの `<details>` を隠し、小さな「›」の目印を出す。カードはフォーカスできるようになる。
- カードをタップ、Enter、Space すると、詳細も含めてカードの中身をすべて見せる画面が開く。
- 閉じるボタン、ダブルタップ、いちばん上で下に引く、Escape、ページ内リンクのどれかで閉じる。
- カードへのリンク（`href="#カードのid"`）を押すと、そこまでスクロールして開く。`panels:reveal` イベントでも開き、`panels:change` で閉じる（どちらも `swipe-panels` が送る）。
- 動きを減らす設定のときは、動きなしで開いたり閉じたりする。

スクリプトが無ければ、各カードの `<details>` がその場で開く。

## 見た目
ページのデザインの決まり（例: `drop-glass-style`）のトークンに従う: `--ds-surface-solid`、`--ds-ink`、`--ds-ink-sub`、`--ds-line`。無ければブラウザの色を使う。

## 決まり
- スクリプトは変えない。どうしても変えるならハッシュを計算し直す。
- カードの中のリンクはそのまま動き、詳細の画面は開かない。
