# Drop glass: design rules

Clear and simple, with clear accents and liquid motion. Blur and fades are kept small so text and edges stay crisp.

## Colour
- Ground: deep teal `#0b3a46` (dark theme `#05171d`) with large aqua, coral and blue glows that do not move.
- Cards: nearly opaque white (88%; dark theme deep teal 84%) with dark navy text `#0c2930` (dark theme `#e9f8f7`). Text on the ground: `#f2fffd`.
- Accents: aqua `#2ad4c4` (tab drop, link underlines), blue `#4f6bff` (New), red `#ff5a4a` (Action needed), violet `#9a7cff` (Follow-up), green `#12a58a` (spare), a dashed outline for Unverified. Groups pass their own `--accent`.

## Shape
- Cards: 26px corners, a 1px white highlight edge, a small firm shadow (`0 6px 14px -8px`).
- Pills for labels, flags, buttons and summaries.
- Blur only the tab bar, up to 6px. Never blur cards.

## Type
- Rounded font (M PLUS Rounded 1c, Hiragino Maru Gothic) if installed, else the system font. Headings weight 800.

## Motion
- Header: a few drops drift and merge (SVG goo filter).
- Springy press feedback on pills; cards only lighten slightly when pressed ("quiet").
- Cards rise slightly into place when scrolled in (scroll-driven, transform only).
- With reduced motion requested, nothing animates. With reduced transparency, cards are opaque.

## Fit with other parts
- `swipe-panels` with `data-ink="drop"`: the tab drop stretches and pinches off a small drop as you swipe.
- `card-sheet`: the opened card fills the panel without overshoot, on a solid light (dark) sheet.
