'use strict';
const race=Race.fresh();
const element=id=>document.getElementById(id);
const controls=['start','jump','longjump','dive','boost','retry','restart'];
const keys={ArrowUp:'longjump',ShiftLeft:'longjump',ShiftRight:'longjump',ArrowDown:'dive',KeyE:'boost',KeyR:'retry',KeyN:'restart'};
function refresh() {
  const values={leg:race.leg+1,clock:(race.time/1000).toFixed(2),checkpoint:Math.floor(race.cleared/2),
    stamina:Math.floor(race.stamina),energy:Math.floor(race.energy),status:race.message,
    times:race.legs.map((ms,i)=>`第 ${i+1} 段 ${(ms/1000).toFixed(2)} 秒`).join('　')};
  for(const [id,value] of Object.entries(values)) {
    if(element(id).textContent!==String(value)) element(id).textContent=value;
  }
  element('stage').dataset.phase=race.phase;
  element('start').disabled=race.phase!=='ready';
  element('retry').disabled=race.phase!=='lost';
  for(const id of ['jump','dive','longjump','boost']) element(id).disabled=race.phase!=='run';
  element('boost').disabled ||= race.rushing>0 || race.energy<45;
}
function press(key) {
  if(element('rubric').hidden) Race.action(race,key);
  refresh();
}
for(const id of controls) element(id).onclick=()=>press(id);
element('guide').onclick=()=>{element('rubric').hidden=false;element('closeguide').focus()};
element('closeguide').onclick=()=>{element('rubric').hidden=true;element('guide').focus()};
window.addEventListener('keydown',event=>{
  if(event.code==='Escape') return element('closeguide').click();
  if(!element('rubric').hidden || event.repeat) return;
  const key=event.code==='Space'?(race.phase==='ready'?'start':'jump'):keys[event.code];
  if(key){event.preventDefault();press(key)}
});
window.chaseState=()=>structuredClone({...race,cue:Race.cue(race)});
function create() {
  const bg=this.add.graphics();
  bg.fillStyle(0x152942).fillRect(0,0,960,480);
  bg.fillStyle(0xe9d79e).fillCircle(777,133,56);
  for(let i=0;i<36;i++) {
    const y=160+(i*127)%130;
    bg.fillStyle(0x1c485b).fillRect(i*29,y,28,390-y);
    for(let j=0;j<3;j++) bg.fillStyle(0x79bcad,.5).fillRect(i*29+4,y+j*22+9,14,4);
  }
  bg.fillStyle(0x215e71).fillRect(0,301,960,179);
  for(let i=0;i<90;i++) bg.fillStyle(0x93d7ca,.35).fillRect(i*97%960,307+i*43%164,27,2);
  this.track=this.add.graphics();
  const text=(x,y,size)=>this.add.text(x,y,'',{fontFamily:'sans-serif',fontSize:size+'px',fontStyle:'bold',color:'#f2f8e9'});
  this.cue=text(28,22,37);
  this.hud=text(28,81,24);
  this.end=text(480,220,44).setOrigin(.5);
  this.bank=0;
  refresh();
}
function update(now,delta) {
  if(element('rubric').hidden && race.phase==='run') {
    this.bank+=Math.min(delta,100);
    while(this.bank>=10){Race.tick(race,10);this.bank-=10;}
    refresh();
  }
  const s=race,g=this.track.clear(),next=Race.cue(s);
  this.cue.setText(next?`${next.label}   ${(Math.max(0,next.ms)/1000).toFixed(2)} s`:'冲线').setColor(next && next.ms<=430?'#ffd156':'#e7fff2');
  this.hud.setText(`赛段 ${s.leg+1}/3    越障 ${s.cleared}/6    领先潮水 ${Math.ceil(s.gap)} m`);
  g.fillStyle(0x132835).fillRect(0,380,960,50);
  g.fillStyle(0xaad3b9).fillRect(0,380,960,6);
  for(let x=-(s.progress*1.5%90);x<960;x+=90) g.fillStyle(0x5b8994).fillRect(x,405,47,5);
  for(const [i,key] of Race.routes[s.leg].entries()) {
    const x=190+(Race.position(i)-s.progress)*1.5;
    if(x< -60 || x>1020)continue;
    if(key==='jump') {
      g.fillStyle(0xffc24f).fillRect(x-11,321,22,59).fillRect(x-25,312,50,12);
      g.fillStyle(0x233347).fillTriangle(x-8,349,x,333,x+8,349);
    } else if(key==='dive') {
      g.fillStyle(0xf27364).fillRect(x-31,234,62,105);
      g.fillStyle(0x452836).fillTriangle(x-12,311,x+12,311,x,328);
    } else {
      g.fillStyle(0x28afea).fillRect(x-54,380,108,50);
      for(let k=-42;k<55;k+=21)g.fillStyle(0x8ae9fc).fillCircle(x+k,381,11);
    }
  }
  const wave=Math.max(6,190-s.gap*1.5);
  g.fillStyle(0x4eaac3).fillRect(0,274,wave,106);
  for(let i=0;i<4;i++)g.fillStyle(0x84e1d7).fillCircle(wave-12,280+i*27,16);
  const angle=s.motion?Math.PI*s.age/Race.duration[s.motion]:0;
  const y=380-(s.motion==='dive'?0:Math.sin(angle)*(s.motion==='jump'?98:126));
  const crouch=s.motion==='dive',height=crouch?22:54;
  const stride=s.motion?10:Math.sin(s.progress*.093)*18;
  g.lineStyle(10,0x132541).lineBetween(190,y-height*.5,190+stride,y-4).lineBetween(190,y-height*.5,190-stride,y-4);
  g.fillStyle(0xff924b).fillRoundedRect(174,y-height,32,height*.66,7);
  g.fillStyle(0xffebbd).fillCircle(196,y-height-6,13);
  g.fillStyle(0x16354b).fillRect(194,y-height-10,17,6);
  g.fillStyle(0xffc34c).fillTriangle(182,y-height,139,y-height-8,180,y-height+10);
  if(s.rushing)for(let i=0;i<3;i++)g.fillStyle(0xffcd77).fillRect(83+i*13,y-44+i*13,52,3);
  g.fillStyle(0x152942).fillRect(24,451,912,10);
  g.fillStyle(0xfac76a).fillRect(24,451,912*Math.min(1,s.progress/Race.length),10);
  const end=s.phase==='won'||s.phase==='lost';
  if(end) g.fillStyle(0x0f2034,.94).fillRoundedRect(130,162,700,114,15);
  this.end.setText(s.phase==='won'?`冲线成功  ${(s.time/1000).toFixed(2)} 秒`:s.phase==='lost'?'挑战失败  ·  重跑本段':'');
}
new Phaser.Game({type:Phaser.CANVAS,width:960,height:480,parent:'stage',audio:{noAudio:true},scene:{create,update}});
