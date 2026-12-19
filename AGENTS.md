# Agent Resources

Agent skills (`SKILL.md`, any agent) and Cursor rules (`.mdc`, Cursor only). There is no app or build here: the deliverable is the markdown itself, and `README.md` is the public catalog.

## Layout

- `skills/<category>/<skill-name>/SKILL.md`: one skill per folder. Supporting files (`references/`, `scripts/`) go beside it.
- `rules/<rule-name>.mdc`: Cursor rules, flat, no categories. Format and install steps are in `rules/README.md`.
- `.claude-plugin/plugin.json`: Claude Code plugin manifest, which lists every skill path and holds the release version.
- `CHANGELOG.json`: newest release first. Its latest `version` must equal `plugin.json`'s.
- `scripts/check-catalog.mjs`: the only check. CI runs it on every PR.

## Writing a skill

- Frontmatter: `name` (must match the folder), `description`, `license: MIT`, and `metadata` with `author` and `version`.
- The `description` decides when the skill triggers: say what it does, then "Use when..." with the phrases a user would type.
- One concern per skill. Prefer short, composable skills over large ones, and move long detail into `references/`.

## Changing the catalog

A skill appears in three places, and they must agree:

1. Its folder under `skills/<category>/`.
2. The `skills` array in `.claude-plugin/plugin.json`.
3. A row in the matching category table in `README.md`. Update the row when the description changes.

Every skill change is a release: bump `plugin.json` `version` (major to remove a skill, minor otherwise), add a matching entry at the top of `CHANGELOG.json`, and bump the changed skill's own `metadata.version`. Docs-only and tooling changes don't need a release.

A rule needs its `.mdc` file (frontmatter `description`, `globs`, `alwaysApply`) and a row in the README rules table.

The `/skills` page on johnryancottam.com reads this repo. Its catalog copy lives in `jcottam/johnryancottam` and is updated in a separate PR there.

## Before opening a PR

```bash
node scripts/check-catalog.mjs
```

It fails when a skill folder, `plugin.json`, the README table, and `CHANGELOG.json` disagree, or when skill or rule frontmatter is missing a required field.
