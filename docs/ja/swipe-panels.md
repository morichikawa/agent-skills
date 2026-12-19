# swipe-panels（日本語訳）

原文: [SKILL.md](../../skills/swipe-panels/SKILL.md)

- name: swipe-panels
- description: ページのいくつかのセクションを、横に並べてスワイプで行き来する面にし、スワイプに合わせて印が動く横スクロールのタブ（任意で液体の「しずく」の印）を付け、必要ならアプリのように画面いっぱいにしたいときに使う。
- category: ui

---

# 横スワイプの面

横にスワイプする面の動きと配置。中身や見た目を選ばない。

## 入力
- ページの**セクション**と、それぞれのタブの名前。
- **印**（任意）: 液体の印なら `drop`、なければふつうの丸い印。
- **画面いっぱい**（任意）。

## 出力
下の HTML にセクションを入れたものと、ページに足す CSS とスクリプト。

## HTML
```html
<nav class="panel-tabs" aria-label="{{ラベル}}" data-ink="drop">
  <ul>
    <li><a href="#p-home">{{タブ}}</a></li>
    <li><a href="#p-news">{{タブ}}</a></li>
  </ul>
</nav>
<main class="panels">
  <section id="p-home">...</section>
  <section id="p-news">...</section>
</main>
```

- `.panels` の直下の子1つが面1つ。それぞれに `id` を付ける。
- 面ごとにタブを1つ、同じ順に。`href` は `#` と面の id。
- `data-ink="drop"`（任意）を付けると、印が先へ伸びて後ろでちぎれる液体のしずくになる。付けなければ、ふつうの丸い印が滑る。
- 画面いっぱい（任意）: `<html>` に `class="panels-full"` を付ける。ページが画面に収まり、面だけがスクロールする。ヘッダーとタブは `.panels` の前に、`<body>` の直下の子として置く。

## ページに足すもの
- CSS: [swipe-panels.css](../../skills/swipe-panels/references/swipe-panels.css)。デザインの決まりのトークンのあと、要素のスタイルの前に。
- スクリプト: [swipe-panels.js](../../skills/swipe-panels/references/swipe-panels.js)。変えずに `<body>` の最後に貼る。Content-Security-Policy のハッシュは `'sha256-qvsxpszjQ9suyiWXishBOiK01msWYmkt4pGa0tMcQ7o='`。

## スクリプトがすること
- スワイプに合わせて印を動かし、今のタブに印（`.on`、`aria-current`）を付けて見える位置に保つ。
- タブを押すとその面へ移る。
- ページのほかの場所から面の中の要素へのリンクを押すと、その面へ移り、要素までスクロールしてから、その要素から `panels:reveal` イベントを送る（`card-sheet` はこれでカードを開く）。
- 今の面が変わると `panels:change`（detail: `index`、`panel`）を送る。

スクリプトが無くても、面はスワイプでき、タブは面へのリンクとして動く。

## 見た目
ページのデザインの決まり（例: `drop-glass-style`）のトークンに従う: `--ds-bar`、`--ds-bar-blur`、`--ds-on-ground`、`--ds-accent`、`--ds-accent-fill`、`--ds-on-accent`、`--ds-ease`。無ければ素の色を使う。最大幅は `--panel-max` で決める。

## 決まり
- スクリプトは変えない。どうしても変えるならハッシュを計算し直す。
- タブはすべて、ある面を、面と同じ順で指す。
