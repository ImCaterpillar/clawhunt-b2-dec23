import {deck,tide} from './tide.js';

const ink='#091f2d', gold='#ffc34d', pearl='#e6fff2', mint='#6ef3ce', red='#ff7053';
const palettes=[['#123c54','#6dd9ce','#fed796','#348a92','#216474','#103e52'],
 ['#212e58','#9798d6','#ffc07e','#716eaf','#4b538a','#252f51'],
 ['#523144','#ff8859','#ffdc80','#b2534f','#873e49','#472838']];
let c;
function box(x,y,w,h,col,r=0) {
  c.fillStyle=col;
  if(!r){c.fillRect(x,y,w,h);return;}
  c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
}
function disc(x,y,r,col){
  c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
}
function poly(col,...pts){
  c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);
  c.closePath();c.fillStyle=col;c.fill();
}
function line(x,y,X,Y,col,w=2) {
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();
}
function label(str,x,y,size,color=pearl,align='left',face='system-ui'){
  c.fillStyle=color;c.font='bold '+size+'px '+face;c.textAlign=align;c.fillText(str,x,y);
}
function light(x,y,r,start) {
  const g=c.createRadialGradient(x,y,1,x,y,r);
  g.addColorStop(0,start);g.addColorStop(1,'transparent');disc(x,y,r,g);
}
function ramp(y,Y,...colors) {
  const g=c.createLinearGradient(0,y,0,Y);
  colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g;
}
function rig(x,y,w,col) {
  box(x,y,w,6,col);
  for(let i=0;i<6;i++){
    const v=y+i*w;box(x,v,5,w+1,col);box(x+w-5,v,5,w+1,col);
    line(x,v,x+w,v+w,col,4);line(x+w,v,x,v+w,col,4);box(x,v+w,w,4,col);
  }
}
function background(map) {
  const [sky,haze,sun,r1,r2,r3]=palettes[map.id-1];
  box(0,0,1280,720,ramp(30,550,sky,haze,sun));
  const sx=643,sy=265;
  light(sx,sy,280,sun);disc(sx,sy,145,sun);
  for(let j=0;j<3;j++) {
    const col=[r1,r2,r3][j];
    for(let i=0;i<26;i++) {
      const x=i*55-90,y=400-(Math.abs(x-620)*.33+66*Math.cos(i*5.2+j)+50*Math.cos(i*12.4+j))*1.2 +j*83;
      poly(col,x,580,x+7,y+20,x+28,y,x+63,y+9,x+91,y+140,x+94,580);
      line(x+12,y+22,x+29,y+4,'#ffffff18',4);
    }
  }
  for(const [x,y,w] of [[230,200,33],[313,252,46],[895,147,42],[946,184,32],[1004,212,49]]){
    rig(x,y,w,r2);box(x-6,y-7,w+12,9,r2);box(x+7,y-29,5,25,r2);disc(x+10,y-30,4,sun);
  }
  for(const side of [0,1]) {
    c.save(); if(side){c.translate(1280,0);c.scale(-1,1);}
    poly(ink,0,0,400,0,371,92,309,102,255,110,211,156,163,157,132,246,78,264,65,389,0,410);
    poly(r3,0,155,109,147,139,201,100,234,74,334,0,366);
    box(0,118,166,10,r3);rig(17,130,48,ink);
    for(let i=0;i<3;i++) {
      const h=80+i*32; c.lineWidth=3+i; c.strokeStyle=ink;c.beginPath(); c.moveTo(50,h);
      c.quadraticCurveTo(240,h+130,498,73);c.stroke();
    }
    for(const [x,y] of [[121,228],[364,145]]) {
      line(x,60,x,y,ink,4);box(x-11,y,22,33,ink,6);
      box(x-7,y+5,14,20,gold,2);light(x,y+15,51,'#ffbd4ac0');
    }
    c.restore();
  }
  for(let i=0;i<36;i++){
    const x=i*37;line(x,610,x+14,560+25*Math.sin(i*.8),r2,5);
  }
}
const backdrop=new Map();
function token(x,y,size=1,filled=true) {
  c.save();c.translate(x,y);c.scale(size,size);
  if(filled)light(0,0,49,'#ffd864aa');
  disc(0,0,18,ink);disc(0,0,15,filled?gold:'#385566');disc(0,0,11,filled?'#d37d22':ink);
  box(-6,-6,12,12,filled?'#fff3a4':'#71888a',3);
  box(-4,-10,8,4,ink,1);box(-8,6,16,2,ink,1);c.restore();
}
function pad(p,s,t) {
  const x=p.x, y=deck(p,s),w=p.w;
  if (p.kind==='dock') {
    rig(x+15,y+12,w-30,'#10323e');
    box(x+7,y+14,w-14,20,'#145062',4);box(x,y,w,19,ink,5);box(x+2,y,w-4,6,'#b2edcc',2);
    for(let i=12;i<w;i+=20)disc(x+i,y+13,2.6,'#46737c');
  }
  if(p.kind==='spring') {
    rig(x+28,y+26,w-56,ink);
    for(let i=0;i<5;i++)line(x+8+i*16,y+17,x+27+i*16,y+4,gold,6);
    box(x,y+18,w,10,ink,3);box(x,y,w,7,gold,2);
    for(let i=0;i<2;i++) {
      const a=x+w/2,b=y-16-i*14+3*Math.sin(t*6);
      line(a-12,b,a,b-8,gold,5);line(a,b-8,a+12,b,gold,5);
    }
  }
  if(p.kind==='shelf'||p.kind==='thin'){
    box(x,y,w,15,ink,5);
    for(let i=3;i<w-9;i+=12)box(i+x,y,9,5,p.kind==='thin'?'#fffcce':'#659eb0',1);
    if(p.kind==='thin')label('S + 空格 ↓',x+w/2,y+34,15,pearl,'center');
  }
  if(p.kind==='float') {
    box(x+6,y+6,w-12,25,ink,10);box(x+9,y+8,w-18,20,red,9);
    box(x,y,w,9,ink,2);box(x,y,w,4,'#ffd0a1',2);
    for(let d of [20,w-29])box(x+d,y+8,9,21,'#fff2c0');
    if(s.on===p.id)label(s.map.kg+' kg · '+Math.round(s.offset[p.id])+' px',x+w/2,y+54,16,pearl,'center');
  }
  if(p.seal && !s.seals.includes(p.id))token(x+w/2,y-45+Math.sin(t*4+p.id)*4);
  if(p.check){
    const a=x+15,lit=s.checkpoint>=p.id;
    box(a-3,y-58,6,58,ink); disc(a,y-58,13,ink);disc(a,y-58,8,lit?mint:'#aac7c3');
    if(lit)light(a,y-58,50,mint);
    label(p.id===2?'Ⅰ':'Ⅱ',a,y-53,14,ink,'center');
  }
  if(p.id===7){
    const open=s.seals.length===3, col=open?mint:red;
    box(1196,y-113,7,113,ink);poly(col,1200,y-110,1257,y-110,1243,y-95,1257,y-80,1200,y-80);
    label(open?'GO':'×',1223,y-89,18,ink,'center');
    if(open)light(1203,y-47,72,'#94ffdaaa');
  }
}
function miner(s,t) {
  c.save();c.translate(s.x,Math.round(s.y));if(s.vx<0)c.scale(-1,1);
  const run=s.vx&&s.on!==null?4*Math.sin(20*t):0;
  box(-10,-11+run,9,12,ink,3);box(2,-11-run,9,12,ink,3);
  box(-15,-30,27,24,ink,7);box(-11,-25,20,14,red,4);box(-11,-17,20,4,'#ffd88b');
  box(-15,-47,31,26,ink,9);box(-10,-40,25,15,'#ffe1b4',6);
  box(-5,-38,20,11,'#16415a',5);box(7,-37,4,6,mint,1);
  box(-14,-51,27,12,gold,5);box(-17,-44,36,5,'#ff8c26',3);
  poly('#ffe5914a',15,-44,104,-66,104,-23);
  light(13,-44,37,'#ffce87ab');disc(13,-44,5,'#fffde5');
  c.restore();
}
function hud(s,mode) {
  box(0,0,1280,89,'#071c29');box(0,88,1280,2,'#496876');
  box(26,21,6,49,gold);label('深井浮台',48,43,26);label('T I D E   S H A F T',48,66,13,gold);
  label('0'+s.map.id,227,59,40,gold);label(' / 03',278,40,14);label(s.map.name,281,64,17);
  label('矿灯印章',409,34,15,'#a7c8cb');for(let i=0;i<3;i++)token(426+i*39,58,.83,i<s.seals.length);
  label('氧气  '+Math.ceil(s.oxygen)+'%',587,37,17,s.wet?gold:pearl);
  box(587,49,198,12,'#304954',5);box(587,49,s.oxygen*1.98,12,s.wet?gold:mint,5);
  label('生命',847,34,15,'#a7c8cb');
  for(let i=0;i<3;i++){const x=856+i*28,col=i<s.lives?red:'#374a55';disc(x-4,54,6,col);disc(x+4,54,6,col);poly(col,x-10,54,x,66,x+10,54);}
  label('限时',1103,50,15,'#a7c8cb');const sec=Math.ceil((21600-s.tick)/120);
  label(String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0'),1246,56,33,pearl,'right','monospace');
  box(0,646,1280,74,'#071c29cc');
  label('潮位',32,690,17,mint);for(let i=0;i<165;i++)disc(90+i,683+12*Math.sin(i/164*Math.PI*2),1.45,'#679da4');
  const phase=(s.tick/1920+s.map.phase/(2*Math.PI))%1;
  disc(90+phase*164,683+12*Math.sin(phase*2*Math.PI),5,gold);
  label(s.map.kg+' kg',290,690,20,gold);
  label(s.tick<s.until?s.msg:'← → 移动     /     空格起跳     /     S + 空格下穿',650,690,19,pearl,'center');
  label('存档灯   '+(s.checkpoint===5?2:s.checkpoint===2?1:0)+' / 2',1246,690,17,'#a9cacc','right');
  if(mode==='ready'){
    box(26,295,210,47,ink,10);label('向右起跳，收集印章',131,326,18,gold,'center');
  }else if(mode==='pause'||s.state!=='play'){
    box(0,90,1280,556,'#06172395');box(403,247,474,188,ink,15);box(431,272,69,4,gold);
    label(mode==='pause'?'暂停中':s.state==='lost'?s.msg:s.map.id===3?'三层井道全部通过':'本层通关',640,332,33,gold,'center');
    label(mode==='pause'?'按 P 继续':s.state==='won'&&s.map.id<3?'按回车进入下一层':'按 R 重新开始',640,389,21,pearl,'center');
  }
}
export function render(ctx,s,mode) {
  if(!backdrop.has(s.map.id)){
    const b=document.createElement('canvas');b.width=1280;b.height=720;c=b.getContext('2d');background(s.map);backdrop.set(s.map.id,b);
  }
  c=ctx;c.drawImage(backdrop.get(s.map.id),0,0);
  const t=s.tick/120,y=tide(t,s.map);
  for(const p of s.map.pads)pad(p,s,t);
  miner(s,t);
  box(0,y,1280,720-y,ramp(y,655,'#23b9c368','#075569d6','#052735'));
  for(let i=0;i<1280;i+=4)box(i,y+Math.sin(i*.024+t*3)*1.8,4,3,mint);
  for(let i=0;i<85;i++){
    const x=i*239%1280, depth=(i*59-t*16)%205;
    disc(x,y+((depth+205)%205),1+i%3,'#9adae549');
    if(i<50)box(x,y+7+(i%7)*6,i%28,2,'#dbffef6b');
  }
  hud(s,mode);
}
