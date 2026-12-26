'use strict';
const get=id=>document.getElementById(id);
const canvas=document.querySelector('canvas');
const app=new pc.Application(canvas,{graphicsDeviceOptions:{antialias:true,preserveDrawingBuffer:true}});
app.setCanvasResolution(pc.RESOLUTION_FIXED,1000,500);
const camera=new pc.Entity('Rescue camera');
camera.addComponent('camera',{projection:pc.PROJECTION_ORTHOGRAPHIC,orthoHeight:5.5,clearColor:new pc.Color(.57,.82,.91)});
camera.setPosition(0,5,18);camera.lookAt(0,0,0);app.root.addChild(camera);
app.scene.ambientLight=new pc.Color(.85,.86,.92);
const sun=new pc.Entity('Winter sun');
sun.addComponent('light',{type:'directional',intensity:1.5});sun.setEulerAngles(42,40,0);app.root.addChild(sun);
function group(name,parent=app.root){
  const node=new pc.Entity(name);parent.addChild(node);return node;
}
const paints=new Map();
function part(parent,kind,color,x,y,z,w,h,d){
  if(!paints.has(color)){
    const mat=new pc.StandardMaterial();
    mat.diffuse=new pc.Color().fromString(color);mat.update();paints.set(color,mat);
  }
  const node=group(kind,parent);
  node.addComponent('render',{type:kind});node.render.material=paints.get(color);
  node.setLocalScale(w,h,d);node.setLocalPosition(x,y,z);return node;
}
const terrain=group('Polar coast');
part(terrain,'box','#247ca5',0,-3.1,0,28,3.2,16);
for(let i=0;i<9;i++){
  const height=2+(i*7)%4;
  part(terrain,'cone',i%2?'#83b7cf':'#699cbf',i*3-12,-.8,-6,5,height*2,4);
  part(terrain,'cone','#e3f6f5',i*3-12,height*.7-.8,-6,1.55,height*.6,1.3);
}
for(let i=0;i<30;i++)part(terrain,'box','#66c9d5',((i*17)%43)/2-10,-1.45,2+(i%4)*1.25,.55+(i%3)*.21,.035,.09);
const distances=[1,1,3,2,1,2,3,1];
const positions=[-8.75];
for(const gap of distances)positions.push(positions.at(-1)+gap*1.25);
const pads=positions.map((x,i)=>{
  const pad=group(`Ice ${i}`);pad.setPosition(x,0,0);
  const width=i===0 || i===8?1.23:1.03;
  part(pad,'box','#4cb4d3',0,-.72,0,width,1.35,1.7);
  part(pad,'box','#e0faff',0,-.09,0,width+.08,.18,1.78);
  part(pad,'box','#83dbea',.1,-.52,.86,.28,.55,.02);
  return pad;
});
part(pads[8],'cylinder','#283955',.38,.92,-.45,.08,1.85,.08);
part(pads[8],'box','#d83644',.77,1.6,-.45,.75,.45,.06);
const chicks=new Map();
for(const index of [1,3,6]){
  const chick=group('Snow petrel',pads[index]);chick.setLocalPosition(.24,0,-.2);
  part(chick,'sphere','#364762',0,.38,0,.61,.77,.55);
  part(chick,'sphere','#fff4dc',0,.36,.16,.45,.57,.38);
  part(chick,'sphere','#172b39',-.1,.53,.34,.09,.1,.09);
  part(chick,'box','#efa638',-.25,.41,.3,.23,.1,.13);chicks.set(index,chick);
}
const rescuer=group('Rescuer');
part(rescuer,'capsule','#ec6221',0,.62,0,.64,1.06,.55);
part(rescuer,'sphere','#fe8928',0,1.23,0,.81,.81,.72);
part(rescuer,'sphere','#263c55',.08,1.22,.2,.65,.49,.47);
part(rescuer,'box','#a9f6ed',.12,1.29,.43,.34,.065,.04);
for(const x of [-.19,.19])part(rescuer,'box','#1f3654',x,.12,0,.26,.24,.44);
let spot,remaining,flight,finished,count;
function ui(message){
  get('progress').textContent=`冰台 ${spot+1} / 9`;
  get('saved').textContent=`已救 ${count} / 3`;
  get('gap').textContent=spot<8?`下一段 ${distances[spot]} 格`:'抵达红旗';
  get('route').innerHTML='航道 '+distances.map((n,i)=>i===spot?`<b>[${n}]</b>`:i<spot?`<span>${n}</span>`:n).join(' · ');
  if(message)document.querySelector('output').textContent=message;
  for(const button of document.querySelectorAll('nav button'))button.disabled=finished || !!flight;
  get('clock').textContent=finished?'已结束':flight?'跳跃中':spot===0?'安全起点':`沉没前 ${remaining.toFixed(1)} 秒`;
}
function reset(){
  spot=0;remaining=6;flight=null;finished=false;count=0;
  for(const chick of chicks.values())chick.enabled=true;
  pads.forEach((pad,i)=>pad.setPosition(positions[i],0,0));
  rescuer.setPosition(positions[0],0,0);rescuer.setEulerAngles(0,0,0);
  ui('前方第一块浮冰有幼鸟。短跳过去，别忘了救援。');
}
function finish(message){finished=true;flight=null;ui(message);}
function jump(length){
  if(finished || flight)return;
  flight={start:positions[spot],height:rescuer.getPosition().y,length,elapsed:0};
  ui('向前跃起。');
}
function rescue(){
  if(finished || flight)return;
  const bird=chicks.get(spot);
  if(!bird?.enabled)return ui('这块冰上没有待救的幼鸟。');
  bird.enabled=false;count++;ui(`救起第 ${count} 只幼鸟，快离开这块冰！`);
}
function tick(delta){
  if(finished)return;
  if(flight){
    flight.elapsed+=delta;
    const t=Math.min(1,flight.elapsed/.55);
    const x=flight.start+1.25*flight.length*t;
    rescuer.setPosition(x,flight.height*(1-t)+7*t*(1-t),0);
    rescuer.setEulerAngles(0,0,-16*Math.sin(Math.PI*t));
    if(t===1){
      const next=positions.indexOf(x);
      if(next<0){rescuer.setPosition(x,-1.65,0);return finish('跳入冰海，救援失败。');}
      spot=next;remaining=6;flight=null;
      if(spot===8)return finish(count===3?'救援成功！三只幼鸟已安全送达。':`救援失败，还漏了 ${3-count} 只幼鸟。`);
      ui(chicks.get(spot)?.enabled?'身旁有幼鸟，按空格救援。':'注意冰面，选择下一跳。');
    }
  }else if(spot>0){
    remaining=Math.max(0,remaining-delta);
    const height=-1.55*(1-remaining/6)**3;
    pads[spot].setPosition(positions[spot],height,0);
    rescuer.setPosition(positions[spot],height,0);
    get('clock').textContent=`沉没前 ${remaining.toFixed(1)} 秒`;
    if(remaining===0)return finish('浮冰沉没，救援失败。');
  }
}
for(const button of document.querySelectorAll('[data-jump]'))button.onclick=()=>jump(Number(button.dataset.jump));
get('save').onclick=rescue;get('reset').onclick=reset;
window.addEventListener('keydown',e=>{
  if(e.repeat || e.metaKey || e.ctrlKey || e.altKey)return;
  if(['1','2','3'].includes(e.key))jump(Number(e.key));
  if(e.code==='Space'){e.preventDefault();rescue();}
});
reset();app.on('update',tick);app.start();
