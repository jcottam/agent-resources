# Agent Resources

This repository contains agent skills and Cursor rules.

## Contributing

- Skills live in `skills/<category>/<skill-name>/SKILL.md`.
- Each `SKILL.md` has YAML frontmatter with `name` and `description`, followed by the skill body in markdown.
- When adding a skill, also add it to `.claude-plugin/plugin.json` and the reference table in `README.md`.
- Run `node scripts/check-catalog.mjs` before opening a PR. CI runs the same check, and it fails when a skill folder, `plugin.json`, the README table, and the latest `CHANGELOG.json` version disagree.
- Rules live in `rules/` as `.mdc` files with YAML frontmatter (`description`, `globs`, `alwaysApply`).
- Keep skills focused on a single concern. Prefer short, composable skills over large monolithic ones.
