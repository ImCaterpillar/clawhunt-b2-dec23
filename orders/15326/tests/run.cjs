const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');
const file = name => path.resolve(__dirname,'..',name);
const url = name => pathToFileURL(file(`${name}/index.html`)).href;
const routes = ['aedadaudeaaawdwuaeadad','deaaawdwuaeadaduaedada','wwaeadaduaedadwawudeaaad'];
const keys = {a:'short',d:'long',u:'up',w:'wait',e:'take'};
const state = page => page.evaluate(()=>window.getGameState());
async function enter(page,letter,touch=false) {
  if (touch) await page.locator(`[data-action=${keys[letter]}]`).tap();
  else await page.keyboard.press(letter==='u'?'ArrowUp':letter);
  await page.waitForFunction(()=>!window.getGameState().busy);
  return state(page);
}
async function play(browser, width, variant) {
  const page=await browser.newPage({viewport:{width,height:840},hasTouch:true,offline:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('request',req=>{if(!req.url().startsWith('file:')) errors.push(req.url());});
  await page.goto(`${url('reference')}?seed=${variant}`);
  assert.equal((await state(page)).variant,variant);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  const route=routes[variant];
  const landings=[];
  let result;
  for(const [i,letter] of [...route].entries()) {
    result=await enter(page,letter,width===390);
    assert.equal(result.turn,i+1,`${variant} ${i} ${result.message}`);
    assert.equal(result.lives,3);
    if('adu'.includes(letter)) landings.push(result.index);
    if(variant===0&&result.index===7&&letter==='u') throw Error('wrong turn');
    if(variant===0&&result.index===6&&letter==='u') await page.screenshot({path:file(`evidence/bridge-${width}.png`)});
  }
  assert.deepEqual(landings,Array.from({length:17},(_,i)=>i+1));
  assert.deepEqual(result.cores,[1,7,13]);
  assert.equal(result.won,true);
  await page.keyboard.press('a');
  assert.deepEqual(await state(page),result);
  if(variant===0) await page.screenshot({path:file(`evidence/win-${width}.png`)});
  assert.deepEqual(errors,[]);
  await page.close();
  return {width,variant,input:width===390?'touch':'keyboard',route,landings,errors,...result};
}
async function failures(browser) {
  const page=await browser.newPage({offline:true});
  await page.goto(`${url('reference')}?seed=0`);
  const log=[];
  async function check(route,reason) {
    await page.keyboard.press('r');
    let result;
    for(const letter of route) result=await enter(page,letter);
    assert(result.message.includes(reason),result.message);
    assert.equal(result.lives,2);
    assert.equal(result.cores.length,0);
    log.push({route,reason});
  }
  await check('wadadaudeaaawdwuaeadad','旗台缺少星核');
  await check('aedaw','裂台坍塌');
  await check('aedwww','脚下电闸启动');
  await check('w'.repeat(26),'能量耗尽');
  await page.keyboard.press('r');
  for(let n=2;n>=0;n--) assert.equal((await enter(page,'d')).lives,n);
  const ended=await state(page);
  assert(ended.failed);
  assert.deepEqual(await enter(page,'a'),ended);
  await page.click('#reset');
  assert.equal((await state(page)).lives,3);
  for(const letter of 'aee') await enter(page,letter);
  assert.deepEqual((await state(page)).cores,[1]);
  await page.goto(url('starter'));
  await page.keyboard.press('a');
  const starter=await state(page);
  assert.equal(starter.mode,'starter');
  assert(!starter.won);
  await page.close();
  return {log,lossLock:true,restart:true,noDoubleCollection:true,starter:true};
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome'});
  try {
    const runs=await Promise.all([390,1180].flatMap(width=>routes.map((_,i)=>play(browser,width,i))));
    const checks=await failures(browser);
    const report={browser:browser.version(),node:process.version,driver:require('playwright-core/package.json').version,runs,checks};
    fs.writeFileSync(file('evidence/results.json'),JSON.stringify(report,null,2)+'\n');
    console.log(runs.map(r=>[r.width,r.variant,r.turn,r.won]),checks);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
