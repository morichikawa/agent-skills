---
name: drop-glass-style
description: Use when a page should follow the "drop glass" design system - clear glass cards over a deep water colour with soft aqua, coral and blue glows, crisp edges, drifting drops in the header and small springy motion. Provides the design tokens that other parts follow, the design rules, and styles for plain HTML elements and cards.
metadata:
  category: design
---

# Drop glass style

A design system, not a layout. It holds the look in one place: **tokens** (colours, corners, shadow, motion, type) that every part reads, the **rules** behind them, and **styles** for plain HTML elements. Parts such as `swipe-panels`, `card-sheet`, `news-cards` and `fact-figure` do not know this design; they read the shared token names, so another design system can replace this one.

## Input
Any HTML page, and optionally an accent colour per card or section.

## Output
The CSS to add to the page, in two pieces, and optionally the header markup.

## Use
1. Put [tokens.css](references/tokens.css) **first** in the page's `<style>`.
2. Then the parts' CSS, then [elements.css](references/elements.css).
3. Optional header: copy [header-drops.html](references/header-drops.html) and fill in the title and subtitle.
4. Mark blocks that should look like glass with `class="card"`. Give a card or section its own accent with `style="--accent:#xxxxxx"`.

## Tokens
Shared names, defined here and read by the parts:

| Token | What |
| --- | --- |
| `--ds-font` | body font stack |
| `--ds-ground`, `--ds-on-ground`, `--ds-on-ground-sub` | page background and text on it |
| `--ds-surface`, `--ds-surface-solid`, `--ds-well` | card, opaque sheet, recessed area |
| `--ds-ink`, `--ds-ink-sub`, `--ds-line` | text on surfaces, secondary text, hairlines |
| `--ds-accent`, `--ds-accent-fill`, `--ds-on-accent` | accent colour, accent fill (may be a gradient), text on it |
| `--ds-new`, `--ds-alert`, `--ds-follow`, `--ds-good` | state colours |
| `--ds-bar`, `--ds-bar-blur` | sticky bars (such as tabs) and their blur |
| `--ds-radius`, `--ds-shadow`, `--ds-ease` | corner radius, card shadow, springy easing |

Names starting `--dg-` are this design's own and are not for parts.

## Rules
The design rules are in [design.md](references/design.md). Follow them when adding page-specific styles.
- No external fonts: the rounded font is used if the reader has it installed. To load it from a font service, the page's Content-Security-Policy must allow that service; ask first.
- Do not add blur to cards or fade text. Only bars are blurred, lightly.
- Do not style a part's classes here. If a part needs something the tokens cannot say, add a token.
