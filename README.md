# TV Injector (PoC) — Repo Kit

This zip contains a **replayable git history** for the Proof‑of‑Concept userscript that injects default TradingView studies.

## What’s inside

- `timeline/main/*` — snapshot folders (each has `userscript/TV-Injector.user.js` + `commit.msg`).
- `assemble_repo.sh` — builds a git repo with one commit per snapshot on branch `main`.
- After running the script you’ll get a repo at `tv-injector/` with linear history.

## Quick start

```bash
unzip tv-injector-repo-kit.zip
cd tv-injector-repo-kit
bash assemble_repo.sh
cd tv-injector
git log --oneline --graph --decorate
```

## Notes

- This PoC focuses on **safe defaults** and **post‑init study injection**. No sandbox UI yet.
- Color/linewidth overrides are intentionally omitted in PoC due to build‑specific differences between host chart bundles.
