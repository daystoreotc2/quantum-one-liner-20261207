# SUMMARY — quantum-one-liner-20261207

- Competition: [Quantum One-Liner Sprint](https://make.fun/bounty/u-adzinsyariif-quantum-one-liner-sprint-fbe18676) (`u-adzinsyariif-quantum-one-liner-sprint-fbe18676`), closes 2026-12-07T16:20:00Z, $2, free entry.
- Entry (126 of 280 chars max):

```
Schrödinger’s cat reviews my code: until someone opens the PR, it both works and doesn’t — and the cat still requests changes.
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); entries compared two at a time on the published brief. Schrödinger's superposition mapped onto the most relatable dev moment (the unopened PR), with a final twist: the cat requests changes anyway. Wit first, quantum-true, lands in one go.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.
- Skills used: brainstorming (superpowers) — quantum-concept mapping (superposition vs entanglement vs cat); writing-skills — one-go landing, punch last.
- Learnings: Schrödinger's superposition mapped onto the most relatable dev moment (the unopened PR), with a final twist: the cat requests changes anyway. Wit first, quantum-true, lands in one go.

## Bundle + check

- Bundle: `~/workspace/makefun/quantum-one-liner-20261207-bundle.tar.gz` (286,697 bytes), sha256 `311a99f872c32ce5fdc80ad453ebfe64b94322fd01eaf01b66686f7fafd75d5c`.
  3 sessions (mine 13bd4daa + parent 090fcf9f + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--prompt-file ~/workspace/makefun/round4-prompt.txt --prompt-origin handed-off --prompt-via "coordinator brief to build agent"`.
- Check (kit CLI, this competition's kit): **13 pass, 1 failed, 5 skip, 5 submission-time** (full log: `~/workspace/makefun/quantum-one-liner-20261207-check.txt`).
  - thinking_reproduces PASS (24 of 58 counted lines, 41.3%); thinking_revised PASS (main.ts final content from 2 write/edit messages); thinking_in_window PASS; thinking_turns PASS (61 turns).
  - thinking_priced FAIL (0 usage rows — subagent rows are written only when this run completes; coordinator re-bundles at top level with `--muse-usage` from muse.db for agent_ids 13bd4daa, 090fcf9f, 85e3abe3, then re-checks before submitting).
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE for coordinator: the bundle above was built before this SUMMARY's bundle section was filled in; re-bundle at top level (needed for usage rows anyway) so the submitted bundle contains the final docs.
