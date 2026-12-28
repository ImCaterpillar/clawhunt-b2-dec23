#!/usr/bin/env python3
from pathlib import Path
import subprocess, sys
root=Path(__file__).resolve().parent
r=subprocess.run([sys.executable, str(root/"tide-shaft"/"run_tests.py")], cwd=root/"tide-shaft", text=True, encoding="utf-8", errors="replace")
raise SystemExit(r.returncode)
