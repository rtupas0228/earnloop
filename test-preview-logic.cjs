const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const dir=path.join(__dirname,'public'),html=fs.readFileSync(path.join(dir,'app.html'),'utf8');
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
class Element{
 constructor(tag='div'){this.tag=tag;this.children=[];this.style={setProperty(){}};this.dataset={};this.value='';this.hidden=false;this.textContent='';this.firstChild={textContent:''};this.previousSibling={textContent:''};this.attributes={};this.parentElement=null;this.checked=false;this._innerHTML='';}
 append(...children){for(let c of children){c.parentElement=this;this.children.push(c)}}prepend(c){c.parentElement=this;this.children.unshift(c)}replaceChildren(){this.children=[]}setAttribute(k,v){this.attributes[k]=v}querySelector(){return new Element()}reset(){}focus(){}set innerHTML(v){this._innerHTML=v}get innerHTML(){return this._innerHTML}
}
(async()=>{for(let id=0;id<8;id++){
 const elements=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(x=>[x[1],new Element()]));
 elements.form.parentElement=new Element('section');elements.period.value='all';
 let doc={getElementById:x=>elements[x],createElement:t=>new Element(t),body:new Element(),querySelector:s=>elements[s.slice(1)]||new Element(),querySelectorAll:s=>s==='.swatch'?elements.swatches.children:[]};
 let ctx=vm.createContext({document:doc,location:{search:'?id='+id+'&demo=1',protocol:'file:'},URLSearchParams,Date,Intl,Math,console,crypto:globalThis.crypto,window:null});ctx.window=ctx;
 for(let file of ['botanical.js','theme-art.js'])vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),ctx);
 vm.runInContext(inline,ctx);vm.runInContext(fs.readFileSync(path.join(dir,'assistant.js'),'utf8'),ctx);
 assert.equal(elements.main.hidden,false);assert.equal(elements.swatches.children.length,12);
 assert.ok(elements.assistantInsight.textContent.length>0);assert.equal(elements.assistantPrompts.children.length,4);
 elements.assistantPrompts.children[0].onclick();assert.equal(elements.assistantChat.children.length,2);
 elements.theme.value='7';elements.theme.onchange();assert.equal(doc.body.dataset.theme,'7');assert.ok(elements.themeMotif.innerHTML.includes('<svg'));
 elements.theme.value='8';elements.theme.onchange();assert.equal(doc.body.dataset.theme,'8');assert.ok(elements.themeMotif.innerHTML.includes('<svg'));
 elements.title.value='Sample due item';elements.category.value=vm.runInContext('configs[id][1]',ctx);elements.value.value='5';elements.form.onsubmit({preventDefault(){},target:elements.form});
 assert.equal(vm.runInContext('state.entries.length',ctx),5);
 elements.assistantQuestion.value='Review progress';elements.assistantForm.onsubmit({preventDefault(){}});assert.equal(elements.assistantChat.children.length,4);
 }console.log('PASS: all eight demo logic, 12 theme selectors, animal/chibi artwork, entry creation, local guide prompts and chat (mock DOM)')})().catch(e=>{console.error(e);process.exit(1)})
