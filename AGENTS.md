# Rules for agents working in this repository

## Language
- Skill bodies (`skills/`) are written in English.
- Japanese translations of each `SKILL.md` live in `docs/ja/<skill-name>.md`. Update the translation in the same change as the skill.
- `README.md` (English) and `README.ja.md` must say the same things.

## Skill format
- Follow the Agent Skills specification: https://agentskills.io/specification
- One folder per skill under `skills/`. Frontmatter with `name` (equal to the folder name) and `description` is required.
- Keep `SKILL.md` short (under 500 lines). Put details in `references/`, linked one level deep from `SKILL.md`.
- A skill folder must work when copied on its own: no references to files outside it.
- Do not use features that only one agent tool supports.

## No duplicated procedures
- Write the research procedure once, in `SKILL.md`. Genre files hold only what differs: main sources, easy-to-miss points, and genre-specific verification. A genre that needs a fixed order of checks (web3) may have a `## Procedure` section. A point that would appear in three or more genre files belongs in `SKILL.md`.
- Adding or renaming a genre: change the genre file, its row in the `SKILL.md` table and in `docs/ja/dev-updates-research.md`, and its heading in `watchlist.example.md`.

## Public repository
- Never commit API keys, tokens, e-mail addresses or other personal information.
- Never commit anyone's own watchlist. Only `watchlist.example.md` belongs here.

## Checks before committing
- `claude plugin validate . --strict` (if Claude Code is available). A missing `version` is intentional: installs follow the latest commit.
