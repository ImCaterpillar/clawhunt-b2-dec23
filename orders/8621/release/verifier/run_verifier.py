#!/usr/bin/env python3
"""HTTP smoke verifier. It does not claim browser interaction."""
import argparse,json,sys,urllib.request,urllib.error
from pathlib import Path

def fetch(url):
 r=urllib.request.urlopen(url,timeout=8);return r.status,r.read().decode('utf8','replace'),dict(r.headers)
def main():
 p=argparse.ArgumentParser();p.add_argument('--base-url',default='http://127.0.0.1:4173');p.add_argument('--out',default='evidence/results.json');a=p.parse_args();base=a.base_url.rstrip('/');checks=[]
 try:
  status,html,headers=fetch(base+'/');checks += [{'name':'http_200','passed':status==200,'detail':str(status)},{'name':'title','passed':'栖居房产' in html,'detail':'栖居房产'},{'name':'root','passed':'id="root"' in html,'detail':'#root'}]
  assets=[]
  for token in ('src="','href="'):
   for part in html.split(token)[1:]:
    path=part.split('"',1)[0]
    if path.startswith('./assets/'):
     assets.append(path)
  for path in assets:
   try: st,body,_=fetch(base+'/'+path.lstrip('./'));checks.append({'name':'asset:'+path,'passed':st==200 and len(body)>100,'detail':f'{st} {len(body)} bytes'})
   except Exception as e:checks.append({'name':'asset:'+path,'passed':False,'detail':str(e)})
 except Exception as e:checks.append({'name':'http_server','passed':False,'detail':str(e)})
 out=Path(a.out);out.parent.mkdir(parents=True,exist_ok=True);payload={'base_url':base,'checks':checks,'passed':all(x['passed'] for x in checks)};out.write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n');print(json.dumps(payload,ensure_ascii=False,indent=2));return 0 if payload['passed'] else 2
if __name__=='__main__':raise SystemExit(main())
