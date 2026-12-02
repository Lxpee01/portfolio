# AGENTS.md

## Repository state

- No application code, package manifest, workspace config, or build/test/lint toolchain exists yet. Do not assume a framework, package manager, or npm `scripts` — verify before running or inventing commands.
- Not yet a git repository (no `.git`, no remote). Confirm with the user before assuming commits/PRs are possible.

## Agent skills

### Issue tracker

Issues and specs live as markdown files under `.scratch/<feature-slug>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context layout (`GLOSSARY.md` + `docs/adr/` at the repo root). See `docs/agents/domain.md`.

## Installed skills

- `.agents/skills/` holds skills from `mattpocock/skills` (workflow/engineering) and `emilkowalski/skills` (UI, motion, design engineering), tracked in `skills-lock.json`. OpenCode discovers them from this project path automatically.
- Update: `npx skills@latest update`
- Re-add/refresh (non-interactive): `npx skills@latest add mattpocock/skills -a opencode -s "*" -y` and `npx skills@latest add emilkowalski/skills -a opencode -s "*" -y`
- Skills with `disable-model-invocation: true` (e.g. `grill-me`, `setup-matt-pocock-skills`, `prototype`) are user-invoked only.
- `prototype` comes from `emilkowalski/skills` and overwrote the `mattpocock/skills` version of the same name.
