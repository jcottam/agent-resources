# Agent Resources

Battle-tested agent skills and Cursor rules from real projects. Works with Cursor, Claude Code, and any agent.

## What's Inside

- **Skills** -- Repeatable workflows your agent can follow (`SKILL.md` files)
- **Rules** -- Persistent context for Cursor sessions (`.mdc` files)

## Quickstart

### Install all skills

| Platform | Command |
|----------|---------|
| Cursor / npx | `npx skills@latest add jcottam/agent-resources` |
| Claude Code | `/plugin marketplace add jcottam/agent-resources` then `/plugin install agent-resources` |

### Install a single skill

| Platform | Command |
|----------|---------|
| Cursor / npx | `npx skills@latest add jcottam/agent-resources/skills/engineering/ship` |
| Manual (any agent) | Copy `SKILL.md` into `~/.cursor/skills/<skill-name>/` |

### Update installed skills

```bash
npx skills update
```

## Skills

### Design

| Skill | Description |
|-------|-------------|
| [content-wireframe](./skills/design/content-wireframe/SKILL.md) | Draft a content wireframe for a website or page before any design or code. Produces a structured markdown document with real copy, section intent, and open decisions. |

### Engineering

| Skill | Description |
|-------|-------------|
| [new-project](./skills/engineering/new-project/SKILL.md) | Interview first, choose Astro or Next.js and extras, then scaffold a barebones project on Vercel with Tailwind, base shadcn/ui, pnpm, Vitest, a `pnpm check` gate, AGENTS.md, README, CHANGELOG, and a GitHub repo. |
| [orient](./skills/engineering/orient/SKILL.md) | Orient a developer to an unfamiliar codebase by systematically exploring its structure, purpose, features, conventions, and workflows. |
| [ship](./skills/engineering/ship/SKILL.md) | Validate a branch, run quality gates, update documentation and changelog, and open a pull request. |
| [review-pr](./skills/engineering/review-pr/SKILL.md) | Forensic, timeline-first PR review that reconstructs commit narrative before forming opinions, with rigorous evaluation and confidence-tagged findings. |
| [babysit-pr](./skills/engineering/babysit-pr/SKILL.md) | Babysit review comments on the current branch's pull request. Bugbot first, then human reviewers and other bots, for up to three rounds or until nothing new is open. |
| [squash-branch](./skills/engineering/squash-branch/SKILL.md) | Group related commits into a clean history while proving the final code is unchanged. |
| [promote-skill](./skills/engineering/promote-skill/SKILL.md) | Move a tested personal skill into a shared repository with overlap checks, normalized metadata, catalog updates, and validation. |
| [cleanup-harden](./skills/engineering/cleanup-harden/SKILL.md) | Runs a cleanup and hardening pass on an application or website covering security fixes, DRY consolidation, orphan and dead-code removal, doc drift, dependency audit, error handling, config validation, performance, and repo hygiene, without changing user-facing behavior. |

### Publishing

| Skill | Description |
|-------|-------------|
| [host](./skills/publishing/host/SKILL.md) | Upload files to Cloudflare R2 and return a shareable public URL with slug naming, clipboard copy, and hosting history. |

### Productivity

| Skill | Description |
|-------|-------------|
| [release-notes](./skills/productivity/release-notes/SKILL.md) | Summarize a chosen grouping of commits (this branch, a PR, or recent commits) into plain-language release notes for non-technical readers at a chosen reading level. |
| [standup](./skills/productivity/standup/SKILL.md) | Summarize the user's own recent git commits as short, plain-language bullets for a team standup meeting. |
| [writing-tickets](./skills/productivity/writing-tickets/SKILL.md) | Write issue tracker tickets that state the objective, evidence, decisions, hard rules, and done criteria, and leave the how to the person or agent who picks them up. |

### Thinking

| Skill | Description |
|-------|-------------|
| [advisor](./skills/thinking/advisor/SKILL.md) | Rigorous, no-nonsense advisory mode. Eliminates sycophancy, enforces intellectual honesty, and produces thorough analysis with explicit confidence levels. |
| [sounding-board](./skills/thinking/sounding-board/SKILL.md) | Opinionated rubber duck that reflects your thinking back, flags gaps, and offers suggestions one exchange at a time. |

---

## Rules

Cursor rules (`.mdc` files) live in `rules/`. Copy one into your project's `.cursor/rules/` directory to use it. See the [rules README](./rules/README.md) for format and installation instructions.

| Rule | Description |
|------|-------------|
| [astro-islands](./rules/astro-islands.mdc) | Keep Astro pages static by default, use React only for interactive islands, and pick the lightest `client:*` directive. |
| [tailwind-theme-tokens](./rules/tailwind-theme-tokens.mdc) | Style with semantic theme tokens instead of hardcoded colors, merge classes with `cn()`, and treat shadcn/ui primitives as shared. |

## Resources

Other skills and tools worth checking out.

| Resource | Description |
|----------|-------------|
| [skills.sh](https://skills.sh) | Registry and CLI for discovering, installing, and managing agent skills. |
| [mattpocock/skills](https://github.com/mattpocock/skills) | Engineering and productivity skills for real development -- TDD, diagnosis, and more. |
| [Grill Me](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) | Matt Pocock's interviewing skill that stress-tests a plan or design until every decision branch is resolved. |
| [Wayfinder](https://github.com/mattpocock/skills/blob/main/skills/engineering/wayfinder/SKILL.md) | Matt Pocock's skill for charting work too big for one session as a shared map of decision tickets until the path is clear. |
| [I Have ADHD](https://github.com/ayghri/i-have-adhd) | ayghri's skill that shapes agent output for ADHD readers -- action first, numbered steps, no buried answers. |
| [Brainstorming](https://github.com/obra/superpowers/blob/main/skills/brainstorming/SKILL.md) | Jesse Vincent's skill that turns a rough idea into an approved design through questions, alternatives, and a hard gate before any implementation. |
| [forrestchang/andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills) | Behavioral guidelines derived from Karpathy's observations on LLM coding pitfalls. |
| [garrytan/gstack](https://github.com/garrytan/gstack) | 23 opinionated tools that serve as CEO, Designer, Eng Manager, Release Manager, and QA. |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | Design language that makes your AI better at design. |
| [squirrelscan/squirrelscan](https://github.com/squirrelscan/squirrelscan) | Website auditing tool built for agent and LLM workflows. |
| [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills) | Content creation skills -- infographics, image cards, markdown formatting, and HTML conversion. |
| [Introduction to Agent Skills](https://anthropic.skilljar.com/introduction-to-agent-skills) | Anthropic's course on writing and using agent skills. |

## Contributing

### Add a skill

1. Create `skills/<category>/<skill-name>/SKILL.md` with YAML frontmatter:

```markdown
---
name: my-skill
description: One-liner explaining when to use this skill.
---

# My Skill

Skill instructions here...
```

2. Add the skill path to `.claude-plugin/plugin.json` in the `skills` array.
3. Add a row to the skills table in this README.
4. Run `node scripts/check-catalog.mjs` to confirm the folder, `plugin.json`, and this table agree. CI runs the same check on every pull request.

### Add a rule

1. Create `rules/<rule-name>.mdc` with YAML frontmatter:

```markdown
---
description: What this rule enforces
globs: src/**/*.ts
alwaysApply: false
---

# Rule Title

Rule content here...
```

2. Add the rule to `rules/README.md`.

## License

[MIT](./LICENSE)

![Agent Resources](./assets/banner.png)
