import {createRequire} from 'node:module';
import {createServer} from 'node:http';
import {mkdir,readFile} from 'node:fs/promises';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=resolve('.');
const server=createServer(async(req,res)=>{
 try{
  const route=new URL(req.url,'http://127.0.0.1').pathname;
  const file=resolve(root,'.'+route+(route.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+sep))return res.writeHead(404).end();
  const ext=file.split('.').at(-1);
  res.setHeader('Content-Type',({html:'text/html',css:'text/css',js:'text/javascript',svg:'image/svg+xml'})[ext]||'text/plain');
  res.end(await readFile(file));
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const proof=process.env.VERMILION_EVIDENCE;
if(proof)await mkdir(proof,{recursive:true});
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_BIN,args:['--no-sandbox']});
const errors=[];



try{
 const p=await browser.newPage({viewport:{width:1240,height:990}});
 p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(base+'/');
 const matrix=p.locator('vermilion-matrix'),mode=matrix.getByRole('combobox',{name:'Routing mode'});
 await matrix.getByRole('checkbox',{name:'Scene'}).waitFor();
 assert.deepEqual(await matrix.evaluate(e=>e.value),['a']);
 await matrix.evaluate(e=>{window.changes=[];e.addEventListener("vermilion-route-change",v=>changes.push(v.detail))});
 await matrix.getByRole('checkbox',{name:'Perimeter'}).focus();await p.keyboard.press('Space');
 assert.deepEqual(await matrix.evaluate(e=>e.value),['a','b']);
 assert.equal(await matrix.locator('[data-channel="b"] .latch').evaluate(n=>n.classList.contains('on')),true);
 await p.waitForFunction(()=>Number(document.querySelector('vermilion-matrix').shadowRoot.querySelector('.relay-flare').getAttribute('opacity'))>.42);
 if(proof)await matrix.screenshot({path:join(proof,'matrix-desktop-contact.png')});
 await mode.focus();await p.keyboard.press('End');await p.keyboard.press('Enter');
 assert.equal(await matrix.evaluate(e=>e.mode),'solo');
 assert.deepEqual(await matrix.evaluate(e=>e.value),['b']);
 assert.equal(await matrix.getByRole('radio',{name:'Perimeter'}).isChecked(),true);
 await matrix.getByRole('radio',{name:'Perimeter'}).focus();await p.keyboard.press('ArrowRight');
 assert.deepEqual(await matrix.evaluate(e=>e.value),['c']);
 assert.equal(await matrix.getByRole('radio',{name:'Reference'}).isChecked(),true);
 await mode.selectOption('multi');
 assert.deepEqual(await matrix.evaluate(e=>e.value),['c']);
 await matrix.getByRole('checkbox',{name:'Reference'}).uncheck();
 assert.deepEqual(await matrix.evaluate(e=>e.value),[]);
 await mode.selectOption('solo');
 assert.deepEqual(await matrix.evaluate(e=>e.value),['a']);
 assert.deepEqual(await p.evaluate(()=>changes.map(x=>[x.reason,x.mode,x.channels])),[
  ['route','multi',['a','b']],['mode','solo',['b']],['route','solo',['c']],['mode','multi',['c']],['route','multi',[]],['mode','solo',['a']]
 ]);
 await matrix.evaluate(e=>{e.mode="multi";e.value=['bad','c','c'];e.value.push('a')});
 assert.deepEqual(await matrix.evaluate(e=>e.value),['c']);
 assert.equal(await p.evaluate(()=>changes.length),6);
 await p.waitForFunction(()=>document.querySelector('vermilion-matrix').shadowRoot.querySelector('.relay-flare').getAttribute('opacity')==='0.12');
 if(proof)await matrix.screenshot({path:join(proof,'matrix-desktop-rest.png')});
 await p.goto(base+'/pan-trim/');
 const pan=p.locator('vermilion-pan'),slider=pan.getByRole('slider');
 assert.deepEqual(await p.evaluate(()=>['matrix','pan','cue'].filter(k=>customElements.get('vermilion-'+k))),['pan']);
 await pan.evaluate(e=>{window.lastPan=null;e.addEventListener('vermilion-pan-change',v=>lastPan=v.detail)});
 await slider.focus();await p.keyboard.press('End');
 assert.deepEqual(await pan.evaluate(e=>e.value),100);
 assert.match(await pan.locator('output').evaluate(e=>e.value),/LEFT 0.000 · RIGHT 1.000/);
 await p.keyboard.press('ArrowLeft');
 const gain=await p.evaluate(()=>lastPan);
 assert.equal(gain.value,99);assert.ok(Math.abs(gain.left**2+gain.right**2-1)<1e-10);
 if(proof)await pan.screenshot({path:join(proof,'pan-desktop.png')});
 await p.goto(base+'/cue-counter/');
 const cue=p.locator('vermilion-cue');
 assert.deepEqual(await p.evaluate(()=>['matrix','pan','cue'].filter(k=>customElements.get('vermilion-'+k))),['cue']);
 await cue.getByRole('button',{name:'Mark next cue'}).focus();
 for(let i=0;i<8;i++)await p.keyboard.press('Enter');
 assert.equal(await cue.evaluate(e=>e.value),8);
 assert.equal(await cue.getByRole('button',{name:'Mark next cue'}).isDisabled(),true);
 await cue.getByRole('button',{name:'Undo last cue'}).click();assert.equal(await cue.evaluate(e=>e.value),7);
 if(proof)await cue.screenshot({path:join(proof,'cue-desktop.png')});
 await cue.getByRole('button',{name:'Reset'}).click();assert.equal(await cue.evaluate(e=>e.value),0);
 const m=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
 m.on('pageerror',e=>errors.push(String(e)));
 await m.goto(base+'/signal-matrix/');
 const phone=m.locator('vermilion-matrix');
 await phone.getByRole('checkbox',{name:'Reference'}).tap();
 assert.deepEqual(await phone.evaluate(e=>e.value),['a','c']);
 await phone.getByRole('combobox',{name:'Routing mode'}).selectOption('solo');
 assert.deepEqual(await phone.evaluate(e=>e.value),['c']);
 await phone.getByRole('radio',{name:'Scene'}).tap();
 assert.deepEqual(await phone.evaluate(e=>e.value),['a']);
 assert.equal(await phone.locator('.relay-flare').getAttribute('opacity'),'0.12');
 assert.equal(await phone.locator('[data-channel="a"] .latch').evaluate(n=>getComputedStyle(n).transitionDuration),'0s');
 assert.equal(await m.evaluate(()=>innerWidth===390&&document.documentElement.scrollWidth<=innerWidth),true);
 if(proof)await phone.screenshot({path:join(proof,'matrix-mobile-reduced.png')});
 for(const route of ['/','/signal-matrix/','/pan-trim/','/cue-counter/'])assert.equal((await fetch(base+route)).status,200);
 assert.deepEqual(errors,[]);
 console.log('Chromium passed: four routes, real exclusive/multi modes with exact events, native keys and mobile tap, equal-power gain, bounded cues and static reduced motion.');
}finally{await browser.close();server.close();}
