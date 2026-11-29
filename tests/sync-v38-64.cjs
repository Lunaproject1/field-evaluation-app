const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const VERSION=process.env.FIELD_VERSION||'v38.59',CACHE='field-eval-'+VERSION.replaceAll('.','-');
let swVariant=false;
const server=require('node:http').createServer((req,res)=>{const path=require('node:path').join(__dirname,'..',req.url==='/'?'index.html':req.url.split('?')[0]);try{res.setHeader('Content-Type',path.endsWith('.js')?'text/javascript':path.endsWith('.html')?'text/html':path.endsWith('.webmanifest')?'application/manifest+json':'image/svg+xml');res.end(path.endsWith('sw.js')&&swVariant?fs.readFileSync(path,'utf8').replaceAll(CACHE,'field-eval-v38-58-synthetic'):fs.readFileSync(path))}catch{res.statusCode=404;res.end('missing')}});
const URL='http://127.0.0.1:8765/';
const KEY='fieldapp.physical.records',META='fieldapp.sync.v3.meta';
const key=id=>JSON.stringify([KEY,id]);
const data=(id,n)=>({id,callsign:'SYNTHETIC-'+id,n,exerciseNotes:{pushups:'test '+n}});
const row=(r,op,parents=[],deleted=false)=>[KEY,r.id,new Date().toISOString(),deleted?'TRUE':'FALSE',deleted?'':JSON.stringify(r),'synthetic','3:'+JSON.stringify({op,parents})];
let rows=[],writes=0,failPost=false,hideUpload=false,postHook=null,readHook=null;
const browserPromise=chromium.launch({executablePath:process.env.FIELD_CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
const passed=[];let sessions=[];
async function test(name,fn){await fn();passed.push(name);console.log('PASS '+name);if(!name.startsWith('local creation')&&!name.startsWith('first connection')&&!name.startsWith('concurrent edits')){for(const s of sessions)await s.context.close();sessions=[]}}
async function session(browser,initial=[],extra={}){
 const context=await browser.newContext({serviceWorkers:'block'});
 await context.addInitScript(({initial,KEY,extra})=>{if(!localStorage.getItem('test.seeded')){localStorage.setItem(KEY,JSON.stringify(initial));for(const [k,v] of Object.entries(extra))localStorage.setItem(k,JSON.stringify(v));localStorage.setItem('test.seeded','1');}localStorage.setItem('fieldapp.language.v34test.cards',JSON.stringify([{id:'synthetic-empty-language',prompt:'',answer:''}]));window.google={accounts:{oauth2:{initTokenClient:cfg=>({requestAccessToken:()=>cfg.callback({access_token:'synthetic-token'})})}}}}, {initial,KEY,extra});
 await context.route('**/*',async route=>{
  const req=route.request();if(req.url().startsWith(URL))return route.continue();
  if(req.url().startsWith('https://sheets.googleapis.com/')){
   if(req.method()==='POST'){writes++;if(failPost)return route.fulfill({status:503,body:'{}'});const values=JSON.parse(req.postData()).values;if(!hideUpload)rows.push(...values);if(postHook)await postHook(values);return route.fulfill({json:{updates:{updatedRows:values.length}}})}
   if(readHook)await readHook();return route.fulfill({json:{values:rows}});
  }return route.abort();
 });
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());await page.goto(URL);await page.waitForSelector('#fieldSyncConnect');
 return {context,page,errors};
}
async function connect(s){await s.page.click('#fieldSyncConnect');await idle(s)}
async function idle(s){await s.page.waitForFunction(()=>{const t=document.getElementById('fieldSyncStatus')?.textContent;return t&&!t.startsWith('A sincronizar')&&!t.startsWith('Alterações locais')&&!t.includes('a sincronizar')},{},{timeout:8000});await s.page.waitForTimeout(80)}
async function sync(s){await s.page.click('#fieldSyncNow');await idle(s)}
const state=s=>s.page.evaluate(({KEY,META})=>({records:JSON.parse(localStorage.getItem(KEY)||'[]'),meta:JSON.parse(localStorage.getItem(META)||'{}'),status:document.getElementById('fieldSyncStatus').textContent}),{KEY,META});
async function set(s,rs){await s.page.evaluate(({KEY,rs})=>localStorage.setItem(KEY,JSON.stringify(rs)),{KEY,rs})}
async function choose(s,label){await s.page.click('#fieldSyncReview');const b=s.page.getByRole('button',{name:label,exact:true,includeHidden:true});await b.evaluate(el=>el.parentElement.open=true);await Promise.all([s.page.waitForEvent('load'),b.click()]);await s.page.waitForSelector('#fieldSyncConnect')}
(async()=>{await new Promise(r=>server.listen(8765,'127.0.0.1',r));const browser=await browserPromise;
try{
await test('ligar e sincronizar histórico coincidente sem revisão; edição seguinte idempotente',async()=>{
 const old=data('a',1),current=data('a',2); rows=[[KEY,'a','2026-01-01','FALSE',JSON.stringify(old),'legacy','1'],[KEY,'a','2026-01-02','FALSE',JSON.stringify(current),'legacy','1']];
 const s=await session(browser,[current]);sessions.push(s);await connect(s);let st=await state(s);
 assert.equal(Object.keys(st.meta.conflicts).length,0);assert.equal(Object.keys(st.meta.pending).length,0);assert.equal(rows.length,2); // original history is untouched
 assert.equal(await s.page.locator('#fieldSyncConnect').textContent(),'Google ligado');assert.equal(await s.page.locator('#fieldSyncBar').getAttribute('data-state'),'connected');assert.equal(await s.page.locator('#fieldSyncExport').isVisible(),false);
 await set(s,[data('a',3)]);await sync(s);st=await state(s);assert.equal(Object.keys(st.meta.conflicts).length,0);assert.equal(Object.keys(st.meta.pending).length,0);const count=rows.length;await sync(s);assert.equal(rows.length,count);assert.deepEqual(s.errors,[]);
});
await test('diferenças e ausências preservadas sem desligar Google ou bloquear outros registos',async()=>{
 rows=[row(data('absent',1),'absent'),row(data('divergent',1),'remote')]; const s=await session(browser,[data('divergent',2),data('new',1)]);sessions.push(s);await connect(s);const st=await state(s);
 assert.equal(st.records.some(r=>r.id==='absent'),false);assert.equal(st.records.find(r=>r.id==='divergent').n,2);assert.ok(st.meta.conflicts[key('absent')]);assert.ok(st.meta.conflicts[key('divergent')]);assert.ok(rows.some(r=>r[1]==='new'));assert.equal(await s.page.locator('#fieldSyncConnect').textContent(),'Google ligado');assert.equal(await s.page.locator('#fieldSyncBar').getAttribute('data-state'),'connected');assert.match(st.status,/diferenças por resolver/);assert.deepEqual(s.errors,[]);
});
console.log('2 focused scenarios PASS');
}finally{for(const s of sessions)await s.context.close();await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1;server.close()});
