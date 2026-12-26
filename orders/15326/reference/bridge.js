(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const ctx = $('canvas').getContext('2d');
  const seed = new URLSearchParams(location.search).get('seed') || '15326';
  const variant = [...seed].reduce((n,ch) => (n * 31 + ch.codePointAt(0)) % 3, 0);
  const spans = [[114,150,114,150,114],[150,114,114,114,150],[114,114,150,114,150]];
  const pads = [];
  let x = 79;
  for (let row=0; row<3; row++) {
    const direction = row===1 ? -1 : 1;
    for (let column=0; column<6; column++) {
      if (column) x += direction * spans[(row+variant)%3][column-1];
      pads.push({x,y:456-row*149,direction,star:column===1,moving:column===2,
        broken:column===3,laser:column===2 || column===4});
    }
  }
  const limit=26;
  const position = (i,t) => pads[i].x + (pads[i].moving ? [18,0,0,-18][(t+variant+i)%4] : 0);
  const live = (i,t) => pads[i].laser && (t+variant+i)%4===0;
  let state, animation;
  function start(lives=3, message='从左下出发，观察第一座台面的距离。') {
    cancelAnimationFrame(animation);
    state={seed,variant,lives,index:0,turn:0,cores:[],won:false,failed:!lives,busy:false,message};
    draw();
  }
  function lose(reason) {
    const left = state.lives - 1;
    start(left,left ? `${reason}  ·  本次星核清空，从起点重试。` : `${reason}  ·  挑战失败，按 R 重开。`);
  }
  function command(action) {
    if (state.busy || state.won || state.failed) return;
    const i=state.index, pad=pads[i], t=state.turn+1;
    if (action==='wait' || action==='take') {
      if (pad.broken) return lose('裂台坍塌');
      if (live(i,t)) return lose('脚下电闸启动');
      if (t>=limit) return lose('能量耗尽');
      state.turn=t;
      if (action==='take' && pad.star && !state.cores.includes(i)) {
        state.cores.push(i);
        state.message=`星核入舱 · ${state.cores.length} / 3`;
      } else state.message=action==='wait'?'过了一拍，重新观察落点。':'此处没有可取的星核。';
      draw();
      return;
    }
    const up=action==='up';
    const fromX=position(i,t-1), fromY=pad.y;
    const endX=fromX+(up?0:pad.direction*(action==='short'?114:150));
    const endY=fromY-(up?149:0);
    const target=i+1;
    const aligned=endY===pads[target].y && Math.abs(endX-position(target,t))<=12;
    state.busy=true;
    const begin=performance.now();
    function fly(now) {
      const f=Math.min(1,Math.max(0,(now-begin)/320));
      const height=up?105:72;
      draw({x:fromX+(endX-fromX)*f,y:fromY+(endY-fromY)*f-4*height*f*(1-f),f});
      if (f<1) { animation=requestAnimationFrame(fly); return; }
      if (!aligned) return lose('落点偏离');
      if (live(target,t)) return lose('撞上电闸');
      if (target===17 && state.cores.length!==3) return lose('旗台缺少星核');
      if (t>=limit && target!==17) return lose('能量耗尽');
      state.index=target;
      state.turn=t;
      state.busy=false;
      state.won=target===17;
      state.message=state.won?'星桥接通，三颗星核已送达。':pads[target].star?'已落到星核旁，按 E 收取。':pads[target].broken?'裂台正在崩塌，下一拍必须跳离。':'站稳了，观察下一拍。';
      draw();
    }
    animation=requestAnimationFrame(fly);
  }
  function line(x1,y1,x2,y2,color,width=2) {
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
  }
  function circle(x,y,r,color) {
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  }
  const sky=document.createElement('canvas');sky.width=800;sky.height=520;
  const bg=sky.getContext('2d');
  const g=bg.createLinearGradient(0,0,0,520);
  g.addColorStop(0,'#0b1736');g.addColorStop(.55,'#244974');g.addColorStop(1,'#101e3a');
  bg.fillStyle=g;bg.fillRect(0,0,800,520);
  for(let i=1;i<305;i++) {
    bg.fillStyle=i%7?'#badcff85':'#ffffff';bg.fillRect((i*393.1)%800,(i*i*12.39)%440,i%7?1:2,2);
  }
  for(let layer=0;layer<3;layer++) {
    bg.fillStyle=['#27466c','#1a3255','#101e38'][layer];bg.beginPath();bg.moveTo(0,520);
    for(let j=0;j<=24;j++) bg.lineTo(j*35,355+layer*48+Math.sin(j*1.9+layer)*45+(j%2)*30);
    bg.lineTo(800,520);bg.fill();
  }
  function draw(player) {
    const t=state.turn;
    ctx.drawImage(sky,0,0);
    ctx.textAlign='center';ctx.font='bold 16px system-ui';
    for(let i=0;i<pads.length;i++) {
      const p=pads[i], y=p.y, next=position(i,t+1);
      const x=position(i,t)+(next-position(i,t))*(player?.f||0);
      const color=p.broken?'#ffad71':p.moving?'#69caff':'#83ded1';
      if(p.moving) {
        ctx.setLineDash([5,4]);ctx.strokeStyle='#bfeaff';ctx.strokeRect(next-27,y-3,54,21);ctx.setLineDash([]);
      }
      ctx.fillStyle='#071932';ctx.fillRect(x-25,y,50,17);ctx.fillStyle=color;ctx.fillRect(x-25,y,50,5);
      line(x-18,y+15,x+18,y+15,color,1);
      if(p.broken) {line(x-6,y,x+3,y+8,'#ffad71');line(x+3,y+8,x-3,y+15,'#ffad71');}
      if(p.laser) {
        const light=live(i,t+1)?'#ff6474':'#60f4ab';
        circle(x,y-38,7,light);line(x-19,y-25,x+19,y-25,light,3);
      }
      if(p.star&&!state.cores.includes(i)) {
        ctx.save();ctx.translate(x+20,y-44);ctx.rotate(Math.PI/4);ctx.shadowColor='#ffca37';ctx.shadowBlur=14;
        ctx.fillStyle='#ffda64';ctx.fillRect(-8,-8,16,16);ctx.restore();
      }
      if(i<17) {
        ctx.fillStyle=i===state.index?'#fff6b0':'#c5dff3';
        const dist=Math.abs(position(i+1,t+1)-position(i,t));
        ctx.fillText(i%6===5?'↑':p.direction===1?`${dist} →`:`← ${dist}`,x,y+37);
      } else {line(x+15,y,x+15,y-65,'#fff');ctx.fillStyle='#80efbd';ctx.fillRect(x+15,y-65,33,21);}
    }
    const px=player?.x??position(state.index,t),py=player?.y??pads[state.index].y;
    ctx.fillStyle='#87caff';ctx.fillRect(px-12,py-25,24,20);ctx.fillStyle='#edfbff';ctx.fillRect(px-10,py-24,20,17);
    circle(px,py-33,14,'#deefff');circle(px,py-33,10,'#175387');circle(px+3,py-36,3,'#68f4e4');
    for(const dx of [-8,4])ctx.fillRect(px+dx,py-7,5,7);
    if(state.failed||state.won) {
      ctx.fillStyle='#07152def';ctx.fillRect(160,205,480,85);ctx.fillStyle=state.won?'#8af0c8':'#ff91a4';
      ctx.font='bold 27px system-ui';ctx.fillText(state.won?`星桥接通 · ${t} 拍`:'挑战失败 · 按 R 重开',400,256);
    }
    $('#layout').textContent=`航线 ${variant+1} · ${state.index+1}/18`;
    $('#life').textContent=`生命 ${state.lives}`;$('#cores').textContent=`星核 ${state.cores.length}/3`;
    $('#clock').textContent=`余 ${limit-t} 拍`;$('output').textContent=state.message;
    for(const button of document.querySelectorAll('[data-action]')) button.disabled=state.busy||state.won||state.failed;
  }
  const bindings={KeyA:'short',KeyD:'long',ArrowUp:'up',KeyW:'wait',KeyE:'take'};
  document.addEventListener('keydown',e=>{
    if(e.repeat)return;
    if(e.code==='KeyR')start();
    if(bindings[e.code]){e.preventDefault();command(bindings[e.code]);}
  });
  $('#reset').onclick=()=>start();
  for(const b of document.querySelectorAll('[data-action]')) b.onclick=()=>command(b.dataset.action);
  window.getGameState=()=>structuredClone(state);
  start();
})();
