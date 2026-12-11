---
name: standup
description: >-
  Summarize the user's own recent git commits as short, plain-language bullets
  for a team standup meeting. Use when the user asks for a standup summary,
  what they did this morning, yesterday, or since the last standup, or a recap
  of their commits and accomplishments for the team.
license: MIT
metadata:
  author: jcottam
  version: "1.0.0"
---

# Standup

Turn the user's recent commits into a few plain bullets they can read aloud at
standup.

## Workflow

1. **Pick the window.** Use what the user named ("this morning", "since
   yesterday's standup", a time). If they named none, use since midnight
   today, or since the previous workday's midnight when it's early morning
   and nothing has been committed yet today. State the window in one short
   line above the bullets.
2. **Gather commits across all branches**, filtered to the user, using
   read-only git commands:

   ```bash
   git log --all --since="<window start>" --author="$(git config user.email)" \
     --pretty=format:'%h %ad %d %s' --date=format:'%H:%M'
   ```

   If a subject is unclear, read its body or `--stat`. If the window is empty,
   say so and stop. Don't widen it on your own.
3. **Group commits into outcomes.** Several commits on one theme become one
   bullet. Skip merge commits and anything with no visible effect.
4. **Write the bullets** (rules below). No headings, no intro paragraph.

## Writing rules

- One bullet per outcome, not per commit. Combine related work.
- Plain language a non-technical teammate could follow. Say what changed for
  users or the team, not how it was built.
- No branch names, file names, commit hashes, or code identifiers.
- Keep the work item number (for example `AB#1546`) when the work has one.
- Say where a feature lives in the product when that helps (for example, "on
  the photos step").
- Use people's first names (or the nickname the user uses for them).
- Most important work first; housekeeping last.
- Short past-tense sentences: "Added", "Fixed", "Removed", "Improved".
- Don't claim something shipped or merged unless the commits show it.

## Example

Commits:

```
cd8cdbe Check robots.txt on the page a Firecrawl scrape redirects to
4c03924 Retry a failed robots.txt read after two minutes, not an hour
0536473 Honor robots.txt before Firecrawl maps or scrapes a site
a965e36 Add Andrew Aldrich as an optional reviewer on every PR
4828ae1 Agents read Bugbot's PR status to know when its review is done
52d8a69 Agents resolve EngBot_v2 nits and close its superseded reviews
```

Output:

```
- Added Andy as an optional reviewer on every PR
- Refined Bugbot and supporting Cursor rules and commands to improve the PR review process and ensure all comments are acknowledged
- Web scraping, which we use on the photos step, now obeys the website's robots.txt file
```
