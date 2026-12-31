/* Original CSS botanical arrangement. Decorative, no external images. */
function addBotanical(parent,small=false){
 const root=document.createElement('div');root.className='botanical';root.setAttribute('aria-hidden','true');parent.prepend(root);
 const bloom=(x,y,s,r)=>{const f=document.createElement('span');f.className='bloom';for(const [k,v] of Object.entries({x,y,s,r}))f.style.setProperty('--'+k,v);for(let i=0;i<6;i++){const p=document.createElement('i');p.className='petal';p.style.setProperty('--i',i);f.append(p)}const c=document.createElement('i');c.className='flower-center';f.append(c);root.append(f)};
 const leaf=(x,y,s,r)=>{const l=document.createElement('i');l.className='leaf';for(const [k,v] of Object.entries({x,y,s,r}))l.style.setProperty('--'+k,v);root.append(l)};
 if(small){leaf('-5px','29px','100px','-35deg');leaf('32px','-7px','90px','32deg');bloom('-13px','-16px','115px','19deg');bloom('49px','65px','54px','-8deg');}
 else{leaf('28px','55px','179px','-55deg');leaf('105px','8px','194px','19deg');leaf('-15px','172px','165px','-33deg');leaf('154px','119px','132px','-23deg');bloom('15px','-15px','210px','13deg');bloom('138px','88px','141px','-18deg');bloom('-36px','173px','116px','25deg');bloom('243px','-30px','95px','8deg');}
}
