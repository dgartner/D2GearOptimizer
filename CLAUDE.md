# D2app

## Agent skills

### Issue tracker

Issues and PRDs are tracked as **GitHub issues** via the `gh` CLI. External pull requests **are** a triage surface — `/triage` pulls community PRs into the same queue as issues. See `docs/agents/issue-tracker.md`.

_Note: this repo has no git remote yet — run `git init` and create the GitHub repo before the issue-tracker skills can call `gh`._

### Triage labels

Default label vocabulary — `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix` (each label string equals its name). See `docs/agents/triage-labels.md`.

### Domain docs

Single-context — one `CONTEXT.md` + `docs/adr/` at the repo root. See `docs/agents/domain.md`.
