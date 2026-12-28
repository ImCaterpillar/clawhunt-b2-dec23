#!/usr/bin/env python3
import argparse,json,os,re,struct,sys
REQ=['README.md','SOURCES.md','LICENSES.md','LICENSE','docs/original-brief.md','docs/design-spec.json','docs/revision-notes.md','src/index.html','src/styles/tokens.css','src/styles/layout.css','src/styles/components.css','src/js/app.js','assets/reference-desktop.png','assets/reference-mobile.png','assets/grid-annotations.svg','assets/photo-01.webp','assets/photo-02.webp','assets/photo-03.webp','assets/photo-04.webp','assets/photo-05.webp','rubric/rubric.yaml','scripts/render_reference.py']
def dims(path):
 b=open(path,'rb').read(24)
 return struct.unpack('>II',b[16:24]) if b[:8]==b'\x89PNG\r\n\x1a\n' else None
def main():
 ap=argparse.ArgumentParser();ap.add_argument('--root',required=True);ap.add_argument('--out',required=True);a=ap.parse_args(); r={'checks':[]}
 for rel in REQ:
  p=os.path.join(a.root,rel); ok=os.path.isfile(p) and os.path.getsize(p)>0; r['checks'].append({'file':rel,'pass':ok})
 d=dims(os.path.join(a.root,'assets/reference-desktop.png')); m=dims(os.path.join(a.root,'assets/reference-mobile.png')); r['dimensions']={'desktop':d,'mobile':m}; r['checks'] += [{'name':'desktop_dimensions','pass':d==(1440,2400)},{'name':'mobile_dimensions','pass':m==(390,3200)}]
 html=open(os.path.join(a.root,'src/index.html'),encoding='utf8').read(); js=open(os.path.join(a.root,'src/js/app.js'),encoding='utf8').read(); css=open(os.path.join(a.root,'src/styles/layout.css'),encoding='utf8').read()
 r['checks'] += [{'name':'criteria_in_page','pass':all(x in html+js for x in ['data-filter','data-drawer','data-menu-toggle','aria-label'])},{'name':'local_runtime','pass':not re.search(r'https?://|//cdn|fetch\s*\(',html+js+css)}]
 r['pass']=all(c['pass'] for c in r['checks']); open(a.out,'w').write(json.dumps(r,ensure_ascii=False,indent=2)); print(json.dumps(r,ensure_ascii=False)); return 0 if r['pass'] else 2
if __name__=='__main__': sys.exit(main())
