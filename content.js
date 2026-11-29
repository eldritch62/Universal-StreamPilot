(() => {
"use strict";
if (window.__streamPilotLoaded) return;
window.__streamPilotLoaded = true;
const defaults={globalEnabled:true,allowedSites:["stardusttv.dramafren.org"],autoNext:false,mutedFallback:true};
let settings={...defaults}, ready=false;
const pausedByUser=new WeakSet(), hooked=new WeakSet(), host=location.hostname.toLowerCase();
function allowed(){
  return ready && settings.globalEnabled && (settings.allowedSites||[]).some(d=>host===d||host.endsWith("."+d));
}
function nextEpisode(){
  if(!allowed()) return;
  const selectors=[".jw-icon-next",".vjs-next-button",".plyr__control[data-plyr='next']",
    "button[aria-label*='next episode' i]","button[title*='next episode' i]",
    "a[aria-label*='next episode' i]","a[title*='next episode' i]"];
  for(const s of selectors){const e=document.querySelector(s);if(e&&e.getBoundingClientRect().width&&!e.disabled){e.click();return;}}
  const el=[...document.querySelectorAll("button,a,[role='button']")].find(e=>{
    const t=(e.getAttribute("aria-label")||e.title||e.innerText||"").trim().toLowerCase().replace(/\s+/g," ");
    return ["next episode","next ep","play next episode"].includes(t)&&e.getBoundingClientRect().width&&!e.disabled;
  });
  if(el) el.click();
}
function hook(v){
  if(hooked.has(v)) return;
  hooked.add(v);
  // Treat every pause as intentional: never fight the page or user by restarting it.
  v.addEventListener("pause",()=>pausedByUser.add(v));
  // A subsequent play (user pressed Play or the player explicitly resumed) unlocks it.
  v.addEventListener("play",()=>pausedByUser.delete(v));
  v.addEventListener("ended",()=>{if(allowed()&&settings.autoNext&&!pausedByUser.has(v))setTimeout(nextEpisode,700);});
}
function visible(e){return !!e&&!!e.getBoundingClientRect&&e.getBoundingClientRect().width>0&&getComputedStyle(e).visibility!=="hidden";}
function playVideo(v){
  if(!(v instanceof HTMLVideoElement)) return;
  hook(v);
  if(!allowed()||pausedByUser.has(v)||!v.paused||v.ended) return;
  v.autoplay=true; v.playsInline=true;
  let p; try{p=v.play();}catch(_){return;}
  if(p&&p.catch)p.catch(()=>{
    if(!allowed()||!settings.mutedFallback||pausedByUser.has(v)||!v.paused||v.muted)return;
    v.muted=true;
    try{const m=v.play();if(m&&m.catch)m.catch(()=>{});}catch(_){}
  });
  const root=v.closest(".video-js,.plyr,.jwplayer,.flowplayer,.artplayer-app,[class*='player'],[id*='player']")||v.parentElement;
  if(root&&!pausedByUser.has(v)){
    for(const s of [".vjs-big-play-button",".plyr__control--overlaid",".jw-icon-playback",".dplayer-play-icon",".artplayer-play"]){
      const b=root.querySelector(s);if(visible(b)){b.click();break;}
    }
  }
}
function scan(root){
  if(!allowed()||!root)return;
  if(root instanceof HTMLVideoElement){playVideo(root);return;}
  if(root.querySelectorAll)root.querySelectorAll("video").forEach(playVideo);
}
try{
 chrome.storage.sync.get(defaults,d=>{if(chrome.runtime.lastError)return;settings={...defaults,...d};ready=true;scan(document);});
 chrome.storage.onChanged.addListener((c,a)=>{if(a!=="sync")return;for(const [k,v] of Object.entries(c))settings[k]=v.newValue;if(allowed())scan(document);});
}catch(_){}
const observer=new MutationObserver(rs=>{if(!allowed())return;for(const r of rs)for(const n of r.addedNodes)if(n.nodeType===1)scan(n);});
if(document.documentElement)observer.observe(document.documentElement,{childList:true,subtree:true});
setInterval(()=>scan(document),3000);
})();