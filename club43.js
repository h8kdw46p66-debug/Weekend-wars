// Weekend Wars · ledenboek
window.Club43=(()=>{
const $=id=>document.getElementById(id);
let ctx=null,data=null,photos={},run=0,writing=false,stale=false;
const questions=['Welk talent maakt jou onmisbaar als de twaalfde gast zich meldt?','Wat is jouw grootste zwakte na 23.00 uur, als de laatste bel klinkt?','Aan wie zou jij het geheim van de verzegelde envelop nooit toevertrouwen?','Waarvoor zou jij een groepslid verraden als de rekening € 0,00 bedraagt?','Je handtekening staat op de bon. Hoe verdedig je je als de groep jou beschuldigt?'];
const dates=['2027-01-10','2027-01-24','2027-02-07','2027-02-21','2027-03-07','2027-03-21','2027-03-25'];
const labels=['Het toelatingsverhoor','De persoonlijkheidstest','De geheime stemming','Het verdwenen fotoarchief','Post van het genootschap','De laatste waarschuwing','Het reisarchief'];
const gates={info:'2027-04-08',mystery:'2027-03-25',planning:'2027-04-22',team:'2027-05-06',missions:'2027-05-06',witness:'2027-05-06',ranking:'2027-05-06'};
const activities=['Wie verkoopt per ongeluk ons geheim voor een bitterbal?','Wie komt met elf alibi’s voor vijf minuten?','Wie krijgt de hele groep om 03.00 uur nog op de dansvloer?'];
function el(tag,txt='',cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=txt;return e}
function btn(txt,fn,cls=''){let b=el('button',txt,cls);b.type='button';b.onclick=fn;return b}
function date(d){return new Date(d+'T12:00Z').toLocaleDateString('nl-NL',{day:'numeric',month:'long'})}
function me(){return data?.members.find(p=>p.id===ctx?.id)}
function stage(){return data?dates.filter(d=>data.day>=d).length:0}
function locked(view){return !!(gates[view]&&(!data||(!data.staff&&data.day<gates[view])))}
function locks(){ $('concept46').hidden=!data?.staff;
 for(const b of document.querySelectorAll('button[data-view]')){
 const v=b.dataset.view;if(!gates[v])continue;
 b.disabled=locked(v);b.classList.toggle('locked43',b.disabled);
 if(b.disabled){b.title='Opent op '+date(gates[v]);b.setAttribute('aria-label',(b.querySelector('strong')?.textContent||b.textContent)+' · '+b.title);b.dataset.unlock=b.title}
 else if(b.dataset.unlock){b.removeAttribute('aria-label');b.removeAttribute('title');delete b.dataset.unlock}
 }
 $('nextEvent').classList.toggle('quiet43',locked('planning'));
 $('reward40').classList.toggle('quiet43',locked('missions'));
 $('points').parentElement.classList.toggle('quiet43',locked('ranking'));
 $('points').parentElement.parentElement.classList.toggle('one43',locked('ranking'));
 $('pack9').parentElement.classList.toggle('quiet43',!!(!data||(!data.staff&&data.day<'2027-04-08')));
 $('packStatus46').hidden=!!(data&&(data.staff||data.day>='2027-04-08'));
 $('release43').hidden=!!!(!data||(!data.staff&&data.day<'2027-04-08'));
 $('stats40').classList.toggle('quiet43',locked('missions'));$('place40').classList.toggle('quiet43',locked('ranking'));
}
function reset(){
 window.Edition44.stop();run++;ctx=null;data=null;photos={};writing=false;stale=false;
 for(const id of ['book43','story43','summary43','edit43','message43','private43'])$(id).replaceChildren();
 $('refresh43').hidden=true;$('new43').hidden=true;locks()
}
async function request(op,payload={}){
 const t=run,c=ctx;if(!c)return;
 const r=await c.rpc(op,payload);if(t!==run)return;
 if(r.error)throw r.error;return r.data
}
function error(e){$('message43').textContent=e?.code==='PGRST202'?'De online profielen wachten op update WW9-043.':e?.message||'Verbinding mislukt. Probeer opnieuw.'}
async function save(op,payload){
 if(writing||!ctx)return;let t=run;writing=true;
 const status=$('message43');status.textContent='Opslaan…';
 try{const x=await request(op,payload);if(!x||run!==t)return;
 data=x;status.textContent='Opgeslagen. In de voorpret zijn geen punten te verdienen.';
 if(op==='photo'){photos=await request('photos')||{};if(run!==t)return;ctx.syncPhoto(photos[ctx.id])}
 if(op==='answers'){ctx.store('draft43','');$('edit43').open=false}
 render();if(op==='archive')await album();if(run===t)status.scrollIntoView({block:'center'})
 }catch(e){if(run===t){error(e);status.scrollIntoView({block:'center'})}}
 finally{if(t===run)writing=false}
}
function pic(url,name){if(!url?.startsWith('data:image/jpeg;base64,'))return el('b',name[0],'portrait43');const im=el('img','','portrait43');im.src=url;im.alt=name;return im}
function editor(){
 const p=me(),box=$('edit43');box.replaceChildren();box.open=!p.answers;
 box.append(el('summary',p.answers?'Mijn antwoorden wijzigen':'Start het toelatingsverhoor'),el('p','Alle elf leden kunnen je antwoorden lezen. Je mag ze later aanpassen.','muted'));
 const form=el('form');let draft;
 try{draft=JSON.parse(ctx.get('draft43')||'null')}catch{}
 const fields=[...questions,p.extra].map((q,i)=>{
 const l=el('label',(i+1)+' · '+q),a=el('textarea');a.rows=2;a.maxLength=200;a.required=true;a.value=draft?.[i]??p.answers?.[i]??'';l.append(a);form.append(l);return a});
 form.oninput=()=>ctx.store('draft43',JSON.stringify(fields.map(a=>a.value)));
 form.append(el('button','Deel mijn antwoorden met de groep'));
 form.onsubmit=e=>{e.preventDefault();const answers=fields.map(a=>a.value.trim());if(answers.some(s=>!s)){fields[answers.indexOf('')].focus();return}
 if(p.role==='De Woordvoerder'&&answers[5].split(/\s+/).length>5){fields[5].setCustomValidity('Maximaal vijf woorden. Echt.');fields[5].reportValidity();fields[5].oninput=()=>fields[5].setCustomValidity('');return}
 save('answers',{answers})};box.append(form)
}
function directory(){
 const box=$('book43');box.replaceChildren();
 for(const p of data.members){
 const d=el('details','','member43'),head=el('summary'),label=el('span');label.append(el('strong',p.name+(p.id===ctx.id?' · jij':'')),el('small',p.role));head.append(pic(photos[p.id],p.name),label);d.append(head,el('p',p.bio),el('p','Risico · '+p.risk,'hint42'));
 if(p.quiz)d.append(el('strong','Speltype · '+p.quiz));
 if(p.answers)[...questions,p.extra].forEach((q,i)=>d.append(el('small',q),el('p',p.answers[i])));else d.append(el('small','Het verhoor volgt nog.'));box.append(d)
 }
}
function quiz(box){
 const form=el('form');const sets=[['Je vindt een sleutel.','Zoek het slot.','Zoek iemand met een kaart.','Doe alsof ik de deur al ken.'],['Iemand liegt.','Vergelijk de tijden.','Vraag een ander om hulp.','Bluf dat ik bewijs heb.'],['De groep zit vast.','Bestudeer de bon.','Deel alle aanwijzingen.','Leg een vals spoor.'],['De finale nadert.','Controleer de feiten.','Smeed een verbond.','Zet mijn pokerface op.']];
 const types=['Speurneus','Pactmaker','Bluffer'];const fields=sets.map(([q,...options])=>{const s=el('select');s.required=true;s.add(new Option('Maak een keuze',''));options.forEach((v,i)=>s.add(new Option(v,String(i))));const l=el('label',q);l.append(s);form.append(l);return s});
 form.append(el('button','Ontdek en deel mijn speltype'));form.onsubmit=e=>{e.preventDefault();const scores=[0,0,0];fields.forEach((f,i)=>scores[+f.value]+=i===3?1.1:1);save('quiz',{quiz:types[scores.indexOf(Math.max(...scores))]})};
 if(me().quiz)box.append(el('p','Jij bent een '+me().quiz+'.','hint42'));box.append(form)
}
function votes(box){
 if(stage()>=4){
 if(!data.results){box.append(el('p','De stemming is gesloten. Bij minder dan drie inzendingen blijft de uitslag geheim.'));return}
 activities.forEach((q,i)=>{box.append(el('strong',q));const line=Object.entries(data.results[i]).sort((a,b)=>b[1]-a[1]).map(([id,count])=>data.members.find(p=>p.id===id)?.name+' ('+count+')').join(' · ');box.append(el('p',line))});return}
 box.append(el('p','Tot en met 20 februari. De groep ziet vanaf 21 februari alleen de totalen, bij minimaal drie inzendingen. Je laatste stem telt.','muted'));
 const form=el('form');let fields=activities.map(q=>{const l=el('label',q),s=el('select');s.required=true;s.add(new Option('Kies een lid',''));data.members.filter(p=>p.id!==ctx.id).forEach(p=>s.add(new Option(p.name,p.id)));l.append(s);form.append(l);return s});form.append(el('button',data.voted?'Stemmen vervangen':'Stemmen indienen'));form.onsubmit=e=>{e.preventDefault();save('vote',{votes:fields.map(s=>s.value)})};box.append(form)
}
async function image43(file){
 if(!file||file.size>15000000||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error('Kies een PNG, JPG of WebP tot 15 MB.');
 const im=await createImageBitmap(file);try{
 const canvas=document.createElement('canvas'),f=Math.min(1,840/Math.max(im.width,im.height));canvas.width=Math.max(1,Math.round(im.width*f));canvas.height=Math.max(1,Math.round(im.height*f));canvas.getContext('2d').drawImage(im,0,0,canvas.width,canvas.height);
 for(const q of [.8,.62,.44]){const url=canvas.toDataURL('image/jpeg',q);if(url.length<400000)return url}
 throw Error('De foto is te groot. Kies een kleinere foto.')}finally{im.close()}
}
async function album(){
 const box=$('album43');if(!box)return;box.replaceChildren(el('small','Foto’s ophalen…'));
 try{const imgs=await request('album');if(!imgs||!box.isConnected)return;box.replaceChildren();
 for(const [id,v] of Object.entries(imgs)){const owner=data.members.find(p=>p.id===id);if(!owner)continue;const im=pic(v.image,owner.name);im.className='archive43';box.append(im,el('p',owner.name+' · '+(v.caption||'Zonder titel')))}
 if(!box.childElementCount)box.append(el('p','Wie deelt de eerste foto?'))
 }catch(e){if(box.isConnected)box.textContent='Ophalen mislukt.'}
}
function archive(box){
 const file=el('input');file.type='file';file.accept='image/jpeg,image/png,image/webp';const l=el('label','Kies een oude foto die je met de groep mag delen.');l.append(file);
 const cap=el('input');cap.placeholder='Welk weekend was dit?';cap.maxLength=160;
 const list=el('div');list.id='album43';box.append(l,cap,btn('Deel of vervang mijn archieffoto',async()=>{const t=run;try{const image=await image43(file.files[0]);if(run===t)save('archive',{image,caption:cap.value.trim()})}catch(e){if(run===t)error(e)}}),btn('Mijn archieffoto verwijderen',()=>{if(confirm('Je eigen archieffoto verwijderen?'))save('archive',{image:''})},'secondary'),btn('Bekijk het album',album,'secondary'),list)
}
function render(){
 const p=me();if(!p)return;
 const k=stage(),box=$('story43'),summary=$('summary43');box.replaceChildren();summary.replaceChildren();
 summary.append(el('p',p.role,'eyebrow'),el('h2',!p.answers?'Je eerste stap':k?labels[k-1]:'Je dossier is compleet'),el('p',!p.answers?'Beantwoord zes vragen. De groep kan je antwoorden lezen. Dit levert geen punten op.':'In het ledenboek vind je de hele groep en de voorpret.'),btn(!p.answers?'Start mijn verhoor':'Open het ledenboek',()=>showGameView('club')));
 $('private43').replaceChildren(el('summary','Alleen voor jou · '+p.role),el('p',data.note||'Je persoonlijke bericht wordt op 7 maart vrijgegeven. De geheime spelrol verschijnt in het dossier na de loting en opening.'));
 $('refresh43').hidden=false;editor();directory();locks();
 $('share43').hidden=false;$('erase43').hidden=!p.hasPhoto;
 const entries=dates.map((d,i)=>({d,i})).sort((a,b)=>(a.i<k&&b.i<k)?b.i-a.i:a.i-b.i);
 for(const {d,i} of entries){
 if(i>=k){box.append(el('div',date(d)+' · '+labels[i],'panel42 muted'));continue}
 const block=el('details','','fold41');block.append(el('summary',date(d)+' · '+labels[i]));block.open=i===k-1&&i!==0;
 if(i===0)block.append(el('p','Jouw eerste opdracht is het toelatingsverhoor bovenaan. Alles in de voorpret is zonder punten.'));
 if(i===1)quiz(block);if(i===2)votes(block);if(i===3)archive(block);
 if(i===4)block.append(btn('Open mijn privébericht',()=>{showGameView('profile');$('private43').open=true;$('private43').scrollIntoView()}));
 if(i===5)block.append(el('p','Onder de twaalfde stoel hangt een envelop. Op het papier staan twee handtekeningen met dezelfde voornaam. Over vier dagen gaat de eerste reisbrief open. Wie van jullie weet nog wie er in Groningen bij was?'));
 if(i===6)block.append(btn('Open het dossier',()=>showGameView('mystery')));box.append(block)
 }
 notify();$('new43').hidden=true;stale=false
}
function notify(){
 if(!data||!ctx)return;
 const k=stage();if(!$('view-club').hidden)ctx.store('seen43',String(k));
 ctx.alert('club',k>1&&k>Number(ctx.get('seen43'))?'Nieuw · '+labels[k-1]:null)
}
async function start(c){
 ctx=c;const t=run;try{const x=await request('read');if(!x?.members||t!==run)return;data=x;window.Edition44.clock(x.day);render();
 if(x.members.some(v=>v.hasPhoto)){const result=await request('photos');if(t!==run||!result)return;photos=result;directory();if(photos[c.id]&&!c.get('face'))c.syncPhoto(photos[c.id])}
 }catch(e){if(t===run)error(e)}
}
async function poll(){
 if(!ctx||writing||!data||document.hidden)return;
 try{const x=await request('check');if(!x)return;if(x.day!==data.day||x.revision!==data.revision){
 if($('view-club').hidden){await start(ctx);ctx.refreshAlerts()}else{stale=true;$('new43').hidden=false}
 }}catch{}
}
$('refresh43').onclick=()=>start(ctx);$('share43').onclick=()=>{const image=ctx?.get('face');if(!image){$('photoMsg40').textContent='Kies en bewaar eerst een foto op dit toestel.';return}if(confirm('Deze profielfoto delen met alle elf leden?'))save('photo',{image})};
$('erase43').onclick=()=>{if(confirm('De gedeelde profielfoto verwijderen?'))save('photo',{image:''})};
document.addEventListener('wwview',e=>{if(e.detail==='club'&&ctx){notify();if(stale)start(ctx)}});
document.addEventListener('visibilitychange',poll);return {reset,start,poll,locked}
})();