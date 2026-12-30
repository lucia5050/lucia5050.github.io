
{
const KEY='lvqq-v1';
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const monday=(d=new Date())=>{const x=new Date(d);const k=(x.getDay()+6)%7;x.setDate(x.getDate()-k);return x};
const weekDays=()=>{const m=monday();return [...Array(7)].map((_,i)=>{const x=new Date(m);x.setDate(m.getDate()+i);return x})};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);

const sample=()=>({sample:true,
 profile:{name:'Lu',word:'Constancia',phrase:'Poquito todos los días le gana a mucho de vez en cuando.',theme:'rosa'},
 goals:[
  {id:uid(),title:'Correr 10K en septiembre',area:'Salud',why:'Sentirme fuerte y con energía',date:'2027-09-20',obstacle:'Llego cansada del trabajo y lo pateo',plan:'Si llego cansada, entonces salgo igual 15 minutos caminando',steps:[{t:'Elegir plan de 12 semanas',d:true},{t:'Comprar zapatillas',d:true},{t:'Primer 5K sin parar',d:false},{t:'Anotarme a la carrera',d:false}]},
  {id:uid(),title:'Ahorrar para el viaje',area:'Finanzas',why:'Conocer Italia con calma',date:'2027-06-01',obstacle:'Gasto en delivery',plan:'Si tengo ganas de pedir, entonces cocino algo de la lista rápida',steps:[{t:'Abrir cuenta aparte',d:true},{t:'Transferencia automática el día 1',d:false},{t:'Revisar gastos cada domingo',d:false}]}
 ],
 habits:[
  {id:uid(),name:'Moverme 20 min',area:'Salud',anchor:'Después de dejar la compu',mini:'Ponerme las zapatillas',target:4,log:{}},
  {id:uid(),name:'Leer 10 páginas',area:'Crecimiento',anchor:'Después de lavarme los dientes a la noche',mini:'Leer 1 página',target:5,log:{}},
  {id:uid(),name:'Sin celular al despertar',area:'Bienestar',anchor:'Cuando suena la alarma',mini:'5 minutos sin pantalla',target:7,log:{}}
 ],
 days:{},weeks:{},months:{},
 events:{},reflex:[],vision:[],
 letter:'',sealed:false
});

let S,wd0;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S&&window.claude?.hot?.data?.S)S=window.claude.hot.data.S;
if(!S){S=sample();{const wd=weekDays();S.goals[0].steps[1].on=iso(wd[0]);S.goals[0].steps[0].on=iso(wd[0]);S.goals[1].steps[0].on=iso(wd[1])}{const t=new Date(),a=iso(t),b=new Date(t);b.setDate(t.getDate()+2);S.events[a]=[{id:uid(),time:'09:30',title:'Pilates',d:true},{id:uid(),time:'11:00',title:'Bloque de foco: propuesta',d:false},{id:uid(),time:'15:00',title:'Responder correos',d:false},{id:uid(),time:'18:00',title:'Café con Juli',d:false}];wd0=weekDays();['bien','tranqui','radiante'].forEach((m,i)=>{if(wd0[i]&&iso(wd0[i])<=a)S.days[iso(wd0[i])]={top3:[{t:'',d:false},{t:'',d:false},{t:'',d:false}],water:0,mood:m,note:'',grat:''}});S.events[iso(b)]=[{id:uid(),time:'11:00',title:'Prueba de vestido'}];S.reflex=[{id:uid(),date:a,text:'Me di cuenta de que cuando planifico la noche anterior, el día fluye mucho mejor.'}]}const wd=weekDays();S.habits.forEach((h,i)=>wd.slice(0,(new Date().getDay()+6)%7).forEach((d,j)=>{if((j+i)%3)h.log[iso(d)]=1}))}
S.events??={};S.balance??={};if(Array.isArray(S.vision))S.vision=S.vision.slice(0,5);S.reflex??=[];S.vision??=[];if(S.sealed===undefined)S.sealed=false;delete S.boards;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('No se pudo guardar: el espacio está lleno. Probá con fotos más livianas.')}};
window.claude?.hot?.snapshot?.(()=>({S}));

const day=(k=today())=>S.days[k]??=( {top3:[{t:'',d:false},{t:'',d:false},{t:'',d:false}],water:0,mood:'',note:'',grat:''} );
const wk=()=>iso(monday());

const I={
 hoy:'<path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"/><circle cx="12" cy="12" r="4"/>',
 metas:'<path d="M12 3l2.4 5.6L20 9.2l-4.3 3.8 1.3 5.8L12 15.9 7 18.8l1.3-5.8L4 9.2l5.6-.6z"/>',
 habitos:'<path d="M12 21c-4-3-7-6-7-10a7 7 0 0114 0c0 4-3 7-7 10z"/><path d="M9 11l2 2 4-4"/>',
 agenda:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="8" cy="15" r="1"/>',
 vision:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.5"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>'
};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const views=[['inicio','Inicio'],['vision','Visión'],['habitos','Hábitos'],['metas','Metas'],['agenda','Agenda']];
let view='inicio';
let sub={agenda:'dia'},selDay=null,calM=null;

const nav=document.getElementById('nav'),main=document.getElementById('main');
I.inicio='<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>';nav.insertAdjacentHTML('beforeend',views.map(([k,l])=>`<button data-v="${k}">${svg(k)}<span>${l}</span></button>`).join('')+'<button class="gear" data-set>Ajustes</button>');
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.hasAttribute('data-set'))return settings();if(b){view=b.dataset.v;location.hash=view;render()}});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(views.some(v=>v[0]===h)&&h!==view){view=h;render()}});

function toast(m){document.querySelectorAll('.toast').forEach(x=>x.remove());const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2600)}

const greet=()=>{const h=new Date().getHours();return h<13?'Buen día':h<20?'Buenas tardes':'Buenas noches'};
const fecha=()=>new Date().toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
const head=(t,s,gear)=>`<div class="top"><div><h1>${t}</h1>${s?`<p class="sub">${s}</p>`:''}</div>${gear?`<button class="icon-btn" data-act="settings" aria-label="Ajustes">${svg('gear')}</button>`:''}</div>`;
const sampleNote=()=>S.sample?'<p class="sample">Datos de ejemplo para que veas cómo queda. Los borrás en Ajustes.</p>':'';

const weekStats=()=>{const wd=weekDays().map(iso);let done=0,goal=0;S.habits.forEach(h=>{done+=Math.min(h.target,wd.filter(d=>h.log[d]).length);goal+=h.target});return goal?Math.round(done/goal*100):0};
const ring=p=>{const r=52,c=2*Math.PI*r;return `<div class="ring"><svg viewBox="0 0 120 120" width="120" height="120"><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--soft)" stroke-width="10"/><circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--rose)" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p/100)}"/></svg><b>${p}%</b></div>`};
const glass=f=>`<svg viewBox="0 0 30 40"><path d="M4 3h22l-3 33a2 2 0 01-2 2H9a2 2 0 01-2-2z" fill="${f?'var(--pink)':'none'}" stroke="var(--rose)" stroke-width="1.6"/>${f?'<path d="M7 14h16" stroke="var(--card)" stroke-width="1.2" opacity=".7"/>':''}</svg>`;
const MOODS=[['agotada','Agotada','<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',20],['baja','Baja','<path d="M7 17h10a4 4 0 00.5-8A6 6 0 006 10a3.5 3.5 0 001 7z"/><path d="M9 20l-1 2M13 20l-1 2"/>',40],['tranqui','Tranqui','<path d="M5 19C5 10 11 5 20 4c-1 9-6 15-15 15z"/><path d="M5 19l8-8"/>',60],['bien','Bien','<circle cx="12" cy="9" r="3"/><path d="M12 3v3M12 12v3M6 9h3M15 9h3M8 5l2 2M16 5l-2 2M12 15v6M9 21h6"/>',80],['radiante','Radiante','<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',100]];
const moodSvg=m=>`<svg viewBox="0 0 24 24" aria-hidden="true">${m[2]}</svg>`;
const rings3=(vals)=>{const cols=['var(--rose)','var(--taupe)','var(--pink)'];return `<div class="ringwrap"><b>${Math.round(vals.reduce((a,b)=>a+b,0)/vals.length)}%</b><svg viewBox="0 0 140 140" width="130" height="130" style="transform:rotate(-90deg);flex:none">${vals.map((v,i)=>{const r=60-i*14,c=2*Math.PI*r;return `<circle cx="70" cy="70" r="${r}" fill="none" stroke="var(--soft)" stroke-width="5"/><circle cx="70" cy="70" r="${r}" fill="none" stroke="${cols[i]}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-v/100)}"/>`}).join('')}</svg></div>`};
const goalsPct=()=>{let n=0,k=0;S.goals.forEach(g=>{n+=g.steps.length;k+=g.steps.filter(s=>s.d).length});return n?Math.round(k/n*100):0};
let planDay=null;

const nextIdx=g=>{const d=day(),f=(d.focus??={})[g.id];if(f!==undefined&&g.steps[f]&&(!g.steps[f].d||g.steps[f].on===today()))return f;return g.steps.findIndex(s=>!s.d)};
const stepsWeek=()=>{const wd=weekDays().map(iso);return S.goals.reduce((n,g)=>n+g.steps.filter(s=>s.d&&wd.includes(s.on)).length,0)};
const doneToday=()=>S.goals.reduce((n,g)=>n+g.steps.filter(s=>s.d&&s.on===today()).length,0);
function goalsToday(){
 if(!S.goals.length)return `<div class="card"><h2>Hoy por tus metas</h2><p class="hint">Todavía no tenés metas. Creá una y acá vas a ver tu paso de cada día.</p><button class="btn" data-go="metas">Crear mi primera meta</button></div>`;
 const n=doneToday();
 return `<div class="card span3" style="grid-column:1/-1"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/></svg>Hoy por tus metas</h2><p class="hint">Un paso chiquito por meta. Lo grande se arma así.</p></div>${n?`<span class="tag">${n} ${n>1?'pasos':'paso'} hoy</span>`:''}</div>
 <div class="grid">${S.goals.map(g=>{const k=g.steps.filter(s=>s.d).length,t=g.steps.length,pc=t?Math.round(k/t*100):0,i=nextIdx(g),st=g.steps[i];
 return `<div style="background:var(--bg);border-radius:20px;padding:14px"><div class="row" style="justify-content:space-between"><span class="tag">${esc(g.area)}</span><span class="hint" style="margin:0">${pc}%</span></div><h3 style="font-size:24px;margin:8px 0 6px">${esc(g.title)}</h3><div class="bar"><i style="width:${pc}%"></i></div>
 ${st?`<p class="hint" style="margin:12px 0 0">Tu paso de hoy</p><div class="check ${st.d?'done':''}" style="border:0"><input type="checkbox" data-step="${g.id}:${i}" ${st.d?'checked':''} aria-label="Hecho"><span>${esc(st.t)}</span></div>${!st.d&&g.steps.filter(s=>!s.d).length>1?`<button class="pill" data-swap="${g.id}" style="min-height:36px;padding:6px 14px">Otro paso</button>`:''}`
 :`<p class="hint" style="margin:12px 0 6px">Completaste todos los pasos.</p><button class="pill" data-go="metas">Sumar el próximo</button>`}
 ${g.plan?`<p style="margin:12px 0 0;font-size:14px"><b>Si aparece:</b> ${esc(g.obstacle)}<br><b>Entonces:</b> ${esc(g.plan)}</p>`:''}
 ${g.why?`<p style="margin:8px 0 0;font-size:14px;color:var(--mute);font-style:italic">Porque ${esc(g.why.charAt(0).toLowerCase()+g.why.slice(1))}</p>`:''}</div>`}).join('')}</div></div>`;
}
function vInicio(){
 const items=[['metas','Metas'],['habitos','Hábitos'],['agenda','Mi semana'],['reflex','Reflexión'],['hoy','Mi día'],['vision','Visión']];
 return `<section class="splash ${firstOpen?'intro':'menu'}" id="splash" data-skip><div class="orbit"><div class="glow"></div><div class="yr"><b>2027</b><span>La vida que quiere ${esc(S.profile.name||'')}</span></div>
 </div></section>`;
}
let introT,firstOpen=true;
function startIntro(){if(!firstOpen)return;clearTimeout(introT);introT=setTimeout(endIntro,2200)}
function endIntro(){clearTimeout(introT);if(!firstOpen)return;firstOpen=false;const sp=document.getElementById('splash');if(sp){sp.style.transition='opacity .5s';sp.style.opacity='0'}setTimeout(()=>{view='inicio';render();document.querySelector('main').classList.add('fadein');setTimeout(()=>document.querySelector('main')?.classList.remove('fadein'),800)},450)}
function showMenu(){const sp=document.getElementById('splash');if(sp&&sp.classList.contains('intro')){sp.classList.remove('intro');sp.classList.add('menu')}}
function vHoy(){
 const d=day(),t=today();planDay??=t;
 const wd=weekDays(),L=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
 const tasks=(S.events[planDay]||[]).slice().sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
 const tt=(S.events[t]||[]),tDone=tt.filter(x=>x.d).length,hDone=S.habits.filter(h=>h.log[t]).length;
 const tp=tt.length?Math.round(tDone/tt.length*100):0,hp=S.habits.length?Math.round(hDone/S.habits.length*100):0,gp=goalsPct();
 const IC={cal:'<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',sp:'<svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.6L19.5 10l-5.7 1.6L12 17l-1.8-5.4L4.5 10l5.7-1.4z"/></svg>',fl:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="2.5"/><path d="M12 9.5c-2-4 2-6 2-3M14.5 12c4-2 6 2 3 2M12 14.5c2 4-2 6-2 3M9.5 12c-4 2-6-2-3-2"/></svg>',st:'<svg viewBox="0 0 24 24"><path d="M5 12l4 4 10-10"/></svg>'};
 return `<div class="hoy-top"><div><h1 class="top" style="margin:0;display:block"><span style="font-size:clamp(38px,6vw,54px)">${greet()}, <em>${esc(S.profile.name||'linda')}</em></span></h1><p class="sub" style="text-transform:none">${(x=>x[0].toUpperCase()+x.slice(1))(fecha())} · Mi palabra del año: ${esc(S.profile.word||'—')}</p><p class="phrase">${esc(S.profile.phrase)}</p></div>
 <form class="quick" data-quick><input id="quick" placeholder="Anotá algo rápido" aria-label="Anotá algo rápido"><button class="btn">Sumar</button></form></div>
 ${sampleNote()}
 <div class="dash hoy">
  <div class="card"><h2>${IC.cal}Plan del día</h2>
   <div class="strip">${wd.map((x,i)=>{const k=iso(x);return `<button data-plan="${k}" class="${k===planDay?'sel':''}"><small>${L[i]}</small>${x.getDate()}</button>`}).join('')}</div>
   ${tasks.map(e=>`<div class="check task ${e.d?'done':''}"><input type="checkbox" data-task="${e.id}" ${e.d?'checked':''} aria-label="Hecho"><time>${esc(e.time||'')}</time><span style="flex:1">${esc(e.title)}</span><button class="x" data-delev="${e.id}" aria-label="Borrar">×</button></div>`).join('')||'<p class="hint">Nada para este día todavía.</p>'}
   <form data-addev class="row" style="margin-top:10px;flex-wrap:wrap"><div class="field" style="width:118px;margin:0"><input id="evtime" type="time" aria-label="Hora"></div><div class="field" style="flex:1;margin:0;min-width:140px"><input id="evtitle" placeholder="Nueva tarea" aria-label="Nueva tarea" required></div><button class="btn">Sumar</button></form>
  </div>
  <div class="card"><h2>${IC.sp}Cómo venís</h2><p class="hint">Tu día de un vistazo.</p><div class="rings">${rings3([tp,hp,gp])}<div class="legend">
   <div><span><i style="background:var(--rose)"></i>Tareas de hoy</span><b>${tDone}/${tt.length}</b></div>
   <div><span><i style="background:var(--taupe)"></i>Hábitos de hoy</span><b>${hDone}/${S.habits.length}</b></div>
   <div><span><i style="background:var(--pink)"></i>Metas 2027</span><b>${gp}%</b></div>
   <div><span>Pasos esta semana</span><b>${stepsWeek()}</b></div></div></div></div>
  <div class="card"><h2>${IC.fl}Foco</h2><p class="hint">Una sola cosa. Celular boca abajo.</p><div class="timer" id="timer">${fmt(tLeft)}</div><div class="seg">${[15,25,50].map(m=>`<button class="pill" data-tm="${m}" aria-pressed="${tLen===m*60}">${m}</button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn" data-act="tgo">${tRun?'Pausar':'Empezar'}</button><button class="btn ghost" data-act="treset">Reiniciar</button></div></div>
  <div class="card span2"><h2>${IC.sp}Hábitos de la semana</h2><p class="hint">Si un día no sale, no pasa nada: nunca dos seguidos.</p>
   <div class="scroll"><table class="hweek"><thead><tr><th>Hábito</th>${L.map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>${S.habits.map(h=>`<tr><td>${esc(h.name)}</td>${wd.map((x,i)=>{const k=iso(x);return `<td><button class="${h.log[k]?'on':''}" data-hd="${h.id}:${k}" aria-label="${esc(h.name)} ${L[i]}" aria-pressed="${!!h.log[k]}"></button></td>`}).join('')}</tr>`).join('')}</tbody></table></div>
   ${S.habits.length?'':'<p class="hint">Sumá hábitos en Hábitos.</p>'}</div>
  <div class="card"><h2>${IC.fl}¿Cómo estás hoy?</h2><p class="hint">Con esto armamos tu gráfico de energía.</p><div class="mood-ic">${MOODS.map(m=>`<button data-mood="${m[0]}" aria-pressed="${d.mood===m[0]}">${moodSvg(m)}${m[1]}</button>`).join('')}</div></div>
  ${goalsToday()}
 </div>`;
}

let openGoal=null;
function vMetas(){
 const g0=openGoal&&S.goals.find(g=>g.id===openGoal);if(g0)return vRoad(g0);
 const fd=d=>new Date(d+'T12:00').toLocaleDateString('es-AR',{day:'numeric',month:'short',year:'numeric'});
 return head('Mis <em>metas</em>','Tocá una meta para ver tu camino hasta cumplirla.')+sampleNote()+
 `<div class="gcards">${S.goals.map(g=>{const n=g.steps.length,k=g.steps.filter(s=>s.d).length,p=n?Math.round(k/n*100):0,nx=g.steps.find(s=>!s.d);return `<button class="card gcard" data-road="${g.id}"><div class="row" style="justify-content:space-between"><span class="tag">${esc(g.area)}</span><span class="hint" style="margin:0">${g.date?fd(g.date):''}</span></div><h3>${esc(g.title)}</h3>
  <div class="mini-road">${g.steps.map(s=>`<i class="${s.d?'on':''}"></i>`).join('')}<b></b></div>
  <span class="hint" style="margin:0">${k} de ${n} etapas · ${p}%</span>
  ${nx?`<p class="nx"><small>Próxima etapa</small>${esc(nx.t)}</p>`:'<p class="nx"><small>¡Camino completo!</small>Meta cumplida</p>'}
  <span class="go">Ver mi camino ›</span></button>`}).join('')}
  <button class="card gcard add" data-act="newgoal"><span>+</span>Nueva meta</button></div>
  <div class="tip"><b>Tus metas viven en tu Inicio:</b> cada día te muestra la próxima etapa, tu plan si-entonces y tu porqué. <b>Por qué funciona:</b> imaginar lo que querés y después pensar qué te va a frenar, con un plan "si pasa X, entonces hago Y", ayuda más que solo visualizar.</div>`;
}
function vRoad(g){
 const t=today(),n=g.steps.length,k=g.steps.filter(s=>s.d).length,p=n?Math.round(k/n*100):0;
 const fd=(d,o={day:'numeric',month:'short'})=>new Date(d+'T12:00').toLocaleDateString('es-AR',o);
 const left=g.date?Math.ceil((new Date(g.date+'T12:00')-new Date(t+'T12:00'))/864e5):null;
 const pend=g.steps.map((s,i)=>s.d?null:i).filter(x=>x!==null),nxt=pend[0];
 const sug={};if(g.date&&left>0)pend.forEach((i,j)=>{const d=new Date(t+'T12:00');d.setDate(d.getDate()+Math.round(left*(j+1)/(pend.length+ (pend.length?0:1))));sug[i]=iso(d)});
 const flag='<svg viewBox="0 0 24 24"><path d="M6 21V4M6 4h11l-2 4 2 4H6"/></svg>';
 const nodes=g.steps.map((s,i)=>`<li class="${s.d?'done':''} ${i===nxt?'now':''}"><label class="node"><input type="checkbox" data-step="${g.id}:${i}" ${s.d?'checked':''} aria-label="Etapa ${i+1} hecha"><span>${s.d?'':i+1}</span></label>
  <div class="ms">${i===nxt?'<small class="badge">Tu próxima etapa</small>':''}<p>${esc(s.t)}</p><small>${s.d?(s.on?'Hecha el '+fd(s.on):'Hecha'):(sug[i]?'Para ~'+fd(sug[i]):'Sin fecha')}</small><button class="x" data-delstep="${g.id}:${i}" aria-label="Borrar etapa">×</button></div></li>`).join('');
 return `<button class="back" data-road="">‹ Mis metas</button>
 <div class="road-head card"><div><span class="tag">${esc(g.area)}</span><h1 style="margin-top:8px">${esc(g.title)}</h1>${g.why?`<p class="why">Porque ${esc(g.why.charAt(0).toLowerCase()+g.why.slice(1))}</p>`:''}</div>
 <div class="rh-nums"><div><b>${p}%</b><span>del camino</span></div><div><b>${k}/${n}</b><span>etapas</span></div>${left!==null?`<div><b>${Math.max(left,0)}</b><span>${left>=0?'días para el '+fd(g.date):'días'}</span></div>`:''}</div>
 <div class="bar" style="grid-column:1/-1"><i style="width:${p}%"></i></div></div>
 <div class="card"><h2>Mi camino</h2><p class="hint">Tocá el círculo de cada etapa cuando la cumplas. Las fechas se reparten solas hasta el día de tu meta.</p>
 <ol class="road"><li class="start done"><span class="node"><span><svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.6L19.5 10l-5.7 1.6L12 17l-1.8-5.4L4.5 10l5.7-1.4z"/></svg></span></span><div class="ms"><p>Decidí ir por esto</p><small>El primer paso ya está</small></div></li>${nodes}
 <li class="end ${n&&k===n?'done':''}"><span class="node"><span>${flag}</span></span><div class="ms"><p>${esc(g.title)}</p><small>${g.date?fd(g.date,{day:'numeric',month:'long',year:'numeric'}):'Meta cumplida'}</small></div></li></ol>
 <form class="row" data-addstep="${g.id}" style="margin-top:14px"><div class="field" style="flex:1;margin:0"><input id="ns-${g.id}" placeholder="Sumar una etapa al camino" aria-label="Nueva etapa"></div><button class="btn">Sumar</button></form></div>
 <div class="agrid" style="margin-top:14px"><div class="card"><h2>Si aparece el obstáculo</h2>${g.obstacle?`<p style="margin:6px 0 0"><b>Si:</b> ${esc(g.obstacle)}</p>`:''}${g.plan?`<p style="margin:6px 0 0"><b>Entonces:</b> ${esc(g.plan)}</p>`:'<p class="hint">Sumá tu plan si-entonces en Editar.</p>'}</div>
 <div class="card"><h2>Por qué funciona</h2><p style="margin:6px 0 0;font-size:14px">Partir una meta grande en etapas cortas, cada una con su fecha, sostiene la motivación mejor que mirar solo el resultado final: cada etapa cumplida se siente como un logro y te muestra que vas avanzando.</p>
 <div class="row" style="margin-top:12px"><button class="pill" data-editgoal="${g.id}">Editar meta</button><button class="pill" data-delgoal="${g.id}">Borrar</button></div></div></div>`;
}

function vHabitos(){
 const wd=weekDays(),t=today(),L=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'],p=weekStats();
 const marks=S.habits.reduce((n,h)=>n+wd.filter(d=>h.log[iso(d)]).length,0);
 const areas={};S.habits.forEach(h=>{const a=h.area||'General';areas[a]=(areas[a]||0)+wd.filter(d=>h.log[iso(d)]).length});
 const tot=Object.values(areas).reduce((a,b)=>a+b,0)||1;
 const en=wd.map(d=>{const m=MOODS.find(x=>x[0]===S.days[iso(d)]?.mood);return m?m[3]:0});
 return head('Mis <em>hábitos</em>','Pocos y sostenidos. Con tres alcanza para arrancar.')+sampleNote()+
 `<div class="dash">
  <div class="card"><h2>Esta semana</h2><div class="row" style="justify-content:center;margin-top:8px">${ring(p)}</div><p class="hint" style="text-align:center;margin-top:8px">${marks} marcas hasta ahora</p></div>
  <div class="card areas"><h2>Por área</h2><p class="hint">Dónde estás poniendo tu energía.</p>${Object.entries(areas).map(([a,n])=>`<div><div class="row"><span>${esc(a)}</span><b>${Math.round(n/tot*100)}%</b></div><div class="bar"><i style="width:${Math.round(n/tot*100)}%"></i></div></div>`).join('')}</div>
  <div class="card"><h2>Mi energía</h2><p class="hint">Sale de cómo te sentís cada día.</p><div class="energy">${en.map((v,i)=>`<div>${v?v+'%':''}<i style="height:${Math.round(v*.85)}px"></i>${L[i]}</div>`).join('')}</div></div>
  <div class="card wide"><h2>Marcá tu semana</h2><div class="scroll"><table class="htable"><thead><tr><th style="text-align:left">Hábito</th>${L.map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>
  ${S.habits.map(h=>{const c=wd.filter(d=>h.log[iso(d)]).length;return `<tr><td>${esc(h.name)} <span class="hint">${c}/${h.target}</span></td>${wd.map((d,i)=>{const k=iso(d);return `<td><button class="${h.log[k]?'on':''}" data-hd="${h.id}:${k}" aria-label="${esc(h.name)} ${L[i]}" aria-pressed="${!!h.log[k]}"></button></td>`}).join('')}</tr>`}).join('')}
  </tbody></table></div></div>
  <div class="card wide"><h2>Cómo los armaste</h2>${S.habits.map(h=>`<div class="habit"><div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:wrap"><div><h3 style="font-size:22px">${esc(h.name)}</h3><div class="meta">${esc(h.anchor)} · mínimo: ${esc(h.mini)} · ${esc(h.area||'General')}</div></div><div class="row"><button class="pill" data-edithab="${h.id}">Editar</button><button class="pill" data-delhab="${h.id}">Borrar</button></div></div></div>`).join('')}
  <button class="btn" data-act="newhab" style="margin-top:12px">Nuevo hábito</button>
  <div class="tip"><b>Por qué funciona:</b> hacerlo siempre después de lo mismo (por ejemplo, después de lavarte los dientes) lo vuelve automático más rápido. Y saltear un día suelto no arruina el hábito.</div></div>
 </div>`;
}

const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const prompts=['¿Qué aprendí de mí esta semana?','¿De qué estoy orgullosa hoy?','¿Qué me está frenando y qué puedo probar distinto?','¿Qué quiero sentir más seguido?','¿Qué haría hoy mi versión de diciembre 2027?'];
function vAgenda(){
 const s=sub.agenda,tabs=[['dia','Día'],['semana','Semana'],['mes','Mes'],['anio','Reflexión 2027']];
 const t=today();selDay??=t;const sd=new Date(selDay+'T12:00');
 const cap=x=>x[0].toUpperCase()+x.slice(1);
 const evList=k=>(S.events[k]||[]).slice().sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'));
 const addForm=`<form data-addev class="row" style="margin-top:12px;flex-wrap:wrap"><div class="field" style="width:120px;margin:0"><input id="evtime" type="time" aria-label="Hora"></div><div class="field" style="flex:1;margin:0;min-width:160px"><input id="evtitle" placeholder="Qué tenés" aria-label="Qué tenés" required></div><button class="btn">Agendar</button></form>`;
 let body='';
 if(s==='dia'){
  const evs=evList(selDay),q=prompts[sd.getDate()%prompts.length];
  body=`<div class="agrid"><div class="card"><div class="row" style="justify-content:space-between"><button class="icon-btn" data-dnav="-1" aria-label="Día anterior">‹</button><div style="text-align:center"><h2>${cap(sd.toLocaleDateString('es-AR',{weekday:'long'}))}</h2><p class="hint" style="margin:0">${sd.toLocaleDateString('es-AR',{day:'numeric',month:'long'})}${selDay===t?' · hoy':''}</p></div><button class="icon-btn" data-dnav="1" aria-label="Día siguiente">›</button></div>
  <div style="margin-top:10px">${evs.map(e=>`<div class="check task ${e.d?'done':''}"><input type="checkbox" data-task="${e.id}" ${e.d?'checked':''} aria-label="Hecho"><time>${esc(e.time||'—')}</time><span style="flex:1">${esc(e.title)}</span><button class="x" data-delev="${e.id}" aria-label="Borrar">×</button></div>`).join('')||'<p class="hint">Nada agendado este día.</p>'}</div>${addForm}</div>
  <div class="card"><h2>Un momento para vos</h2><p class="hint">Pregunta del día: ${q}</p><form data-addref><div class="field"><textarea id="reftext" style="min-height:120px" aria-label="Tu reflexión" required></textarea></div><button class="btn">Guardar</button></form>
  <div style="margin-top:12px">${S.reflex.slice().reverse().slice(0,4).map(r=>`<div class="entry"><div class="row" style="justify-content:space-between"><span class="d">${new Date(r.date+'T12:00').toLocaleDateString('es-AR',{day:'numeric',month:'long'})}</span><button class="x" data-delref="${r.id}" aria-label="Borrar">×</button></div><p style="margin:4px 0 0;white-space:pre-wrap">${esc(r.text)}</p></div>`).join('')}</div></div></div>`;
 }
 if(s==='semana'){
  const mon=new Date(sd);mon.setDate(sd.getDate()-((sd.getDay()+6)%7));
  const days=[...Array(7)].map((_,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);return d});
  const L=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'];
  body=`<div class="card"><div class="row" style="justify-content:space-between"><button class="icon-btn" data-dnav="-7" aria-label="Semana anterior">‹</button><h2>${days[0].getMonth()===days[6].getMonth()?`${days[0].getDate()} – ${days[6].getDate()} de ${MES[days[6].getMonth()]}`:`${days[0].getDate()} ${MES[days[0].getMonth()].slice(0,3)} – ${days[6].getDate()} ${MES[days[6].getMonth()].slice(0,3)}`}</h2><button class="icon-btn" data-dnav="7" aria-label="Semana siguiente">›</button></div>
  <div class="week7">${days.map((d,i)=>{const k=iso(d),ev=evList(k);return `<div class="wcol ${k===t?'today':''}"><button class="wh" data-day="${k}" data-open="1"><small>${L[i]}</small><b>${d.getDate()}</b></button>${ev.map(e=>`<div class="wev ${e.d?'done':''}"><time>${esc(e.time||'')}</time>${esc(e.title)}</div>`).join('')||'<span class="hint" style="font-size:12px">—</span>'}</div>`}).join('')}</div>
  <p class="hint" style="margin:12px 0 0">Tocá un día para verlo y sumarle cosas.</p></div>`;
 }
 if(s==='mes'){
  const base=calM??new Date();const y=base.getFullYear(),m=base.getMonth();
  const first=new Date(y,m,1),start=new Date(first);start.setDate(1-((first.getDay()+6)%7));
  const cells=[...Array(42)].map((_,i)=>{const d=new Date(start);d.setDate(start.getDate()+i);return d});
  const evs=evList(selDay);
  body=`<div class="agrid"><div class="card"><div class="row" style="justify-content:space-between"><button class="icon-btn" data-cal="-1" aria-label="Mes anterior">‹</button><h2 style="text-transform:capitalize">${MES[m]} ${y}</h2><button class="icon-btn" data-cal="1" aria-label="Mes siguiente">›</button></div>
  <div class="cal" style="margin-top:10px">${['L','M','M','J','V','S','D'].map(x=>`<span class="dow">${x}</span>`).join('')}${cells.map(d=>{const k=iso(d);return `<button data-day="${k}" class="${d.getMonth()!==m?'out':''} ${k===t?'today':''} ${k===selDay?'sel':''}" aria-label="${d.getDate()} de ${MES[d.getMonth()]}">${d.getDate()}${(S.events[k]||[]).length?'<i></i>':''}</button>`}).join('')}</div></div>
  <div class="card"><h2>${cap(sd.toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'}))}</h2>
  ${evs.map(e=>`<div class="ev"><time>${esc(e.time||'—')}</time><span>${esc(e.title)}</span><button class="x" data-delev="${e.id}" aria-label="Borrar">×</button></div>`).join('')||'<p class="hint">Nada agendado este día.</p>'}${addForm}</div></div>`;
 }
 if(s==='anio'){
  const open=today()>='2027-12-01';
  const carta=S.sealed&&!open?`<div class="card sealed"><svg viewBox="0 0 70 70" aria-hidden="true"><rect x="8" y="18" width="54" height="36" rx="6" fill="var(--soft)" stroke="var(--rose)" stroke-width="2"/><path d="M8 22l27 18 27-18" fill="none" stroke="var(--rose)" stroke-width="2"/><circle cx="35" cy="40" r="7" fill="var(--rose)"/></svg><h2>Tu carta está sellada</h2><p class="hint">Se abre el 1 de diciembre de 2027.</p><button class="pill" data-unseal>Abrir antes</button></div>`
  :`<div class="card"><h2>Carta a mí misma</h2><p class="hint">${open&&S.sealed?'¡Llegó el día! Leé lo que te escribiste.':'Para leer a fin de año. Escribile a quien vas a ser: cómo estás hoy, qué soñás, qué le querés decir. Después sellala y se abre el 1 de diciembre de 2027.'}</p><div class="field"><label for="letter">Querida yo de diciembre 2027…</label><textarea id="letter" data-letter style="min-height:300px">${esc(S.letter)}</textarea></div>${open?'':'<button class="btn" data-seal>Sellar carta</button>'}</div>`;
  const steps=S.goals.reduce((n,g)=>n+g.steps.filter(x=>x.d).length,0),marks=S.habits.reduce((n,h)=>n+Object.keys(h.log).filter(k=>k.startsWith('2027')).length,0),done=S.goals.filter(g=>g.steps.length&&g.steps.every(x=>x.d)).length;
  const QS=[['orgullo','Lo que más me enorgullece de este año'],['momentos','Mis momentos favoritos'],['aprendi','Lo que aprendí'],['nosalio','Lo que no salió, y qué me enseñó'],['palabra','Cómo viví mi palabra del año'],['dejo','Lo que dejo en 2027'],['llevo','Lo que me llevo a 2028']];
  const B=S.balance||{};
  const bal=`<div class="card"><h2>Balance del año</h2><p class="hint">Para hacer en diciembre, con tiempo. Se guarda solo mientras escribís.</p>
  <div class="nums"><div><b>${done}</b><span>metas cumplidas</span></div><div><b>${steps}</b><span>pasos dados</span></div><div><b>${marks}</b><span>días de hábitos</span></div></div>
  ${QS.map(([k,l])=>`<div class="field"><label for="b-${k}">${l}</label><textarea id="b-${k}" data-bal="${k}" style="min-height:74px">${esc(B[k]||'')}</textarea></div>`).join('')}</div>`;
  body=`<div class="agrid">${carta}${bal}</div>`;
 }
 return head('Mi <em>agenda</em>','Tu día, tu semana y tu mes. Y tu reflexión del año.')+`<div class="tabs">${tabs.map(([k,l])=>`<button class="pill" data-sub="${k}" aria-pressed="${s===k}">${l}</button>`).join('')}</div>`+body;
}

const VB={
 compu:{a:'1/1/4/2',c:'4/1/7/2',b:'1/2/3/3',y:'3/2/5/3',d:'5/2/7/3',e:'1/3/4/4',f:'4/3/7/4'},
 celu:{a:'1/1/4/2',b:'4/1/7/2',c:'7/1/10/2',y:'1/2/3/3',d:'3/2/5/3',f:'5/2/8/3',e:'8/2/10/3'},
 a4:{a:'1/1/5/2',b:'5/1/9/2',c:'1/2/4/3',y:'4/2/6/3',d:'6/2/9/3',e:'1/3/6/4',f:'6/3/9/4'}};
function vVision(){
 const f=S.vfmt||(innerWidth<700?'celu':'compu'),L=VB[f],slots=['a','b','c','d','e'];
 const ph=i=>S.vision[i];
 const tiles=slots.map((k,i)=>`<div class="slot" style="grid-area:${L[k]}" ${ph(i)?`data-ph="${ph(i)}"`:''}>${ph(i)?`<img alt="Foto ${i+1} del tablero"><button class="x" data-delslot="${i}" aria-label="Sacar foto">×</button>`:''}<label for="vs${i}" aria-label="${ph(i)?'Cambiar':'Sumar'} foto ${i+1}">${ph(i)?'':'+'}</label><input type="file" accept="image/*" id="vs${i}" data-vslot="${i}"></div>`).join('');
 const phrase=S.vphrase??'Luckiest girl in the world.';
 return head('Mi <em>visión</em>','Tocá cada espacio para poner tu foto.')+
 `<div class="tabs">${[['compu','Computadora'],['celu','Celular'],['a4','Hoja A4']].map(([k,l])=>`<button class="pill" data-vfmt="${k}" aria-pressed="${f===k}">${l}</button>`).join('')}</div>
 <div class="board2 ${f}"><div class="vb ${f}" id="collage">${tiles}<div class="yr" style="grid-area:${L.y}">2027</div><div class="fr" style="grid-area:${L.f}"><span id="frtext">${esc(phrase)}</span></div></div>
 <div class="field"><input id="vphrase" data-vphrase value="${esc(phrase)}" placeholder="Frase de este tablero" aria-label="Frase de este tablero"></div></div>
 <div class="tip"><b>Para fondo de pantalla:</b> elegí Celular o Computadora y sacale captura. Para imprimir, Hoja A4.</div>`;
}
/* fotos en IndexedDB */
const idb=new Promise((ok,ko)=>{try{const r=indexedDB.open('lvqq-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)}catch(e){ko(e)}});
const pPut=(k,v)=>idb.then(db=>new Promise((ok,ko)=>{const t=db.transaction('p','readwrite');t.objectStore('p').put(v,k);t.oncomplete=ok;t.onerror=()=>ko(t.error)}));
const pGet=k=>idb.then(db=>new Promise(ok=>{const r=db.transaction('p').objectStore('p').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}));
const pDel=k=>idb.then(db=>new Promise(ok=>{const t=db.transaction('p','readwrite');t.objectStore('p').delete(k);t.oncomplete=ok}));
function loadPhotos(){document.querySelectorAll('[data-ph]').forEach(async el=>{const b=await pGet(el.dataset.ph);if(b)el.querySelector('img').src=URL.createObjectURL(b);else el.remove()})}
const shrink=f=>new Promise(ok=>{const img=new Image();img.onload=()=>{const m=1100,r=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*r);c.height=Math.round(img.height*r);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(img.src);c.toBlob(ok,'image/jpeg',.82)};img.onerror=()=>ok(null);img.src=URL.createObjectURL(f)});

function render(){
 nav.querySelectorAll('button[data-v]').forEach(b=>b.dataset.v===view?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 document.body.dataset.t=S.profile.theme||'rosa';
 if(view==='hoy')view='inicio';main.innerHTML={inicio:()=>firstOpen?vInicio():vHoy(),hoy:vHoy,metas:vMetas,habitos:vHabitos,agenda:vAgenda,vision:vVision}[view]();if(view==='vision')loadPhotos();if(view==='inicio'&&firstOpen)startIntro();
}

/* timer */
let tLen=25*60,tLeft=tLen,tRun=false,tInt=null;
function fmt(s){return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
function tick(){tLeft--;const el=document.getElementById('timer');if(el)el.textContent=fmt(tLeft);if(tLeft<=0){clearInterval(tInt);tRun=false;tLeft=tLen;toast('¡Listo! Tomate 5 minutos.');render()}}

/* dialogs */
function dialog(html,onSubmit){const w=document.createElement('div');w.className='dlg';w.innerHTML=`<div role="dialog" aria-modal="true"><form>${html}<div class="row" style="justify-content:flex-end;margin-top:8px"><button type="button" class="btn ghost" data-x>Cancelar</button><button class="btn">Guardar</button></div></form></div>`;document.body.append(w);
 w.addEventListener('click',e=>{if(e.target===w||e.target.closest('[data-x]'))w.remove()});
 w.querySelector('form').addEventListener('submit',e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));if(onSubmit(f,w)!==false){w.remove();save();render()}});
 w.querySelector('input,textarea')?.focus()}
const fld=(n,l,v='',t='input',extra='')=>`<div class="field"><label for="f-${n}">${l}</label>${t==='textarea'?`<textarea id="f-${n}" name="${n}">${esc(v)}</textarea>`:`<input id="f-${n}" name="${n}" value="${esc(v)}" ${extra}>`}</div>`;
function goalDlg(g){const e=!!g;g=g||{title:'',area:'',why:'',date:'',obstacle:'',plan:'',steps:[]};
 dialog(`<h2 style="font-size:32px;margin-bottom:12px">${e?'Editar meta':'Nueva meta'}</h2>${fld('title','¿Qué querés lograr?',g.title,'input','required')}${fld('area','Área de tu vida',g.area,'input','placeholder="Salud, amor, trabajo, plata…"')}${fld('why','¿Por qué te importa?',g.why,'textarea')}${fld('date','¿Para cuándo?',g.date,'input','type="date"')}${fld('obstacle','¿Qué es lo que más te puede frenar?',g.obstacle,'textarea')}${fld('plan','Si pasa eso, entonces voy a…',g.plan,'textarea')}${e?'':fld('steps','Primeros pasos (uno por línea)','','textarea')}`,
 f=>{if(e){Object.assign(g,{title:f.title,area:f.area,why:f.why,date:f.date,obstacle:f.obstacle,plan:f.plan})}else{S.goals.push({id:uid(),title:f.title,area:f.area||'General',why:f.why,date:f.date,obstacle:f.obstacle,plan:f.plan,steps:(f.steps||'').split('\n').map(t=>t.trim()).filter(Boolean).map(t=>({t,d:false}))})}})}
function habDlg(h){const e=!!h;h=h||{name:'',anchor:'',mini:'',target:4};
 dialog(`<h2 style="font-size:32px;margin-bottom:12px">${e?'Editar hábito':'Nuevo hábito'}</h2>${fld('name','Hábito',h.name,'input','required')}${fld('anchor','¿Después de qué lo vas a hacer?',h.anchor,'input','placeholder="Después de tomar el café…"')}${fld('mini','Versión mínima para días difíciles',h.mini,'input','placeholder="2 minutos, 1 página…"')}${fld('area','Área',h.area||'','input','placeholder="Salud, trabajo, hogar…"')}${fld('target','Veces por semana',h.target,'input','type="number" min="1" max="7" inputmode="numeric"')}`,
 f=>{const t=Math.min(7,Math.max(1,parseInt(f.target)||1));if(e)Object.assign(h,{name:f.name,anchor:f.anchor,mini:f.mini,area:f.area||'General',target:t});else S.habits.push({id:uid(),name:f.name,anchor:f.anchor||'—',mini:f.mini||'—',area:f.area||'General',target:t,log:{}})})}
function settings(){const p=S.profile;
 dialog(`<h2 style="font-size:32px;margin-bottom:12px">Tu planner</h2>${fld('name','Tu nombre',p.name)}${fld('word','Tu palabra del año',p.word)}${fld('phrase','Tu frase',p.phrase,'textarea')}
 <div class="field"><span style="font-size:13px;color:var(--mute)">Colores</span><div class="row" style="flex-wrap:wrap">${[['rosa','Rosa pastel'],['vainilla','Vainilla'],['noche','Noche']].map(([k,l])=>`<label class="pill"><input type="radio" name="theme" value="${k}" ${p.theme===k?'checked':''}> ${l}</label>`).join('')}</div></div>
 <div class="tip"><b>Copia de seguridad:</b> tus datos viven en este dispositivo. Copiá el código y guardalo en Notas para pasarlo a otro dispositivo. Las fotos del vision board no viajan en el código.<div class="row" style="margin-top:8px;flex-wrap:wrap"><button type="button" class="pill" data-copy>Copiar mis datos</button><button type="button" class="pill" data-paste>Pegar datos</button>${S.sample?'<button type="button" class="pill" data-clear>Borrar ejemplos</button>':''}</div></div>`,
 f=>{Object.assign(p,{name:f.name,word:f.word,phrase:f.phrase,theme:f.theme||p.theme})})}

/* events */
main.addEventListener('click',e=>{
 if(e.target.closest('#splash.intro')){endIntro();return}
 const b=e.target.closest('button');if(!b)return;
 const ds=b.dataset;
 if(ds.act==='settings')return settings();
 if(ds.act==='newgoal')return goalDlg();
 if(ds.act==='newhab')return habDlg();
 if(ds.act==='tgo'){tRun=!tRun;clearInterval(tInt);if(tRun)tInt=setInterval(tick,1000);b.textContent=tRun?'Pausar':'Empezar';return}
 if(ds.act==='treset'){clearInterval(tInt);tRun=false;tLeft=tLen;return render()}
 if(ds.tm){clearInterval(tInt);tRun=false;tLen=tLeft=+ds.tm*60;return render()}
 if(ds.water){const d=day(),n=+ds.water;d.water=d.water===n?n-1:n}
 else if(ds.mood){const d=day();d.mood=d.mood===ds.mood?'':ds.mood}
 else if(ds.hd){const[id,k]=ds.hd.split(':'),h=S.habits.find(x=>x.id===id);h.log[k]?delete h.log[k]:h.log[k]=1}
 else if(ds.editgoal)return goalDlg(S.goals.find(g=>g.id===ds.editgoal));
 else if(ds.delgoal){if(b.dataset.sure){S.goals=S.goals.filter(g=>g.id!==ds.delgoal);openGoal=null}else{b.dataset.sure=1;b.textContent='¿Segura? Tocá de nuevo';return}}
 else if(ds.edithab)return habDlg(S.habits.find(h=>h.id===ds.edithab));
 else if(ds.delhab){if(b.dataset.sure){S.habits=S.habits.filter(h=>h.id!==ds.delhab)}else{b.dataset.sure=1;b.textContent='¿Segura? Tocá de nuevo';return}}
 else if(ds.swap){const g=S.goals.find(x=>x.id===ds.swap),open=g.steps.map((s,i)=>s.d?-1:i).filter(i=>i>=0),cur=nextIdx(g);(day().focus??={})[g.id]=open[(open.indexOf(cur)+1)%open.length]}
 else if(ds.go){if(ds.go==='reflex'){sub.agenda='anio';view='agenda'}else view=ds.go;location.hash=view}
 else if(ds.plan){planDay=ds.plan}
 else if(ds.vfmt){S.vfmt=ds.vfmt}
 else if(ds.sub){sub.agenda=ds.sub}
 else if(ds.cal){const b0=calM??new Date();calM=new Date(b0.getFullYear(),b0.getMonth()+(+ds.cal),1)}
 else if(ds.day){selDay=ds.day;if(ds.open)sub.agenda='dia'}
 else if(ds.road!==undefined){openGoal=ds.road||null;scrollTo(0,0)}
 else if(ds.delstep){const[id,i]=ds.delstep.split(':'),g=S.goals.find(g=>g.id===id);g.steps.splice(+i,1)}
 else if(ds.dnav){const d=new Date((selDay||today())+'T12:00');d.setDate(d.getDate()+(+ds.dnav));selDay=iso(d);calM=new Date(d.getFullYear(),d.getMonth(),1)}
 else if(ds.delev){for(const k in S.events)S.events[k]=S.events[k].filter(x=>x.id!==ds.delev)}
 else if(ds.delref){if(b.dataset.sure){S.reflex=S.reflex.filter(r=>r.id!==ds.delref)}else{b.dataset.sure=1;b.textContent='¿?';return}}
 else if(ds.delslot!==undefined){const i=+ds.delslot,old=S.vision[i];S.vision[i]=null;if(old)pDel(old).catch(()=>{})}
 else if(ds.delph){S.vision=S.vision.filter(x=>x!==ds.delph);pDel(ds.delph).catch(()=>{})}
 else if(b.hasAttribute('data-seal')){if(!S.letter.trim())return toast('Escribí tu carta primero.');S.sealed=true;toast('Carta sellada hasta diciembre 2027.')}
 else if(b.hasAttribute('data-unseal')){if(b.dataset.sure){S.sealed=false}else{b.dataset.sure=1;b.textContent='¿Segura? Tocá de nuevo';return}}
 else return;
 save();render();
});
main.addEventListener('change',e=>{
 const t=e.target,ds=t.dataset;
 if(ds.top!==undefined){day().top3[+ds.top].d=t.checked}
 else if(ds.task){for(const k in S.events){const e=S.events[k].find(x=>x.id===ds.task);if(e)e.d=t.checked}}
 else if(ds.hab){const h=S.habits.find(x=>x.id===ds.hab),k=today();t.checked?h.log[k]=1:delete h.log[k]}
 else if(ds.step){const[id,i]=ds.step.split(':'),g=S.goals.find(g=>g.id===id),st=g.steps[+i];st.d=t.checked;st.on=t.checked?today():null;if(t.checked){(day().focus??={})[g.id]=+i;const k=g.steps.filter(s=>s.d).length;toast(k===g.steps.length?'¡Completaste todos los pasos de '+g.title+'!':'Un paso más cerca: '+k+' de '+g.steps.length)}}
 else if(ds.vslot!==undefined){const f=t.files[0];if(!f)return;(async()=>{const bl=await shrink(f);if(!bl)return toast('No se pudo leer esa foto.');const id=uid(),i=+ds.vslot;try{await pPut(id,bl);const old=S.vision[i];S.vision[i]=id;if(old)pDel(old).catch(()=>{});save();render()}catch(x){toast('No se pudo guardar la foto.')}})();return}
 else if(t.hasAttribute('data-vadd')){const fs=[...t.files];if(!fs.length)return;toast('Sumando fotos…');(async()=>{for(const f of fs){const bl=await shrink(f);if(!bl)continue;const id=uid();try{await pPut(id,bl);S.vision.unshift(id)}catch(x){toast('No se pudo guardar una foto.')}}save();render()})();return}
 else return;
 save();render();
});
main.addEventListener('input',e=>{
 const t=e.target,ds=t.dataset;
 if(ds.topt!==undefined)day().top3[+ds.topt].t=t.value;
 else if(t.hasAttribute('data-letter'))S.letter=t.value;
 else if(ds.bal){(S.balance??={})[ds.bal]=t.value}
 else if(t.hasAttribute('data-vphrase')){S.vphrase=t.value;const fr=document.getElementById('frtext');if(fr)fr.textContent=t.value}
 else return;
 save();
});
main.addEventListener('submit',e=>{const f=e.target;if(f.hasAttribute('data-quick')){e.preventDefault();const v=f.querySelector('#quick').value.trim();if(!v)return;(S.events[today()]??=[]).push({id:uid(),time:'',title:v,d:false});planDay=today();save();render();toast('Sumado a hoy.');return}if(f.hasAttribute('data-addev')){e.preventDefault();const ti=f.querySelector('#evtitle').value.trim();if(!ti)return;(S.events[view==='inicio'?(planDay||today()):(selDay||today())]??=[]).push({id:uid(),time:f.querySelector('#evtime').value,title:ti,d:false});save();render();return}if(f.hasAttribute('data-addref')){e.preventDefault();const tx=f.querySelector('#reftext').value.trim();if(!tx)return;S.reflex.push({id:uid(),date:today(),text:tx});save();render();toast('Guardado.');return}if(f.dataset.addstep){e.preventDefault();const g=S.goals.find(x=>x.id===f.dataset.addstep),i=f.querySelector('input');if(i.value.trim()){g.steps.push({t:i.value.trim(),d:false});save();render();document.querySelector(`[data-addstep="${g.id}"]`)?.closest('details')?.setAttribute('open','')}}});
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-copy')){try{await navigator.clipboard.writeText(JSON.stringify(S));toast('Copiado. Pegalo en Notas para guardarlo.')}catch(x){toast('No se pudo copiar desde acá.')}}
 if(b.hasAttribute('data-paste')){const box=b.closest('form');if(box.querySelector('#f-import'))return;box.insertAdjacentHTML('beforeend',`<div class="field"><label for="f-import">Pegá acá tu código</label><textarea id="f-import"></textarea><button type="button" class="btn ghost" data-doimport style="margin-top:6px">Cargar</button></div>`)}
 if(b.hasAttribute('data-doimport')){try{const n=JSON.parse(document.getElementById('f-import').value);if(!n.profile||!n.habits)throw 0;S=n;save();b.closest('.dlg').remove();render();toast('¡Listo! Datos cargados.')}catch(x){toast('Ese código no parece ser de tu planner.')}}
 if(b.hasAttribute('data-clear')){S.goals=[];S.habits=[];S.days={};S.weeks={};S.months={};S.events={};S.reflex=[];S.sample=false;save();b.closest('.dlg').remove();render();toast('Listo, empezás de cero.')}
});

render();
}
