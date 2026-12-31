# After Hours

After Hours is a design and engineering handoff for a private, persistent walkable 3D clubhouse where five friends build side projects together and see their agents' status. The repository holds the vision, architecture notes, and tooling to start that build; the name is provisional.

This repository is archived and unfinished. No application was built here.

## What works

- The design docs, visual source index, and handoff notes are present: `docs/VISION.md`, `docs/ENGINEERING.md`, `docs/AGENTS-API.md`, `docs/ART.md`, `docs/START.md`, `docs/PROGRESS.md`, `docs/SOURCES.md`, and `references/BOARD.md`.
- `scripts/test_workers.py` passes 3 of 3 unit tests. It checks that `scripts/workers.py` generates six pinned `ah-*.md` profiles from mocked catalog input and rejects missing or unrecognized model tiers.
- `scripts/workers.py` runs against the local `opencode models` catalog and prompts for exact pro and flash model IDs. In this environment it exited 1 with "No Go DeepSeek pro entry" and wrote nothing, as expected without that catalog.
- `opencode.json` and `.opencode/agents/orchestrator.md` set the default lead agent and its working agreement.
- The `prototype/rain-sheet` branch has a standalone, asset-free rain sheet module with 4 of 4 passing `node --test` checks. It is not on `main` and has no renderer or GPU benchmark.

## What does not

- No app, package manifest, build, or server exists on `main`: no 3D room, movement, camera, or interface.
- No authoritative room server, multiplayer sync, persistence, authentication, seat claims, or reconnect handling.
- No in-world agent connectors, status fixtures, approval flow, proximity voice, video, or screen sharing.
- No approved graphics style, final assets, or Firefox frame-time measurements.
- Profile generation against a real OpenCode Go catalog was not completed here; no provider calls were made.

## How to run it

There is no application to launch or build. You can run the tests for the worker-profile script:

```sh
git clone https://github.com/Anshieee/after-hours.git
cd after-hours
python3 -m unittest discover -s scripts -v   # 3 tests
```

`python3 scripts/workers.py` generates the profiles. It needs OpenCode connected to OpenCode Go with
both a pro and a flash DeepSeek model, and it asks for the exact model IDs. Without them it exits with
an error and writes nothing. Generating profiles is untested.

The rain sheet experiment is on a side branch ([draft pull request #1](https://github.com/Anshieee/after-hours/pull/1)):

```sh
git checkout prototype/rain-sheet
cd experiments/rain-sheet
node --test rain-sheet.test.mjs   # 4 tests
```

The tests check attributes, quality scaling and shader strings. Nothing has been rendered on a GPU.

The planned stack in `docs/ENGINEERING.md` (Vite, React, Three.js, Colyseus, Fastify, PostgreSQL,
object storage, LiveKit) is not written yet.

## Repository map

- `AGENTS.md`, `opencode.json`, `.opencode/agents/orchestrator.md`: working agreement and lead agent configuration.
- `docs/`: vision, engineering proposal, agent integration design, art direction, first-session prompt, handoff state, and study sources.
- `scripts/workers.py`, `scripts/test_workers.py`: local `ah-*` worker profile generator and its unit tests.
- `references/BOARD.md`: 24 third-party links used as mood studies. No rights to third-party artwork are implied.
- `experiments/rain-sheet/` (branch `prototype/rain-sheet` only): rain shader strings, attribute helper, and unit checks.

## If someone picks it up

1. Build the reversible one-room greybox from `docs/PROGRESS.md`: entrance, window, bench, desk, and dock, with movement, camera collision, and sit/stand.
2. Add the authoritative room server for five clients: movement validation, seat claims, permissions, persistence, and reconnect from a snapshot. Verify with two browser clients in Firefox.
3. Define the minimal status event contract from `docs/AGENTS-API.md` and prove one local provider event end to end using labeled fixtures, including stale and duplicate events.
4. Collect art references before choosing the graphics style, then record frame times on the target hardware.

## Licence

No licence is included.
