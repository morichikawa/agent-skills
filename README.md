# agent-skills

[日本語](README.ja.md)

Skills for AI coding agents, following the [Agent Skills](https://agentskills.io/) open format.

## Skills

| Skill | What it does |
| --- | --- |
| [dev-updates-research](skills/dev-updates-research/SKILL.md) | Researches development updates (tools, languages, cloud, AI, Web3, security, ...) and compiles verified items |
| [dev-news-page](skills/dev-news-page/SKILL.md) | Turns a list of items into a swipeable news-app style HTML page with a diagram per item |

## How the two fit together

```
watchlist (optional) ──▶ dev-updates-research ──▶ item list ──▶ dev-news-page ──▶ HTML
```

Each also works on its own.

## Requirements

`dev-updates-research` needs an agent with web search or web fetch.

## Install

### Claude Code (plugin marketplace)

```
/plugin marketplace add morichikawa/agent-skills
/plugin install dev-news@morichikawa-agent-skills
```

Skills are then available as `/dev-news:dev-updates-research` and `/dev-news:dev-news-page`.

### Codex CLI, Gemini CLI, Antigravity CLI and others (copy the folders)

`~/.agents/skills/` is read by Codex CLI, Gemini CLI and Antigravity CLI.

```bash
git clone https://github.com/morichikawa/agent-skills.git
mkdir -p ~/.agents/skills
cp -r agent-skills/skills/. ~/.agents/skills/
```

For a single project, copy into `<project>/.agents/skills/` instead. For other tools, copy into the skills folder that tool reads.

Google replaced Gemini CLI with Antigravity CLI for unpaid and Google One users in June 2026.

## Your watchlist (optional)

Tell the agent which products you follow. Copy [the example](skills/dev-updates-research/references/watchlist.example.md) to `~/.config/dev-updates/watchlist.md` and edit it.

## Usage

> Research this week's updates in AI coding tools and security, then make a news page.

## License

[MIT](LICENSE)
