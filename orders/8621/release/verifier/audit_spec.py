#!/usr/bin/env python3
"""Offline package audit for order 8621. Standard library only."""
from __future__ import annotations
import argparse, hashlib, json, re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
REQUIRED=['TASK.md','BUILD.md','inputs/listings.json','inputs/brand-mark.svg','src/App.tsx','src/main.tsx','src/styles.css','rubric/rubric.yaml','SOURCES.md','RIGHTS.md','Dockerfile','docker-compose.yml','package.json','package-lock.json','verifier/audit_spec.py','verifier/run_verifier.py','verifier/web_checks.py']
SCENE='real-estate-publish-gate-00339'
def check(name, passed, detail): return {'name':name,'passed':bool(passed),'detail':detail}
def main():
 p=argparse.ArgumentParser();p.add_argument('--report',default='');a=p.parse_args();rows=[]
 missing=[x for x in REQUIRED if not (ROOT/x).exists()]
 rows.append(check('required_files',not missing,','.join(missing) or 'all present'))
 task=(ROOT/'TASK.md').read_text(encoding='utf8') if (ROOT/'TASK.md').exists() else ''
 rubric=(ROOT/'rubric/rubric.yaml').read_text(encoding='utf8') if (ROOT/'rubric/rubric.yaml').exists() else ''
 source=(ROOT/'SOURCES.md').read_text(encoding='utf8') if (ROOT/'SOURCES.md').exists() else ''
 inp={}
 try: inp=json.loads((ROOT/'inputs/listings.json').read_text(encoding='utf8'))
 except Exception as e: rows.append(check('input_json',False,str(e)))
 rows.append(check('scene_id',SCENE in task and SCENE in rubric and inp.get('scene_id')==SCENE,SCENE))
 ls=inp.get('listings',[]) if isinstance(inp,dict) else []
 rows.append(check('input_rows',len(ls)==8,f'{len(ls)} rows'))
 required_fields={'id','name','district','beds','area','unit','level','aspect','cover','summary','note','done','color','flip'}
 bad=[x.get('id','?') for x in ls if not required_fields.issubset(x) or not re.fullmatch(r'[01]{6}',str(x.get('done','')))]
 rows.append(check('input_schema',not bad,','.join(bad) or 'all rows contain six checks'))
 rows.append(check('rubric_groups',all(x in rubric for x in ('visual:','function:','quantitative:')), 'visual/function/quantitative'))
 rows.append(check('auth_scope',all(x in source for x in ('训练','评测','改写')), 'training/evaluation/adaptation declared'))
 forbidden=re.compile(r'(?:[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|Bearer\s|sk-[A-Za-z0-9]|password\s*:|api[_-]?key\s*:|(?<![0-9])1[3-9][0-9]{9}(?![0-9]))',re.I)
 hits=[]
 scan_roots=['TASK.md','README.md','BUILD.md','SOURCES.md','RIGHTS.md','inputs','src','rubric','verifier']
 for entry in scan_roots:
  for pth in (ROOT/entry).glob('**/*') if (ROOT/entry).is_dir() else [ROOT/entry]:
   if not pth.is_file() or any(x in pth.parts for x in ('node_modules','.git')): continue
   try: txt=pth.read_text(encoding='utf8')
   except: continue
   if forbidden.search(txt): hits.append(str(pth.relative_to(ROOT)))
 rows.append(check('privacy_scan',not hits,','.join(hits) or 'no credentials or contact patterns'))
 payload={'order':8621,'scene_id':SCENE,'checks':rows,'passed':all(x['passed'] for x in rows),'sha256':hashlib.sha256((ROOT/'inputs/listings.json').read_bytes()).hexdigest()}
 out=Path(a.report) if a.report else ROOT/'evidence/spec.json';out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n',encoding='utf8');print(json.dumps(payload,ensure_ascii=False,indent=2));return 0 if payload['passed'] else 2
if __name__=='__main__': raise SystemExit(main())
