---
name: swipe-panels
description: Use when a page should show several sections as side-by-side panels you swipe between, with a scrolling row of tabs whose indicator follows the swipe (optionally a liquid "drop" indicator), and optionally fill the screen like an app.
---

# Swipe panels

Behaviour and layout for swipeable panels. It works with any content and any look.

## Input
- **Sections** of a page, each with a name for its tab.
- **Indicator** (optional): `drop` for the liquid indicator, else a plain pill.
- **Full screen** (optional).

## Output
The markup below filled with the sections, plus the CSS and script to add to the page.

## Markup
```html
<nav class="panel-tabs" aria-label="{{label}}" data-ink="drop">
  <ul>
    <li><a href="#p-home">{{tab}}</a></li>
    <li><a href="#p-news">{{tab}}</a></li>
  </ul>
</nav>
<main class="panels">
  <section id="p-home">...</section>
  <section id="p-news">...</section>
</main>
```

- Each direct child of `.panels` is one panel. Give each an `id`.
- One tab per panel, in the same order, `href` = `#` + the panel's id.
- `data-ink="drop"` (optional) makes the indicator a liquid drop that stretches ahead and pinches off behind. Without it, a plain pill slides.
- Full screen (optional): add `class="panels-full"` to `<html>`. The page then fits the screen; only the panels scroll. Put the header and tabs before `.panels` as direct children of `<body>`.

## Add to the page
- CSS: [swipe-panels.css](references/swipe-panels.css), before any style's CSS.
- Script: [swipe-panels.js](references/swipe-panels.js), pasted unchanged at the end of `<body>`. Its Content-Security-Policy hash is `'sha256-qvsxpszjQ9suyiWXishBOiK01msWYmkt4pGa0tMcQ7o='`.

## What the script does
- Moves the indicator with the swipe, marks the current tab (`.on`, `aria-current`) and keeps it in view.
- Tapping a tab moves to its panel.
- A link elsewhere on the page to an element inside a panel moves to that panel, scrolls to the element, then sends a `panels:reveal` event from it (`card-sheet` opens a card on it).
- Sends `panels:change` (detail: `index`, `panel`) when the current panel changes.

Without the script, panels still swipe and tabs still link to panels.

## Look
Change the look through variables, or let a style skill (for example `drop-glass-style`) set them: `--panel-max`, `--panel-tab-bg`, `--panel-tab-line`, `--panel-tab-on`, `--panel-tab-ink`.

## Rules
- Do not edit the script; if you must, recompute its hash.
- Keep every tab pointing at an existing panel, in panel order.
