const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const entry=folder=>pathToFileURL(path.join(__dirname,folder,'index.html')).href;
const file=name=>path.join(__dirname,'evidence',name);
async function run(){
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  try{
    const page=await browser.newPage({viewport:{width:1150,height:940},hasTouch:true});
    const report={node:process.version,playwright:require('playwright/package.json').version,chrome:browser.version(),offline:true,errors:[],runs:[]};
    page.on('pageerror',e=>{report.errors.push(e.message);console.error(e.message);});
    await page.context().setOffline(true);
    const open=async folder=>{
      await page.goto(entry(folder));
      await page.waitForFunction(()=>typeof app!=='undefined' && app.frame>2,null,{timeout:12000});
    };
    await open('starter');
    await page.keyboard.press('ArrowRight');assert.equal(await page.evaluate(()=>marker.getPosition().x),.5);
    await open('reference');
    report.engine=await page.evaluate(()=>({version:pc.version,renderer:app.graphicsDevice.deviceType,entities:app.root.findComponents('render').length}));
    assert.equal(report.engine.version,'2.25.0');assert.ok(report.engine.entities>70);
    const text=selector=>page.locator(selector).textContent();
    const result=()=>text('output');
    const shot=async name=>{
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
      await page.screenshot({path:file(name+'.png'),fullPage:true});
    };
    const reset=async()=>{
      await page.locator('#reset').click();
      assert.equal(await text('#saved'),'已救 0 / 3');assert.equal(await text('#progress'),'冰台 1 / 9');
    };
    async function leap(n){
      await page.keyboard.press(String(n));
      await page.waitForFunction(()=>document.querySelector('#clock').textContent!=='跳跃中');
    }
    await shot('start');
    await page.keyboard.press('Space');assert.match(await result(),/没有/);
    await leap(3);assert.match(await result(),/跳入冰海/);
    report.runs.push({actions:'3',result:await result()});
    await reset();
    await page.locator('[data-jump="1"]').tap();
    assert.equal(await text('#clock'),'跳跃中');
    await page.keyboard.press('3');
    await page.waitForFunction(()=>document.querySelector('#progress').textContent==='冰台 2 / 9');
    await page.keyboard.press('Space');await page.keyboard.press('Space');assert.equal(await text('#saved'),'已救 1 / 3');
    await page.waitForFunction(()=>document.querySelector('output').textContent.includes('沉没'),null,{timeout:14000});
    report.runs.push({actions:'1,3 in flight,Space,Space,wait',result:await result()});
    await shot('sunk');
    await reset();
    for(const key of '2321231')await leap(key);
    assert.match(await result(),/漏了 3/);
    report.runs.push({actions:'2321231',result:await result()});
    await reset();
    await page.setViewportSize({width:390,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const sequence='1S13S212S31';
    for(const key of sequence){
      if(key==='S')await page.keyboard.press('Space');
      else await leap(key);
    }
    assert.match(await result(),/救援成功/);assert.equal(await text('#saved'),'已救 3 / 3');
    report.runs.push({actions:sequence,result:await result()});
    await page.keyboard.press('1');assert.match(await result(),/救援成功/);
    await shot('success');await reset();
    assert.deepEqual(report.errors,[]);
    fs.writeFileSync(file('results.json'),JSON.stringify(report,null,2)+'\n');console.log(report);
  }finally{await browser.close();}
}
run().catch(error=>{console.error(error);process.exitCode=1;});
