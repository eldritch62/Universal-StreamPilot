const DEFAULTS={globalEnabled:true,allowedSites:["stardusttv.dramafren.org"],autoNext:false,mutedFallback:true};
let settings={...DEFAULTS},currentHost="";
const $=id=>document.getElementById(id);
function normalize(value){
 let s=String(value||"").trim().toLowerCase();if(!s)return "";
 try{if(!s.includes("://"))s="https://"+s;return new URL(s).hostname.toLowerCase().replace(/^www\./,"");}catch(_){return "";}
}
function isAllowed(host){return (settings.allowedSites||[]).some(d=>host===d||host.endsWith("."+d));}
function save(patch,msg="Settings saved"){
 settings={...settings,...patch};
 chrome.storage.sync.set(patch,()=>{if(chrome.runtime.lastError){$("status").textContent="Could not save settings.";return;}
 $("status").textContent=msg;render();setTimeout(()=>{if($("status").textContent===msg)$("status").textContent="";},1500);});
}
function render(){
 $("globalEnabled").checked=!!settings.globalEnabled;
 $("currentHost").textContent=currentHost||"This page";
 $("currentEnabled").checked=!!currentHost&&isAllowed(currentHost);
 $("currentEnabled").disabled=!currentHost;
 $("currentState").textContent=!currentHost?"Open a normal website to manage it":(isAllowed(currentHost)?"Autoplay allowed on this website":"Autoplay blocked on this website");
 $("mutedFallback").checked=!!settings.mutedFallback;$("autoNext").checked=!!settings.autoNext;
 const list=$("siteList");list.replaceChildren();
 const domains=[...new Set(settings.allowedSites||[])].sort();
 if(!domains.length){const e=document.createElement("div");e.className="empty";e.textContent="No approved websites. Add a domain below.";list.append(e);}
 for(const domain of domains){
  const row=document.createElement("div");row.className="row site-row";
  const info=document.createElement("div");info.className="grow";
  const title=document.createElement("div");title.className="site-title";title.textContent=domain;
  const sub=document.createElement("div");sub.className="small";sub.textContent="Autoplay permitted";
  info.append(title,sub);
  const remove=document.createElement("button");remove.className="danger";remove.textContent="Remove";
  remove.addEventListener("click",()=>save({allowedSites:(settings.allowedSites||[]).filter(x=>x!==domain)},"Website removed"));
  row.append(info,remove);list.append(row);
 }
}
async function activeHost(){
 try{const tabs=await chrome.tabs.query({active:true,currentWindow:true});const url=tabs?.[0]?.url;if(!url)return "";
 const u=new URL(url);return ["http:","https:"].includes(u.protocol)?u.hostname.toLowerCase().replace(/^www\./,""):"";
 }catch(_){return "";}
}
document.addEventListener("DOMContentLoaded",async()=>{
 chrome.storage.sync.get(DEFAULTS,d=>{settings={...DEFAULTS,...d};render();});
 currentHost=await activeHost();render();
 $("globalEnabled").addEventListener("change",e=>save({globalEnabled:e.target.checked},e.target.checked?"Global AutoPlay enabled":"Global AutoPlay disabled"));
 $("currentEnabled").addEventListener("change",e=>{
  if(!currentHost)return;const set=new Set(settings.allowedSites||[]);
  if(e.target.checked)set.add(currentHost);
  else [...set].forEach(d=>{if(currentHost===d||currentHost.endsWith("."+d))set.delete(d);});
  save({allowedSites:[...set]},e.target.checked?"Autoplay enabled for this website":"Autoplay disabled for this website");
 });
 $("mutedFallback").addEventListener("change",e=>save({mutedFallback:e.target.checked}));
 $("autoNext").addEventListener("change",e=>save({autoNext:e.target.checked}));
 function add(){const d=normalize($("newSite").value);if(!d){$("status").textContent="Enter a valid domain, e.g. example.com";return;}
 const set=new Set(settings.allowedSites||[]);set.add(d);$("newSite").value="";save({allowedSites:[...set]},d+" added");}
 $("addSite").addEventListener("click",add);$("newSite").addEventListener("keydown",e=>{if(e.key==="Enter")add();});
});