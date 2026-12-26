'use strict';
const rooms = [
  {name:'霞湾', left:345, right:724, roof:[353,724], spikes:[[175,1,36],[550,-1,36]], crystals:[[115,1],[457,-1],[833,1]]},
  {name:'浮桥', left:352, right:796, roof:[405,739], spikes:[[218,1,50],[582,-1,51],[879,1,30]], crystals:[[218,1,61],[428,-1,180],[879,1,56]]},
  {name:'风暴眼', left:309, right:764, roof:[403,669], spikes:[[177,1,58],[541,-1,58],[865,1,45]], crystals:[[179,1,65],[545,-1,65],[865,1,60]]}
];
const surface = sign => sign === 1 ? 450 : 90;
const stage = document.querySelector('#stage');
let sound = true, audio;
function tone(hz, duration = .09) {
  if (!sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === 'suspended') audio.resume();
  const oscillator = audio.createOscillator(), gain = audio.createGain();
  oscillator.frequency.value = hz;
  gain.gain.setValueAtTime(.055, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + duration);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + duration);
}
document.querySelector('#sound').onclick = event => {
  sound = !sound;
  event.currentTarget.textContent = sound ? '音效 · 开' : '音效 · 关';
  tone(500);
  event.currentTarget.blur();
};
class Tide extends Phaser.Scene {
  create() {
    this.background = this.add.graphics();
    this.paintSky();
    this.ink = this.add.graphics();
    const label = (x,y,size,color) => this.add.text(x,y,'', {
      fontFamily:'system-ui, sans-serif',fontStyle:'bold',fontSize:`${size}px`,color
    }).setOrigin(.5);
    this.zone = label(137, 32, 19, '#fbf6e6');
    this.gravity = label(480, 32, 17, '#75f3e1');
    this.status = label(810, 32, 17, '#ffe1a1');
    this.hint = label(480, 507, 16, '#b0d0e0');
    this.heading = label(480, 235, 42, '#fff3d2');
    this.sub = label(480, 299, 18, '#bde7eb');
    this.arrows = this.input.keyboard.createCursorKeys();
    this.input.keyboard.on('keydown', event => {
      if (event.repeat) return;
      if (event.code === 'Enter') this.advance();
      if (event.code === 'KeyR' && this.mode !== 'title') this.reset(this.level);
      if (event.code === 'KeyP' && ['play','pause'].includes(this.mode)) {
        this.mode = this.mode === 'play' ? 'pause' : 'play';
      }
      if (this.mode !== 'play' || !this.grounded) return;
      if (event.code === 'KeyX') {
        this.sign *= -1;
        this.speed = 0;
        this.grounded = false;
        tone(330);
      }
      if (event.code === 'Space') {
        this.speed = -375 * this.sign;
        this.grounded = false;
        tone(520);
      }
    });
    this.input.on('pointerdown', () => this.advance());
    this.game.events.on('blur', () => { if (this.mode === 'play') this.mode = 'pause'; });
    this.falls = 0;
    this.reset(0);
    this.mode = 'title';
  }
  advance() {
    if (this.mode === 'win' || this.mode === 'title') {
      this.falls = 0;
      this.reset(0);
    } else if (this.mode === 'lost') this.reset(this.level);
    else if (this.mode === 'clear') this.reset(this.level + 1);
    else if (this.mode === 'pause') this.mode = 'play';
  }
  reset(level) {
    this.level = level;
    this.room = rooms[level];
    this.x = 54;
    this.y = 436;
    this.sign = 1;
    this.speed = 0;
    this.grounded = true;
    this.taken = new Set();
    this.mode = 'play';
    this.reason = '';
    this.elapsed = 0;
  }
  paintSky() {
    const g = this.background;
    for (let i=0;i<90;i++) {
      const k = i / 90;
      g.fillStyle(Phaser.Display.Color.GetColor(20+80*k,35+36*k,75+40*k)).fillRect(0,i*6,960,6);
    }
    for (let i=0;i<94;i++) g.fillStyle(0xdffaff,.3+i%4*.14).fillCircle(i*137%960,60+i*i*73%262,i%3*.38+.5);
    g.fillStyle(0xffbb91,.09).fillCircle(724,270,129);
    g.fillStyle(0xffbb91,.14).fillCircle(724,270,109);
    g.fillStyle(0xffc19c).fillCircle(724,270,90);
    for (let i=0;i<8;i++) g.fillStyle(0xa56486,.74).fillRect(630,276+i*11,188,i+1);
    for (let layer=0;layer<3;layer++) {
      g.fillStyle([0x514672,0x383b63,0x222d50][layer]);
      for (let i=-1;i<14;i++) {
        const x = i*88+layer*35;
        g.fillTriangle(x-135,487, x,280+layer*54+(i*83+115)%75, x+155,487);
      }
    }
    for (let i=0;i<33;i++) {
      const h = 14+i*67%87;
      g.fillStyle(0x172644).fillRect(i*31,482-h,29,h);
      for (let j=0;j<h-10;j+=12) g.fillStyle(0xeaab79,.42).fillRect(i*31+7,487-h+j,4,3);
    }
    g.fillStyle(0x0e192b).fillRect(0,0,960,58).fillRect(0,480,960,60);
  }
  fail(reason) {
    this.mode = 'lost';
    this.reason = reason;
    this.falls++;
    tone(105,.3);
  }
  spikes() {
    if (this.level !== 2) return this.room.spikes;
    return this.room.spikes.map(([x,s,w],i) => [x+6*Math.sin(this.elapsed*3+i),s,w]);
  }
  step(dt) {
    this.elapsed += dt;
    const room = this.room;
    const direction = Number(this.arrows.right.isDown) - Number(this.arrows.left.isDown);
    this.x = Phaser.Math.Clamp(this.x + 220*direction*dt, 11, 949);
    const supported = this.sign === 1 ? this.x <= room.left || this.x >= room.right :
      this.x >= room.roof[0] && this.x <= room.roof[1];
    const ground = surface(this.sign) - this.sign*14;
    const oldY = this.y;
    this.speed += this.sign * 1350 * dt;
    this.y += this.speed * dt;
    this.grounded = supported && (ground-oldY)*this.sign >= 0 && (this.y-ground)*this.sign >= 0;
    if (this.grounded) {
      this.y = ground;
      this.speed = 0;
    }
    if (this.y > 480 || this.y < 58) return this.fail('跌出航道');
    for (const [x,s,w] of this.spikes()) {
      if (Math.abs(this.x-x)<w/2+8 && Math.abs(this.y-surface(s))<36) return this.fail('触碰红刺');
    }
    room.crystals.forEach(([x,s,h=22],i) => {
      if (!this.taken.has(i) && Math.hypot(this.x-x,this.y-surface(s)+s*h)<28) {
        this.taken.add(i);
        tone(600+this.taken.size*130);
      }
    });
    if (this.taken.size === 3 && this.x>=912 && this.grounded && this.sign===1) {
      this.mode = this.level === 2 ? 'win' : 'clear';
      tone(1120,.34);
    }
  }
  draw() {
    const room = this.room, g = this.ink.clear();
    for (const [a,b,s] of [[0,room.left,1],[room.right,960,1],[...room.roof,-1]]) {
      const y = surface(s);
      g.fillStyle(0x101f33).fillRect(a,s===1?y:y-32,b-a,32);
      g.fillStyle(0x5ce3cc).fillRect(a,s===1?y:y-4,b-a,4);
      for (let x=a+8;x<b-18;x+=24) g.fillStyle(0x284557).fillRect(x,y+13*s,13,4);
    }
    for (const [x,s,w] of this.spikes()) {
      const y = surface(s);
      for (let i=0;i<3;i++) {
        const a = x-w/2+i*w/3;
        g.fillStyle(0xff4c69).fillTriangle(a,y,a+w/6,y-25*s,a+w/3,y);
        g.fillStyle(0xffac9b).fillTriangle(a,y,a+w/6,y-25*s,a+w/8,y);
      }
    }
    room.crystals.forEach(([x,s,h=22],i) => {
      if (this.taken.has(i)) return;
      const y=surface(s)-s*h+Math.sin(this.elapsed*4+i)*2;
      g.fillStyle(0xffc448,.17).fillCircle(x,y,22);
      g.fillStyle(0xffcc59).fillTriangle(x-11,y,x,y-15,x+11,y).fillTriangle(x-11,y,x,y+15,x+11,y);
      g.fillStyle(0xfff3be).fillTriangle(x-11,y,x,y-15,x,y+9);
    });
    const unlocked = this.taken.size===3;
    g.fillStyle(0x111e36).fillRoundedRect(906,389,44,61,8);
    g.lineStyle(3,unlocked?0x69ffe0:0x8897bc).strokeRoundedRect(906,389,44,61,8);
    for (let i=0;i<3;i++) g.fillStyle(i<this.taken.size?0xffcc59:0x435274).fillRect(914+i*10,400,7,7);
    if (unlocked) g.fillStyle(0x69ffe0).fillTriangle(920,416,920,439,937,428);
    else g.fillStyle(0x8194b2).fillRect(921,423,14,11).lineStyle(2,0x8194b2).strokeCircle(928,422,5);
    const {x,y,sign:s} = this;
    g.fillStyle(0xff8067).fillTriangle(x-6,y,x-33,y+5*s,x-25,y-5*s);
    g.fillStyle(0xe5f7ef).fillRoundedRect(x-11,y-12,22,24,6);
    g.fillStyle(0x092942).fillRoundedRect(x-5,y-s*4-4,17,8,3);
    g.fillStyle(0x71f5df).fillRect(x+3,y-s*4-2,5,4);
    for (const offset of [-9,4]) g.fillStyle(0xff9768).fillRect(x+offset,y+11*s-3,6,6);
    this.zone.setText(`0${this.level+1}   /   ${room.name}`);
    this.gravity.setText(this.sign===1?'↓   下引力':'↑   上引力');
    this.status.setText(`晶核   ${this.taken.size} / 3      失误   ${this.falls}`);
    this.hint.setText(unlocked?'出口已开，落在右侧门前':this.x>=900?'出口上锁，返回收齐三枚晶核':'脚踩平台才能跳跃或反转。避开红刺，收齐三枚晶核。');
    const overlays = {title:['逆潮信使','回车出发   ·   送回三座浮岛的晶核'],pause:['航行暂停','按 P 或回车继续'],lost:[this.reason,'按回车重试本关'],clear:['航道接通','按回车前往下一座浮岛'],win:['九枚晶核已送达',`三关完成   ·   失误 ${this.falls} 次   ·   回车再玩`]};
    if (overlays[this.mode]) g.fillStyle(0x0b172c,.93).fillRoundedRect(210,180,540,164,20);
    const [title,sub] = overlays[this.mode] || ['',''];
    this.heading.setText(title);
    this.sub.setText(sub);
    stage.dataset.state = JSON.stringify({mode:this.mode,level:this.level+1,x:Math.round(x),y:Math.round(y),sign:s,grounded:this.grounded,keys:this.taken.size,falls:this.falls,reason:this.reason});
  }
  update(time, delta) {
    let remaining = Math.min(delta,50)/1000;
    while (this.mode==='play' && remaining>0) {
      const dt=Math.min(remaining,1/120);
      this.step(dt);
      remaining-=dt;
    }
    this.draw();
  }
}
new Phaser.Game({type:Phaser.CANVAS,parent:'stage',width:960,height:540,scene:Tide,banner:false});
