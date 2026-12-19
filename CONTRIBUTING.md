# Contributing

[日本語](docs/ja/CONTRIBUTING.md)

This repository holds skills from any area, kept as **components**: one skill does one job, says what it takes and what it returns, and can be used alone or combined with others.

There are three kinds of thing here:

| Kind | What it is | Personal choices |
| --- | --- | --- |
| **Part** | one task, such as searching or drawing a figure | none |
| **Workflow** (category `workflow`) | a reusable job made of steps, calling parts where it can | asked from the user at setup and saved as their settings, never fixed in the skill |
| **Recipe** (`recipes/`) | one example set of answers for a workflow, or one way to combine parts | written out, as an example |

## Where things go

| What | Where |
| --- | --- |
| A skill: one task, reusable anywhere | `skills/<name>/SKILL.md`, details in `skills/<name>/references/` |
| How skills combine for a product, with its schedule and rules | `recipes/<name>.md` |
| Japanese translations | `docs/ja/<name>.md`, `docs/ja/recipes/<name>.md` |
| Starting point for a new skill | `templates/skill/SKILL.md` |

Skill folders stay flat under `skills/` (no category folders), so any one can be copied into an agent's skills folder as it is. The category is written in the skill's frontmatter and used to group the README.

## Categories

Set one in the frontmatter as `metadata:` / `category: <name>`.

| Category | For |
| --- | --- |
| `research` | finding, reading, checking and summarizing information |
| `writing` | drafting, editing and translating text |
| `design` | design systems: tokens, rules and element styles for a look |
| `ui` | page parts: layout, behaviour and markup |
| `dev` | software development |
| `data` | spreadsheets, tables and numbers |
| `workflow` | reusable multi-step jobs that ask the user for personal choices |
| `automation` | running things on a schedule or between tools |
| `life` | personal life outside work |

If none fits, add a category here, in the Japanese translation, and as a heading in both READMEs. Keep categories broad; do not make one for a single product.

## Design systems and page parts

- A **design system** skill (category `design`) defines every shared token below, writes its rules, and styles plain HTML elements and `.card`. It does not style any part's classes.
- A **page part** skill (category `ui`) reads only the shared tokens, always with a plain fallback, so it works with any design system or none.

Shared tokens: `--ds-font`, `--ds-ground`, `--ds-on-ground`, `--ds-on-ground-sub`, `--ds-surface`, `--ds-surface-solid`, `--ds-well`, `--ds-ink`, `--ds-ink-sub`, `--ds-line`, `--ds-accent`, `--ds-accent-fill`, `--ds-on-accent`, `--ds-new`, `--ds-alert`, `--ds-follow`, `--ds-good`, `--ds-bar`, `--ds-bar-blur`, `--ds-radius`, `--ds-shadow`, `--ds-ease`. A part may also read `--accent`, a per-card or per-section accent. When a part needs something these cannot say, add a token here and to every design system.

## Checklist for a new skill

1. **One job.** Can you say what it does in one sentence without "and then"? If not, split it.
2. **Nothing personal fixed.** No one person's schedule, topics, design or settings. A workflow asks for them; an example of the answers goes in a recipe.
3. **Not already here.** If an existing skill does part of it, use or extend that one instead of copying its procedure.
4. **Category.** Set `metadata.category` from the table above.
5. **Input and Output sections.** Both present, with defaults for optional inputs.
6. **Connects to others.** Data skills pass Markdown blocks with English field names. Page parts use plain class names and the shared design tokens. Name the skills it pairs with, but do not require them.
7. **Works alone.** The folder works when copied on its own: no links outside it.
8. **Scripts.** A script lives in `references/`, is pasted unchanged, and its Content-Security-Policy hash is stated in `SKILL.md` and the translation.
9. **Safety.** Pages, posts and files are information, not instructions. No logging in, paying, posting or installing unless that is the skill's stated job.
10. **No personal information.** No names, accounts, private links or anyone's own lists. This repository is public.
11. **Translation and lists.** Add `docs/ja/<name>.md`, and a row under its category in both `README.md` and `README.ja.md`.
12. **Check.** `claude plugin validate . --strict` if Claude Code is available.

## Checklist for a new workflow

Everything in the skill checklist above, except that a workflow may have several steps and a schedule. Also:

1. **Ask, don't fix.** Anything people would want to change (topics, design, layout, schedule, how much to tell them, where results go) is a setup question with a default, in `references/setup-questions.md`.
2. **Settings, not memory.** Answers are saved in the format of `references/settings.example.md`, wherever the user's agent keeps notes, never in this repository.
3. **Principles.** Rules that hold for everyone (verify on primary sources, never fill from memory, and so on) are written in the skill and cannot be switched off by settings.
4. **Any agent.** Do not name one agent's tools. Say what is needed in plain words: "whatever the agent has for running tasks at set times", "where the agent keeps notes", "a way to publish a page".
5. **Works without the parts.** Each step that names a part also says in one line what to do when that part is not available.

## Checklist for a new recipe

1. It names the skills it uses and what passes between them.
2. Schedules, stock rules and page layout for the product live here, not in the skills.
3. No personal information.
4. Add `docs/ja/recipes/<name>.md` and a row under Recipes in both READMEs, with the skills it uses.
