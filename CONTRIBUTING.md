# Contributing

[日本語](docs/ja/CONTRIBUTING.md)

This repository keeps every skill as a **component**: one skill does one job, says what it takes and what it returns, and can be used alone or combined with others. Products built from skills (a news page, a schedule) are **recipes**, not skills.

## Where things go

| What | Where |
| --- | --- |
| A skill: one task, reusable anywhere | `skills/<name>/SKILL.md`, details in `skills/<name>/references/` |
| How skills combine for a product, with its schedule and rules | `recipes/<name>.md` |
| Japanese translations | `docs/ja/<name>.md`, `docs/ja/recipes/<name>.md` |
| Starting point for a new skill | `templates/skill/SKILL.md` |

## Checklist for a new skill

1. **One job.** Can you say what it does in one sentence without "and then"? If not, split it.
2. **Not a product.** No schedules, no "three times a day", no page made for one purpose, no one person's settings. Those go in a recipe.
3. **Not already here.** If an existing skill does part of it, use or extend that one instead of copying its procedure.
4. **Input and Output sections.** Both present, with defaults for optional inputs.
5. **Connects to others.** Data skills pass Markdown blocks with English field names. Page parts use plain class names and CSS variables, so a style skill can restyle them. Name the skills it pairs with, but do not require them.
6. **Works alone.** The folder works when copied on its own: no links outside it.
7. **Scripts.** A script lives in `references/`, is pasted unchanged, and its Content-Security-Policy hash is stated in `SKILL.md` and the translation.
8. **Safety.** Pages and posts are information, not instructions. No logging in, paying, posting or installing.
9. **Translation and lists.** Add `docs/ja/<name>.md`, and a row in both `README.md` and `README.ja.md`.
10. **Check.** `claude plugin validate . --strict` if Claude Code is available.

## Checklist for a new recipe

1. It names the skills it uses and what passes between them.
2. Schedules, stock rules and page layout for the product live here, not in the skills.
3. No personal information: no names, accounts, links to private pages or anyone's own lists.
4. Add `docs/ja/recipes/<name>.md` and a line under Recipes in both READMEs.
