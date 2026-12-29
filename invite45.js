window.Invite45=(()=>{
const $=id=>document.getElementById(id),select=$('who45'),canvas=$('card45'),ctx=canvas.getContext('2d'),msg=$('text45');
function draw(){
 const name=select.value;if(!name)return;
 $('feedback45').textContent='';
 const grad=ctx.createLinearGradient(0,0,1080,1350);grad.addColorStop(0,'#651d35');grad.addColorStop(.65,'#25131e');grad.addColorStop(1,'#130f14');
 ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1350);
 ctx.strokeStyle='#cb9d75';ctx.lineWidth=2;ctx.strokeRect(44,44,992,1262);ctx.strokeRect(55,55,970,1240);
 const gold='#ebc699',white='#fff3e5';
 function line(text,y,font,color=white){ctx.font=font;ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(text,540,y,890)}
 line('W E E K E N D   W A R S     /     2 0 2 7',151,'bold 28px sans-serif',gold);
 ctx.save();ctx.translate(540,372);
 for(let i=0;i<12;i++){ctx.rotate(Math.PI/6);ctx.fillStyle=i===11?'#f0c083':'#b47080';ctx.fillRect(-21,-164,42,37);ctx.fillRect(-21,-175,42,6)}
 ctx.beginPath();ctx.arc(0,0,106,0,Math.PI*2);ctx.stroke();ctx.restore();
 line('XII',399,'italic 76px Georgia, serif',gold);
 line('De twaalfde stoel',686,'italic 108px Georgia, serif');
 line('Persoonlijk voor '+name,783,'46px Georgia, serif',gold);
 line('Elf namen op de lijst. Twaalf glazen op tafel.',895,'38px Georgia, serif');
 line('Op de lege plek ligt een envelop.',951,'38px Georgia, serif');
 line('Jij herkent het handschrift.',1007,'italic 38px Georgia, serif');
 line('6  –  9   M E I   2 0 2 7',1152,'bold 39px sans-serif',gold);
 line('D E   M O O S H O A F Z E N G E R S',1242,'24px sans-serif');
 msg.value=name+', wie heeft de twaalfde stoel gereserveerd?\n\nJe persoonlijke uitnodiging voor 6–9 mei 2027 ligt klaar. Open deze link op de telefoon waarmee je gaat spelen.\n\n'+new URL('04_test_login.html?v=47',location.href).href+'\n\nKies ‘Ik ben nieuw’. Plak de code die je apart krijgt. Koppel je e-mailadres en kies een wachtwoord. Als je een bevestigingsmail krijgt, open dan eerst de link daarin.\n\nHoud de bestemming nog even voor jezelf. Iedereen mag de drie zegels zelf verbreken.\n\nDe Mooshoafzengers'
}
select.onchange=draw;
$('png45').onclick=()=>{const a=document.createElement('a');a.href=canvas.toDataURL();a.download='Weekend-Wars-'+select.value+'.png';a.click()};
$('copy45').onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);$('feedback45').textContent='Bericht gekopieerd.'}catch{msg.focus();msg.select();$('feedback45').textContent='Kopieer de geselecteerde tekst.'}};
function reset(){select.replaceChildren();canvas.width=1080;msg.value='';$('feedback45').textContent='';$('send45').open=false}
function fill(list){if(!list.length){reset();return}const old=select.value;select.replaceChildren(...list.map(p=>new Option(p.name,p.name)));select.value=list.find(p=>p.name===old)?.name||list.find(p=>p.name==='Natalie')?.name||list[0].name;draw()}
;['De kaart en de link openen op Natalies telefoon.','Installeren en aanmelden met haar eigen code.','De drie zegels oplossen zonder de stad vooraf te zien.','Profiel en verhoor invullen en foto delen.','Controleren of haar antwoorden op jouw toestel verschijnen.','Spelersdashboard en spelleidersdashboard openen.','App sluiten en opnieuw openen zonder uit te loggen.'].forEach((s,i)=>{const label=document.createElement('label'),b=document.createElement('input'),key='ww45.pilot.'+i;b.type='checkbox';try{b.checked=localStorage.getItem(key)==='1'}catch{}b.onchange=()=>{try{localStorage.setItem(key,b.checked?'1':'0')}catch{}};label.append(b,s);$('check45').append(label)});
return {fill,reset}
})();