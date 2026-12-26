import {fresh,road,sites,types,units,waves,build,start,tick,point} from './rules.mjs';
const el=id=>document.getElementById(id);
const colors={thorn:0xffd65e,mist:0x81e6ff,fruit:0xff946f};
const bugs={g:0xe9ff8e,r:0xf9b6f4,h:0xe0803b};
const bugName={g:'蚜虫',r:'飞蛾',h:'甲虫'};
class Orchard extends Phaser.Scene{
  create(){
    const bg=this.add.graphics();bg.fillStyle(0x32694f).fillRect(0,0,900,514);
    for(let i=0;i<120;i++){
      const x=i*211%900,y=i*107%514;
      bg.fillStyle(i%2?0x42805f:0x367458).fillCircle(x,y,11+i%21);
      bg.fillStyle(0x84aa61,.65).fillEllipse(x+5,y,5,12);
      if(i%4===0)bg.fillStyle(0xffdc6b).fillCircle(x-8,y+3,3);
    }
    for(const [width,color] of [[68,0x255440],[55,0xc79662],[43,0xeac487]]){
      bg.lineStyle(width,color).beginPath().moveTo(...road[0]);
      for(const p of road.slice(1))bg.lineTo(...p);
      bg.strokePath();
      for(const p of road)bg.fillStyle(color).fillCircle(...p,width/2);
    }
    for(let d=55;point(d+12);d+=105){
      const [x,y]=point(d),[a,b]=point(d+12);
      bg.lineStyle(5,0xae774a).lineBetween(x+(b-y)/2,y-(a-x)/2,a,b).lineBetween(a,b,x-(b-y)/2,y+(a-x)/2);
    }
    bg.fillStyle(0xfaf1bf).fillRect(845,86,47,56).fillStyle(0x943f2b).fillTriangle(831,91,900,91,867,54);
    bg.fillStyle(0x704631).fillRect(861,114,15,28);
    this.paint=this.add.graphics();
    this.labels=sites.map(([x,y],i)=>{
      this.add.zone(x,y,94,94).setInteractive({useHandCursor:true}).on('pointerdown',()=>this.place(i));
      return this.add.text(x,y,'',{font:'bold 27px system-ui',color:'#fff9d9',align:'center'}).setOrigin(.5);
    });
    for(const button of el('tools').children)button.onclick=()=>{this.tool=button.id;this.ui('点击编号使用所选工具。');};
    el('send').onclick=()=>{if(start(this.s)){this.elapsed=0;this.ui('守住梨园，战斗结束后可以改建。');}};
    el('pause').onclick=()=>{this.pausedBattle=!this.pausedBattle;this.ui(this.pausedBattle?'已暂停。':'战斗继续。');};
    el('speed').onclick=()=>{this.rate=this.rate===1?4:1;this.ui();};
    el('reset').onclick=()=>this.restartGame();this.restartGame();
  }
  restartGame(){
    this.s=fresh();this.rate=1;this.elapsed=0;this.pausedBattle=false;this.tool='thorn';this.ui('选好塔型后点编号建塔，再放行第一波。');
  }
  place(i){
    if(this.s.phase!=='plan')return;
    const ok=build(this.s,i,this.tool);
    this.ui(ok?`${i+1} 号位已更新。`:'操作无效，请检查空位、塔级和余额。');
  }
  ui(message){
    const s=this.s,plan=s.phase==='plan',run=s.phase==='run';
    el('garden').dataset.phase=this.pausedBattle?'paused':s.phase;
    el('wave').textContent=`第 ${plan?s.wave+1:s.wave}/4 波`;
    el('hp').textContent=`园心 ${s.hp}`;el('cash').textContent=`金 ${s.cash}`;el('kills').textContent=`击退 ${s.kills}`;
    el('pause').disabled=!run;el('pause').textContent=this.pausedBattle?'继续':'暂停';
    el('send').disabled=!plan;el('speed').textContent=`速度 ×${this.rate}`;
    const line=waves[plan?s.wave:s.wave-1];
    el('next').textContent=(plan?'来袭预告':'本波阵容')+' · '+Object.keys(units).map(k=>bugName[k]+' '+[...line].filter(v=>v===k).length).join('　');
    for(const button of el('tools').children){button.disabled=!plan;button.setAttribute('aria-pressed',String(button.id===this.tool));}
    if(message)el('status').textContent=message;
  }
  update(_,dt){
    const s=this.s;
    if(s.phase==='run'&&!this.pausedBattle){
      this.elapsed+=dt*this.rate;
      while(this.elapsed>=1000/30&&s.phase==='run'){tick(s);this.elapsed-=1000/30;}
      this.ui({plan:'本波已守住，下一波前可改建。',won:'丰收！四波守住，梨园安全。',lost:'园心耗尽。重开后试试把塔放在道路转弯处。'}[s.phase]);
    }
    const g=this.paint.clear();
    sites.forEach(([x,y],i)=>{
      const t=s.towers[i],color=t?colors[t.kind]:0xc1de94;
      g.fillStyle(0x123f37,.94).fillCircle(x,y,39).lineStyle(4,color).strokeCircle(x,y,39);
      if(t)g.fillStyle(color).fillTriangle(x-11,y-34,x+11,y-34,x,y-50);
      this.labels[i].setText(t?`${i+1}${t.up?'★':''}\n${types[t.kind].name}`:`${i+1}`).setFontSize(t?21:29);
    });
    for(const [from,to,kind] of s.shots)g.lineStyle(5,colors[kind]).lineBetween(...from,...to);
    for(const e of s.enemies){
      const [x,y]=point(e.d),r=e.kind==='h'?17:13;
      if(e.cold)g.lineStyle(4,0x7cedff).strokeCircle(x,y,r+4);
      g.fillStyle(0x462d31).fillCircle(x,y,r+2).fillStyle(bugs[e.kind]).fillCircle(x,y,r);
      if(e.kind==='r')g.fillStyle(0xfff3ef,.85).fillEllipse(x,y-10,20,12).fillEllipse(x,y+10,20,12);
      g.fillStyle(0x35282c).fillCircle(x+6,y-4,3).fillCircle(x+6,y+4,3).fillRect(x-16,y-26,32,5);
      g.fillStyle(0xa7f2a2).fillRect(x-16,y-26,32*e.hp/units[e.kind].hp,5);
    }
  }
}
new Phaser.Game({type:Phaser.CANVAS,width:900,height:514,parent:'garden',scene:Orchard,audio:{noAudio:true}});
