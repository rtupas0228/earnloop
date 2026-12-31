const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/public/index.html','utf8');
const source=html.slice(html.indexOf('function historyDate('),html.indexOf('run(refresh);if(location.protocol'));
class Node {
 constructor(tag,text=''){this.tag=tag;this.textContent=text;this.children=[];this.value='';this.attrs={}}
 append(n){this.children.push(n);if(this.tag==='select'&&this.children.length===1)this.value=n.textContent}
 replaceChildren(){this.children=[];if(this.tag==='select')this.value=''}
 setAttribute(k,v){this.attrs[k]=v}
 click(){this.clicked=true}
 remove(){}
}
const all=(n,p)=>[...(p(n)?[n]:[]),...n.children.flatMap(x=>all(x,p))];
const labels=(n,text)=>all(n,x=>x.tag==='label'&&x.textContent===text)[0].children[0];
async function test(admin){
 let root=new Node('section'),saved;
 let sample={admin,transactions:[{id:'A',product:0,amount:30000,created:new Date('2026-03-02T00:00Z').getTime(),status:'approved',method:'GCash',reference:'DEMO-A',buyer:'sample@example.test'},{id:'B',product:0,amount:59900,created:null,status:'pending'}],commissions:[{id:'C',product:0,amount:30000,commission:6000,status:'refunded',created:new Date('2026-03-02T00:00Z').getTime()}],withdrawals:[{id:'D',amount:10000,status:'paid',method:'GCash',created:new Date('2026-03-03T00:00Z').getTime(),payout_reference:'DEMO-PAID'}]};
 let el=(tag,text,parent)=>{let n=new Node(tag,text);parent.append(n);return n};
 let ctx={Intl,Date,Set,String,Object,Blob,URL:{createObjectURL(blob){saved=blob;return 'blob:test'},revokeObjectURL(){}},document:{createElement:t=>new Node(t),body:new Node('body')},setTimeout(){},$:()=>root,api:async()=>sample,el,btn:(t,p,fn)=>{let n=el('button',t,p);n.onclick=fn;return n},money:n=>'₱'+(n/100).toFixed(2),orderName:()=> 'Money Diary',methodField:(p,l,opts)=>{let label=el('label',l,p),sel=el('select','',label);for(let opt of opts)el('option',opt,sel);return sel},field:(p,l)=>el('input','',el('label',l,p))};
 vm.createContext(ctx);vm.runInContext(source,ctx);await ctx.renderHistory();
 const button=t=>all(root,x=>x.tag==='button'&&x.textContent===t)[0];
 const count=()=>all(root,x=>x.className==='history-count')[0].textContent;
 assert.equal(count(),'2 matching records');let year=labels(root,'Year');year.value='2026';year.onchange();assert.equal(count(),'1 matching record');
 let month=labels(root,'Month');month.value='04 — April';month.onchange();assert.equal(count(),'0 matching records');month.value='All months';year.value='All years';month.onchange();
 button('Commissions').onclick();assert.equal(count(),'1 matching record');assert(all(root,x=>x.textContent==='refunded / reversed').length);
 button('Withdrawals').onclick();assert(all(root,x=>x.textContent==='DEMO-PAID').length);
 assert.equal(!!button('Export filtered CSV'),admin);
 if(admin){await button('Export filtered CSV').onclick();let csv=await saved.text();assert(csv.includes('DEMO-PAID')&&csv.includes('100.00'));assert(!csv.includes('DEMO-A'))}
 assert.equal(ctx.safeCsvCell('=2+2'),'"\'=2+2"');
}
(async()=>{await test(true);await test(false);console.log('PASS: history tabs, month/year filters, refund display, scoped export button, safe CSV data')})().catch(e=>{console.error(e);process.exit(1)});
