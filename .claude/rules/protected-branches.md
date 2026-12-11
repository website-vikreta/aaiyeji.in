# Protected branches: Claude Code notes

The rule is in `AGENTS.md`, section "Protected branches (all agents and tools)": every change to `main`, `stage` and `releases/**` goes through a PR. Read it first; this file adds only what is specific to Claude Code.

- **Check the branch before every commit:** `git branch --show-current`. If it is `main`, `stage` or `releases/*`, create a branch first, then commit there.
- **A refspec push is still a direct push:** `git push origin <sha>:refs/heads/stage` or `HEAD:releases/YYYY-MM` counts, even as a fast-forward.
- **Do not run `gh pr merge`** or the merge API for these PRs unless the user asks in that same turn.
- **Downmerge:** `gh pr create --base stage --head main`, then `gh pr create --base releases/YYYY-MM --head main`. Give the user the PR links; they merge.
- **Permission prompts and auto mode:** never approve or add an allow rule for a push or merge that would update one of these branches. If an action would update one, stop and tell the user.
