---
name: drop-glass-style
description: Use when a page should have the "drop glass" look: clear glass cards over a deep water colour with soft aqua, coral and blue glows, crisp edges, drifting drops in the header and small springy motion. Applies to any HTML page with cards, headings, details, figures and tables.
---

# Drop glass style

A look, not a layout. Add it to any page; it styles common elements and the parts of other skills.

## Input
Any HTML page, and optionally an accent colour per card or section.

## Output
The CSS to add to the page, and optionally the header markup.

## Use
1. Put [drop-glass.css](references/drop-glass.css) in the page's `<style>`, **after** any component CSS.
2. Optional header: copy [header-drops.html](references/header-drops.html) as the page's header and fill in the title and subtitle.
3. Mark the blocks that should look like glass with `class="card"`. Put an accent colour on a card or section with `style="--accent:#xxxxxx"`.

What it styles:
- `body`: the deep water ground with fixed glows. Text on the ground is light.
- `h2` on the ground: a small drop before the heading, in `--accent`.
- `.card`: glass card with dark text, 26px corners, a 1px light edge and a small firm shadow; rises a little into place when scrolled in.
- `.label`, `.flag` (with `new`, `action-needed`, `follow-up`, `unverified`): pills, as `news-cards` writes them.
- `details`/`summary`, `figure`, `pre`, `code`, `table`.
- `swipe-panels` tab bar and indicator, `card-sheet` sheet: through their variables.

The rules behind the look are in [design.md](references/design.md). Follow them when adding page-specific styles.

## Rules
- No external fonts: the rounded font is used if the reader has it installed. To load it from a font service, the page's Content-Security-Policy must allow that service; ask first.
- Do not add blur to cards or fade text. Only the tab bar is blurred, lightly.
