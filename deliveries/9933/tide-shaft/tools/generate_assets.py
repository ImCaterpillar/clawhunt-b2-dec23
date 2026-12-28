from pathlib import Path
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parents[1]
colors=[('#123c54','#6dd9ce','#fed796'),('#212e58','#9798d6','#ffc07e'),('#523144','#ff8859','#ffdc80')]
for i,(a,b,c) in enumerate(colors,1):
 im=Image.new('RGB',(1280,720),a);d=ImageDraw.Draw(im)
 for y in range(720):
  q=y/719; col=tuple(round(int(a[1:][k*2:k*2+2],16)*(1-q)+int(b[1:][k*2:k*2+2],16)*q) for k in range(3))
  d.line((0,y,1279,y),fill=col)
 d.ellipse((490,105,790,405),fill=c);d.rectangle((0,530,1280,550),fill='#092735')
 for x in range(30,1280,150):d.rectangle((x,430-(x%3)*30,x+90,445-(x%3)*30),fill='#8de5d0')
 d.text((48,46),f'TIDE SHAFT 0{i} · DESIGN BOARD',fill='#fff1b5',stroke_width=2,stroke_fill='#092735')
 im.save(root/f'assets/ref-v{i}.png')
