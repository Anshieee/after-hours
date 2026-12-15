"""Run with python3 scripts/test_workers.py. No provider calls."""
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch
import workers

PRO = "opencode-go/deepseek-test-pro"
FLASH = "opencode-go/deepseek-test-flash"


class Profiles(unittest.TestCase):
    def generate(self, catalog, answers):
        with TemporaryDirectory() as tmp:
            root = Path(tmp) / ".opencode" / "agents"
            root.mkdir(parents=True)
            with patch.object(workers, "__file__", str(Path(tmp)/"scripts/workers.py")), \
                 patch("subprocess.check_output", return_value=catalog), \
                 patch("builtins.input", side_effect=answers), patch("builtins.print"):
                workers.main()
            return {p.name: p.read_text() for p in root.glob("*.md")}

    def test_pinned_profiles(self):
        files = self.generate(f"\x1b[32m{PRO}\x1b[0m\n{FLASH}\nother/deepseek-pro", [PRO, FLASH])
        self.assertEqual(len(files), 6)
        for role, (tier, _) in workers.ROLES.items():
            text = files[f"ah-{role}.md"]
            self.assertIn("mode: subagent", text)
            self.assertIn("model: " + (PRO if tier == "pro" else FLASH), text)

    def test_missing_flash(self):
        with self.assertRaises(SystemExit):
            self.generate(PRO, [PRO])

    def test_other_provider_rejected(self):
        with self.assertRaises(SystemExit):
            self.generate(PRO + "\n" + FLASH, ["other/deepseek-pro"])


if __name__ == "__main__":
    unittest.main()
