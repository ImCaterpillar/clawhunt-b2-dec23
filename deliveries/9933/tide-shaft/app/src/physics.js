import { dt, deck, draft, floatTick, tide } from './tide.js';

export const gravity=2000, jump=-760, spring=-980;
export const grace = seconds => seconds <= .10;
export const queued = seconds => seconds <= .12;
export const impulse = (p,v) => p.kind === 'spring' ? spring : jump + .8*v;
export const air = (o, wet, span) => Math.max(0,Math.min(100, o + (wet ? -20 : 40)*span));

export function start(map, lives=3) {
  const s = {map, lives, tick:0, state:'play', x:0, y:0, vx:0, vy:0,
    offset:{}, rate:{}, seals:[], checkpoint:0, lastJump:0, event:'', msg:'', until:0};
  for(const p of map.pads) if(p.kind==='float') s.offset[p.id]=draft(0);
  respawn(s);
  return s;
}
function respawn(s) {
  const p=s.map.pads[s.checkpoint];
  Object.assign(s, {on:p.id, x:p.x+p.w/2, y:p.y, vx:0,vy:0, oxygen:100,
      departed:-1000, buffered:-1000, ignore:-1, untilDrop:0, wet:false});
}
function notice(s,msg) {s.msg=msg;s.until=s.tick+175;}
function lose(s,reason) {
  s.event='lose';
  if(--s.lives===0 || reason==='时间耗尽') {
    s.state='lost'; s.msg=reason; return;
  }
  respawn(s);
  notice(s,reason+' · 已返回存档点');
}
function leap(s) {
  const p=s.map.pads[s.on] || {};
  s.vy=impulse(p,s.rate[p.id]||0);
  s.lastJump=s.vy;
  s.on=null; s.buffered=-1000; s.departed=-1000;
  s.event='jump';
}
export function step(s,k={}) {
  if(s.state!=='play')return;
  const pads=s.map.pads;
  const old=pads.map(p=>deck(p,s));
  s.tick++;s.event='';
  floatTick(s);
  if(s.on!==null) s.y=deck(pads[s.on],s);
  if(k.jump && k.down && pads[s.on]?.kind==='thin') {
    s.ignore=s.on; s.untilDrop=s.tick+30; s.on=null;
    s.departed=-1000; s.buffered=-1000; s.vy=80; s.event='drop';
  } else if(k.jump) s.buffered=s.tick;
  if (queued((s.tick-s.buffered)*dt) && (s.on!==null || grace((s.tick-s.departed)*dt))) leap(s);
  s.vx=320*((k.right?1:0)-(k.left?1:0));
  const x0=s.x;
  s.x=Math.min(1268, Math.max(12,s.x+s.vx*dt));
  const above = p=>s.x+10>p.x && s.x-10<p.x+p.w;
  if (s.on!==null && !above(pads[s.on])) {
    s.on=null; s.departed=s.tick; s.vy=0;
  }
  if (s.on===null) {
    const prev=s.y;
    s.y += s.vy*dt + .5*gravity*dt*dt;
    s.vy += gravity*dt;
    let hit=null,first=2;
    for(const p of pads) {
      if (p.id===s.ignore && s.tick<s.untilDrop)continue;
      const gap=old[p.id]-prev, now=s.y-deck(p,s);
      if(gap<-.00001 || now<0 || gap+now<=0)continue;
      const f=gap/(gap+now), cross=x0+(s.x-x0)*f;
      if(f<first && above(p) && cross+10>p.x && cross-10<p.x+p.w){first=f;hit=p;}
    }
    if(hit) {
      s.on=hit.id; s.y=deck(hit,s); s.vy=0; s.event='land';
      if(hit.check && hit.id>s.checkpoint){
        s.checkpoint=hit.id;notice(s,'已点亮存档灯 '+(hit.id===2?'Ⅰ':'Ⅱ'));
      }
      if (queued((s.tick-s.buffered)*dt)) leap(s);
    }
  }
  s.wet=s.y-28>tide(s.tick*dt,s.map);
  s.oxygen=air(s.oxygen,s.wet,dt);
  if(s.oxygen<1e-8)return lose(s,'氧气耗尽');
  if(s.y>760)return lose(s,'坠入井底');
  for(const p of pads) if(p.seal && !s.seals.includes(p.id) &&
    Math.abs(s.x-p.x-p.w/2)<28 && Math.abs(s.y-deck(p,s)+15)<=35){
    s.seals.push(p.id);s.event='seal';
    notice(s, s.seals.length===3 ? '印章集齐 · 旗门已开' : '矿灯印章  '+s.seals.length+' / 3');
  }
  if(s.on===7 && s.x>=1200) {
    if(s.seals.length===3){ s.state='won'; s.event='won'; return; }
    notice(s,'还差 '+(3-s.seals.length)+' 枚矿灯印章');
  }
  if(s.tick>=21600)lose(s,'时间耗尽');
}
