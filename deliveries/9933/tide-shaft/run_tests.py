from pathlib import Path
import os,subprocess,sys,time
root=Path(__file__).resolve().parent
node=os.environ.get('FEFO_NODE') or os.environ.get('NODE','node')
def run(cmd,env=None):
 print('$',' '.join(map(str,cmd)));r=subprocess.run(cmd,cwd=root,env={**os.environ,**(env or {})});return r.returncode
checks=[]
checks.append(('static',run([sys.executable,'tools/static.py'])))
checks.append(('rules',run([node,'tests/rules.cjs'])))
checks.append(('replay',run([node,'app/src/replay.js','--seed=20261226','--steps=7200'])))
server=subprocess.Popen([sys.executable,'-m','http.server','41934','--bind','127.0.0.1','--directory','app'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(.5)
try:
 if os.environ.get('PLAYWRIGHT_MODULE'):
  checks.append(('e2e',run([node,'tools/e2e.mjs'],{'PORT':'41934'})))
 else: print('e2e HOLD: PLAYWRIGHT_MODULE not set')
finally:server.terminate();server.wait()
print('CHECKS',checks)
if any(v for _,v in checks):sys.exit(1)
