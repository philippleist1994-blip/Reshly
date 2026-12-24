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
["Dachrinne & Heizung prüfen","Haushalt",s=>s.house,365],["Mülltonnen rausstellen","Haushalt",all,7],["Zahnbürstenköpfe wechseln","Gesundheit",all,90],["Hausapotheke prüfen","Gesundheit",all,120],["Filter & Entkalker prüfen","Haushalt",all,90],["Batterien & Rauchmelder prüfen","Haushalt",all,180],["Spül- & Waschmaschine reinigen","Haushalt",all,60],["Geburtstage der nächsten 6 Wochen","Soziales",all,30],["Ausweise & Pässe prüfen","Orga",all,180],["Verträge prüfen","Orga",all,365]];
const IC={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19"/>',tick:'<path d="m4 12 5 5L20 6"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',home:'<path d="m3 11 9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>',child:'<circle cx="12" cy="7" r="4"/><path d="M6 21c0-8 12-8 12 0M12 3c0-1 1-2 2-1"/>',family:'<circle cx="8" cy="7" r="3"/><circle cx="17" cy="10" r="2"/><path d="M3 21v-3a5 5 0 0 1 10 0v3M14 21v-2a3 3 0 0 1 6 0v2"/>',dog:'<path d="M8 5 4 4 3 11l3 1M16 5l4-1 1 7-3 1M6 12V9l2-4h8l2 4v3a6 7 0 0 1-12 0zM10 11h.01M14 11h.01M11 15h2"/>',cat:'<path d="M5 10V3l5 4h4l5-4v7a7 8 0 0 1-14 0zM9 12h.01M15 12h.01M11 16h2"/>',paw:'<circle cx="6" cy="10" r="2"/><circle cx="10" cy="5" r="2"/><circle cx="15" cy="5" r="2"/><circle cx="19" cy="10" r="2"/><path d="M7 19c0-3 3-7 5.500-7s5.500 4 5.500 7-4 1-5.500 1-5.500 2-5.500-1z"/>',car:'<path d="M3 17v-5l3-6h12l3 6v5zM3 12h18M6 17v3M18 17v3M7 14.500h.01M17 14.500h.01"/>',tree:'<path d="M12 22v-7M12 2 6 10h3l-4 6h14l-4-6h3z"/>',heart:'<path d="M12 21 4 13a5 5 0 0 1 8-6 5 5 0 0 1 8 6z"/>',gift:'<path d="M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C5 8 7 1 12 8c5-7 7 0 0 0"/>',doc:'<path d="M6 2h9l4 4v16H6zM9 11h7M9 15h7"/>'};
document.querySelector("svg defs").insertAdjacentHTML("beforeend",Object.entries(IC).map(([k,v])=>`<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join(""));
const ic=n=>`<svg class="ic"><use href="#i-${n}"/></svg>`;
const GR={Kinder:"child",Kleidung:"child",Familie:"family",Soziales:"family","Anlässe":"gift",Tiere:"paw",Auto:"car",Garten:"tree",Haushalt:"home",Gesundheit:"heart",Orga:"doc"};
const gi=g=>g==="Tiere"&&B.setup?(B.setup.dog?"dog":B.setup.cat?"cat":"paw"):GR[g]||"check";
const css=document.createElement("style");css.textContent=".tiles{display:grid;grid-template-columns:1fr 1fr;gap:12px}.tiles button{height:120px;background:var(--card);border:1px solid var(--bd);font-size:18px}.ib label{display:block;margin:8px 0}.ib input[type=checkbox]{width:22px;min-height:22px;margin-right:8px;vertical-align:middle}.ib .row{flex-wrap:wrap}.tk{padding:8px 8px 8px 14px;margin-bottom:8px}.th{display:flex;align-items:center;gap:6px}.tx{flex:1;min-width:0}.tk .ch,.tk .ok{background:none;padding:0;width:44px;min-height:44px;flex:none;color:var(--mu)}.tk .ch{align-self:flex-start}.tk .ch[aria-expanded=true] .ic{transform:rotate(180deg)}.tk .ok .ic{width:28px;height:28px;opacity:.75}[data-a=menu] .ic{margin-left:8px;vertical-align:middle}[data-a=menu][aria-expanded=true] .ic{transform:rotate(180deg)}.mini button{min-height:40px;font-size:14px}.tiles .ic{width:36px;height:36px;display:block;margin:0 auto 6px;color:var(--ac)}.gi{width:22px;height:22px;margin-right:8px;vertical-align:-5px;color:var(--ac)}";document.head.append(css);
for(const i of[0,4]){const s=document.createElement("section");s.className="sec ib";s.id="t"+i;document.querySelector("main").append(s)}
$("tb").innerHTML=[[0,"home","Start"],[1,"cart","Einkauf"],[2,"book","Rezepte"],[4,"check","Im Blick"],[3,"set","Mehr"]].map(x=>`<button data-t="${x[0]}">${ic(x[1])}${x[2]}</button>`).join("");
tab=n=>{for(let i=0;i<5;i++)$("t"+i).classList.toggle("on",i===n);[...$("tb").children].forEach(b=>b.classList.toggle("on",+b.dataset.t===n));$("tb").style.display=n?"flex":"none";$("hdr").style.display=n===1?"flex":"none";$("addbar").style.display=n===1?"flex":"none";CT=n;try{sessionStorage.setItem("se_tab",n)}catch(e){}sb();wl();draw();scrollTo(0,0)};
const due=t=>{if(t.snooze)return t.snooze;const d=new Date(t.due+"T12:00");d.setDate(d.getDate()-(t.v||0));return day(d)};
const btn=(a,l,id="",c="")=>`<button data-a="${a}" data-id="${id}" class="${c}">${l}</button>`;
const item=t=>{const o=F&&F.open==t.id;return `<div class="card tk"><div class="th">${ic(gi(t.g)).replace('"ic"','"ic gi"')}<div class="tx"><b>${esc(t.t)}</b><div class="sm">${(t.snooze||t.due).split("-").reverse().join(".")} · ${esc(t.who||"Gemeinsam")}</div></div><button class="ch" data-a="toggle" data-id="${t.id}" aria-label="Mehr Optionen" aria-expanded="${!!o}">${ic("chev")}</button><button class="ok" data-a="done" data-id="${t.id}" aria-label="Erledigt">${ic("tick")}</button></div>${o?`<div class="row mini">${btn("sn","Später",t.id)}${btn("edit","Ändern",t.id)}${t.buy?btn("buy","Einkaufen",t.id):""}</div>`:""}${o&&F.sn?`<div class="row mini">${btn("s1","Morgen",t.id)}${btn("sw","Wochenende",t.id)}${btn("s7","1 Woche",t.id)}<input type="date" data-sd="${t.id}" min="${plus(1)}" aria-label="Eigenes Datum"></div>`:""}</div>`};
const opt=(v,s)=>`<option${v===s?" selected":""}>${v}</option>`;
const chk=(k,l,i)=>`<label>${ic(i)} <input type="checkbox" data-s="${k}"${F.s[k]?" checked":""}>${l}</label>`;
const slide=()=>{const n=F.step,k=F.s.kids||[];return `<div class="card"><div class="sm">Schritt ${n} von 4</div><h3>${["Wer gehört dazu?","Habt ihr Tiere?","Wohnen & unterwegs"][n-1]}</h3>`+(n===1?chk("partner","Partnerin / Partner","family")+`<label>${ic("child")} Geburtsmonat je Kind (sonst leer lassen)${[0,1,2,3].map(i=>`<input type="month" data-k value="${k[i]||""}">`).join("")}</label>`:n===2?chk("dog","Hund","dog")+chk("cat","Katze","cat")+chk("other","Andere Tiere","paw"):chk("house","Eigenes Haus","home")+chk("garden","Garten","tree")+chk("car","Auto","car"))+`<div class="row">${n>1?btn("back","Zurück"):""}${B.setup?btn("close","Abbrechen"):""}${btn("fwd","Weiter","","p")}</div></div>`};
function draw(){
if(!B.setup&&!(F&&F.step))F={step:1,s:{}};
const now=B.tasks.filter(t=>due(t)<=day()).sort((a,b)=>due(a).localeCompare(due(b))),rest=B.tasks.filter(t=>!now.includes(t)).sort((a,b)=>due(a).localeCompare(due(b)));
$("t0").innerHTML=`<h2>Reshly</h2><div class="tiles">${[[1,"Einkaufsliste","cart",S.entries.filter(e=>!0).length+" Einträge"],[2,"Rezepte","book",RB.length+" gespeichert"],[4,"Im Blick","check",now.length+" jetzt dran"],[3,"Mehr","set","Backup & mehr"]].map(x=>`<button data-go="${x[0]}">${ic(x[2])}${x[1]}<div class="sm">${x[3]}</div></button>`).join("")}</div>`;
let h="<h2>Im Blick</h2>";
if(F&&F.step)h+=slide();
else if(F&&F.pick)h+=`<div class="card">${F.wiz?'<div class="sm">Schritt 4 von 4</div>':""}<h3>Was passt zu euch?</h3>${V.map((v,i)=>v[2](B.setup)&&!B.tasks.some(t=>t.t===v[0])?`<label><input type="checkbox" data-v="${i}">${ic(gi(v[1]))} ${v[0]}</label>`:"").join("")}<div class="row">${btn("add","Übernehmen","","p")}${btn("close","Abbrechen")}</div></div>`;
else if(F&&F.t){const t=F.t;h+=`<div class="card"><label>Aufgabe<input id="et" value="${esc(t.t)}"></label><label>Bereich<select id="eg">${Object.keys(GR).map(g=>opt(g,t.g||"Haushalt")).join("")}</select></label><label>Fällig am<input type="date" id="ed" value="${t.due}"></label><label>Wiederholen alle … Tage (0 = einmalig)<input type="number" id="en" min="0" value="${t.n}"></label><label>Vorlauf in Tagen<input type="number" id="ev" min="0" value="${t.v||0}"></label><label>Zuständig<select id="ew">${["Gemeinsam","Ich","Partner"].map(w=>opt(w,t.who)).join("")}</select></label><div class="row">${btn("save","Speichern","","p")}${btn("close","Abbrechen")}${t.id?btn("del","Löschen",t.id):""}</div></div>`}
else h+=`<button data-a="menu" class="p" style="width:100%" aria-expanded="${!!(F&&F.menu)}">+ Aufgabe hinzufügen ${ic("chev")}</button>${F&&F.menu?`<div class="row">${btn("new","Selbst schreiben")}${btn("pick","Aus Vorlagen")}${btn("photo","Vom Foto")}</div>`:""}`
+found.map((f,i)=>`<div class="card"><b>${esc(f.t)}</b><div class="sm">${esc(f.due)}</div><div class="row">${btn("take","Prüfen",i,"p")}${btn("drop","Verwerfen",i)}</div></div>`).join("")
+`<div class="cat">Jetzt</div>${now.map(item).join("")||'<div class="sm">Gerade nichts zu tun.</div>'}<div class="cat">Bald (30 Tage)</div>${rest.filter(t=>due(t)<=plus(30)).map(item).join("")}<details><summary>Später</summary>${rest.filter(t=>due(t)>plus(30)).map(item).join("")}</details>`;
$("t4").innerHTML=h}
$("t0").onclick=e=>{const b=e.target.closest("[data-go]");if(b)tab(+b.dataset.go)};
$("t4").onchange=e=>{const id=e.target.dataset.sd;if(id&&e.target.value){B.tasks.find(t=>t.id==id).snooze=e.target.value;F=null;put()}};
$("t4").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a,id=b.dataset.id,t=B.tasks.find(x=>x.id==id),q=s=>$("t4").querySelector(s);
if(a==="fwd"||a==="back"){$("t4").querySelectorAll("[data-s]").forEach(c=>F.s[c.dataset.s]=c.checked);if(F.step===1)F.s.kids=[...$("t4").querySelectorAll("[data-k]")].map(i=>i.value).filter(x=>x);F.step+=a==="fwd"?1:-1;scrollTo(0,0);if(F.step>3){const v=F.s;B.setup={...v,pet:!!(v.dog||v.cat||v.other)};F={pick:1,wiz:1}}}
else if(a==="pick")F={pick:1};
else if(a==="add"){let k=0;$("t4").querySelectorAll("[data-v]:checked").forEach(c=>{const v=V[c.dataset.v];B.tasks.push({id:Date.now()+k,t:v[0],g:v[1],n:v[3],v:v[4]||0,due:v[5]?next(...v[5]):plus(3*k),buy:v[6],who:"Gemeinsam"});k++});F=null}
else if(a==="new")F={t:{t:"",due:day(),n:0}};
else if(a==="edit")F={t:{...t}};
else if(a==="close")F=null;
else if(a==="save"){const x={...F.t,t:q("#et").value.trim(),due:q("#ed").value||day(),n:Math.max(0,+q("#en").value),v:Math.max(0,+q("#ev").value),who:q("#ew").value,g:q("#eg").value};if(!x.t)return toast("Bitte einen Titel eingeben");delete x.snooze;if(x.id)B.tasks=B.tasks.map(y=>y.id===x.id?x:y);else B.tasks.push({...x,id:Date.now()});if(x.f!=null)found.splice(x.f,1);delete x.f;F=null}
else if(a==="del"){B.tasks=B.tasks.filter(x=>x!==t);F=null}
else if(a==="done"){const old=JSON.stringify(B.tasks);delete t.snooze;if(!t.n)B.tasks=B.tasks.filter(x=>x!==t);else if(t.n===365){const d=new Date(t.due+"T12:00");do d.setFullYear(d.getFullYear()+1);while(day(d)<=plus(t.v||0));t.due=day(d)}else t.due=plus(t.n);toast("Erledigt","Rückgängig",()=>{B.tasks=JSON.parse(old);put()})}
else if(a==="sn")F={open:t.id,sn:1};
else if(a==="toggle")F=F&&F.open==id?null:{open:id};
else if(a==="menu")F=F&&F.menu?null:{menu:1};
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
/* Mehr: alles als Aufklapp-Karten mit Icon */
const fold=(title,icon,open)=>{const d=document.createElement("details");d.className="card";d.open=!!open;d.innerHTML=`<summary>${ic(icon)}${title}</summary>`;return d};
const bc=$("bkb").closest(".card"),dc=$("thm").closest(".card"),wc=$("wl").closest(".card");
const bk=+lg("se_bk"),bd=fold("Backup","dl",!bk||Date.now()-bk>30*864e5),dd=fold("Darstellung","sun"),hd=fold("Haushalt","family");
bc.querySelector("b").remove();bd.append(...bc.childNodes);bc.replaceWith(bd);
const sm=bd.querySelector(".sm");sm.textContent="Alles in einer Datei: Listen, Rezepte, Dauerbrenner und Im Blick.";sm.style.marginTop="10px";
dc.querySelector("b").remove();dd.append(...dc.childNodes,...wc.childNodes);dc.replaceWith(dd);wc.remove();
dd.querySelector(".row").style.flexDirection="column";dd.querySelector("label").style.marginTop="12px";
hd.insertAdjacentHTML("beforeend",'<p class="sm">Familie, Tiere und Wohnen für „Im Blick“. Deine Aufgaben bleiben erhalten.</p><button style="width:100%">Haushalt neu angeben</button>');
hd.querySelector("button").onclick=()=>{F={step:1,s:{...B.setup}};tab(4)};
dd.after(hd);
css.textContent+="input[type=checkbox]{accent-color:var(--ac)}";
let last=0;try{last=+sessionStorage.getItem("se_tab")||0}catch(e){}tab(last);
})();
