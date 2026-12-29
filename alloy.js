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
one('#hear').onclick=()=>listen(0,true);
const screenInfo=[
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
video.onplay=()=>{stop();showCircuit();};
video.ontimeupdate=()=>{if(!video.paused)showCircuit();};
video.onseeked=showCircuit;
video.onended=()=>mark(circuits,-1);
circuits.forEach((b,i)=>b.onclick=()=>{
  stop();
  video.currentTime=i*2;
  showCircuit();
  video.play().catch(e=>{if(e.name!=='AbortError') one('.circuit-note').textContent='Use the video controls to start playback.';});
});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();video.pause();}});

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
