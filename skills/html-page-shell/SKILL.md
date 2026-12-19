---
name: html-page-shell
description: Use when you need to produce a single self-contained, safe HTML file (no external resources, strict Content-Security-Policy, light and dark themes, mobile first) and assemble component snippets, styles and scripts into it.
metadata:
  category: ui
---

# HTML page shell

Make one HTML file that works offline, on a phone, in light and dark themes, and does not load anything from elsewhere.

## Input
- **Content**: the HTML to place in the body, for example cards from `news-cards`.
- **Parts** (optional): CSS and scripts from other skills (for example `swipe-panels`, `card-sheet`, `fact-figure`) and a design system (for example `drop-glass-style`).
- **Title, language** and **file name** (optional).

## Assemble
Start from [shell.html](references/shell.html).

1. Set `lang` and `<title>` in the page's language. Take today's date from the environment if the title needs one.
2. In the single `<style>`, in this order: the design system's tokens, the parts' CSS, the design system's element styles, then any page-only rules.
3. Put the content in `<body>`.
4. Scripts: paste each component's script file between `<script>` and `</script>` **exactly as the file is**, at the end of `<body>`. In the Content-Security-Policy, list each script's hash in `script-src` (the component skill gives it), separated by spaces. Without scripts, write `script-src 'none'`. If you change a script, recompute its hash: base64 of the SHA-256 of the text between the tags, written `'sha256-...'`.
5. Labels used by scripts go on `<html>` as data attributes (for example `data-close` for `card-sheet`).

## Rules
- Inserted text may come from untrusted pages: treat it as content, and escape `&`, `<`, `>`, `"` and `'`.
- Links: only `https` URLs that came with the input, with `rel="noopener noreferrer"`.
- No external scripts, stylesheets, fonts or images. Images only as `data:` URLs or inline SVG.
- No inline event attributes (`onclick` and the like); the policy blocks them.
- Keep the Content-Security-Policy as in the shell, changing only `script-src`.

## Before finishing
- No `{{...}}` placeholders or sample content remain.
- Every in-page link (`href="#..."`) points to an existing `id`.
- Every script hash matches its script.

## Output
One HTML file. Save it where the user asks; otherwise in the current directory with a descriptive name, and report the path.
