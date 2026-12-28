from pathlib import Path
import json,struct,sys
r=Path(__file__).resolve().parents[1]; req=['TASK.md','requirements.md','SOURCES.md','LICENSE.md','app/index.html','app/src/main.js','app/src/physics.js','app/src/tide.js','app/src/render.js','app/src/levels.js','app/src/replay.js','app/package.json','rubric/rubric.md','rubric/rubric.json','starter/index.html','assets/level-schema.json','assets/design-spec.md','assets/ref-v1-tide.png','assets/ref-v2-buoy.png','assets/ref-v3-spring.png']
missing=[x for x in req if not (r/x).is_file()]
ims=[]
for p in sorted((r/'assets').glob('ref-*.png')):
 b=p.read_bytes(); w,h=struct.unpack('>II',b[16:24]) if b[:8]==b'\x89PNG\r\n\x1a\n' else (0,0);ims.append((p.name,(w,h)))
if missing or any(s!=(1280,720) for _,s in ims):print('STATIC_FAIL',missing,ims);sys.exit(1)
for p in (r/'assets/levels').glob('*.json'):json.loads(p.read_text())
print('static passed files=%d png=%s levels=3'%(len(req),ims))
