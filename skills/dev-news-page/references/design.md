# Look and motion

The template's look, called "drop glass": clear glass cards over a deep water colour, with liquid motion kept small. Keep it as it is; change only the content.

## Colour and shape
- Ground: deep teal `#0b3a46` (dark theme `#05171d`) with large soft aqua, coral and blue glows that do not move.
- Cards: nearly opaque white glass (88%; dark theme deep teal 84%) with dark text, a 1px white edge, corners of 26px and a small, firm shadow. Text and edges stay crisp: blur only the tab bar, lightly.
- Accents: aqua `#2ad4c4` for the tab drop, blue for New, red for Action needed, violet for Follow-up, a dashed outline for Unverified.
- Type: a rounded font if the reader has one installed, otherwise the system font.

## Motion
- Header: a few drops drift and merge (an SVG "goo" filter); they pause when the header is out of view.
- Tabs: a drop under the current tab follows the sideways swipe; its leading edge stretches ahead and a small drop pinches off behind. Tapping a tab moves to its panel.
- Cards rise slightly into place as they scroll in (scroll-driven, transform only).
- Pressing a card only lightens it a little. Tapping opens it from its own position to fill the panel, without overshoot.
- The open card closes by double-tapping it, the Close button at the top right, pulling down at its top, or tapping a tab.
- With reduced motion requested, nothing animates; with reduced transparency, cards are opaque.

## Without the script
If the script cannot run, panels still swipe, tabs still link to panels, and each card's `<details>` opens in place.

## Labels
Set `data-close` on `<html>` to the Close button's label in the page's language (for example 閉じる).
