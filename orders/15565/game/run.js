'use strict';
const canvas=document.querySelector('canvas');
const app=new pc.Application(canvas,{graphicsDeviceOptions:{antialias:true}});
const camera=new pc.Entity();
camera.addComponent('camera',{projection:pc.PROJECTION_ORTHOGRAPHIC,orthoHeight:6.45,clearColor:new pc.Color(.42,.63,.85)});
camera.setPosition(0,8,26);
camera.lookAt(0,1.4,0);
app.root.addChild(camera);
const light=new pc.Entity();
light.addComponent('light',{type:'directional',intensity:1.85,color:new pc.Color(1,.96,.89)});
light.setEulerAngles(48,142,0);
app.root.addChild(light);
app.scene.ambientLight=new pc.Color(.68,.73,.83);
const materials=new Map();
function paint(hex) {
  if(!materials.has(hex)) {
    const m=new pc.StandardMaterial();
    m.diffuse=new pc.Color().fromString(hex);
    m.emissive=m.diffuse.clone().mulScalar(.24);
    m.update();
    materials.set(hex,m);
  }
  return materials.get(hex);
}
function block(parent,shape,pos,size,color) {
  const e=new pc.Entity();
  e.addComponent('render',{type:shape});
  e.setLocalPosition(...pos);
  e.setLocalScale(...size);
  e.render.material=paint(color);
  parent.addChild(e);
  return e;
}
const world=app.root;
function group() {const e=new pc.Entity();world.addChild(e);return e;}
const box=(parent,pos,size,color)=>block(parent,'box',pos,size,color);
const sphere=(parent,pos,size,color)=>block(parent,'sphere',pos,size,color);
const palette=['#fff3d2','#17f6f1','#ffac2e'];
sphere(world,[7,2.15,-9],[5,5,1],'#ffe3aa');
for(let i=0;i<17;i++) {
  const x=i*1.9-15;
  const height=3+2*Math.cos(i*2.51);
  const peak=box(world,[x,-6.7+height*.35,-8],[3,height+3,3],i%2?'#5575a3':'#728ab7');
  peak.setLocalEulerAngles(3,25,15);
}
for(let i=0;i<5;i++) {
  const x=i*6.1-12;
  for(let j=0;j<3;j++)sphere(world,[x+j*.87,2.4+Math.cos(i*4)*1.3+(j%2)*.3,-5],[2.35,1.15+(j%2)*.6,1.3],'#d4e8ff');
}
for(let i=0;i<11;i++) {
  const x=i*2.6-13;
  sphere(world,[x,-3.3+(i%3)*.16,1],[5,2.1,2.5],'#94b7db');
}
const pilot=group();
box(pilot,[0,.47,0],[.52,.65,.52],'#ef5452');
sphere(pilot,[0,.96,0],[.85,.8,.78],'#fff8df');
box(pilot,[.1,.98,.31],[.58,.29,.2],'#142843');
box(pilot,[.19,1,.42],[.22,.065,.025],'#6fffff');
box(pilot,[-.35,.51,-.04],[.24,.44,.56],'#353f67');
for(const x of [-.18,.18])box(pilot,[x,.115,0],[.2,.22,.4],'#17273d');
const jet=box(pilot,[-.7,.43,0],[.6,.15,.26],'#00fffb');
const routes=[
  [[-11,-7.45,0,0],[-5.65,-3.5,.6,1],[.18,2.18,1.2,2],[4.1,6.2,1.9,1],[8.3,11,2.4,0]],
  [[-11,-7.45,0,0],[-5.7,-3.6,.75,2],[.14,2.1,1.25,1],[4.18,6.15,1.85,2],[8.35,11,2.65,1]]
];
const islands=routes[0].map(()=>{
  const node=group();
  const cap=box(node,[0,-.09,0],[1,.18,2.1],'#ffffff');
  const base=box(node,[0,-.5,0],[.94,.65,1.96],'#233857');
  const keel=box(node,[0,-.97,0],[.57,.35,1.25],'#344973');
  const edges=[-1,1].map(side=>box(node,[.45*side,-.04,0],[.08,.08,2.2],'#ffffff'));
  const strip=box(node,[0,-.48,1],[.62,.085,.05],'#ffffff');
  return {node,cap,base,keel,edges,strip};
});
const finish=group();
for(const x of [-.65,.65])box(finish,[x,1,-.27],[.15,2,.32],'#253950');
box(finish,[0,2,-.27],[1.45,.14,.32],'#fff5ce');
const beacon=box(finish,[0,1,-.27],[1.1,1.9,.06],'#61f2ba');
const medals=[group(),group()];
for(const token of medals)box(token,[0,0,0],[.43,.43,.43],'#ffe632').setEulerAngles(45,20,45);
const hud=document.querySelector('#status'), hint=document.querySelector('#hint');
const overlay=document.querySelector('#overlay'), action=document.querySelector('#action');
const buttons=new Set();
let mode,level,route,x,y,vy,land,phase,charged,boost,face,errors=0,time,broken,age,reason;
function init(index) {
  level=index;route=routes[index];mode='play';
  x=-9.6;y=0;land=0;phase=1;charged=true;boost=vy=age=time=0;face=1;
  broken=new Set();reason='';
  route.forEach(([left,right,top,color],i)=>{
    const island=islands[i];
    island.node.setPosition((left+right)/2,top,0);
    island.node.setLocalScale(right-left,1,1);
    island.edges.forEach(e=>e.render.material=paint(palette[color]));
    island.strip.render.material=paint(palette[color]);
  });
  finish.setPosition(9.78,route[4][2],0);
  medals.forEach((token,i)=>{
    const [a,b,h]=route[i===0?1:3];
    token.setPosition((a+b)/2,h+.72,0);token.enabled=true;
  });
}
function advance() {
  if(mode==='title'||mode==='won'){errors=0;init(0);}
  else if(mode==='dead')init(level);
  else if(mode==='next')init(1);
  else if(mode==='pause')mode='play';
}
function input(code) {
  if(code==='Enter'){advance();return;}
  if(code==='KeyR' && mode!=='title'){init(level);return;}
  if(code==='KeyP' && ['play','pause'].includes(mode)) {mode=mode==='pause'?'play':'pause';return;}
  if(mode!=='play')return;
  if(code==='KeyC')phase=3-phase;
  if(code==='Space' && land>=0) {vy=8.8;land=-1;}
  if(code==='KeyD' && land<0 && charged) {charged=false;boost=.16;}
}
function press(code){if(!buttons.has(code))input(code);buttons.add(code);}
window.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Space','Enter'].includes(e.code))e.preventDefault();if(!e.repeat)press(e.code);};
window.onkeyup=e=>buttons.delete(e.code);
window.onblur=()=>{buttons.clear();if(mode==='play')mode='pause';};
action.onclick=()=>{advance();action.blur();};
for(const button of document.querySelectorAll('[data-code]')) {
  button.onpointerdown=e=>{e.preventDefault();button.setPointerCapture(e.pointerId);press(button.dataset.code);};
  button.onlostpointercapture=button.onpointercancel=button.onpointerup=()=>buttons.delete(button.dataset.code);
}
function active(i){return !broken.has(i) && (route[i][3]===0||route[i][3]===phase);}
function step(dt) {
  if(mode!=='play')return;
  time+=dt;
  const dir=Number(buttons.has('ArrowRight'))-Number(buttons.has('ArrowLeft'));
  if(dir)face=dir;
  if(level===1 && land>0 && land<4) {
    age+=dt;
    if(age>=1.55){broken.add(land);reason='浮台碎裂';}
  }
  const extra=Math.min(boost,dt);
  x=pc.math.clamp(x+dir*5.4*dt+face*11.4*extra,-10.8,10.8);
  boost-=extra;
  const old=y;
  vy-=24*dt;y+=vy*dt;
  const last=land;
  land=-1;
  for(let i=0;i<route.length;i++) {
    const [a,b,h]=route[i];
    if(x<a||x>b||old<h||y>h)continue;
    if(!active(i)){if(!broken.has(i))reason='落点颜色不符';continue;}
    y=h;vy=0;land=i;charged=true;boost=0;
    if(last!==land){age=0;reason='';}
    break;
  }
  if(y<-3.4){mode='dead';errors++;return;}
  medals.forEach(token=>{
    const p=token.getPosition();
    if(Math.abs(x-p.x)<.56 && Math.abs(y+.6-p.y)<.8)token.enabled=false;
  });
  if(land===4 && x>=9.35 && medals.every(t=>!t.enabled))mode=level?'won':'next';
}
function draw() {
  pilot.setPosition(x,y,.18);pilot.setLocalScale(face,1,1);jet.enabled=boost>0;
  medals.forEach(token=>token.setEulerAngles(0,time*100,0));
  islands.forEach((island,i)=>{
    island.node.enabled=!broken.has(i);
    const solid=active(i);
    island.base.enabled=island.keel.enabled=solid;
    island.cap.render.material=paint(solid?palette[route[i][3]]:'#485e7e');
    island.cap.setLocalScale(1,solid?.18:.045,solid?2.1:.16);
  });
  const count=medals.filter(t=>!t.enabled).length;
  beacon.render.material=paint(count===2?'#67f1b3':'#475d78');
  hud.textContent=`${level+1}/2　${level?'碎裂峰':'换轨港'}　·　${phase===1?'青色':'橙色'}　·　冲刺${charged?'可用':'已用'}　·　星核 ${count}/2　·　失误 ${errors}`;
  let tip='先跳向青台。长缺口要在空中换色并冲刺，亮面才能落脚。';
  if(level)tip='先切橙色。彩台落脚 1.55 秒后碎裂，起跳再换色。';
  if(level && land>0 && land<4)tip=`距碎裂 ${Math.max(0,1.55-age).toFixed(1)} 秒　·　立刻起跳，再切换颜色`;
  if(land===4 && count<2)tip='星核不足，重试时记得收集两枚金色方晶。';
  hint.textContent=tip;
  const cards={title:['云巅换轨','收集两枚星核，跳进远端的门　·　开始'],pause:['已暂停','继续攀登'],dead:[reason||'跌出云层','重试本段'],next:['抵达换轨港','下一段 · 碎裂峰'],won:['登顶成功',`四枚星核已收齐　·　失误 ${errors} 次　·　重新开始`]};
  overlay.hidden=!cards[mode];
  if(cards[mode] && action.dataset.mode!==mode){
    const [heading,desc]=cards[mode];
    action.textContent=heading;
    const span=document.createElement('span');span.textContent=desc;action.append(span);
  }
  action.dataset.mode=mode;
  canvas.dataset.run=JSON.stringify({mode,level:level+1,x:+x.toFixed(2),y:+y.toFixed(2),phase,land,charged,count,errors,reason,broken:[...broken]});
}
init(0);mode='title';
app.on('update',dt=>{
  let remaining=Math.min(dt,.06);
  while(remaining>0){const part=Math.min(1/120,remaining);step(part);remaining-=part;}
  draw();
});
app.start();
