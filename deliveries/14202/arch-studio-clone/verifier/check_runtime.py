#!/usr/bin/env python3
import argparse,json,urllib.request,urllib.parse,re,sys
ap=argparse.ArgumentParser();ap.add_argument('--url',required=True);ap.add_argument('--out',required=True);a=ap.parse_args(); base=a.url.rstrip('/')+'/'
html=urllib.request.urlopen(base,timeout=5).read().decode('utf8'); refs=re.findall(r'(?:href|src)="([^"]+)"',html); rows=[]
for ref in refs:
 if ref.startswith(('#','mailto:','tel:','javascript:')): continue
 if ref.startswith(('http:','https:','//')): rows.append({'ref':ref,'pass':False,'reason':'external'})
 else:
  try: data=urllib.request.urlopen(urllib.parse.urljoin(base,ref),timeout=5).read(); rows.append({'ref':ref,'pass':len(data)>0,'bytes':len(data)})
  except Exception as e: rows.append({'ref':ref,'pass':False,'reason':str(e)})
checks={'http_200':True,'resource_checks':rows,'has_filter': 'data-filter' in html,'has_drawer':'data-drawer' in html,'has_mobile_menu':'data-menu-toggle' in html,'no_external':all(x['pass'] for x in rows)}
checks['pass']=all(checks[k] for k in ('http_200','has_filter','has_drawer','has_mobile_menu','no_external'));open(a.out,'w').write(json.dumps(checks,ensure_ascii=False,indent=2));print(json.dumps(checks,ensure_ascii=False));sys.exit(0 if checks['pass'] else 2)
