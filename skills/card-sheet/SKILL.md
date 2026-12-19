---
name: card-sheet
description: Use when cards on a page should show only a short face and open, on tap, into a full detail view that grows from the card's position and closes back into it (by Close, double-tap, pulling down, Escape or a tab).
---

# Card sheet

Turn any card with hidden details into a tappable card that opens a detail sheet.

## Input
Cards in the shape below, for example from `news-cards`, and the Close label in the page's language.

## Output
The CSS and script to add to the page, and the `data-close` attribute for `<html>`. The cards themselves do not change.

## Markup
Any element with `class="card"` whose direct child is a `<details>`:

```html
<article class="card">
  <h3>{{headline}}</h3>
  <p class="one">{{one-line conclusion}}</p>
  <details><summary>{{details label}}</summary> {{everything else}} </details>
</article>
```

`news-cards` writes cards in this shape. Set the Close button's label on `<html>`: `data-close="{{Close in the page's language}}"`.

The sheet covers the card's frame: the nearest ancestor with `data-sheet-frame`, else the nearest `<main>`, else the window.

## Add to the page
- CSS: [card-sheet.css](references/card-sheet.css), before any style's CSS.
- Script: [card-sheet.js](references/card-sheet.js), pasted unchanged at the end of `<body>`. Its Content-Security-Policy hash is `'sha256-KNkMuRrtmTQr2cZE9n2vY27+dLNEJkONiDkjPUrYymQ='`.

## What the script does
- Hides each card's `<details>` and shows a small "›" hint; the card becomes focusable.
- Tap, Enter or Space on a card opens the sheet with everything from the card, details included.
- Closes with the Close button, a double-tap, pulling down at the top, Escape, or any in-page link.
- A link to a card (`href="#card-id"`) scrolls to it and opens it. It also opens on a `panels:reveal` event, and closes on `panels:change` (both from `swipe-panels`).
- With reduced motion requested, it opens and closes without animation.

Without the script, each card's `<details>` opens in place.

## Look
Variables: `--sheet-bg`, `--sheet-ink`, `--sheet-line`, `--sheet-hint`. A style skill may set them.

## Rules
- Do not edit the script; if you must, recompute its hash.
- Links inside cards keep working and do not open the sheet.
