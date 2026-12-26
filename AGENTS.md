# AI agent instructions

Read by every AI agent and tool working in this repo (Claude Code, Codex, Cursor, Copilot, Gemini and so on) and by scripts.

## Protected branches (all agents and tools)

`main` and `releases/**` (for example `releases/2026-12`) only change through a pull request. **Direct push and direct commit are off.**

- Never commit or push to them directly: no `git commit` while one of them is checked out, no `git push` to them, no local merge then push, no fast-forward push, no force push. This includes downmerges and hotfixes. If one of them is checked out, create a branch first (`git checkout -b <type>/<slug>` keeps uncommitted changes).
- Before any push, check the destination ref. If it is one of these branches, stop and open a PR instead.
- Work on a feature or fix branch, push it, then open a PR. Normal PRs target the active `releases/YYYY-MM`; target `main` only when the user explicitly says so.
- Downmerge, after a PR lands in `main`: open a PR `main` into `releases/YYYY-MM`.
- Do not merge these PRs yourself unless the user asks for it in that same turn.
- A conflict or an out-of-date branch is fixed on the PR's own branch, never on the protected branch.
- GitHub enforcement: the repo ruleset "No Merge" (PR required, no force push, no deletion) must target these branches. Until it does, this file is the only guard.
- Tool-specific notes: `.claude/rules/protected-branches.md` (Claude Code).

## New invites

Asked to build or start a wedding invitation? Use the `new-invite` skill: Claude loads it on its own, other agents read `.claude/skills/new-invite/SKILL.md` and follow it. The route `/to-<slug>-wedding/` always comes first. Every invite has the Aaiyeji favicon and the footer credit "Made with love by Aaiyeji.in".

## Real weddings & `/demo`

Whenever a real client wedding invite is ready (and approved for showcase by the user/couple), append it at the **end of the client entries** in `lib/demos.ts` (`kind: "client"`, right after the last existing client wedding, before the `kind: "demo"` entries). Keep **Jitesh & Khushbu (`khushbu-jitesh`) first** so it stays the opening card in `heroDemos`, homepage `#designs` (`Find your perfect invite`), and `/demo`. Follow `.ai/standards/designs.md` (and `.claude/rules/designs.md`).

## No em dashes in copy (all agents and tools)

Never use em dashes (`—`) in user-facing copy, page metadata (titles, descriptions), headings, FAQs, or card text. For better readability and SEO, use natural punctuation instead: a comma, period, colon, middle dot (`·`), or pipe (`|`).

- Tool-specific notes: `.claude/rules/copy.md` (Claude Code).

## Pushing and PRs

Use `/push` (Claude Code) or follow `.ai/commands/push.md` (any other tool). It runs the lint, typecheck and build gate, splits commits, and opens or updates the PR against the active `releases/YYYY-MM` branch with an honest Testing checklist.
