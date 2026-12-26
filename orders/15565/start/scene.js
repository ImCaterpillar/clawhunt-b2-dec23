const screenCanvas = document.querySelector('canvas');
const engine = new pc.Application(screenCanvas);
const view = new pc.Entity();
view.addComponent('camera', {clearColor:new pc.Color(.29,.52,.68)});
view.setPosition(0,3,9);
view.lookAt(0,0,0);
engine.root.addChild(view);
function solid(y,w,h,d,tint){
  const model=new pc.Entity();
  model.addComponent('render',{type:'box'});
  model.setLocalScale(w,h,d);
  model.setPosition(0,y,0);
  const skin=new pc.StandardMaterial();
  skin.emissive=new pc.Color(...tint);
  skin.update();
  model.render.material=skin;
  engine.root.addChild(model);
  return model;
}
solid(-.35,9,.6,2,[.08,.16,.25]);
const player=solid(.45,.8,1,.7,[1,.54,.09]);
let direction=0;
onkeydown=e=>direction=e.code==='ArrowLeft'?-1:e.code==='ArrowRight'?1:0;
onkeyup=onpointerup=onpointercancel=()=>direction=0;
screenCanvas.onpointerdown=e=>direction=e.offsetX<screenCanvas.clientWidth/2?-1:1;
engine.on('update',dt=>player.setPosition(pc.math.clamp(player.getPosition().x+dt*direction*4,-4,4),.45,0));
engine.start();
