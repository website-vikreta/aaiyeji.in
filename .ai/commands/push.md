# Command Recipe: push

> Turn the current working-tree changes into logical commits, push, and open a PR against the active `releases/YYYY-MM` branch, or update the PR that already exists for this branch. Applies to every person and every AI tool.

## Trigger

Run the **push** recipe, or `/push` in Claude Code. Optional hint after it (branch slug or PR title). Optional `--confirm` (or "ask first"): stop before `gh pr create` and show the draft.

## Execution checklist

### 1. Target branch
- `current_branch=$(git branch --show-current)`. If it matches `releases/YYYY-MM`, that is the base. Otherwise the base is `releases/$(date +%Y-%m)`; check `git ls-remote --heads origin <it>`. If missing, list `git branch -r | grep releases/` and ask. Never guess.
- Never target `main`, never push to `main` or `releases/**` directly (see `AGENTS.md`, "Protected branches"). Target `main` only if the user says so in this turn.

### 2. Sanity checks
- `git status --porcelain` empty: stop, nothing to push.
- Flag stray files before staging (`.env`, scratch scripts, screenshots, logs, `.next`, `node_modules`). Never `git add -A` blindly.

### 3. Local gate (mandatory)
Run and record result of each:
```
npm run lint
npm run typecheck
npm run build        # skip only if the change touches no code or config, and say so
```
- Any failure: stop. No commit, no push. Report and fix first.
- Invite or `public/to-*` touched: also run `.claude/skills/invite-standards` and `scripts/check-invite.sh <slug>` per changed invite. It must print `OK`.
- Design list touched (`lib/demos.ts`, `public/site/demos/`): follow `.ai/standards/designs.md` ("Before you push").
- Copy touched: no em dashes (`—`) in the files you changed (`AGENTS.md`).
- Keep the record: the Testing checklist in step 6 is ticked from it and nothing else.

### 4. Branch and mode
- On the release branch: create `git checkout -b <type>/<kebab-slug>` (`feat fix refactor perf chore docs style ci`). Uncommitted changes carry over.
- On any other branch: stay on it. `gh pr list --head <branch> --state open --json number,url`: open PR exists means **update mode**, none means open a new PR from this branch.

### 5. Commits
- Group by concern, not by file count. `git add <specific files>`, conventional message (`fix(demo): ...`), short body only when the why is not obvious.
- End every commit message with the attribution trailer your tool requires.

### 6. PR title and body
Title: conventional-commit style, under 70 chars, no em dashes. Write the body to a temp file and use `--body-file`.

```markdown
## Summary
- 1-3 bullets: what changed and the outcome

## Changes
- **`type(scope):`** what changed, naming files or areas, one bullet per commit

## Why
- Motivation that is not obvious from the diff

## Testing
### Checklist
- [x] `npm run lint`: result
- [x] `npm run typecheck`: result
- [x] `npm run build`: result
- [ ] one change-specific step a human should confirm (e.g. "/demo at 390 px: no overflow")
- [ ] CI green on this PR

## Risk & Rollback
- Blast radius, and how to revert

<attribution line your tool requires>
```

Checkbox rules (these matter more than the template):
- Tick `[x]` only what you ran in this session, with the result on the line.
- Leave `[ ]` for anything not run or that needs a person: real devices, visual checks, copy accuracy, live URL checks, "CI green" (CI has not run yet).
- Say plainly what failed, was skipped or could not be verified. Never pre-tick.
- UI touched: list the widths actually checked.
- `Changes` lists what is in the PR now, not reverted work.
- Update mode: read the current body, keep what is still true, add new commits, re-evaluate every box, then `gh pr edit <n> --body-file <file>`.

### 7. Push and open
- `git push -u origin <branch>` (first push) or `git push`. Never force-push, never skip hooks.
- New PR: re-check `gh pr list --head <branch> --state open`, then `gh pr create --base <release-branch> --head <branch> --title "..." --body-file <file>`.
- Never `gh pr merge`; the user merges.

### 8. Report
PR URL, commit list (`git log <base>..HEAD --oneline`), and `gh pr checks <n>` once (pending / pass / fail). Do not poll.
