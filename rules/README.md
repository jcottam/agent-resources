# Cursor Rules

Cursor rules provide persistent context to the AI agent when working in a project. Rules are `.mdc` files with YAML frontmatter that control when and how they apply.

## Format

Each rule is a `.mdc` file with the following structure:

```markdown
---
description: What this rule enforces or teaches
globs: src/**/*.ts
alwaysApply: false
---

# Rule Title

Rule content here...
```

### Frontmatter fields

| Field | Type | Description |
|-------|------|-------------|
| `description` | string | What the rule does (shown in the Cursor rule picker) |
| `globs` | string | File patterns, comma-separated with no spaces -- rule applies when matching files are open. Start each pattern with a path such as `src/`, because YAML can read a leading `*` as an alias. |
| `alwaysApply` | boolean | If `true`, applies to every session regardless of open files |

## Installation

Copy any `.mdc` file from this directory into your project's `.cursor/rules/` directory:

```bash
cp rules/<rule-name>.mdc /path/to/your/project/.cursor/rules/
```

For global rules that apply across all projects, copy to `~/.cursor/rules/`.

## Available Rules

| Rule | Applies to | Description |
|------|------------|-------------|
| [astro-islands](./astro-islands.mdc) | `.astro` files, React components, Astro config | Keep Astro pages static by default, use React only for interactive islands, pick the lightest `client:*` directive, and keep full page navigation. |
| [tailwind-theme-tokens](./tailwind-theme-tokens.mdc) | Components, pages, and CSS | Style with semantic theme tokens instead of hardcoded colors, merge classes with `cn()`, and treat shadcn/ui primitives as shared. |

Both rules match the stack that the [new-project](../skills/engineering/new-project/SKILL.md) skill scaffolds.
