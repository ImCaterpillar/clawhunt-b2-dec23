import assert from 'node:assert/strict';
import {fresh,point,build,start,tick} from '../src/rules.mjs';
assert.deepEqual(point(1396),[900,108]);assert.equal(point(1397),null);
function defend(s){
  assert.ok(start(s));assert.equal(start(s),false);assert.equal(build(s,0,'thorn'),false);
  while(s.phase==='run'){tick(s);assert.ok(s.time<1200);}
  return [s.wave,s.kills,s.hp,s.cash,s.time];
}
const idle=fresh();defend(idle);assert.equal(idle.phase,'lost');assert.equal(idle.leaks,4);
assert.equal(start(idle),false);assert.equal(build(idle,1,'thorn'),false);
const trade=fresh();assert.equal(build(trade,0,'sell'),false);assert.equal(build(trade,0,'upgrade'),false);
assert.ok(build(trade,0,'thorn'));assert.ok(build(trade,0,'upgrade'));assert.equal(build(trade,0,'upgrade'),false);
assert.ok(build(trade,0,'sell'));assert.equal(trade.cash,55);assert.equal(build(trade,0,'sell'),false);
assert.ok(build(trade,1,'fruit'));assert.equal(trade.cash,0);assert.equal(build(trade,3,'mist'),false);
const s=fresh();const rows=[];
for(const orders of [[[1,'mist'],[3,'thorn']],[[3,'upgrade']],[[1,'upgrade']],[[4,'fruit']]]){
  for(const [i,k] of orders){assert.ok(build(s,i,k));assert.equal(build(s,i,k),false);}
  rows.push(defend(s));
}
assert.equal(s.phase,'won');assert.equal(s.kills,34);assert.equal(s.hp,4);assert.equal(s.cash,57);
assert.equal(start(s),false);assert.equal(build(s,3,'sell'),false);
const frozen=JSON.stringify(s);tick(s);assert.equal(JSON.stringify(s),frozen);
const weak=fresh();build(weak,1,'mist');build(weak,3,'thorn');while(weak.phase==='plan')defend(weak);
assert.equal(weak.phase,'lost');
const area=fresh();build(area,0,'fruit');start(area);area.spawn=2;area.time=1;
area.enemies=[{d:140,hp:28,kind:'g',cold:0},{d:102,hp:28,kind:'g',cold:0},{d:20,hp:28,kind:'g',cold:0}];tick(area);
assert.deepEqual(area.enemies.map(e=>e.hp),[10,10,28]);
const slow=fresh();build(slow,0,'mist');start(slow);slow.time=1;slow.spawn=1;slow.enemies=[{d:142,hp:28,kind:'g',cold:0}];
tick(slow);assert.equal(slow.enemies[0].cold,15);tick(slow);assert.equal(slow.enemies[0].d,148);
console.log(JSON.stringify({waveKillsHpGoldTicks:rows,idleLoss:idle.wave,noUpgradeLoss:weak.wave,splash:[10,10,28],slowStep:2,afterSale:55},null,2));
