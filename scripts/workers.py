"""Generate project-local OpenCode profiles from the user's own Go catalog."""
import re
import subprocess
from pathlib import Path

ROLES = {
    "world": ("pro", "Build 3D movement, interaction anchors, shaders and Blender asset loading. Profile real frame times. Keep style reversible."),
    "backend": ("pro", "Implement authoritative rooms, persistence and permission checks. Test reconnect, races and cross-room isolation."),
    "frontend": ("pro", "Build accessible controls, messages and room editing. Keep the view clear. Test keyboard and mobile interactions."),
    "integrations": ("pro", "Build provider adapters and consent boundaries. Use fixture events until authorized. Never expose local credentials."),
    "research": ("flash", "Read-only research. Check primary docs or repo evidence, report uncertainties and sources. Do not edit files."),
    "qa": ("flash", "Reproduce issues, implement tests within assigned paths and report concrete failures. Never weaken tests to get green."),
}


def models(output):
    clean = re.sub(r'\x1b\[[0-9;]*m', '', output)
    return sorted(set(re.findall(r'(?im)^\s*(opencode-go/deepseek[\w.-]*)(?=\s|$)', clean)))


def main():
    try:
        catalog = models(subprocess.check_output(["opencode", "models"], text=True))
    except (OSError, subprocess.CalledProcessError):
        raise SystemExit("Could not run opencode models. Check CLI installation and authentication.")
    selected = {}
    for tier in ("pro", "flash"):
        choices = [m for m in catalog if tier in m.lower()]
        if not choices:
            raise SystemExit(f"No Go DeepSeek {tier} entry. Check /connect and /models. Nothing written.")
        print(*choices, sep="\n")
        selected[tier] = input(f"Paste the exact {tier} ID above: ").strip()
        if selected[tier] not in choices:
            raise SystemExit("Unrecognized selection. Nothing written.")
    root = Path(__file__).resolve().parents[1] / ".opencode" / "agents"
    for role, (tier, prompt) in ROLES.items():
        path = root / f"ah-{role}.md"
        if path.is_symlink():
            raise SystemExit(f"Refusing symlink: {path}")
        path.write_text(f"""---
description: {prompt}
mode: subagent
model: {selected[tier]}
---
{prompt}
Read AGENTS.md. Stay within the ticket. No delegation, commits, pushes, secrets or provider changes.
Stop on a conflicting interface. Return files, verification, blockers and risks in under 150 words.
""", encoding="utf8")
        print(path.name, selected[tier])


if __name__ == "__main__":
    main()
