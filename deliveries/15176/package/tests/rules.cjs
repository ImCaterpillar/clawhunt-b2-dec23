const assert=require('node:assert/strict');
const R=require('../reference/rules.cjs.js');
const s=R.fresh();
assert.equal(R.action(s,'jump'),false);
R.action(s,'start');
while(s.phase==='run')R.tick(s,10);
assert.equal(s.phase,'lost');
const stopped=structuredClone(s);
R.tick(s,20);
assert.deepEqual(s,stopped);
assert.equal(R.action(s,'retry'),true);
assert.equal(R.action(s,'boost'),true);
assert.equal(s.energy,55);
assert.equal(R.action(s,'boost'),false);
assert.equal(R.action(s,'jump'),true);
assert.equal(s.stamina,75);
assert.equal(R.action(s,'dive'),false);
function raceLeg(run,boost){
  const leg=run.leg;
  if(boost) assert.equal(R.action(run,'boost'),true);
  for(let i=0;i<1400 && run.phase==='run' && run.leg===leg;i++){
    const cue=R.cue(run);
    if(cue && cue.ms<=330 && !run.motion) assert.equal(R.action(run,cue.key),true);
    R.tick(run,10);
  }
}
R.action(s,'restart');R.action(s,'start');
raceLeg(s,true);
assert.equal(s.leg,1);
const first=s.legs[0];
raceLeg(s,false);
assert.equal(s.phase,'lost');
assert.match(s.message,/潮水/);
R.action(s,'retry');
assert.equal(s.time,first);
assert.equal(s.leg,1);
raceLeg(s,true);raceLeg(s,true);
assert.equal(s.phase,'won');
assert.equal(s.cleared,6);
assert.equal(s.legs.length,3);
assert.equal(s.time,s.legs.reduce((sum,t)=>sum+t,0));
assert.equal(R.action(s,'retry'),false);
const splits=[...s.legs];
assert.deepEqual(splits,[9500,8760,8120]);
assert.equal(s.time,26380);
R.action(s,'restart');assert.deepEqual(s,R.fresh());
console.log('PASS idle loss, freeze, retry, energy, stamina, action lock, tide loss, split recovery, 18 obstacles, finish, reset',splits);
