#!/usr/bin/env python3
"""Run the independent checks and replay evidence shipped with order 16951."""
from pathlib import Path
import json
import subprocess
import sys

ROOT = Path(__file__).resolve().parent

def run(command):
    result = subprocess.run(command, cwd=ROOT, text=True, encoding="utf-8", errors="replace")
    if result.returncode:
        raise SystemExit(result.returncode)

def main():
    run([sys.executable, "tools/check.py"])
    run([sys.executable, "tools/replay.py"])
    run([sys.executable, "tools/mutate.py"])
    run([sys.executable, "tools/audit_trial.py", "evidence/trial.jsonl"])
    harbor = ROOT / "delivery-supplement" / "16951-harbor-20261228" / "evidence"
    oracle = json.loads((harbor / "harbor-oracle3" / "result.json").read_text())
    nop = json.loads((harbor / "harbor-nop3" / "result.json").read_text())
    oracle_reward = float(oracle["stats"]["evals"]["oracle__adhoc"]["metrics"][0]["mean"])
    nop_reward = float(nop["stats"]["evals"]["nop__adhoc"]["metrics"][0]["mean"])
    if oracle_reward != 1.0 or nop_reward != 0.0:
        print("Harbor oracle/nop gate failed", file=sys.stderr)
        return 2
    print("16951 checks passed: verifier, cold replay, mutation gate, GPT-6.3 Astra audit, Harbor oracle/nop")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
