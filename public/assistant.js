(() => {
const n=id=>document.getElementById(id);
const guides=[
 ['Review your cash flow','Where is my money going?','How am I doing?','Build a savings habit'],
 ['Plan your next move','What is due today?','Review my applications','Prepare for an interview'],
 ['Review my profit / loss','Compare monthly sales','What is due today?','Improve operations'],
 ['Plan my day','What is due today?','Review my goals','Celebrate progress'],
 ['Review my invoices','What is due today?','Review my projects','Plan next steps'],
 ['Plan my content','What is due today?','Review publishing progress','Generate content ideas'],
 ['Review my routines','What is due today?','Celebrate progress','Plan a balanced day'],
 ['Review my KPIs','What is due today?','Review open tasks','Plan next steps']
];
const encouragement=['Small steps still count.','Make room for what matters.','Progress is built one day at a time.','Focus on what you can do today.','You’re building a better routine.','A fresh day is a fresh opportunity.','Consistency matters more than perfection.'];
const tips=['Review recurring expenses and set a realistic savings goal.','Choose one application to tailor and one follow-up to send.','Check sales against operating expenses; review inventory separately.','Choose your top three priorities and leave room for breaks.','Review open invoices and prioritize the next project deadline.','Choose a content theme and schedule one realistic post.','Balance movement, rest and hydration; listen to your body.','Review outstanding tasks and identify one operational blocker.'];
function sum(rows,c){return rows.filter(e=>e.category===c).reduce((a,e)=>a+(Number(e.value)||0),0)}
function count(rows,c){return rows.filter(e=>e.category===c).length}
function cash(v){return new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP',maximumFractionDigits:2}).format(v)}
function today(){let x=new Date();return [x.getFullYear(),String(x.getMonth()+1).padStart(2,'0'),String(x.getDate()).padStart(2,'0')].join('-')}
function getRows(){return Array.isArray(state.entries)?state.entries:[]}
function numericSummary(){let r=getRows(),date=today();return {entryCount:r.length,completed:r.filter(e=>e.done).length,overdue:r.filter(e=>!e.done&&e.date&&e.date<date).length,dueToday:r.filter(e=>!e.done&&e.date===date).length,categoryCounts:Object.fromEntries(configs[id].slice(1).map(c=>[c,count(r,c)])),categoryTotals:[0,2,4].includes(id)?Object.fromEntries(configs[id].slice(1).map(c=>[c,sum(r,c)])):undefined}}
function insight(){let r=getRows(),s=numericSummary();if(!r.length)return 'Your workspace is ready. Add your first entry to see personalized insights.';let ending=s.overdue?' '+s.overdue+' overdue '+(s.overdue===1?'entry needs':'entries need')+' attention.':s.dueToday?' '+s.dueToday+' open '+(s.dueToday===1?'entry is':'entries are')+' due today.':' No overdue entries.';
if(id===0)return 'Recorded income: '+cash(sum(r,'Income'))+' · Expenses: '+cash(sum(r,'Expense'))+' · Cash flow: '+cash(sum(r,'Income')-sum(r,'Expense'))+'.'+ending;
if(id===2){let sales=sum(r,'Sale'),expense=sum(r,'Expense'),net=sales-expense;return 'Recorded sales: '+cash(sales)+' · Expenses: '+cash(expense)+' · '+(net<0?'Operating loss: ':'Operating surplus: ')+cash(Math.abs(net))+'. This is an estimate from recorded sales and expenses, not full accounting profit.'+ending;}
if(id===4)return 'Recorded invoices: '+cash(sum(r,'Invoice'))+' · '+r.filter(e=>e.category==='Invoice'&&!e.done).length+' open invoice entries.'+ending;
if(id===1)return count(r,'Application')+' applications · '+count(r,'Interview')+' interviews · '+count(r,'Follow-up')+' follow-ups.'+ending;
if(id===5)return count(r,'Idea')+' ideas · '+count(r,'Draft')+' drafts · '+count(r,'Published')+' published entries.'+ending;
return s.completed+' of '+s.entryCount+' entries completed.'+ending;
}
function answer(q){let r=getRows(),s=numericSummary(),low=q.toLowerCase();
 if(/due|overdue|schedule|remind|today|day|deadline/.test(low)){let open=r.filter(e=>!e.done&&e.date&&e.date<=today()).sort((a,b)=>a.date.localeCompare(b.date));return open.length?'Focus on these '+Math.min(3,open.length)+' due or overdue entries:\n'+open.slice(0,3).map(e=>'• '+e.title+' — '+e.date).join('\n')+'\nUse Calendar on a dated entry to export a reminder.':'No overdue or due-today entries. '+tips[id];}
 if(id===2&&/compar|trend|monthly/.test(low)){let months=[...new Set(r.filter(x=>x.date).map(x=>x.date.slice(0,7)))].sort().slice(-2);if(months.length<2)return 'Add sales and expenses dated in at least two different months to compare trends. '+insight();let data=months.map(m=>{let x=r.filter(e=>e.date?.startsWith(m));return {m,sales:sum(x,'Sale'),net:sum(x,'Sale')-sum(x,'Expense')}});return data.map(x=>x.m+': sales '+cash(x.sales)+', operating result '+cash(x.net)).join('\n')+'\nSales change: '+cash(data[1].sales-data[0].sales)+'. Compare equivalent periods before making decisions.'}
 if(/progress|celebrat|completed|doing|goal|kpi/.test(low))return s.completed?'Well done — '+s.completed+' of '+s.entryCount+' entries marked complete. Keep building momentum. '+tips[id]:'You have a fresh opportunity to make progress. Complete one small action today. '+tips[id];
 if(/profit|loss|cash|expense|money|invoice|application|routine|publishing|review|sales/.test(low))return insight()+'\nNext step: '+tips[id];
 if(/idea|interview|prepare|habit|next|improve|focus|plan/.test(low))return tips[id]+'\n'+insight();
 return 'I can help with your recorded totals, next steps, progress and due dates. Try one of the suggested prompts. '+tips[id];
}
function add(role,text){let d=document.createElement('div');d.className='assistant-message '+role;d.textContent=text;n('assistantChat').append(d);n('assistantChat').scrollTop=n('assistantChat').scrollHeight}
function ask(q){q=q.trim();if(!q)return;add('user',q);add('guide',answer(q));n('assistantQuestion').value=''}
window.refreshAssistant=()=>{if(!configs[id])return;let now=new Date(),hr=now.getHours();n('assistantGreeting').textContent=(hr<12?'Good morning':hr<18?'Good afternoon':'Good evening')+'!';n('assistantMotivation').textContent=encouragement[now.getDay()];n('assistantInsight').textContent=insight()};
if(!guides[id])return;
for(let q of guides[id]){let b=document.createElement('button');b.type='button';b.textContent=q;b.onclick=()=>ask(q);n('assistantPrompts').append(b)}
n('assistantForm').onsubmit=e=>{e.preventDefault();ask(n('assistantQuestion').value)};
n('assistantMode').textContent=demo?'Public preview: interactive local guide, sample entries. Live AI requires owner sign-in and activation.':'Local guide works without AI; live AI requires activation.';
if(location.protocol!=='file:')fetch('/api/assistant/status?product='+id+'&demo='+(demo?'1':'0')).then(r=>r.ok?r.json():null).then(v=>{if(v?.enabled){n('assistantAI').hidden=false;n('assistantMode').textContent='Local guide is free. Optional live AI: 3 requests/account/day and 40 across the site per UTC day. Test data only.'}}).catch(()=>{});
n('assistantAskAI').onclick=async()=>{let q=n('assistantQuestion').value.trim();if(!q){n('assistantQuestion').focus();return}if(!n('assistantConsent').checked){add('guide','Please confirm the AI data-sharing notice first.');return}let b=n('assistantAskAI');b.disabled=true;add('user',q);n('assistantQuestion').value='';try{let r=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({product:id,demo,question:q,summary:numericSummary(),consent:true})});let j=await r.json();if(!r.ok)throw Error(j.error);add('guide','Live AI: '+j.answer)}catch(e){add('guide','Live AI unavailable: '+e.message+'\nLocal guide: '+answer(q))}finally{b.disabled=false}};
window.refreshAssistant();
})();
