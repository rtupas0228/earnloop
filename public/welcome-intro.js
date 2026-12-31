(() => {
  const key = 'earnloop-intro-seen-v1';
  const dialog = document.createElement('dialog');
  dialog.id = 'earnloopWelcomeDialog';
  dialog.setAttribute('aria-label','Welcome to EarnLoop');
  dialog.innerHTML = '<div class="welcome-header"><strong>∞ EarnLoop</strong><button type="button" class="welcome-skip" id="welcomeSkip">Skip intro</button></div><video id="welcomeVideo" controls muted playsinline preload="none" poster="earnloop-intro-poster.jpg"><source src="earnloop-welcome.mp4" type="video/mp4"></video><div class="welcome-actions"><span class="welcome-label">Concept preview · product features planned for launch.</span><button type="button" class="welcome-quiet" id="welcomeSound">Enable sound</button><button type="button" id="welcomeExplore">Explore products</button></div>';
  document.body.append(dialog);
  const video=dialog.querySelector('#welcomeVideo'),sound=dialog.querySelector('#welcomeSound');
  let shown=false;
  function seen(){try{return localStorage.getItem(key)==='1'}catch{return shown}}
  function markSeen(){shown=true;try{localStorage.setItem(key,'1')}catch{}}
  function open(){if(dialog.open)return;markSeen();if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');video.currentTime=0;video.muted=true;sound.textContent='Enable sound';video.play().catch(()=>{})}
  function close(explore=false){video.pause();if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');if(explore)document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})}
  dialog.addEventListener('cancel',()=>video.pause());
  dialog.addEventListener('close',()=>video.pause());
  dialog.querySelector('#welcomeSkip').onclick=()=>close();
  dialog.querySelector('#welcomeExplore').onclick=()=>close(true);
  sound.onclick=()=>{video.muted=!video.muted;sound.textContent=video.muted?'Enable sound':'Mute sound'};
  video.addEventListener('volumechange',()=>sound.textContent=video.muted?'Enable sound':'Mute sound');
  document.getElementById('watchWelcomeIntro')?.addEventListener('click',open);
  if(!seen())open();
})();
