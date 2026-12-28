import {maps} from './levels.js';
import {start,step} from './physics.js';
import {render} from './render.js';
const el=id=>document.getElementById(id),ctx=document.querySelector('canvas').getContext('2d');
const keys=new Set(),held=new Map();
let s=start(maps[0]),mode='ready',jump=false,clock=0,previous=0,audio=null,sound=false;
function reset(id=0,lives=3){
  s=start(maps[id],lives);mode='ready';keys.clear();held.clear();
  jump=false;clock=0;el('pause').textContent='暂停';el('go').hidden=true;render(ctx,s,mode);
}
function pause(){
  if(mode==='ready'||s.state!=='play')return;
  mode=mode==='pause'?'play':'pause';el('pause').textContent=mode==='pause'?'继续':'暂停';
  keys.clear();held.clear();jump=false;render(ctx,s,mode);
}
function next(){if(s.state==='won'&&s.map.id<3)reset(s.map.id,s.lives);}
function beep() {
  if(!sound||!['jump','seal','lose','won'].includes(s.event))return;
  const w=audio.createOscillator(),g=audio.createGain();
  w.type='triangle';w.frequency.value={jump:320,seal:760,lose:145,won:940}[s.event];
  g.gain.value=.045;g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.16);
  w.connect(g).connect(audio.destination);w.start();w.stop(audio.currentTime+.17);
}
function press(code){
  if(code==='KeyR')return reset();if(code==='Enter')return next();if(code==='KeyP')return pause();
  if(mode==='pause'||s.state!=='play')return;
  mode='play';keys.add(code);if(code==='Space')jump=true;
}
function tick(){
  if(mode!=='play'||s.state!=='play')return;
  step(s,{left:keys.has('ArrowLeft'),right:keys.has('ArrowRight'),down:keys.has('KeyS'),jump});jump=false;
  beep();if(s.state==='won'&&s.map.id<3)el('go').hidden=false;
}
window.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','KeyS','Space','KeyP','Enter','KeyR'].includes(e.code))return;
  if(e.code==='Enter'&&e.target.tagName==='BUTTON'&&e.target===el('go'))return;
  e.preventDefault();if(!e.repeat)press(e.code);
});
window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',()=>{if(mode==='play')pause();});
document.querySelectorAll('[data-key]').forEach(b=>{
  b.onpointerdown=e=>{
    e.preventDefault();b.setPointerCapture(e.pointerId);held.set(e.pointerId,b.dataset.key);
    b.classList.add('active');press(b.dataset.key);
  };
  b.onlostpointercapture=e=>{
    held.delete(e.pointerId);
    if(![...held.values()].includes(b.dataset.key)){keys.delete(b.dataset.key);b.classList.remove('active');}
  };
});
el('go').onclick=next;el('pause').onclick=pause;el('reset').onclick=()=>reset();
el('sound').onclick=()=>{audio??=new AudioContext();audio.resume();sound=!sound;el('sound').textContent=sound?'声效开':'声效关';};
function frame(now){
  if(mode==='play'&&s.state==='play'){
    clock+=Math.min(.25,(now-previous)/1000);
    while(clock>=1/120){tick();clock-=1/120;}
    render(ctx,s,mode);
  }
  previous=now;requestAnimationFrame(frame);
}
reset();
if(new URLSearchParams(location.search).has('step')){
  // Deterministic test clock. Only normal input handlers can move the player.
  window.lab={advance(n){for(let i=0;i<n;i++)tick();render(ctx,s,mode);return this.read();},
    read(){return JSON.parse(JSON.stringify({mode,...s,map:s.map.id}));}};
}else requestAnimationFrame(frame);
