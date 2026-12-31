(() => {
 const key='earnloop-intro-seen-v2';
 const dialog=document.createElement('dialog');dialog.id='earnloopWelcomeDialog';dialog.setAttribute('aria-label','Welcome to EarnLoop');
 dialog.innerHTML='<div class="welcome-header"><strong>∞ EarnLoop</strong><button type="button" class="welcome-skip" id="welcomeSkip">Skip intro</button></div><div class="welcome-player"><video id="welcomeVideo" controls playsinline preload="metadata" poster="earnloop-intro-poster.jpg"><source src="earnloop-welcome.mp4?v=9" type="video/mp4"></video><button type="button" id="welcomePlay" class="welcome-play">▶ Play introduction with sound</button></div><div class="welcome-actions"><span class="welcome-label" id="welcomeStatus" role="status">36 seconds · English narration and background music</span><button type="button" class="welcome-quiet" id="welcomeSound">Mute sound</button><button type="button" id="welcomeExplore">Explore products</button></div>';
 document.body.append(dialog);
 const video=dialog.querySelector('#welcomeVideo'),play=dialog.querySelector('#welcomePlay'),sound=dialog.querySelector('#welcomeSound'),status=dialog.querySelector('#welcomeStatus');
 let shown=false;
 function seen(){try{return localStorage.getItem(key)==='1'}catch{return shown}}
 function markSeen(){shown=true;try{localStorage.setItem(key,'1')}catch{}}
 function open(gesture=false){if(dialog.open)return;markSeen();dialog.showModal();video.currentTime=0;video.muted=false;video.volume=1;play.hidden=false;if(gesture)start()}
 async function start(){video.muted=false;video.volume=1;try{await video.play();play.hidden=true;status.textContent='Playing with narration and music'}catch{play.hidden=false;status.textContent='Tap Play with sound to start.'}}
 function close(explore=false){video.pause();dialog.close();if(explore)document.getElementById('shop')?.scrollIntoView({behavior:'smooth'})}
 dialog.addEventListener('cancel',()=>video.pause());dialog.addEventListener('close',()=>video.pause());
 dialog.querySelector('#welcomeSkip').onclick=()=>close();dialog.querySelector('#welcomeExplore').onclick=()=>close(true);
 play.onclick=start;sound.onclick=()=>{video.muted=!video.muted;if(video.paused&&!video.muted)start()};
 video.addEventListener('playing',()=>{play.hidden=true;status.textContent=video.muted?'Playing muted':'Playing with narration and music'});
 video.addEventListener('ended',()=>{play.hidden=false;play.textContent='▶ Replay with sound';status.textContent='Introduction complete'});
 video.addEventListener('volumechange',()=>{sound.textContent=video.muted||video.volume===0?'Enable sound':'Mute sound';status.textContent=video.muted||video.volume===0?'Sound is muted':'Sound enabled'});
 document.getElementById('watchWelcomeIntro')?.addEventListener('click',()=>open(true));
 if(!seen())open(false);
})();
