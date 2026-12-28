"""Generate the three authored levels and their offline JavaScript mirror."""
from pathlib import Path
import json
root=Path(__file__).resolve().parents[1]
def save(path,content):
    (root/path).write_text(json.dumps(content,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
levels=[]
for n, (title, phase, kg, shifts) in enumerate([
    ('浅滩泵房',0,60,[422,-57,360,300,396,245,-57,380,596,525]),
    ('沉钟矿层',1.57,90,[383,-54,391,283,370,206,-52,386,574,498]),
    ('暮红熔港',3.14,120,[410,-49,330,266,408,210,-46,333,590,533])],1):
    pads=[]
    for i,(x,w,kind) in enumerate([(15,125,'dock'),(172,132,'float'),(338,126,'dock'),(500,114,'thin'),(658,110,'spring'),(815,114,'dock'),(967,126,'float'),(1132,136,'dock'),(142,182,'shelf'),(450,170,'shelf')]):
        trim=(n-1)*7 if 1<=i<=6 else 0
        pads.append(dict(id=i,x=x+trim,w=w-2*trim,y=shifts[i],kind=kind,check=i in (2,5),seal=i in (1,3,6)))
    level=dict(id=n,name=title,phase=phase,kg=kg,pads=pads)
    levels.append(level);save(f'assets/levels/level-0{n}.json',level)
(root/'app/src/levels.js').write_text('export const maps = '+json.dumps(levels,ensure_ascii=False,indent=2)+';\n',encoding='utf8')
def obj(props):
    return {'type':'object','additionalProperties':False,'properties':props,'required':list(props)}
def integer(a,b):
    return dict(type='integer',minimum=a,maximum=b)
pad=obj(dict(id=integer(0,9),x=integer(0,1279),w=integer(30,300),y=integer(-90,650),
    kind={'enum':['dock','float','spring','thin','shelf']},check={'type':'boolean'},seal={'type':'boolean'}))
schema=obj(dict(id=integer(1,3),name={'type':'string','minLength':1},phase={'type':'number','minimum':0,'maximum':6.29},kg=integer(0,120),pads=dict(type='array',items=pad,minItems=10,maxItems=10)))
save('assets/level-schema.json',schema)
