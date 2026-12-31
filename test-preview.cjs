const {chromium}=require('playwright');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.join(__dirname,'public');
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.mp4':'video/mp4','.jpg':'image/jpeg','.svg':'image/svg+xml'};
let owner=false,approved=false;
const server=http.createServer((req,res)=>{
 let u=new URL(req.url,'http://localhost');
 if(u.pathname.startsWith('/api/')){res.setHeader('Content-Type','application/json');
 if(u.pathname==='/api/me'&&owner)return res.end(JSON.stringify({email:'owner@example.test',code:'DEMO',admin:true,orders:[],earnings:0,available:0,withdrawals:[]}));
 if(u.pathname==='/api/admin'&&owner)return res.end(JSON.stringify({orders:[{id:'x',email:'sample@example.test',product:0,amount:59900,commission:11980,status:approved?'approved':'pending',method:'GCash',reference:'DEMO-12345'}],withdrawals:[]}));
 if(u.pathname==='/api/approve'&&owner){approved=true;return res.end('{"ok":true}')}
 if(u.pathname==='/api/assistant/status')return res.end('{"enabled":false}');
 if(u.pathname==='/api/me'){res.statusCode=401;return res.end('{"error":"Sign in required"}')}
 res.statusCode=404;return res.end('{}')}
 let f=path.join(root,u.pathname==='/'?'index.html':u.pathname);
 if(!f.startsWith(root)||!fs.existsSync(f)){res.statusCode=404;return res.end()}
 res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(res);
});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let host='http://127.0.0.1:'+server.address().port,b=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});try{
 let p=await b.newPage({viewport:{width:412,height:860}});let errors=[];p.on('pageerror',e=>errors.push(String(e)));await p.goto(host);await p.locator('#welcomePlay').waitFor();await p.locator('#welcomePlay').click();await p.waitForFunction(()=>!document.querySelector('#welcomeVideo').muted);assert.equal(await p.locator('#welcomeVideo').evaluate(x=>x.volume),1);await p.locator('#welcomeSkip').click();
 for(let i=0;i<8;i++){await p.goto(host+'/app.html?id='+i+'&demo=1');await p.locator('#assistantPanel').waitFor();await p.locator('#assistantPrompts button').first().click();assert.equal(await p.locator('.assistant-message').count(),2);await p.locator('#theme').selectOption('7');assert.equal(await p.locator('body').getAttribute('data-theme'),'7');assert.ok(await p.locator('#themeMotif svg').count());await p.locator('#theme').selectOption('8');assert.equal(await p.locator('body').getAttribute('data-theme'),'8');await p.locator('#title').fill('Sample due entry');await p.locator('#form button').click();await p.locator('#assistantQuestion').fill('Review my progress');await p.locator('#assistantForm button').click();assert.equal(await p.locator('.assistant-message').count(),4);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)}
 await p.goto(host+'/app.html?id=2&demo=1');await p.screenshot({path:'/tmp/earnloop-business-preview.png',fullPage:true});
 owner=true;await p.goto(host);await p.locator('#ownerNav').waitFor({state:'visible'});await p.locator('#ownerNav').click();p.on('dialog',d=>d.accept());await p.getByRole('button',{name:'Approve verified test purchase'}).click();await p.getByText('sample@example.test — My Money Diary — approved',{exact:true}).waitFor();assert.equal(errors.length,0,errors.join('\n'));console.log('PASS: all eight mobile previews, guide chat, theme art, add entry, sound controls and mocked owner dashboard approval');
 }finally{await b.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exit(1)});
