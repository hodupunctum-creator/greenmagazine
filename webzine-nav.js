(()=>{
  const audio=document.getElementById('webzine-issue-audio');
  const button=document.getElementById('webzine-audio-toggle');
  const time=document.getElementById('webzine-audio-time');
  const seek=document.getElementById('webzine-audio-seek');
  const status=document.getElementById('webzine-audio-status');
  if(!audio||!button||!time||!seek)return;
  const format=seconds=>`${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`;
  const update=()=>{
    const duration=Number.isFinite(audio.duration)?audio.duration:89.525;
    seek.max=String(duration);
    seek.value=String(audio.currentTime||0);
    seek.style.setProperty('--progress',`${duration?audio.currentTime/duration*100:0}%`);
    time.textContent=format(audio.currentTime||0);
    button.setAttribute('aria-label',audio.paused?'2월호 소개 음성 재생':'2월호 소개 음성 일시정지');
  };
  button.addEventListener('click',async()=>{
    if(audio.paused){
      try{await audio.play();status.textContent='';}
      catch{status.textContent='음성을 재생할 수 없습니다.';}
    }else audio.pause();
    update();
  });
  seek.addEventListener('input',()=>{audio.currentTime=Number(seek.value);update();});
  for(const event of ['loadedmetadata','timeupdate','play','pause','ended'])audio.addEventListener(event,update);
  audio.addEventListener('error',()=>{status.textContent='음성을 불러올 수 없습니다.';});
  update();
})();
