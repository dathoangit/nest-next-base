# Cursor skills bootstrap

Skills are **bundled in-repo** so clones work on any machine:

- **Backend:** `BE-nestJs/.cursor/skills/` — see `BE-nestJs/.cursor/skills/SKILLS_INDEX.md`
- **Frontend:** `FE-nextJs/.cursor/skills/` — see `FE-nextJs/.cursor/skills/SKILLS_INDEX.md`

When the monorepo root (`Full-stack-base`) is the Cursor workspace, rules under `.cursor/rules/` attach skills via globs (`BE-nestJs/**/*.ts`, `FE-nextJs/**/*.ts(x)`).

If you open **only** `BE-nestJs` or **only** `FE-nextJs` as the workspace, use paths relative to that folder: `.cursor/skills/.../SKILL.md`.

## Optional: global fallback

If a skill is missing locally, you may still have copies under `~/.agents/skills/`. Prefer the bundled paths first.

## Legacy: single rule snippet (monorepo root)

You can keep one `alwaysApply` rule for behavior-only policy; skill **paths** should still point to the folders above:

```md
---
description: Prefer skill-first workflow for domain-specific engineering tasks
alwaysApply: true
---

# Prefer skills (policy only)

- Prefer loading skills for medium/high-complexity domain work; skip for trivial edits.
- Backend: `BE-nestJs/.cursor/skills/nestjs-best-practices/SKILL.md`
- Frontend: `FE-nextJs/.cursor/skills/vercel-react-best-practices/SKILL.md`, `vercel-react-view-transitions`, `web-design-guidelines`
- Cursor meta: `~/.cursor/skills-cursor/create-rule/SKILL.md`, `create-skill/SKILL.md`

Report `Skills used` when skills were loaded; otherwise `Skills used: none` with a short reason.
```

## Maintenance

- After adding/removing a skill folder, update the matching `SKILLS_INDEX.md`.
- Re-copy from `~/.agents/skills/<name>` when you upgrade a skill upstream.
