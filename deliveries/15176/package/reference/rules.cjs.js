'use strict';
const Race = (() => {
  const length = 1920;
  const routes = [
    ['jump','dive','longjump','jump','dive','longjump'],
    ['dive','jump','longjump','dive','longjump','jump'],
    ['longjump','dive','jump','longjump','jump','dive']
  ];
  const names = {jump:'跳栏',dive:'俯冲',longjump:'跃水'};
  const duration = {jump:600,dive:640,longjump:800};
  function fresh() {
    return {phase:'ready',leg:0,legs:[],time:0,progress:0,segment:0,cleared:0,
      motion:'',age:0,stamina:100,energy:100,rushing:0,gap:120,
      message:'黄栏跳，红梁俯冲，蓝水长跃。提示变黄时按键。'};
  }
  function resetLeg(s) {
    const legs = s.legs;
    Object.assign(s,fresh(),{phase:'run',leg:legs.length,legs,time:legs.reduce((sum,n)=>sum+n,0),message:'看准倒计时，后两段记得加速。'});
  }
  function action(s,key) {
    if (key==='restart') {Object.assign(s,fresh());return true;}
    if ((key==='start' && s.phase==='ready') || (key==='retry' && s.phase==='lost')) {
      resetLeg(s);
      return true;
    }
    if (s.phase!=='run') return false;
    if (key==='boost') {
      if (s.rushing || s.energy<45) return false;
      s.energy-=45;
      s.rushing=2100;
      return true;
    }
    if (!duration[key] || s.motion) return false;
    if (key!=='dive') {
      if (s.stamina<25) return false;
      s.stamina-=25;
    }
    s.motion=key;
    s.age=0;
    return true;
  }
  function speed(s) {return 188+s.leg*16+(s.rushing?64:0);}
  function position(index) {return 240+index*300;}
  function cue(s) {
    const key=routes[s.leg]?.[s.cleared];
    if (!key) return null;
    const distance=position(s.cleared)-s.progress;
    const ms=distance*1000/speed(s);
    return {key,ms,label:names[key]};
  }
  function lose(s,reason) {
    s.phase='lost';
    s.message=reason+'。按 R 重跑本段。';
  }
  function tick(s,ms) {
    if (s.phase!=='run') return;
    const step=Math.min(20,Math.max(0,ms));
    const pace=speed(s);
    s.time+=step;
    s.segment+=step;
    s.progress+=pace*step/1000;
    s.gap+=(pace-[194,223,244][s.leg])*step/1000;
    s.rushing=Math.max(0,s.rushing-step);
    s.energy=Math.min(100,s.energy+step*.003);
    s.stamina=Math.min(100,s.stamina+step*.008);
    if (s.motion) {
      s.age+=step;
      if (s.age>=duration[s.motion]) s.motion='';
    }
    if (s.gap<=0) return lose(s,'潮水追上了你，试试提早加速');
    const next=cue(s);
    if (next && next.ms<=0) {
      if (s.motion!==next.key || s.age<90 || s.age>duration[next.key]-60) return lose(s,'错过第 '+(s.cleared+1)+' 道障碍，需'+next.label);
      s.cleared++;
    }
    if (s.progress>=length) {
      s.legs.push(s.segment);
      if (s.legs.length===3) {
        s.phase='won';
        s.message='完成全部 18 道障碍！按 N 挑战更快成绩。';
      } else resetLeg(s);
    }
  }
  return {fresh,action,tick,position,cue,names,routes,duration,length};
})();
if (typeof module!=='undefined') module.exports=Race;
