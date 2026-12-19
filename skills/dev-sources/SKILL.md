---
name: dev-sources
description: Use when you need to know where to look for software development updates (releases, changelogs, deprecations, security advisories, trends) in a genre such as AI tools, local LLMs, JavaScript, cloud or Web3, and what to check there; returns a check plan of official sources, easy-to-miss points and verification rules per genre, optionally from a watchlist.
metadata:
  category: dev
---

# Dev sources

Say where to look and what to check for each development genre. This skill does not search or read pages; pair it with `web-search`, `web-page-summary` and `fact-verify`.

## Input
- **Genres**. If none are given: the watchlist headings; without a watchlist, every genre in the table.
- **Watchlist** (optional): the file the user names, else `~/.config/dev-updates/watchlist.md` if it exists. Format: [example](references/watchlist.example.md). It says where to start looking, not what to keep: things not on it still count.

## Genres
Read only the files for the genres asked for.

| Genre | File |
| --- | --- |
| GitHub | [github.md](references/genres/github.md) |
| LLM providers | [llm-providers.md](references/genres/llm-providers.md) |
| AI coding tools, MCP, agent SDKs | [ai-coding-tools.md](references/genres/ai-coding-tools.md) |
| Skill packs and plugins | [skill-packs.md](references/genres/skill-packs.md) |
| AI development trends | [ai-dev-trends.md](references/genres/ai-dev-trends.md) |
| Local LLMs | [local-llm.md](references/genres/local-llm.md) |
| Editors and IDEs | [editors.md](references/genres/editors.md) |
| JavaScript and TypeScript | [js-ts.md](references/genres/js-ts.md) |
| Other languages | [other-languages.md](references/genres/other-languages.md) |
| Cloud | [cloud.md](references/genres/cloud.md) |
| Infrastructure | [infra.md](references/genres/infra.md) |
| Web platform | [web-platform.md](references/genres/web-platform.md) |
| Web3 | [web3.md](references/genres/web3.md) |
| Game development | [game-dev.md](references/genres/game-dev.md) |
| Security | [security.md](references/genres/security.md) |

For a genre with no file, pick official sources yourself the same way.

## In every genre, look for
- Deprecations and end-of-life dates.
- Price, quota and license changes.
- Changed defaults.
- For each watchlist entry: its official changelog, release page or blog.

## Where new things appear first
For things not on any list: Hacker News, GitHub Trending, Product Hunt, trending posts on Zenn and Qiita, developer news sites, and announcements getting attention on X.

## Output
One block per genre:

```markdown
## <genre>
- sources: <official sources to check, from the genre file and the watchlist>
- watch: <watchlist entries in this genre>
- look-for: <easy-to-miss points for this genre, plus the common ones above>
- verify: <the genre's verification rules>
- procedure: <the genre's fixed order of checks, if its file has one>
- discover: <where to search for new things in this genre>
```

## After the run
If the caller found things not on the watchlist, propose adding them and show the exact lines. Without a watchlist, suggest creating one from the example. Do not edit the watchlist without the user's approval.
