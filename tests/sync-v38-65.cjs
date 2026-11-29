const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const VERSION=process.env.FIELD_VERSION||'v38.65',CACHE='field-eval-'+VERSION.replaceAll('.','-');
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
const make=async(initial,extra)=>{const s=await session(browser,initial,extra);sessions.push(s);return s};
try{
await test('última gravação automática entre dispositivos, legacy, concorrência e retry',async()=>{
 rows=[[KEY,'a','2099-01-01','FALSE',JSON.stringify(data('a',0)),'old','1'],[KEY,'a','2000-01-01','FALSE',JSON.stringify(data('a',1)),'old','1']];
 const a=await make([]);await connect(a);assert.equal((await state(a)).records[0].n,1);assert.match((await state(a)).status,/Sincronizado/);assert.equal(await a.page.locator('#fieldSyncReview').count(),0);
 const b=await make([]);await connect(b);await set(a,[data('a',2)]);await set(b,[data('a',3)]);await sync(a);await sync(b);await sync(a);assert.equal((await state(a)).records[0].n,3);assert.equal((await state(b)).records[0].n,3);
 assert.equal(await a.page.evaluate(()=>PhysicalModule.getAllRecords()[0].n),3);
 await a.page.evaluate(()=>window.showPhysicalRegistrationMode('full'));await a.page.locator('#nome').fill('UNSAVED-DRAFT');rows.push(row(data('a',4),'external',[]));await sync(a);assert.equal((await state(a)).records[0].n,4);assert.equal(await a.page.locator('#nome').inputValue(),'UNSAVED-DRAFT');
 await set(a,[data('a',5)]);failPost=true;await sync(a);assert.match((await state(a)).status,/Erro/);assert.ok((await state(a)).meta.pending[key('a')]);failPost=false;await sync(a);const count=rows.length;await sync(a);assert.equal(rows.length,count);
 await set(a,[data('a',6)]);
 // Edit while an append is in flight must remain pending for the next sync.
 postHook=async()=>{await set(a,[data('a',7)])};await sync(a);postHook=null;assert.equal((await state(a)).records[0].n,7);assert.ok((await state(a)).meta.pending[key('a')]);await sync(a);await sync(b);assert.equal((await state(b)).records[0].n,7);
 assert.equal(Object.keys((await state(a)).meta.conflicts).length,0);assert.deepEqual(a.errors,[]);assert.deepEqual(b.errors,[]);
 const archives=await a.page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('fieldapp.sync.v3.recovery.')));assert.ok(archives.length>0);
});
await test('eliminação propaga, cópia antiga não ressuscita e migração protege ausências',async()=>{
 rows=[];const a=await make([data('d',1)]);await connect(a);const initial=await state(a);const b=await make(initial.records,{[META]:initial.meta});await connect(b);await set(b,[data('d',2)]);
 await a.page.evaluate(({KEY})=>{window.FieldSync.deleteIntent(KEY,['d']);localStorage.setItem(KEY,'[]')},{KEY});await sync(a);assert.equal(rows.at(-1)[3],'TRUE');await sync(b);assert.equal((await state(b)).records.length,0);const c=await make([]);await connect(c);assert.equal((await state(c)).records.length,0);
 rows.push(row(data('protected',1),'protected'));const m={known:{},heads:{},pending:{},approved:{},absent:{},conflicts:{[key('protected')]:{key:KEY,id:'protected',reason:'first-connection-review',local:null,remote:[]}}};const d=await make([],{[META]:m});await connect(d);assert.equal((await state(d)).records.length,0);assert.equal(Object.keys((await state(d)).meta.conflicts).length,0);assert.match((await state(d)).status,/Sincronizado/);
 assert.deepEqual(a.errors,[]);assert.deepEqual(b.errors,[]);assert.deepEqual(c.errors,[]);assert.deepEqual(d.errors,[]);
});
console.log('2 focused scenarios PASS');
}finally{for(const s of sessions)await s.context.close();await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1;server.close()});
