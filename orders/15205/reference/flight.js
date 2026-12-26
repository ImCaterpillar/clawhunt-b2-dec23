const byId=id=>document.getElementById(id);
const labels={o:'石台',b:'蓝台',a:'橙台',k:'金环',x:'机关',g:'终点','.':'深渊'};
const lanes=['左','中','右'];
let row,lane,target,phase,topView,rings,state,tick,falls;
function refresh(message) {
  byId('stats').textContent=`第 ${row} / 12 跳　金环 ${rings}/2　${phase==='b'?'蓝':'橙'}台实心`;
  byId('start').textContent=({ready:'起跳',flying:'暂停',paused:'继续',won:'已通关',lost:'已失利'})[state];
  byId('view').textContent=topView?'斜视':'俯视';
  for(const name of ['start','left','right']) byId(name).disabled=['won','lost'].includes(state);
  const ahead=course[row+1];
  byId('ahead').textContent=ahead?'下一排 '+[...ahead].map((type,i)=>`${lanes[i]}·${labels[type]}${solid(type,phase)?'':'×'}`).join('　')+'　落点 '+lanes[target]:'航程结束';
  if(message) byId('status').textContent=message;
  sceneAt(row,lane,target,phase,topView,tick/30,falls);
}
function reset() {
  row=0;lane=target=1;phase='b';topView=false;rings=tick=falls=0;state='ready';
  refresh('白圈标记下一跳。先选左路，去拿第一枚金环。');
}
function shift(direction) {
  if(['won','lost'].includes(state)) return;
  const destination=target+direction;
  if(destination<0||destination>2||Math.abs(destination-lane)>1) return;
  target=destination;refresh();
}
function toggle() {
  if(['won','lost'].includes(state)) return;
  state=state==='flying'?'paused':'flying';
  refresh(state==='paused'?'已暂停，可以切换视角或调整落点。':'飞行中，注意白圈与下一排。');
}
function advance() {
  if(state!=='flying') return;
  tick++;
  if(tick<30) {sceneAt(row,lane,target,phase,topView,tick/30);return;}
  const type=course[row+1][target];
  if(!solid(type,phase)) {
    state='lost';falls=3.5;
    refresh(type==='.'?'落入深渊，点击重开。':'空心台塌陷，点击重开。');return;
  }
  tick=0;row++;lane=target;
  if(type==='k') rings++;
  if(type==='x') phase=phase==='b'?'a':'b';
  if(type==='g') {
    state=rings===2?'won':'lost';
    refresh(rings===2?'双环归位，群岛通关！':'缺少金环，终点未开启。');return;
  }
  refresh(type==='x'?'虚实交换！注意后面两排。':type==='k'?'收集到金环！':'落地成功，继续选路。');
}
byId('start').onclick=toggle;
byId('left').onclick=()=>shift(-1);
byId('right').onclick=()=>shift(1);
byId('restart').onclick=reset;
byId('view').onclick=()=>{topView=!topView;refresh();};
window.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','Space'].includes(event.code)) return;
  event.preventDefault();if(event.repeat) return;
  if(event.code==='Space') toggle();else shift(event.code==='ArrowRight'?1:-1);
});
window.addEventListener('resize',()=>refresh());
reset();setInterval(advance,50);
