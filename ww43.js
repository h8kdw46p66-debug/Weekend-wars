(()=>{
let prompt43,reg;
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw43.js').then(r=>reg=r).catch(()=>{});
addEventListener('beforeinstallprompt',e=>{if(document.getElementById('device43')){e.preventDefault();prompt43=e;init()}});
function init(){
 const box=document.getElementById('device43');if(!box)return;
 const opened=box.firstChild?.open;
 box.innerHTML='<details><summary>App installeren (optioneel)</summary><p>'+(standalone?'Geopend als app.':'Je kunt direct in je browser spelen. Wil je liever een app-icoon? Installeer dan vóór je de code gebruikt en open de app vanaf het beginscherm. Op iPhone kies je in Safari Delen → Zet op beginscherm. Kies op Android in het browsermenu App installeren.')+'</p><p>Al aangemeld? Blijf op dit toestel ingelogd. Vraag bij verlies van toegang de organisator om een herstelcode.</p><a href="voorpret.ics" download>Herinneringen in je agenda</a></details>';
 const d=box.firstChild;d.open=!!opened;if(document.getElementById('install45'))document.getElementById('install45').hidden=standalone;
 function button(txt,fn){const b=document.createElement('button');b.type='button';b.textContent=txt;b.onclick=fn;d.append(b);return b}
 if(prompt43&&!standalone)button('Installeer Weekend Wars',async e=>{e.target.disabled=true;await prompt43.prompt();prompt43=null});
 if(!document.getElementById('dashboard')||!('Notification'in window)||!('serviceWorker'in navigator))return;
 try{
 const active=()=>Notification.permission==='granted'&&localStorage.getItem('ww43.on')==='1';
 const label=()=>active()?'Meldingen uitzetten':'Meldingen bij geopende app aanzetten';
 const b=button(label(),async()=>{try{if(active())localStorage.removeItem('ww43.on');else if(await Notification.requestPermission()==='granted'){await navigator.serviceWorker.ready;localStorage.setItem('ww43.on','1')}else b.textContent='Geen toestemming voor meldingen';if(Notification.permission==='granted')b.textContent=label()}catch{b.textContent='Meldingen niet beschikbaar'}});
 }catch{}
}
document.addEventListener('DOMContentLoaded',init);
window.WWDevice={alerts(list){try{
 if(!reg?.active||!list.length||localStorage.getItem('ww43.on')!=='1'||Notification.permission!=='granted')return;
 let h=0;for(const c of JSON.stringify(list))h=(h*31+c.charCodeAt(0))|0;
 if(localStorage.getItem('ww43.last')===String(h))return;
 localStorage.setItem('ww43.last',String(h));reg.showNotification('Weekend Wars',{body:'Er ligt iets voor je klaar. Open je dashboard.',tag:'ww43',icon:'ww192.png'}).catch(()=>{})
 }catch{}}}
})();