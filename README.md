# agent-skills

[日本語](README.ja.md)

A home for my AI agent skills, from any area of work or life, following the [Agent Skills](https://agentskills.io/) open format.

## How this repository is organised

Every skill here is a **component**:

- **One skill, one job.** Searching, summarizing a page, drawing a figure and giving a page its look are separate skills.
- **Clear input and output.** Each `SKILL.md` has Input and Output sections, so one skill's output can be the next one's input.
- **Works alone.** Copy any one folder and it works. Skills that fit together say so, but none requires another.
- **Design in one place.** A design-system skill holds the tokens and rules of a look; page parts only read the shared token names, so the look can be swapped.
- **Products are recipes.** Something built from several skills, with its schedule and layout, is written in `recipes/`, not inside a skill.
- **Any area.** Skills from unrelated work live side by side, sorted by category.

To add a skill or recipe, follow [CONTRIBUTING.md](CONTRIBUTING.md).

## Skills by category

### research: find, read and check information
| Skill | Takes | Returns |
| --- | --- | --- |
| [web-search](skills/web-search/SKILL.md) | a topic, a period | candidate pages |
| [web-page-summary](skills/web-page-summary/SKILL.md) | URLs | a faithful summary and key facts per page |
| [fact-verify](skills/fact-verify/SKILL.md) | claims | verified / unverified / contradicted, with the source checked |
| [info-digest](skills/info-digest/SKILL.md) | collected findings | grouped, ranked items with one-line conclusions, and an overview |

### dev: software development
| Skill | Takes | Returns |
| --- | --- | --- |
| [dev-sources](skills/dev-sources/SKILL.md) | development genres, a watchlist | where to look and what to check per genre |

### design: design systems
| Skill | Takes | Returns |
| --- | --- | --- |
| [drop-glass-style](skills/drop-glass-style/SKILL.md) | any page | the "drop glass" design tokens, rules and element styles |

### ui: page parts
| Skill | Takes | Returns |
| --- | --- | --- |
| [html-page-shell](skills/html-page-shell/SKILL.md) | content, parts' CSS and scripts | one safe, self-contained HTML file |
| [news-cards](skills/news-cards/SKILL.md) | items | HTML cards: headline and conclusion, the rest folded |
| [fact-figure](skills/fact-figure/SKILL.md) | confirmed facts | one small figure (code, diff, flow, sequence, tree, table, bars, timeline) |
| [swipe-panels](skills/swipe-panels/SKILL.md) | sections | side-by-side panels with tabs that follow the swipe |
| [card-sheet](skills/card-sheet/SKILL.md) | cards with details | cards that open into a full detail view |

## Recipes
How skills combine into something bigger. Schedules, layouts and other product rules live here, not in the skills.

| Recipe | Uses |
| --- | --- |
| [Dev updates](recipes/dev-updates.md): a page of development updates, refreshed three times a day, keeping one week | dev-sources, web-search, web-page-summary, fact-verify, info-digest, news-cards, fact-figure, html-page-shell, swipe-panels, card-sheet, drop-glass-style |

## Requirements

Skills in `research` need an agent with web search or web fetch.

## Install

### Claude Code (plugin marketplace)

```
/plugin marketplace add morichikawa/agent-skills
/plugin install components@morichikawa-agent-skills
```

Skills are then available as `/components:<skill>`, for example `/components:web-search`. If you installed the earlier `dev-news` plugin, uninstall it.

### Codex CLI, Gemini CLI, Antigravity CLI and others (copy the folders)

`~/.agents/skills/` is read by Codex CLI, Gemini CLI and Antigravity CLI.

```bash
git clone https://github.com/morichikawa/agent-skills.git
mkdir -p ~/.agents/skills
cp -r agent-skills/skills/. ~/.agents/skills/
```

Copy only the folders you want; each works on its own. For a single project, copy into `<project>/.agents/skills/` instead. For other tools, copy into the skills folder that tool reads.

Google replaced Gemini CLI with Antigravity CLI for unpaid and Google One users in June 2026.

## Your watchlist (optional)

Tell `dev-sources` which products you follow. Copy [the example](skills/dev-sources/references/watchlist.example.md) to `~/.config/dev-updates/watchlist.md` and edit it.

## Usage

> Search for this week's news about local LLM runtimes, summarize the pages and verify the versions.

> Give this page the drop glass design, with swipeable panels per section.

## License

[MIT](LICENSE)
