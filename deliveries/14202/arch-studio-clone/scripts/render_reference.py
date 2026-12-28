#!/usr/bin/env python3
import struct,zlib,base64,os
ROOT=os.path.dirname(os.path.dirname(__file__)); A=os.path.join(ROOT,'assets')
def chunk(t,d): return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
def png(path,w,h,rects,bg=(233,230,223)):
 pix=[list(bg)*w for _ in range(h)]
 for x0,y0,x1,y1,c in rects:
  for y in range(max(0,int(y0)),min(h,int(y1))):
   row=pix[y]
   for x in range(max(0,int(x0)),min(w,int(x1))): row[x*3:x*3+3]=list(c)
 raw=b''.join(b'\0'+bytes(row) for row in pix)
 data=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(raw,9))+chunk(b'IEND',b'')
 open(path,'wb').write(data)
png(os.path.join(A,'reference-desktop.png'),1440,2400,[(0,0,1440,2400,(233,230,223)),(48,48,1392,92,(31,31,29)),(48,340,1170,500,(211,103,67)),(48,720,500,1250,(125,138,135)),(550,720,1240,1070,(182,122,86)),(1260,720,1392,1210,(155,146,132)),(48,1330,600,1720,(109,119,112)),(650,1330,1260,1660,(146,125,112)),(1300,1330,1392,1720,(169,157,133))])
png(os.path.join(A,'reference-mobile.png'),390,3200,[(0,0,390,3200,(233,230,223)),(18,18,372,55,(31,31,29)),(18,330,372,520,(211,103,67)),(18,610,372,1040,(125,138,135)),(36,1120,372,1500,(182,122,86)),(18,1580,372,2010,(109,119,112)),(36,2090,372,2460,(146,125,112))])
svg='<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="2400" viewBox="0 0 1440 2400"><g fill="none" stroke="#d36743" stroke-width="1" opacity=".8">'+''.join(f'<path d="M{x} 0V2400"/>' for x in [48,162,276,390,504,618,732,846,960,1074,1188,1302,1392])+'</g><text x="48" y="2380" fill="#1f1f1d" font-family="Arial" font-size="12">12 COLUMN / 24PX GUTTER / ARCH-STUDIO-V1</text></svg>'
open(os.path.join(A,'grid-annotations.svg'),'w').write(svg)
webp=base64.b64decode('UklGRiIAAABXRUJQVlA4IBgAAAAwAQCdASoBAAEAAQAcJaQAA3AA/vuUAAA=')
for i in range(1,6): open(os.path.join(A,f'photo-0{i}.webp'),'wb').write(webp)
open(os.path.join(A,'fonts','OFL-Note.txt'),'w').write('页面使用系统 Arial 与 Georgia 字体栈，没有下载或嵌入外部字体。\n')
