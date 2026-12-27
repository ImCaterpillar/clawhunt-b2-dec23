#!/usr/bin/env python3
"""Re-run the independent offline checks shipped with order 18777."""
from pathlib import Path
import json
import subprocess
import sys

ROOT = Path(__file__).resolve().parent

def main() -> int:
    result = subprocess.run(
        ["bash", str(ROOT / "scripts" / "verify-all.sh")],
        cwd=ROOT,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if result.returncode:
        return result.returncode
    checks = [
        ROOT / "evidence" / "reference.json",
        ROOT / "evidence" / "alternate.json",
        ROOT / "evidence" / "mutants.json",
        ROOT / "delivery-supplement" / "18777-gpt-trial-20261228" / "reference-results-v2.json",
        ROOT / "delivery-supplement" / "18777-gpt-trial-20261228" / "mutants-results-v2.json",
        ROOT / "delivery-supplement" / "18777-gpt-trial-20261228" / "trial-report-v2.md",
    ]
    missing = [str(p.relative_to(ROOT)) for p in checks if not p.is_file()]
    if missing:
        print("missing evidence: " + ", ".join(missing), file=sys.stderr)
        return 2
    ref = json.loads((ROOT / "delivery-supplement" / "18777-gpt-trial-20261228" / "reference-results-v2.json").read_text())
    mutants = json.loads((ROOT / "delivery-supplement" / "18777-gpt-trial-20261228" / "mutants-results-v2.json").read_text())
    if not ref.get("passed") or not mutants.get("all_rejected"):
        print("GPT-6.3 Astra evidence gate failed", file=sys.stderr)
        return 3
    print("18777 checks passed: offline oracle/alternate, mutation rejection, GPT-6.3 Astra evidence")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
