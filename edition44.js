window.Edition44=(()=>{
const $=id=>document.getElementById(id);
const events=[
['01-10','Het toelatingsverhoor','Zes vragen voor je dossier. Wat doet jouw handtekening op een bon van nul euro?'],
['01-24','De persoonlijkheidstest','Je vindt een sleutel. Zoek je het slot, zoek je een bondgenoot of doe je alsof je de deur al kent?'],
['02-07','Geheime stemming','Wie verkoopt per ongeluk ons geheim voor een bitterbal?'],
['02-21','Het verdwenen fotoarchief','Deel een foto van een eerder weekend. Wie staat er eigenlijk op? De stemuitslag verschijnt vanaf drie inzendingen.'],
['03-07','Persoonlijke post','Een privébericht over je eigen codenaam wacht in je profiel.'],
['03-21','De laatste waarschuwing','Twee handtekeningen met dezelfde voornaam. Wie was er in Groningen bij?'],
['03-25','Het reisarchief','Open het dossier en lees de eerste reisbrief.'],
['04-08','Paklijst en verblijf','Bekijk het adres en vink je spullen af op je toestel.'],
['04-22','De planning','Bekijk de vrijgegeven activiteiten per dag.'],
['05-06','Weekend Wars','De missies, teams en ranglijst gaan open.']];
let timer,revision=0;
function node(tag,t){const n=document.createElement(tag);n.textContent=t;return n}
function stop(){clearInterval(timer);$('clock44')?.replaceChildren()}
function clock(day){
 stop();const next=events.find(e=>'2027-'+e[0]>day),box=$('clock44');if(!box||!next)return;
 const time=Date.parse('2027-'+next[0]+'T00:00:00'+(next[0]<'03-28'?'+01:00':'+02:00'));
 const label=node('span','Volgende onthulling · '+next[1]),value=node('strong','');box.append(label,value);
 function tick(){const m=Math.ceil((time-Date.now())/60000);value.textContent=m<=0?'Vernieuw je dashboard':Math.floor(m/1440)+' d  '+Math.floor(m%1440/60)+' u  '+m%60+' min'}
 tick();timer=setInterval(tick,15000)
}
function clear(){revision++;$('desk44').hidden=true;for(const id of ['people44','future44','proof44','total44'])$(id).replaceChildren();$('template44').value=''}
async function desk(x,read){
 const t=++revision,people=x.members||[],future=$('future44');
 $('desk44').hidden=!people.length;if(!people.length)return;
 future.replaceChildren();
 function preview(title,body){const d=node('details','');d.append(node('summary',title),node('p',body));future.append(d)}
 for(const [date,title,desc] of events)preview(date.slice(3)+' / '+date.slice(0,2)+'  ·  '+title,desc);
 for(const a of x.items.filter(v=>Date.parse(v.opens)>Date.now()).sort((a,b)=>Date.parse(a.opens)-Date.parse(b.opens)))preview(new Date(a.opens).toLocaleString('nl-NL',{timeZone:'Europe/Berlin'})+' · '+a.title,[a.body,a.place].filter(Boolean).join(' · '));
 let members;try{const r=await read();if(r.data?.staff)members=r.data.members}catch{}
 if(t!==revision)return;
 const box=$('people44');box.replaceChildren();let done=0;
 for(const p of people){const m=members?.find(q=>q.id===p.id);if(m?.answers)done++;
 const line=node('div','');line.append(node('strong',p.name),node('span',p.linked?'Gekoppeld':p.active?'Uitgenodigd':'Geen code'),node('span',!m?'Onbekend':m.answers?'✓ Ingevuld':'Nog open'));box.append(line)}
 $('total44').textContent=people.filter(p=>p.linked).length+' / '+people.length+' gekoppeld · '+(members?done+' / '+people.length+' ingevuld':'verhoren niet beschikbaar');
}
addEventListener('DOMContentLoaded',()=>{
 const form=$('news42');if(!form)return;
 const f=form.elements,templates=[null,['De twaalfde stoel','Elf uitnodigingen. Twaalf couverts. Open je ledenboek en vertel ons wat jij weet.'],['Je verklaring ontbreekt','Heb je het verhoor al ingevuld? Onder Ledenboek vind je de zes vragen.'],['Post van de Mooshoafzengers','Er ligt een nieuwe envelop voor je klaar. Kijk onder Voorpret in het ledenboek.']];
 function proof(){const v=f.opens.value;$('proof44').replaceChildren(node('small','Voorbeeld · '+($('to42').selectedOptions[0]?.textContent||'Alle deelnemers')+' · '+(v?v.replace('T',' '):'direct')),node('h3',f.namedItem('title').value||'Je titel'),node('p',f.namedItem('body').value||'Hier verschijnt je bericht.'))}
 $('template44').onchange=()=>{const pair=templates[$('template44').selectedIndex];if(!pair)return;if((f.namedItem('title').value||f.namedItem('body').value)&&!confirm('Huidige titel en tekst vervangen?'))return;
 f.namedItem('title').value=pair[0];f.namedItem('body').value=pair[1];proof();$('template44').value=''};
 form.addEventListener('input',proof);form.addEventListener('reset',()=>setTimeout(proof));proof()
});
return {clear,desk,clock,stop}
})();