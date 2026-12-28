const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {pathToFileURL}=require('node:url');
const url=name=>pathToFileURL(path.resolve(__dirname,'..',name,'index.html')).href;
const out=path.resolve(process.argv[2]||'results');
fs.mkdirSync(out,{recursive:true});
const codes={start:'Space',jump:'Space',dive:'ArrowDown',longjump:'ArrowUp',restart:'KeyN',retry:'KeyR',boost:'KeyE'};
async function run(browser,width,height){
  const mobile=width<600;
  const p=await browser.newPage({viewport:{width,height},hasTouch:mobile,offline:true});
  const errors=[],inputs=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():(errors.push(r.request().url()),r.abort()));
  await p.goto(url('starter'));
  await p.click('#build');
  await p.waitForSelector('canvas');
  await p.waitForFunction(()=>window.starterGame.scene.scenes[0]?.player);
  await p.keyboard.press('Space');
  await p.waitForFunction(()=>window.starterGame.scene.scenes[0].h>0,null,{timeout:2000});
  const starterJump=await p.evaluate(()=>window.starterGame.scene.scenes[0].h>0);
  assert.equal(starterJump,true);
  await p.goto(url('reference'));
  await p.waitForSelector('canvas');
  const read=()=>p.evaluate(()=>window.chaseState());
  const press=async key=>{
    if(mobile){
      const [x,y]=await p.locator('#'+key).evaluate(el=>{const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
      assert.ok(x>0&&x<width&&y>0&&y<height,key);
      await p.touchscreen.tap(x,y);
    } else await p.keyboard.press(codes[key]);
  };
  const shot=name=>p.screenshot({path:path.join(out,`${width}-${name}.png`)});
  await p.waitForTimeout(250);
  assert.equal((await read()).phase,'ready');
  await press('start');
  await p.waitForFunction(()=>chaseState().phase==='lost',null,{timeout:6000});
  const lost=await read();
  assert.match(lost.message,/第 1 道/);
  await shot('lost');
  await p.waitForTimeout(200);
  assert.deepEqual(await read(),lost);
  await press('retry');
  assert.equal((await read()).phase,'run');
  const deadline=Date.now()+65000;
  let boosted=-1;
  while(Date.now()<deadline){
    const s=await read();
    if(s.phase!=='run')break;
    if(boosted!==s.leg){await press('boost');boosted=s.leg;}
    else if(s.cue && s.cue.ms<=390 && !s.motion){
      inputs.push([s.leg+1,s.cleared+1,s.cue.key,Math.round(s.cue.ms)]);
      await press(s.cue.key);
      if(inputs.length===1)await shot('jump');
    }
    await p.waitForTimeout(15);
  }
  const final=await read();
  await shot('finish');
  assert.equal(final.phase,'won',JSON.stringify({width,final,inputs,errors}));
  assert.equal(final.legs.length,3);
  assert.equal(final.time,final.legs.reduce((total,ms)=>total+ms,0));
  assert.equal(final.cleared,6);
  assert.equal(await p.locator('#checkpoint').innerText(),'3');
  assert.equal(inputs.length,18);
  await press('restart');
  const reset=await read();
  assert.equal(reset.time,0);assert.equal(reset.phase,'ready');assert.deepEqual(errors,[]);
  const phaser=await p.evaluate(()=>Phaser.VERSION);
  await p.close();
  return {width,height,phaser,mobile,starterJump,inputs,final,reset,errors};
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {
    const trials=[];
    for(const [w,h] of [[1120,780],[390,844],[320,568]]) trials.push(await run(browser,w,h));
    const report={node:process.version,chrome:browser.version(),playwright:require('playwright-core/package.json').version,trials};
    fs.writeFileSync(path.join(out,'browser.json'),JSON.stringify(report,null,2));
    console.log(trials.map(t=>[t.width,t.final.phase,t.final.legs]));
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
