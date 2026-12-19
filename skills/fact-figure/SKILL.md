---
name: fact-figure
description: Use when an explanation, card or page needs one small figure (code example, diff, flow, sequence, file tree, comparison table, bars or timeline) drawn in inline HTML or SVG from confirmed facts only.
metadata:
  category: ui
---

# Fact figure

Draw one figure that makes a fact easier to grasp. Draw only what the facts confirm.

## Input
- **Facts** to show, with their source: commands, config lines, API names, steps, versions, parties, numbers, dates.
- **Hint** (optional): a figure type, for example from an `info-digest` item's `figure` field.
- **Status** (optional): `unverified` if the facts are not confirmed.

## Choose the figure

| Content | Figure |
| --- | --- |
| New API or behaviour | code example or pseudo-code |
| Changed code or config | diff |
| Request path or processing steps | flow |
| Exchange between parties | sequence |
| New project layout or config files | file tree |
| Versions, plans or options | comparison table |
| Sizes, speeds or prices side by side | bars |
| Dates in order (deadlines, phases) | timeline |

Copy the matching snippet from [snippets.html](references/snippets.html) and add [fact-figure.css](references/fact-figure.css) to the page once. Its colours follow the page's design system through `--ds-well`, `--ds-line`, `--ds-ink-sub`, `--ds-accent`, `--ds-good` and `--ds-alert`, with plain fallbacks.

## Rules
- Draw only confirmed facts. Do not invent API names, flags, version numbers or figures. Label illustrative code as an example in the caption.
- Numbers keep their unit and conditions (hardware, plan, region) in the caption.
- For vulnerabilities, draw the fix, affected versions or config change; never exploit code or payloads.
- For `unverified` facts, say "unverified" in the caption, or draw nothing if nothing is confirmed.
- SVG: `role="img"` and an `aria-label`; keep the viewBox about 320 wide so text is readable on a phone; use `currentColor` so it works in light and dark themes.
- Escape `&`, `<`, `>`, `"` and `'` in inserted text. No scripts.

## Output
One `<figure class="fig ...">` element.
