'use strict';
const one = selector => document.querySelector(selector);
const group = selector => Array.from(document.querySelectorAll(selector + ' button'));
const mark = (list,index) => list.forEach((b,i) => b.setAttribute('aria-pressed',String(i===index)));
const audio = one('#audio'), video = one('#video'), play = one('.transport');
const passes = group('.passes'), views = group('.views'), circuits = group('.circuits');
const clips = ['original','transient','tonal','soften','ring'];
// Some static preview servers ignore byte ranges. Give the player a seekable
// in-memory source on those connections. Local files already support seeking.
if (/^https?:$/.test(location.protocol)) {
  const src=video.src;
  const prepare=async()=>{
    const r=await fetch(src);
    if(!r.ok || r.headers.get('accept-ranges')==='bytes') return;
    const blob=await r.blob();
    if(video.paused && video.currentTime===0) {
      video.src=URL.createObjectURL(blob);
      video.load();
    }
  };
  prepare().catch(()=>{ /* Native media URL remains available. */ });
}
const notes = [
  'Original signal with the plug-in bypassed.',
  'Listen to the short, bright edges of the three strikes.',
  'The pitched decay remains after the initial click is separated.',
  'The 6–14 kHz attack drops 9.25 dB on these strikes.',
  'The 246 Hz decay drops 8.77 dB on these strikes.'
];
let current=0, running=false, comparing=false, tick=0, generation=0;
function draw(el,values,width,height) {
  const dx=width/values.length;
  const path=values.map((v,i)=>{
    const d=Math.max(1.25,Math.sqrt(v)*height*.52);
    return 'M'+((i+.5)*dx).toFixed(2)+' '+(height/2-d).toFixed(2)+'v'+(2*d).toFixed(2);
  }).join('');
  el.innerHTML='<path fill="none" stroke="currentColor" stroke-width="'+(dx*.57)+'" stroke-linecap="round" d="'+path+'"/>';
}
const imprint=window.alloyPeaks[0].slice(8,184);
draw(one('#print'),Array.from({length:88},(_,i)=>Math.pow(Math.max(imprint[2*i],imprint[2*i+1]),2)*1.62),400,112);
function selectPass(i) {
  current=i;
  mark(passes,i);
  one('#note').textContent=notes[i];
  draw(one('#wave'),window.alloyPeaks[i],800,125);
}
function transport(on) {
  running=on;
  play.setAttribute('aria-label',on && comparing?'Stop comparison':(on?'Stop ':'Play ')+passes[current].textContent);
  play.querySelector('path').setAttribute('d',on?'M7 7h18v18H7z':'M8 3 29 16 8 29z');
  one('#playhead').style.display=on?'block':'none';
  one('#playhead').style.left='0';
  one('.clock').textContent='0.00 / 2 s';
}
function stop() {
  generation++;
  cancelAnimationFrame(tick);
  audio.pause();
  transport(false);
}
function monitor() {
  if(!running) return;
  const index=comparing?Math.min(4,Math.floor(audio.currentTime/2)):0;
  if(comparing && index!==current) selectPass(index);
  const t=Math.max(0,audio.currentTime-2*index);
  if(t>=2 || audio.ended) { stop(); return; }
  one('#playhead').style.left=(t*50)+'%';
  one('.clock').textContent=t.toFixed(2)+' / 2 s';
  tick=requestAnimationFrame(monitor);
}
function listen(i,all=false) {
  bass.pause();
  stop();
  video.pause();
  comparing=all;
  selectPass(i);
  const token=generation;
  transport(true);
  const path='media/'+(all?'Alloy-Dynamics':clips[i])+'.wav';
  if(audio.getAttribute('src')!==path) audio.src=path;
  else audio.currentTime=0;
  audio.play().then(()=>{if(token===generation) monitor();}).catch(()=>{
    if(token!==generation) return;
    stop();
    one('#note').textContent='Playback unavailable. Download the WAV to hear the five passes.';
  });
}
selectPass(0);
transport(false);
passes.forEach((b,i)=>b.onclick=()=>running && i===current?stop():listen(i));
play.onclick=()=>running?stop():listen(current);
audio.onended=stop;
one('#split-all').onclick=()=>listen(0,true);

// Mirror Patch is a single lossless WAV. The three equal-length passes share
// one transport, so a change of routing moves by an exact number of frames.
const bass=one('#bass-audio'), bassPlay=one('#bass-play'), loopButton=one('#bass-loop');
const choices=group('.bass-passes'), slider=one('#bass-position'), elapsed=one('#bass-elapsed');
const span=362659/48000;
// Media clocks can round an exact sample boundary down to microseconds.
const passAt=t=>Math.min(2,Math.floor((t+1/96000)/span));
const bassNotes=['Dry · Original recording','Bass Core · Iron on band 1 at 160 Hz','Full · Iron on the whole mix'];
// 240 stereo peak/RMS bins per pass, measured from Alloy-Bass-Core.wav.
const bassPeaks=[
  "hsPa1sVoXUpweVtsgGhdl7ze2LyNVTuRk1RweU47hdTNydmmPzeKUjRjdGtbjrnNzt+hXz6gZV5Xo3ZGj9Th1NdwTzyTXlxQj21RmcHh48yPTDWqfV5nZlFKgM/WztaSZDZzVThSl3lfncfXyt2Vem2fXVZZmW5HiMLp199yWEuTYUhGjl9TnLXf5NK2TjWjeWZbbkdPhs3Vw8yfWkZoVERKpI5emr7w4uCZbTKPb1BcgFs/lOD13txzXkevXjFQf2NNqbfi19GfUDufe0hYiGNXitfq3N24VDVxcUtZi3yBq6jTvbyJTj+oeWxjj3Bb",
  "iMXHwbhmWk90clVvhmpSmMXRx6yHTjmUmlhwhVE9jtrBv8ujQzqQWDdoeW5bkr+/uNObXz2sYlhSqndFkdzMvspzTTeZXVlHiGNJpMfQzL6FQjKtgl5tbVdOh9LJwNGSaDl5WjxXn3pbqM3IuNKZfGyhYVJSoGxIk8bZwtp6UUaTYUFEmVpNprrKx7u0STKpfWNddUlTj9PItLyjYkptWEdPqJJXo8LdytKccDGPeEtkflw9mubcx9NzVT6zYDJQhWlItb7QwsKcRzafg0tYjWhbk9zdyc62Vjh4d09ej314tK7DsbWHUD+we25rimpY",
  "isTHwbhmWk90clZxhmtTm8XRx6yHTjmSmVhxhFA9jNrCwMyjQzqQWDdoeW5bkr/AudOaXzyrYldTqXZFkN3MvspyTjeZXVlHiWNJo8jQzL6EQjKthF5sbFdOiNLJwdGSZzp4WT1XoHpbqMzIuNOZfWyiYVJTn2tIksfZwtp6UEaSYUFEl1tNprrKx7y0STKofWNddklTjNTHtLykYUpuWEdPqpJXpcHdytKccDGOeEtkfVw9mOfcyNNzVT2zYTJQhWhJtb7QwsKcSDafhEtYjmhcldvdyc63VTh4d09ekH14tK7DsbWIUT+wfG5qimpY"
];
let pass=-1, loop=false, frame=0, pending=null;
function drawBass() {
  const bins=Array.from(atob(bassPeaks[pass]),c=>c.charCodeAt(0)/255);
  // Keep the gaps between strokes on phones by grouping adjacent samples.
  const width=one('#bass-wave').clientWidth;
  const step=width<320?3:width<580?2:1;
  const values=Array.from({length:bins.length/step},(_,i)=>
    Math.max(...bins.slice(i*step,(i+1)*step)));
  draw(one('#bass-wave'),values,1000,100);
  draw(elapsed,values,1000,100);
}
function choose(i) {
  if(pass===i) return;
  pass=i;
  mark(choices,i);
  one('#bass-note').textContent=bassNotes[i];
  drawBass();
}
function showTime(t) {
  const pos=Math.min(1,Math.max(0,t/span));
  slider.value=Math.round(pos*1000);
  slider.setAttribute('aria-valuetext',(pos*span).toFixed(2)+' seconds');
  elapsed.style.setProperty('--at',pos*100+'%');
  one('#bass-clock').textContent=(pos*span).toFixed(2)+' / '+span.toFixed(2)+' s';
}
function move(i,t) {
  choose(i);
  t=Math.min(span-.001,Math.max(0,t));
  showTime(t);
  const position=i*span+t;
  if(bass.readyState) {
    pending=null;
    bass.currentTime=position;
  } else pending=position;
}
function updateBass() {
  cancelAnimationFrame(frame);
  if(pending===null && !bass.ended) {
    const time=bass.currentTime;
    if(loop && !bass.paused && time>=(pass+1)*span) move(pass,time-(pass+1)*span);
    else {
      choose(passAt(time));
      showTime(time-pass*span);
    }
  }
  if(!bass.paused) frame=requestAnimationFrame(updateBass);
}
function showBassPlay() {
  const on=!bass.paused;
  bassPlay.setAttribute('aria-label',on?'Pause comparison':'Play comparison');
  bassPlay.querySelector('path').setAttribute('d',on?'M7 5h6v22H7zM19 5h6v22h-6z':'M8 3 29 16 8 29z');
  updateBass();
}
function startBass() {
  stop();
  video.pause();
  bass.play().catch(error=>{
    if(error.name==='AbortError') return;
    showBassPlay();
    one('#bass-note').textContent='Playback unavailable. Download the WAV below.';
  });
}
function setLoop(on) {
  loop=on;
  loopButton.setAttribute('aria-pressed',String(on));
}
bass.onloadedmetadata=()=>{
  if(pending!==null) {
    bass.currentTime=pending;
    pending=null;
  }
};
bass.onplay=showBassPlay;
bass.onpause=showBassPlay;
bass.onseeked=updateBass;
bass.onended=()=>{
  move(loop?pass:0,0);
  if(loop) startBass();
};
bassPlay.onclick=()=>bass.paused?startBass():bass.pause();
loopButton.onclick=()=>setLoop(!loop);
slider.oninput=()=>move(pass,Number(slider.value)*span/1000);
choices.forEach((b,i)=>b.onclick=()=>{
  const time=pending??bass.currentTime;
  const offset=Math.max(0,time-passAt(time)*span);
  move(i,offset);
  startBass();
});
one('#hear').onclick=()=>{
  setLoop(false);
  move(0,0);
  startBass();
};
bass.controls=false;
one('#bass-player').hidden=false;
choose(0);
showTime(0);
if(window.ResizeObserver) new ResizeObserver(drawBass).observe(one('.bass-track'));

// Static preview servers without range support cannot reliably seek to B/C.
// Only cache this WAV locally when the server does not offer byte ranges.
if(/^https?:$/.test(location.protocol) && !navigator.connection?.saveData) {
  const url=bass.src;
  const prepareBass=async()=>{
    const head=await fetch(url,{method:'HEAD'});
    if(head.headers.get('accept-ranges')==='bytes') return;
    const r=await fetch(url);
    if(!r.ok) return;
    const blob=await r.blob();
    if(bass.paused && bass.currentTime===0 && pending===null) bass.src=URL.createObjectURL(blob);
  };
  prepareBass().catch(()=>{ /* The direct media URL stays available. */ });
}

const screenInfo=[
  ['Bass-Core-Dark','Bass Core with band 1 selected, a 160 Hz low shelf and the Iron circuit','Bass Core sends band 1 to Iron. The shelf stays at 0 dB. Switch to Full to hear the same settings across the entire mix.'],
  ['Split-Focus-Dark','Split view with orange transient and blue tonal spectra on a common axis','Orange traces the attack. Blue follows the sustain. Hold the display to compare the same moment before and after the bands.'],
  ['Split-History','Two seconds of transient and tonal activity behind the live spectra','The newest sound appears at the top. Horizontal flashes mark short hits. A sustained note leaves a vertical trail.'],
  ['Split-Focus-Mask-Dark','An orange masking overlay and a purple sidechain spectrum on the EQ grid','Route a second track to the sidechain. The dashed contour estimates masking before processing. Orange shows what remains.'],
  ['Six-Band-Lift-Dark','All six dynamic bands active, with the manual threshold and timing controls visible','Choose a bell or shelf for each band. Set threshold, ratio, attack and release by hand or start with Auto.']
];
views.forEach((b,i)=>b.onclick=()=>{
  mark(views,i);
  const [file,alt,note]=screenInfo[i], img=one('.screen img');
  img.src='media/'+file+'.png';
  img.alt=alt;
  one('.caption').textContent=note;
});
const modal=one('dialog');
document.querySelectorAll('.zoom').forEach(button=>button.onclick=()=>{
  const src=button.querySelector('img');
  const img=modal.querySelector('img');
  img.src=src.src; img.alt=src.alt;
  modal.showModal();
  syncMirror();
});
modal.onclick=e=>{if(e.target.tagName!=='IMG') modal.close();};
const voicings=[
  'Iron · The transformer responds to the level and recent history of the signal.',
  'Diode · Bias changes how the circuit rounds the two sides of the waveform.',
  'Bus · The channels share a supply that dips under load, then recovers.'
];
function showCircuit() {
  const i=Math.min(2,Math.floor(video.currentTime/2));
  mark(circuits,i);
  if(one('.circuit-note').textContent!==voicings[i]) one('.circuit-note').textContent=voicings[i];
}
video.onplay=()=>{bass.pause();stop();showCircuit();};
video.ontimeupdate=()=>{if(!video.paused)showCircuit();};
video.onseeked=showCircuit;
video.onended=()=>mark(circuits,-1);
circuits.forEach((b,i)=>b.onclick=()=>{
  stop();
  video.currentTime=i*2;
  showCircuit();
  video.play().catch(e=>{if(e.name!=='AbortError') one('.circuit-note').textContent='Use the video controls to start playback.';});
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){bass.pause();stop();video.pause();}});

// Mirror Patch has no audio stream. Respect reduced motion and pause offscreen.
const mirror = one('#mirror'), motion = one('#motion');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let animate = !reduce.matches && !navigator.connection?.saveData;
let visible = false;
function motionLabel() {
  const paused = mirror.paused;
  motion.setAttribute('aria-label',(paused?'Play':'Pause')+' Mirror Patch animation');
  motion.querySelector('path').setAttribute('d',paused?'M6 3 21 12 6 21Z':'M5 4h5v16H5zM14 4h5v16h-5z');
}
function syncMirror() {
  if(animate && visible && !document.hidden && !modal.open) {
    mirror.muted = true;
    mirror.play().catch(motionLabel);
  } else mirror.pause();
}
motion.hidden = false;
mirror.onplaying = () => { mirror.classList.add('ready'); motionLabel(); };
mirror.onpause = motionLabel;
mirror.onerror = () => { mirror.classList.remove('ready'); motion.hidden = true; };
motion.onclick = () => { animate = mirror.paused; syncMirror(); };
reduce.onchange = () => { animate = !reduce.matches; syncMirror(); };
document.addEventListener('visibilitychange',syncMirror);
modal.addEventListener('close',syncMirror);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  syncMirror();
}).observe(mirror);
