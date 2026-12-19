# Recipe: dev updates

An example of the `update-digest` and `tool-radar` workflows set up for one person who follows software development and LLM tools. The skills hold the steps and ask for every personal choice; this recipe shows one set of answers and how the parts fit. Your own answers will differ.

## Skills used

```
update-digest ─ dev-sources → web-search → web-page-summary → fact-verify → info-digest
              └ news-cards + fact-figure → html-page-shell + swipe-panels + card-sheet + drop-glass-style
tool-radar ── takes the digest's new items, weighs switch candidates, reviews the guide
```

## Example answers: update-digest
- **Topics:** AI coding tools, LLM providers, local LLMs, skill packs, AI development trends, JavaScript and TypeScript, cloud, Web3, security.
- **Always include:** new AI model releases.
- **Schedule:** 8:00, 14:00 and 20:00 local time. **Stock:** 7 days.
- **Design:** `drop-glass-style`.
- **Layout:** the page fits the screen (`panels-full`); swipeable panels with the drop indicator, in this order:
  1. **Home:** counts (all, new this run, action needed), up to 3 items that matter most to current projects with why, action-needed items as links, a tile per topic with its count, tiles for related pages such as the tool guide.
  2. **New this run:** links to the items added.
  3. **Action needed**, if any.
  4. One panel per topic, with its own accent colour.
- **Cards:** headline and one-line conclusion; tapping opens the full detail view.
- **Page:** one hosted page, updated in place.
- **Messages:** up to 3 items related to current projects, each with why, and the page link.

## Example answers: tool-radar
- **Tools:** grouped by job: coding agent, skill packs, local models, knowledge base, free models, cloud.
- **Matters:** quality, then cost, then running locally.
- **Review:** on the 20:00 digest run only, using the digest's new items.
- **Guide:** a separate page on choosing tools for LLM development, linked from the digest's home panel.
- **Evidence:** default (a relevant benchmark and two independent real-use reports); otherwise the guide stays as it is.
- **Messages:** candidates that meet the rules, inside the digest message; marked as switch candidates on their cards.
