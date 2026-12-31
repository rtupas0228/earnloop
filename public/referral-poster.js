/* EarnLoop referral share studio. All rendering and QR generation stay on-device. */
(function(g){
'use strict';
const themes={
 botanical:{label:'Botanical sage',bg:'#eaf1e5',ink:'#203b32',accent:'#46725b',soft:'#f9f6e9',secondary:'#d4e5d2',pop:'#e8a6a1'},
 midnight:{label:'Midnight blue',bg:'#e8eef8',ink:'#15283d',accent:'#26496c',soft:'#f8f9ff',secondary:'#dce5f7',pop:'#90b8d2'},
 peach:{label:'Peach studio',bg:'#fcece3',ink:'#573c41',accent:'#a85865',soft:'#fff9f3',secondary:'#f7d6cd',pop:'#dba06f'}
};
const linkFor=(origin,code)=>new URL('/?ref='+encodeURIComponent(code),origin).href;
const captionFor=(link,code,live)=>`${live?'✨ Discover EarnLoop — digital planners, trackers and tools for everyday life.':'EarnLoop referral preview — TEST ONLY. Do not send money.'}\n\nExplore the free previews, register an account, and choose the product that suits you. Basic Excel products start at ₱300; Premium includes interactive workspaces.\n\nRegister using my referral code: ${code}\n${link}\n\nI may earn a direct referral commission when you complete an approved purchase.`;
function paint(canvas,{code,link,theme='botanical',live=true}){
 const t=themes[theme]||themes.botanical;canvas.width=1080;canvas.height=1350;
 const c=canvas.getContext('2d');c.textBaseline='alphabetic';
 function rect(x,y,w,h,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function txt(s,x,y,size,color=t.ink,weight='500',family='Arial'){c.fillStyle=color;c.font=weight+' '+size+'px '+family;c.fillText(s,x,y)}
 function fit(s,x,y,max,size,color,weight='600'){c.font=weight+' '+size+'px Arial';while(c.measureText(s).width>max&&size>12){size--;c.font=weight+' '+size+'px Arial'}c.fillStyle=color;c.fillText(s,x,y)}
 function circ(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 c.fillStyle=t.bg;c.fillRect(0,0,1080,1350);
 // Three distinct palettes, editorial typography, and illustrated tracker cards.
 circ(1007,91,145,t.secondary);circ(38,593,118,t.secondary);circ(1054,854,80,t.pop);
 if(theme==='botanical'){for(let i=0;i<4;i++){c.save();c.translate(1015,178+i*38);c.rotate(i%2?-.8:.8);c.fillStyle=t.accent;c.globalAlpha=.25;c.beginPath();c.ellipse(0,0,15,43,0,0,Math.PI*2);c.fill();c.restore()}}
 if(theme==='midnight'){for(let i=0;i<4;i++){let x=935+i*31,y=160+(i%2)*25;c.fillStyle=t.accent;c.fillRect(x-2,y-9,4,18);c.fillRect(x-9,y-2,18,4)}}
 if(theme==='peach'){for(let i=0;i<3;i++){c.strokeStyle=t.pop;c.lineWidth=4;c.beginPath();c.arc(1008,174,20+i*15,0,Math.PI*1.8);c.stroke()}}
 rect(64,54,53,53,18,t.accent);txt('e',79,93,43,'#fff','bold','Georgia');txt('EarnLoop',132,95,34,t.ink,'bold');
 rect(735,61,280,45,22,t.soft);txt('DIGITAL COLLECTION',759,91,20,t.accent,'bold');
 txt('Make space for',64,199,76,t.ink,'normal','Georgia');
 txt('a better you.',64,285,85,t.ink,'normal','Georgia');
 txt('Plan your life, money and goals.',68,345,33,t.accent,'600');
 txt('Digital tools designed for your everyday.',68,390,28,t.ink);
 // Miniature product dashboard, not a claim of actual app screenshots.
 rect(64,436,952,345,34,t.accent);
 txt('Your digital workspace',96,478,24,'#fff','600');
 const cards=[['MONEY','₱','Budget planner'],['LIFE','✓','Goals & habits'],['BUSINESS','▥','Sales tracker']];
 for(let i=0;i<3;i++){let x=94+i*307;rect(x,505,279,235,22,t.soft);circ(x+48,550,25,i===1?t.pop:t.secondary);c.strokeStyle=t.ink;c.lineWidth=3;c.lineCap='round';c.lineJoin='round';if(i===0){c.strokeRect(x+34,541,28,19);c.beginPath();c.moveTo(x+38,546);c.lineTo(x+58,546);c.stroke();circ(x+54,552,2,t.ink)}else if(i===1){c.beginPath();c.moveTo(x+36,551);c.lineTo(x+44,559);c.lineTo(x+60,542);c.stroke()}else{for(let j=0;j<3;j++)rect(x+34+j*9,559-[10,17,25][j],6,[10,17,25][j],2,t.ink)}txt(cards[i][0],x+85,558,19,t.accent,'bold');txt(cards[i][2],x+19,613,26,t.ink,'bold');for(let j=0;j<3;j++){rect(x+19,638+j*21,237,9,5,t.secondary);rect(x+19,638+j*21,[142,190,110][(i+j)%3],9,5,t.accent)}}
 fit('Basic Excel from PHP 300  •  Premium interactive apps',68,833,944,29,t.ink,'600');
 // Clear QR quiet zone, dark ink on white, integer module widths.
 rect(64,865,952,399,30,t.soft);
 let matrix=g.ReferralQR(link),n=matrix.length,scale=Math.floor(280/(n+8)),actual=(n+8)*scale,px=92+Math.floor((280-actual)/2),py=909+Math.floor((280-actual)/2);
 c.fillStyle='#fff';c.fillRect(px,py,actual,actual);
 c.fillStyle='#101010';matrix.forEach((row,y)=>row.forEach((bit,x)=>{if(bit)c.fillRect(px+(x+4)*scale,py+(y+4)*scale,scale,scale)}));
 txt('SCAN TO REGISTER',390,931,24,t.accent,'bold');
 txt('Explore. Register. Shop.',390,983,35,t.ink,'bold');
 txt('My referral code',390,1036,25,t.ink);
 rect(385,1055,594,68,12,t.secondary);fit(code,406,1100,550,39,t.ink,'bold');
 txt('Free registration • Free limited previews',390,1166,22,t.accent,'600');
 fit(link,94,1218,875,23,t.ink,'500');
 if(live){txt('Referral commission may be earned on approved purchases.',66,1309,24,t.accent,'500')}
 else {rect(62,1280,954,53,15,'#a42121');txt('TEST ONLY — DO NOT SEND MONEY',90,1317,28,'#fff','bold')}
}
function download(canvas,code){const a=document.createElement('a');a.download='EarnLoop-Referral-'+code+'.png';a.href=canvas.toDataURL('image/png');a.click();}
function open({code,origin,live}){
 if(!/^EARN-[A-F0-9]{16}$/.test(code))throw Error('Referral code unavailable. Sign in again.');
 const link=linkFor(origin,code),dialog=document.getElementById('referralPosterDialog'),canvas=document.getElementById('referralPosterCanvas'),select=document.getElementById('referralPosterTheme'),url=document.getElementById('referralPosterLink'),status=document.getElementById('referralPosterStatus'),text=captionFor(link,code,live);
 const draw=()=>paint(canvas,{code,link,theme:select.value,live});
 url.value=link;document.getElementById('referralPosterCode').textContent=code;document.getElementById('referralPosterCaption').value=text;
 const set=s=>{status.textContent=s};set(live?'Ready to share.':'Test poster only — do not use it to collect real payments.');
 select.onchange=draw;draw();
 async function copy(v){try{await navigator.clipboard.writeText(v);set('Copied!')}catch{set('Clipboard unavailable. Select and copy the link or caption manually.')}}
 document.getElementById('referralCopyLink').onclick=()=>copy(link);
 document.getElementById('referralCopyCaption').onclick=()=>copy(text);
 document.getElementById('referralDownloadPoster').onclick=()=>{download(canvas,code);set('Poster download requested.')};
 document.getElementById('referralSharePoster').onclick=async()=>{
  try{if(!navigator.share){set('Sharing is unavailable here. Download the PNG and copy the caption instead.');return}
   const blob=await new Promise(r=>canvas.toBlob(r,'image/png'));const file=new File([blob],'EarnLoop-Referral-'+code+'.png',{type:'image/png'});
   if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file],text,url:link});set('Share opened.')}
   else{await navigator.share({text,url:link});set('Link shared. Download the image separately if needed.')}
  }catch(e){if(e.name!=='AbortError')set('Could not share. Download the PNG and copy the caption instead.')}
 };
 document.getElementById('referralPosterClose').onclick=()=>dialog.close();
 if(!dialog.open)dialog.showModal();
}
g.ReferralPoster={linkFor,captionFor,paint,open,themes};
})(globalThis);
