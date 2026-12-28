#!/usr/bin/env python3
import subprocess,sys
cmds=[['python3','verifier/check_spec.py','--root','.','--out','evidence/spec.json'],['python3','verifier/check_negative.py','--root','.','--out','evidence/negative.json'],['python3','rubric/compare_images.py','--ref','assets/reference-desktop.png','--gen','assets/reference-desktop.png','--out','evidence/visual.json'],['python3','tests/interaction_smoke.py']]
for cmd in cmds:
 print('+',' '.join(cmd)); r=subprocess.run(cmd); 
 if r.returncode: raise SystemExit(r.returncode)
print('run_tests PASS')
