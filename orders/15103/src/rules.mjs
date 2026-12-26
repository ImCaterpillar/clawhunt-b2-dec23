export const road=[[0,108],[250,108],[250,356],[558,356],[558,108],[900,108]];
export const sites=[[142,210],[351,184],[415,444],[457,265],[662,222],[776,208]];
export const waves=['gggggg','rgrrgrgr','hgrhgrrh','hhrrhhhrrhhh'];
export const units={g:{hp:28,speed:4},r:{hp:21,speed:7},h:{hp:116,speed:3}};
export const types={thorn:{name:'荆棘',price:40,damage:10,range:163,interval:11},mist:{name:'霜雾',price:35,damage:3,range:156,interval:6},fruit:{name:'果炮',price:55,damage:18,range:177,interval:18}};
export function point(d){
  for(let i=1;i<road.length;i++){
    const [x,y]=road[i-1],[u,v]=road[i],len=Math.abs(x-u)+Math.abs(y-v);
    if(d<=len)return [x+(u-x)*d/len,y+(v-y)*d/len];
    d-=len;
  }
  return null;
}
export function fresh(){return {hp:4,cash:85,kills:0,wave:0,phase:'plan',towers:Array(6).fill(null),enemies:[],time:0,spawn:0,shots:[],leaks:0};}
export function build(s,i,kind){
  if(s.phase!=='plan'||!Number.isInteger(i)||i<0||i>=6)return false;
  const old=s.towers[i];
  if(kind==='upgrade'){
    if(!old||old.up||s.cash<35)return false;
    s.cash-=35;old.up=true;return true;
  }
  if(kind==='sell'){
    if(!old)return false;
    s.cash+=Math.floor((types[old.kind].price+(old.up?35:0))*.6);s.towers[i]=null;return true;
  }
  if(old||!Object.hasOwn(types,kind)||s.cash<types[kind].price)return false;
  s.cash-=types[kind].price;s.towers[i]={kind,up:false,wait:0};return true;
}
export function start(s){
  if(s.phase!=='plan')return false;
  s.wave++;s.phase='run';s.time=s.spawn=0;s.shots=[];
  for(const tower of s.towers)if(tower)tower.wait=0;
  return true;
}
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export function tick(s){
  if(s.phase!=='run')return;
  const line=waves[s.wave-1];s.shots=[];
  if(s.spawn<line.length&&s.time%18===0){
    const kind=line[s.spawn++];s.enemies.push({kind,hp:units[kind].hp,d:0,cold:0});
  }
  s.time++;
  for(const bug of s.enemies){
    bug.d+=units[bug.kind].speed*(bug.cold>0?.5:1);
    if(bug.cold>0)bug.cold--;
    if(!point(bug.d)){
      s.hp--;s.leaks++;
      if(s.hp===0){s.phase='lost';s.enemies=[];return;}
    }
  }
  s.enemies=s.enemies.filter(e=>point(e.d)).sort((a,b)=>b.d-a.d);
  s.towers.forEach((tower,i)=>{
    if(!tower||--tower.wait>0)return;
    const spec=types[tower.kind];
    const target=s.enemies.find(e=>e.hp>0&&distance(sites[i],point(e.d))<=spec.range);
    if(!target)return;
    tower.wait=spec.interval;
    s.shots.push([sites[i],point(target.d),tower.kind]);
    for(const e of s.enemies){
      if(e!==target&&(tower.kind!=='fruit'||distance(point(e.d),point(target.d))>86))continue;
      if(tower.kind==='mist')e.cold=15;
      e.hp-=spec.damage*(tower.up?2:1);
    }
  });
  s.enemies=s.enemies.filter(e=>{
    if(e.hp>0)return true;
    s.cash+=4;s.kills++;return false;
  });
  if(s.spawn===line.length&&!s.enemies.length){
    s.phase=s.wave===waves.length?'won':'plan';
    if(s.phase==='plan')s.cash+=12;
  }
}
