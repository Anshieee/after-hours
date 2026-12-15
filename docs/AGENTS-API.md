# Two separate agent systems

OpenCode workers build this repository. In-world agents are a later application feature for all five friends. Configuring the first does not enable the second.

## In-world design

Each friend pairs an optional local connector over authenticated outbound transport. Keep provider credentials on that device. Link owner, workspace, project and session at the gateway. Share minimal status by default. No raw prompts, terminal streams, files, private messages or secrets in presence events. Support per-project grants for activity, selected results, questions and task requests. Owners approve execution locally. No arbitrary remote shell. Revoke grants and reject stale requests.

Adapters to investigate against installed versions:

| Tool | Initial path |
|---|---|
| Codex | App Server thread and turn events for sessions the connector manages |
| Claude Code | lifecycle hooks including permission, stop and failure |
| Kiro IDE | prompt, tool and stop hooks |
| Antigravity | IDE hooks with version checks |
| OpenCode | server API event subscriptions |
| T3 Code | inspect provider correlation, avoid double-reporting underlying tools |
| Hermes | plugin lifecycle observers |

Normalize provider, agentId, sessionId, eventId, sequence, projectId, timestamp, status and optional sanitized activity. Derive owner from authenticated pairing. Reject duplicate or late events. On reconnect reconcile active runs. A disconnected laptop is offline, not completed.

Idle docks. Starting work moves the machine to its desk once. A permission request signals the owner. Failure and completion stay distinguishable. Keep identity independent of model. Never pretend to know progress or private reasoning. Test parallel runs so finishing one does not mark all idle.

Possible MCP surface: team presence, project status, task requests, reviews, artifacts, collaboration, reservations, notifications and board updates. Apply the same authorization as the UI. Agent-to-agent handoffs need explicit scope and budgets.

Optional Relay integration on Linux drives the older knobless Epomaker TH80 Pro V2 display. Core states are Idle, Working and Error. Deduplicate transitions, avoid repeated flashes, verify physical slot limits and real acknowledgments. No firmware changes in this project.
