const surface=document.querySelector('canvas');
const renderer=new THREE.WebGLRenderer({canvas:surface,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(2,window.devicePixelRatio));
const world=new THREE.Scene();
world.background=new THREE.Color(0x20294b);
const eye=new THREE.OrthographicCamera(-6,6,8,-8,.1,150);
world.add(new THREE.HemisphereLight(0xfffaff,0x9e8cdb,2.05));
const sun=new THREE.DirectionalLight(0xffedcb,2.4);
sun.position.set(-5,9,5);world.add(sun);
const course=['.o.','ooo','ko.','.xo','baa','o.a','ox.','bbo','.ok','ax.','aao','.oo','.g.'];
const heightAt=row=>[0,.45,.9,.35,1.05,.5,1.2,.65,1.2,.7,1.3,.6,1][row];
const palette={o:0x75d9b7,k:0x77dabb,x:0xb486ff,b:0x49a2ff,a:0xff9345,g:0xffda67};
const decks=[];
function piece(parent,geometry,color,x,y,z) {
  const object=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color,roughness:.73}));
  object.position.set(x,y,z);parent.add(object);return object;
}
function box(parent,w,h,d,color,x,y,z){return piece(parent,new THREE.BoxGeometry(w,h,d),color,x,y,z);}
for(let row=0;row<course.length;row++) {
  for(let lane=0;lane<3;lane++) {
    const type=course[row][lane];
    if(type==='.') continue;
    const island=new THREE.Group();world.add(island);
    island.position.set((lane-1)*3,heightAt(row),-row*3.1);
    const deck=box(island,2.34,.35,2.05,palette[type],0,-.175,0);
    const rock=piece(island,new THREE.ConeGeometry(1.27,1.55,5),0x575d85,0,-1,0);
    rock.rotation.z=Math.PI;
    const frame=new THREE.LineSegments(new THREE.EdgesGeometry(deck.geometry),new THREE.LineBasicMaterial({color:palette[type]}));
    frame.position.copy(deck.position);island.add(frame);
    let ring;
    if(type==='k'||type==='g') {
      ring=piece(island,new THREE.TorusGeometry(type==='g'?1:.55,.13,10,32),0xffc22b,0,type==='g'?1.1:.8,0);
      ring.material.emissive.setHex(0x8a4c00);
    }
    if(type==='x') {
      for(const angle of [-.785,.785]) box(island,1.45,.1,.25,0xfff0fb,0,.05,0).rotation.y=angle;
    }
    decks.push({row,lane,type,island,deck,rock,frame,ring});
  }
}
const jumper=new THREE.Group();world.add(jumper);
box(jumper,.92,.82,.78,0xfff4dd,0,.64,0);
box(jumper,.74,.39,.1,0x2b3958,0,.66,.4);
for(const sign of [-1,1]) {
  box(jumper,.13,.17,.08,0x78ffe7,sign*.19,.68,.46);
  box(jumper,.26,.23,.55,0xf07a52,sign*.25,.13,0);
}
box(jumper,.28,.19,.25,0xff9651,0,1.14,0);
const cursor=piece(world,new THREE.RingGeometry(.71,.85,32),0xffffff,0,.04,0);
cursor.material=new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide});cursor.rotation.x=-Math.PI/2;
const specks=[];
for(let i=0;i<380;i++) specks.push((i*79%47)-23,-3-(i%9),8-(i*59%57));
const stars=new THREE.BufferGeometry();stars.setAttribute('position',new THREE.Float32BufferAttribute(specks,3));
world.add(new THREE.Points(stars,new THREE.PointsMaterial({size:.075,color:0x9fbbff})));
function solid(type,color){return type!=='.'&&(!['b','a'].includes(type)||type===color);}
function sceneAt(row,lane,target,phase,top,elapsed,fall=0) {
  const next=Math.min(12,row+1);
  const progress=elapsed;
  jumper.position.set(3*(lane-1+(target-lane)*progress),heightAt(row)*(1-progress)+heightAt(next)*progress+Math.sin(progress*Math.PI)*2.05-fall,-3.1*(row+progress));
  jumper.rotation.z=Math.sin(progress*Math.PI)*(lane-target)*.2;
  cursor.position.set((target-1)*3,heightAt(next)+.1,-next*3.1);
  cursor.visible=row<12;
  for(const part of decks) {
    part.island.visible=part.row>=row-1;
    part.deck.visible=part.rock.visible=solid(part.type,phase);
    part.frame.visible=!part.deck.visible;
    if(part.ring) part.ring.rotation.x=top ? -Math.PI/2 : -.28;
    if(part.ring&&part.type==='k') part.ring.visible=part.row>row;
  }
  const width=surface.clientWidth,height=surface.clientHeight;
  if(surface.width!==Math.floor(width*renderer.getPixelRatio())||surface.height!==Math.floor(height*renderer.getPixelRatio())) renderer.setSize(width,height,false);
  const half=Math.max(5.5,6.8*width/height);
  eye.left=-half;eye.right=half;eye.top=half*height/width;eye.bottom=-eye.top;
  const focus=jumper.position.z-Math.min(4.1,Math.max(0,12-row-progress)*1.1);
  eye.position.set(top?0:3,top?28:16,focus+(top ? .001 : 14));
  eye.lookAt(0,0,focus);eye.updateProjectionMatrix();renderer.render(world,eye);
}
