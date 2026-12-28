#!/usr/bin/env python3
import argparse,json,os,sys,re
ap=argparse.ArgumentParser();ap.add_argument('--root',required=True);ap.add_argument('--out',required=True);a=ap.parse_args();
js=open(os.path.join(a.root,'src/js/app.js'),encoding='utf8').read(); html=open(os.path.join(a.root,'src/index.html'),encoding='utf8').read()
# Normalize typography whitespace so “AI 训练” and “AI训练” mean the same
# disclosure while still requiring all three explicit provenance statements.
sources=re.sub(r'\s+','',open(os.path.join(a.root,'SOURCES.md'),encoding='utf8').read())
cases=[('filter_state','aria-pressed' in js and 'hidden=' in js),('drawer_close','closeDrawer' in js and 'Escape' in js),('focus_return','lastFocus.element.focus' in js),('source_rights',all(x in sources for x in ['原创','AI训练','不含真实']))]
r={'cases':[{'name':n,'pass':bool(v)} for n,v in cases]};r['pass']=all(x['pass'] for x in r['cases']);open(a.out,'w').write(json.dumps(r,ensure_ascii=False,indent=2));print(json.dumps(r,ensure_ascii=False));sys.exit(0 if r['pass'] else 2)
