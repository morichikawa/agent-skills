# Rules for agents working in this repository

**This repository is a set of components, from any area.** Every skill does one job, states its input and output, has a category, and works alone or combined with others. Products built from skills go in `recipes/`, never inside a skill. Looks live in design-system skills; page parts read only the shared design tokens. Before adding or changing a skill, read the checklist in [CONTRIBUTING.md](CONTRIBUTING.md) and start new skills from `templates/skill/SKILL.md`.

## Language
- Skill bodies (`skills/`) are written in English.
- Japanese translations of each `SKILL.md` live in `docs/ja/<skill-name>.md`, and of each recipe in `docs/ja/recipes/`. Update the translation in the same change.
- `README.md` (English) and `README.ja.md` must say the same things.

## Skill format
- Follow the Agent Skills specification: https://agentskills.io/specification
- One folder per skill directly under `skills/` (no category folders). Frontmatter with `name` (equal to the folder name), `description` and `metadata.category` (from the table in CONTRIBUTING.md) is required.
- Keep `SKILL.md` short (under 500 lines). Put details in `references/`, linked one level deep from `SKILL.md`.
- A skill folder must work when copied on its own: no references to files outside it.
- Do not use features that only one agent tool supports.

## One skill, one job
- Each skill does one task and can be used alone or combined with others. Every `SKILL.md` has `## Input` and `## Output` sections, so the output of one can be the input of another.
- When a request would put two jobs in one skill, make two skills. When it would copy part of an existing skill, use that skill instead.
- A reusable job made of steps is a workflow skill (category `workflow`): it asks the user for every personal choice at setup and saves the answers as their settings; nothing personal is fixed in the skill. One person's answers, or one way to combine skills, goes in `recipes/` as an example, with a Japanese translation in `docs/ja/recipes/`.
- Skills that pass data use Markdown blocks with English field names. Page parts use plain class names and read only the shared design tokens (`--ds-*`, listed in CONTRIBUTING.md) with plain fallbacks. Design-system skills define every shared token and never style a part's classes.
- A skill with a script states the script's Content-Security-Policy hash in `SKILL.md` and in its translation. Change the script and the hash together.

## No duplicated procedures
- Write a procedure once, in the skill that owns it. `dev-sources` genre files hold only what differs between genres: main sources, easy-to-miss points, and genre-specific verification. A genre that needs a fixed order of checks (web3) may have a `## Procedure` section. A point that would appear in three or more genre files belongs in `dev-sources/SKILL.md`.
- Adding or renaming a genre: change the genre file, its row in `skills/dev-sources/SKILL.md` and in `docs/ja/dev-sources.md`, and its heading in `watchlist.example.md`.

## Public repository
- Never commit API keys, tokens, e-mail addresses or other personal information.
- Never commit anyone's own watchlist. Only `watchlist.example.md` belongs here.

## Checks before committing
- `claude plugin validate . --strict` (if Claude Code is available). A missing `version` is intentional: installs follow the latest commit.
