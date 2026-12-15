# First prompt for OpenCode

> Read AGENTS.md and the linked project docs. You're leading After Hours. Inspect the repo and summarize current state in five lines. Check which lead and worker models are actually available. If verified, run a read-only ah-research smoke task to identify the three unresolved graphics decisions and report the child provider. Then propose the first vertical slice with file ownership and acceptance tests. Wait for my go-ahead before scaffolding. Keep final graphics undecided until I send references.

## Suggested first build instruction

> Build the reversible one-room prototype in docs/PROGRESS.md. Delegate bounded work to the verified Go profiles. Test locally, give me one run command, and record results. Don't publish the site.

## Worker ticket example

ah-world · Own packages/world/src/seat* and the adjacent unit tests. Given chair anchor position, facing and occupancy, implement a sit/stand state transition. Reject an occupied seat, release on departure, and avoid teleporting through walls. No networking, assets, dependency or shared protocol edits. Return changed files, test evidence and unresolved edge cases in under 150 words. Stop on interface mismatch.
