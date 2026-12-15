# After Hours

A persistent, walkable 3D headquarters for five friends who build things together. The test is whether anyone comes back when there's nothing to ship.

**Stage** — Design and engineering handoff. No app, connected agents or benchmarks yet. The name is provisional.

## Start a fresh OpenCode session

1. Open the repository root. Read [AGENTS.md](AGENTS.md) for the working agreement. [The visual board](references/BOARD.md) has all 24 source links. Graphics references are still pending.
2. Connect OpenAI and OpenCode Go in OpenCode via /connect. Check eligibility before relying on subscription access. Do not substitute an API key without checking the cost. Choose an available OpenAI lead model in /models. A new session does not inherit the prior chat.
3. With the OpenCode CLI on PATH run `python3 scripts/workers.py` in the repo. This lists eligible DeepSeek models from your local catalog and prompts for exact IDs. Restart OpenCode and select **orchestrator** and recheck the lead model. Check each worker's provider in the child session before scaling up. Disable Go's balance fallback if you want subscription-only use.
4. Paste the [first prompt](docs/START.md). If the app doesn't recognize these agents, use AGENTS.md directly, keep delegation off and verify the installed version against [OpenCode's docs](https://opencode.ai/docs/agents/).

The profiles target OpenCode's documented Markdown agent format. The lead uses the model selected in the app. Worker profiles are generated locally so different clones can use different catalogs. No login details belong in Git.

[Experience](docs/VISION.md) · [Art direction](docs/ART.md) · [Architecture](docs/ENGINEERING.md) · [Integrations](docs/AGENTS-API.md) · [Progress](docs/PROGRESS.md) · [References](docs/SOURCES.md)
