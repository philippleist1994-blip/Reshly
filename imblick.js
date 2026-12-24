(()=>{
const day=(d=new Date())=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),plus=n=>{const d=new Date();d.setDate(d.getDate()+n);return day(d)};
const next=(m,d)=>{let y=new Date().getFullYear(),s=()=>y+"-"+String(m).padStart(2,0)+"-"+String(d).padStart(2,0);if(s()<day())y++;return s()};
let B={setup:null,tasks:[]},F=null,found=[];try{B=JSON.parse(localStorage.getItem("se_ib"))||B}catch(e){}
const put=()=>{ls("se_ib",JSON.stringify(B));draw()};
const age=k=>(Date.now()-new Date(k+"-15"))/315576e5;
/* Titel, Gruppe, Bedingung, Intervall in Tagen, Vorlauf, [Monat,Tag], Einkauf */
const kid=(a,b)=>s=>s.kids.some(k=>age(k)>=a&&age(k)<b),all=()=>true;
const V=[["Windeln & Feuchttücher nachkaufen","Kinder",kid(0,3),14,0,0,"Windeln"],["Schuhe & Hausschuhe: passen sie noch?","Kleidung",kid(0,16),60],["Matschhose & Regenjacke prüfen","Kleidung",kid(1,10),90],["Wechselkleidung in Kita/Schule prüfen","Kleidung",kid(1,10),60],["Winterkleidung prüfen","Kleidung",kid(0,16),365,14,[10,1]],["Sommerkleidung & Sonnencreme","Kleidung",kid(0,16),365,14,[4,15]],["Schulranzen aussuchen","Kinder",kid(5,7),0,30,[3,1]],["Adventskalender besorgen oder füllen","Anlässe",kid(0,16),365,28,[12,1],"Adventskalender"],
["Futter nachkaufen","Tiere",s=>s.pet,30,0,0,"Tierfutter"],["Wurmkur & Zeckenschutz","Tiere",s=>s.pet,90],["TÜV-Termin prüfen","Auto",s=>s.car,365],["Winterreifen aufziehen","Auto",s=>s.car,365,14,[10,15]],["Kfz-Versicherung vergleichen","Auto",s=>s.car,365,30,[11,30]],["Außenwasser abstellen (Frost)","Garten",s=>s.garden,365,14,[11,1]],
["Mülltonnen rausstellen","Haushalt",all,7],["Zahnbürstenköpfe wechseln","Gesundheit",all,90],["Hausapotheke prüfen","Gesundheit",all,120],["Filter & Entkalker prüfen","Haushalt",all,90],["Batterien & Rauchmelder prüfen","Haushalt",all,180],["Spül- & Waschmaschine reinigen","Haushalt",all,60],["Geburtstage der nächsten 6 Wochen","Soziales",all,30],["Ausweise & Pässe prüfen","Orga",all,180],["Verträge prüfen","Orga",all,365]];
const css=document.createElement("style");css.textContent=".tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px}.tiles button{height:120px;background:var(--card);border:1px solid var(--bd);font-size:18px}.ib label{display:block;margin:8px 0}.ib input[type=checkbox]{width:22px;min-height:22px;margin-right:8px;vertical-align:middle}.ib .row{flex-wrap:wrap}";document.head.append(css);
for(const i of[0,4]){const s=document.createElement("section");s.className="sec ib";s.id="t"+i;document.querySelector("main").append(s)}
$("tb").insertAdjacentHTML("afterbegin",'<button data-t="0"><b>⌂</b>Start</button>');
tab=n=>{for(let i=0;i<5;i++)$("t"+i).classList.toggle("on",i===n);[...$("tb").children].forEach(b=>b.classList.toggle("on",+b.dataset.t===(n===4?0:n)));$("hdr").style.display=n===1?"flex":"none";$("addbar").style.display=n===1?"flex":"none";CT=n;sb();wl();draw();scrollTo(0,0)};
const due=t=>{if(t.snooze)return t.snooze;const d=new Date(t.due+"T12:00");d.setDate(d.getDate()-(t.v||0));return day(d)};
const btn=(a,l,id="",c="")=>`<button data-a="${a}" data-id="${id}" class="${c}">${l}</button>`;
const item=t=>`<div class="card"><b>${esc(t.t)}</b><div class="sm">${t.due.split("-").reverse().join(".")} · ${esc(t.who||"Gemeinsam")}</div><div class="row">${btn("done","Erledigt",t.id,"p")}${btn("sn","Später",t.id)}${btn("edit","Ändern",t.id)}${t.buy?btn("buy","Einkaufen",t.id):""}</div>${F&&F.sn===t.id?`<div class="row">${btn("s1","Morgen",t.id)}${btn("sw","Wochenende",t.id)}${btn("s7","1 Woche",t.id)}<input type="date" data-sd="${t.id}" min="${plus(1)}" aria-label="Eigenes Datum"></div>`:""}</div>`;
const opt=(v,s)=>`<option${v===s?" selected":""}>${v}</option>`;
function draw(){
const now=B.tasks.filter(t=>due(t)<=day()).sort((a,b)=>due(a).localeCompare(due(b))),rest=B.tasks.filter(t=>!now.includes(t)).sort((a,b)=>due(a).localeCompare(due(b)));
$("t0").innerHTML=`<h2>Reshly</h2><div class="tiles">${[[1,"Einkaufsliste",S.entries.filter(e=>!0).length+" Einträge"],[2,"Rezepte",RB.length+" gespeichert"],[4,"Im Blick",now.length+" jetzt dran"],[3,"Mehr","Backup & mehr"]].map(x=>`<button data-go="${x[0]}">${x[1]}<div class="sm">${x[2]}</div></button>`).join("")}</div>`;
let h="<h2>Im Blick</h2>";
if(!B.setup)h+=`<div class="card">Wer und was gehört zu euch?<label>Geburtsmonat je Kind<input type="month" id="k1"><input type="month" id="k2"><input type="month" id="k3"></label><label><input type="checkbox" id="pet">Haustier</label><label><input type="checkbox" id="car">Auto</label><label><input type="checkbox" id="gar">Garten</label>${btn("setup","Weiter","","p")}</div>`;
else if(F&&F.pick)h+=`<div class="card">Was passt zu euch?${V.map((v,i)=>v[2](B.setup)&&!B.tasks.some(t=>t.t===v[0])?`<label><input type="checkbox" data-v="${i}">${v[0]}</label>`:"").join("")}<div class="row">${btn("add","Übernehmen","","p")}${btn("close","Abbrechen")}</div></div>`;
else if(F&&F.t){const t=F.t;h+=`<div class="card"><label>Aufgabe<input id="et" value="${esc(t.t)}"></label><label>Fällig am<input type="date" id="ed" value="${t.due}"></label><label>Wiederholen alle … Tage (0 = einmalig)<input type="number" id="en" min="0" value="${t.n}"></label><label>Vorlauf in Tagen<input type="number" id="ev" min="0" value="${t.v||0}"></label><label>Zuständig<select id="ew">${["Gemeinsam","Ich","Partner"].map(w=>opt(w,t.who)).join("")}</select></label><div class="row">${btn("save","Speichern","","p")}${btn("close","Abbrechen")}${t.id?btn("del","Löschen",t.id):""}</div></div>`}
else h+=`<div class="row">${btn("new","+ Aufgabe","","p")}${btn("pick","Vorschläge")}${btn("photo","Foto")}</div>`
+found.map((f,i)=>`<div class="card"><b>${esc(f.t)}</b><div class="sm">${esc(f.due)}</div><div class="row">${btn("take","Prüfen",i,"p")}${btn("drop","Verwerfen",i)}</div></div>`).join("")
+`<div class="cat">Jetzt</div>${now.map(item).join("")||'<div class="sm">Gerade nichts zu tun.</div>'}<div class="cat">Bald (30 Tage)</div>${rest.filter(t=>due(t)<=plus(30)).map(item).join("")}<details><summary>Später</summary>${rest.filter(t=>due(t)>plus(30)).map(item).join("")}</details><p>${btn("reset","Haushalt neu angeben")}</p>`;
$("t4").innerHTML=h}
$("t0").onclick=e=>{const b=e.target.closest("[data-go]");if(b)tab(+b.dataset.go)};
$("t4").onchange=e=>{const id=e.target.dataset.sd;if(id&&e.target.value){B.tasks.find(t=>t.id==id).snooze=e.target.value;F=null;put()}};
$("t4").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,id=b.dataset.id,t=B.tasks.find(x=>x.id==id),q=s=>$("t4").querySelector(s);
if(a==="setup"){B.setup={kids:["k1","k2","k3"].map(i=>$(i).value).filter(x=>x),pet:$("pet").checked,car:$("car").checked,garden:$("gar").checked};F={pick:1}}
else if(a==="reset"){B.setup=null;F=null}
else if(a==="pick")F={pick:1};
else if(a==="add"){let k=0;$("t4").querySelectorAll("[data-v]:checked").forEach(c=>{const v=V[c.dataset.v];B.tasks.push({id:Date.now()+k,t:v[0],g:v[1],n:v[3],v:v[4]||0,due:v[5]?next(...v[5]):plus(3*k),buy:v[6],who:"Gemeinsam"});k++});F=null}
else if(a==="new")F={t:{t:"",due:day(),n:0}};
else if(a==="edit")F={t:{...t}};
else if(a==="close")F=null;
else if(a==="save"){const x={...F.t,t:q("#et").value.trim(),due:q("#ed").value||day(),n:Math.max(0,+q("#en").value),v:Math.max(0,+q("#ev").value),who:q("#ew").value};if(!x.t)return toast("Bitte einen Titel eingeben");delete x.snooze;if(x.id)B.tasks=B.tasks.map(y=>y.id===x.id?x:y);else B.tasks.push({...x,id:Date.now()});if(x.f!=null)found.splice(x.f,1);delete x.f;F=null}
else if(a==="del"){B.tasks=B.tasks.filter(x=>x!==t);F=null}
else if(a==="done"){const old=JSON.stringify(B.tasks);delete t.snooze;if(!t.n)B.tasks=B.tasks.filter(x=>x!==t);else if(t.n===365){const d=new Date(t.due+"T12:00");do d.setFullYear(d.getFullYear()+1);while(day(d)<=plus(t.v||0));t.due=day(d)}else t.due=plus(t.n);toast("Erledigt","Rückgängig",()=>{B.tasks=JSON.parse(old);put()})}
else if(a==="sn")F={sn:t.id};
else if(a[0]==="s"){t.snooze=plus(a==="s1"?1:a==="s7"?7:(6-new Date().getDay()+7)%7||7);F=null}
else if(a==="buy"){const p=parse(t.buy);S.entries.push({...p,src:""});save();render();toast(t.buy+" steht auf der Einkaufsliste")}
else if(a==="take")F={t:{...found[id],f:+id}};
else if(a==="drop")found.splice(id,1);
else if(a==="photo"){if(!K)return toast("Bitte zuerst unter Mehr den Gemini-Schlüssel eintragen");pic.click();return}
put()};
const pic=Object.assign(document.createElement("input"),{type:"file",accept:"image/*"});
pic.onchange=async()=>{const f=pic.files[0];if(!f)return;toast("Aushang wird gelesen …");try{
const data=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result.split(",")[1]);r.onerror=no;r.readAsDataURL(f)});
const r=await gf("https://generativelanguage.googleapis.com/v1beta/models/"+encodeURIComponent(M)+":generateContent",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":K},body:JSON.stringify({contents:[{parts:[{text:'Lies die Termine aus diesem Aushang. Heute ist '+day()+'. Keine Namen von Kindern übernehmen. Nur JSON: [{"titel":"","datum":"JJJJ-MM-TT"}]'},{inlineData:{mimeType:f.type,data}}]}],generationConfig:{responseMimeType:"application/json"}})});
if(!r.ok)throw 0;const j=await r.json();found=JSON.parse(j.candidates[0].content.parts.map(p=>p.text||"").join("")).filter(x=>/^\d{4}-\d\d-\d\d$/.test(x.datum)).map(x=>({t:String(x.titel).slice(0,80),due:x.datum,n:0,v:1,who:"Gemeinsam"}));
toast(found.length?found.length+" Termine gefunden, bitte prüfen":"Keine Termine erkannt");draw()}catch(e){toast("Aushang konnte nicht gelesen werden")}pic.value=""};
$("bki").addEventListener("change",e=>{const f=e.target.files[0];if(f)f.text().then(x=>{const v=JSON.parse(x).imblick;if(v&&confirm("Auch „Im Blick“ aus dem Backup wiederherstellen?")){B=JSON.parse(v);put()}}).catch(()=>{})},true);
tab(0);
})();
