const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const {createServer} = require('node:http');
const root = path.resolve(__dirname, '..');
const server = createServer((req,res) => {
  const file = path.resolve(root, '.' + new URL(req.url, 'http://localhost').pathname);
  if (!file.startsWith(root + path.sep) || !fs.statSync(file,{throwIfNoEntry:false})?.isFile()) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader('Content-Type', /\.m?js$/.test(file) ? 'text/javascript' : 'text/html; charset=utf-8');
  fs.createReadStream(file).pipe(res);
});
async function run(browser,width){
  const touch=width===375;
  const page=await browser.newPage({viewport:{width,height:960},hasTouch:touch});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const base=`http://127.0.0.1:${server.address().port}`;
  await page.goto(base+'/starter/index.html');await page.waitForSelector('#map canvas');
  await page.goto(base+'/index.html');
  const phase=name=>page.waitForSelector(`#garden[data-phase="${name}"]`,{timeout:9000});
  await phase('plan');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const canvas=page.locator('#garden canvas');
  const click=id=>touch?page.tap('#'+id):page.click('#'+id);
  const read=id=>page.textContent('#'+id);
  const shot=name=>page.screenshot({path:path.join(root,'evidence',name+'.png'),fullPage:true});
  async function place(tool,site){
    await click(tool);await canvas.scrollIntoViewIfNeeded();
    const b=await canvas.boundingBox();
    const [cx,cy]=[[142,210],[351,184],[415,444],[457,265],[662,222],[776,208]][site-1];
    const x=b.x+b.width*cx/900,y=b.y+b.height*cy/514;
    if(touch)await page.touchscreen.tap(x,y);else await page.mouse.click(x,y);
  }
  await click('speed');await click('send');await phase('run');await click('pause');await phase('paused');
  assert.ok(await page.isDisabled('#sell'));assert.ok(await page.isDisabled('#send'));
  await click('pause');await phase('lost');assert.equal(await read('hp'),'园心 0');
  if(!touch)await shot('lost');
  await click('reset');await place('thorn',1);await place('upgrade',1);await place('sell',1);
  assert.equal(await read('cash'),'金 55');
  await click('reset');await click('speed');await place('mist',2);await place('thorn',4);
  await place('fruit',5);assert.equal(await read('cash'),'金 10');assert.match(await read('status'),/无效/);
  const results=[];
  for(let wave=1;wave<=4;wave++){
    if(wave===2)await place('upgrade',4);
    if(wave===3)await place('upgrade',2);
    if(wave===4)await place('fruit',5);
    await click('send');await phase('run');
    if(wave===4){await page.waitForTimeout(1350);await click('pause');await phase('paused');await shot(touch?'mobile':'orchard');await click('pause');}
    await phase(wave===4?'won':'plan');
    results.push([await read('kills'),await read('hp'),await read('cash')]);
  }
  assert.deepEqual(results,[['击退 6','园心 4','金 46'],['击退 14','园心 4','金 55'],['击退 22','园心 4','金 64'],['击退 34','园心 4','金 57']]);
  if(!touch)await shot('won');
  await click('reset');await phase('plan');assert.equal(await read('kills'),'击退 0');assert.equal(await read('cash'),'金 85');
  assert.equal(await read('speed'),'速度 ×1');assert.deepEqual(errors,[]);
  await page.close();return {width,touch,emptyDefense:'lost',sale:55,results,errors};
}
server.listen(0,'127.0.0.1',async()=>{
  let browser;
  try {
    browser = await chromium.launch({channel:'chrome'});
    const results = await Promise.all([run(browser,1280),run(browser,375)]);
    console.log(JSON.stringify({chrome:browser.version(),results},null,2));
  } catch(error) {
    console.error(error);
    process.exitCode=1;
  } finally {
    if(browser) await browser.close();
    server.close();
  }
});
