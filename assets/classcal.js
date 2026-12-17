/* "My class" view on calendar.html: pick a lab and a class, then see that class's days only.
   Days come from data.js weekly, inside data.js semesters, minus data.js closures. */
(()=>{
const D=window.C2C,U=window.C2C_UI,root=document.getElementById('classCal');
if(!D||!U||!root)return;
const esc=U.esc,zh=()=>U.LANG()==='zh',Z=(en,cn)=>zh()?cn:en;
const pad=n=>String(n).padStart(2,'0'),isoOf=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const at=iso=>new Date(iso+'T12:00:00');
const today=isoOf(new Date());
const DAYS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],ZDAYS=['日','一','二','三','四','五','六'];
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const LABS=['Bayside','Mineola'],SEM=D.semesters||[],CLOSE=D.closures||[],BLOCK=D.blockClassesOnCompetitions||'none';

/* "Tue 3:00–4:30pm" -> weekday 2, 15:00, 16:30 */
const clock=(s,ap)=>{let[,h,m,x]=s.match(/(\d+):(\d+)(am|pm)?/);x=x||ap;h=+h%12+(x==='pm'?12:0);return[h,+m]};
const CLASSES=(D.weekly||[]).map(r=>{const[day,range]=r[3].split(' '),[a,b]=range.split('–');
  return{key:[r[4],r[1],r[2],r[3]].join('|'),code:r[1],grades:r[2],when:range,dow:DAYS.indexOf(day),lab:r[4],start:clock(a,b.slice(-2)),end:clock(b)}});

/* why class c does not meet on a day, or '' if it does. Only meaningful on its weekday inside a semester. */
function cancelled(c,iso){
  const x=CLOSE.find(k=>k.from<=iso&&iso<=k.to&&(!k.labs||k.labs.includes(c.lab)));
  if(x)return zh()?x.zhLabel||x.label:x.label;
  const comp=BLOCK!=='none'&&(U.UPC||[]).some(e=>e.start<=iso&&(e.end||e.start)>=iso&&(BLOCK==='all'||/\bC2C\b/i.test(e.name)));
  return comp?Z('No class: competition day','停课：比赛日'):''}
const meets=(c,iso)=>at(iso).getDay()===c.dow&&SEM.some(s=>s.timetable&&s.from<=iso&&iso<=s.to);
/* every listed date of class c from a day on, cancelled ones included */
function dates(c,from){const out=[];SEM.filter(s=>s.timetable).forEach(s=>{
  for(const d=at(s.from>from?s.from:from);isoOf(d)<=s.to;d.setDate(d.getDate()+1)){
    const iso=isoOf(d);if(meets(c,iso))out.push({iso,off:cancelled(c,iso)})}});return out}

const store={get(){try{return JSON.parse(localStorage.getItem('c2c-class'))||{}}catch(e){return{}}},
  set(v){try{localStorage.setItem('c2c-class',JSON.stringify(v))}catch(e){}}};
let{lab='',key=''}=store.get(),sel='';
let base=new Date();base=new Date(base.getFullYear(),base.getMonth(),1);
const name=c=>C2C_CLS(c.code).name;
const dayName=i=>zh()?'周'+ZDAYS[i]:DAYS[i];
const long=iso=>{const d=at(iso);return zh()?`${d.getMonth()+1}月${d.getDate()}日 周${ZDAYS[d.getDay()]}`:`${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()].slice(0,3)} ${d.getDate()}`};
const optText=c=>`${name(c)} · ${dayName(c.dow)} ${c.when} · ${Z('Grades','年级')} ${c.grades}`;

function ics(c){const e=s=>String(s).replace(/\\/g,'\\\\').replace(/[,;]/g,x=>'\\'+x);
  const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',t=([h,m])=>`${pad(h)}${pad(m)}00`;
  return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Coast 2 Coast Robotics//Classes//EN','CALSCALE:GREGORIAN']
    .concat(...dates(c,today).filter(x=>!x.off).map(x=>{const d=x.iso.replace(/-/g,'');return['BEGIN:VEVENT',`UID:class-${c.key.replace(/\W/g,'')}-${d}@c2crobotics.com`,'DTSTAMP:'+stamp,
      `DTSTART:${d}T${t(c.start)}`,`DTEND:${d}T${t(c.end)}`,'SUMMARY:'+e(`C2C ${name(c)} (${c.grades})`),'LOCATION:'+e(`C2C ${c.lab}`),'END:VEVENT']}),['END:VCALENDAR']).join('\r\n')}

function month(c){
  const y=base.getFullYear(),m=base.getMonth(),first=base.getDay(),n=new Date(y,m+1,0).getDate(),iso=d=>`${y}-${pad(m+1)}-${pad(d)}`;
  const mid=iso(15),s=SEM.find(x=>x.from<=mid&&mid<=x.to),term=s?(zh()?s.zhLabel:s.label):y===2027&&(m===6||m===7)?Z('Summer 2027','2027 暑期'):'';
  let has=false;
  const cells=Array.from({length:n},(_,k)=>{const d=iso(k+1),now=d===today?' today':'';
    if(!meets(c,d))return`<div class="day${now}"><b>${k+1}</b></div>`;
    has=true;const off=cancelled(c,d),what=off||Z('Class','上课');
    return`<button type="button" class="day ${off?'off':'on'}${now}${d===sel?' sel':''}" data-day="${d}" title="${esc(what)}" aria-label="${esc(long(d)+': '+what)}"><b>${k+1}</b><span aria-hidden="true">${off?'✕':'✓'}</span></button>`}).join('');
  const off=sel.startsWith(iso(1).slice(0,7))?cancelled(c,sel):'';
  return`<div class="cal-top"><button type="button" data-step="-1" aria-label="${Z('Previous month','上个月')}">←</button><h2 aria-live="polite">${zh()?`${y}年${m+1}月`:`${MONTHS[m]} ${y}`}</h2><button type="button" data-step="1" aria-label="${Z('Next month','下个月')}">→</button></div>
    ${term?`<p class="cc-term"><span>${esc(term)}</span></p>`:''}
    <div class="cal cc">${(zh()?ZDAYS:DAYS).map(d=>`<div class="dn">${d}</div>`).join('')}${'<div class="pad"></div>'.repeat(first)}${cells}</div>
    <p class="cc-key">${has?`<span><b class="on">✓</b> ${Z('Class','上课')}</span><span><b>✕</b> ${Z('No class (tap for why)','停课（点按看原因）')}</span>`:Z('No class dates are listed for this month.','本月暂无已列出的上课日期。')}</p>
    <p class="cc-why" aria-live="polite">${sel&&sel.startsWith(iso(1).slice(0,7))?esc(long(sel)+': '+(off||`${Z('Class','上课')} ${c.when}`)):''}</p>`}

function nextList(c){const out=[];let count=0;
  const now=new Date(),past=x=>x.iso===today&&(now.getHours()>c.end[0]||now.getHours()===c.end[0]&&now.getMinutes()>=c.end[1]);
  for(const x of dates(c,today)){if(past(x))continue;out.push(x);if(!x.off&&++count===4)break}
  return`<h3 class="sub">${Z('Next 4 classes','接下来的 4 节课')}</h3>${count?`<ul class="cc-next">${out.map(x=>`<li class="${x.off?'off':''}"><b>${esc(long(x.iso))}</b><span>${x.off?esc(x.off):c.when}</span></li>`).join('')}</ul>
    <button type="button" class="btn btn-primary cc-ics" data-add><span>${Z('Add to my calendar','添加到我的日历')}</span></button>
    <p class="cc-note">${Z('Please confirm the first and last class dates with us.','首末课日期请向我们确认。')}</p>`
    :`<p class="lead">${Z('No upcoming class dates are listed yet.','暂无已列出的待上课日期。')}</p>`}`}

function draw(){
  if(!LABS.includes(lab))lab='';
  const c=CLASSES.find(x=>x.key===key&&x.lab===lab),opts=CLASSES.filter(x=>x.lab===lab).sort((a,b)=>name(a).localeCompare(name(b))||(a.dow+6)%7-(b.dow+6)%7||a.start[0]-b.start[0]);
  root.innerHTML=`<div class="cc-pick">
      <p id="ccL" class="cc-step">${Z('1. Your lab','1. 选择校区')}</p>
      <div class="cc-labs" role="group" aria-labelledby="ccL">${LABS.map(v=>`<button type="button" data-lab="${v}" class="${v===lab?'on':''}" aria-pressed="${v===lab}">${v}</button>`).join('')}</div>
      <label class="cc-step" for="ccClass">${Z('2. Your class','2. 选择课程')}</label>
      <select id="ccClass"${lab?'':' disabled'}><option value="">${lab?Z('Choose a class','选择课程'):Z('Pick a lab first','请先选择校区')}</option>${opts.map(x=>`<option value="${esc(x.key)}"${x===c?' selected':''}>${esc(optText(x))}</option>`).join('')}</select>
    </div>${c?`<p class="cc-mine"><b>${esc(name(c))}</b> · ${esc(dayName(c.dow))} ${c.when} · ${Z('Grades','年级')} ${c.grades} · ${c.lab}</p>${month(c)}${nextList(c)}`
    :`<p class="cc-empty">${Z('Pick your lab and class to see your dates.','选择校区和课程，即可查看上课日期。')}</p>`}`;
}
/* redraw, then give keyboard users their place back */
const redraw=q=>{draw();const el=q&&root.querySelector(q);if(el)el.focus({preventScroll:true})};
root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const{lab:l,step,day}=b.dataset;
  if(l){if(l!==lab){lab=l;key='';sel='';store.set({lab,key})}redraw(`[data-lab="${l}"]`)}
  else if(step){base=new Date(base.getFullYear(),base.getMonth()+ +step,1);redraw(`[data-step="${step}"]`)}
  else if(day){sel=day;redraw(`[data-day="${day}"]`)}
  else if(b.hasAttribute('data-add')){const c=CLASSES.find(x=>x.key===key),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics(c)],{type:'text/calendar'}));a.download=`c2c-class-${c.lab.toLowerCase()}.ics`;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}});
root.addEventListener('change',e=>{if(e.target.id!=='ccClass')return;key=e.target.value;sel='';store.set({lab,key});redraw('#ccClass')});

/* Competitions / Classes switch */
const tabs=document.getElementById('calView');
function view(v){const cls=v==='classes';root.hidden=!cls;document.getElementById('compCal').hidden=cls;
  tabs.innerHTML=[['competitions',Z('Competitions','比赛')],['classes',Z('Classes','课程')]].map(([k,l])=>`<button type="button" data-v="${k}" class="${(k==='classes')===cls?'on':''}" aria-pressed="${(k==='classes')===cls}">${l}</button>`).join('');
  if(cls)draw()}
let cur=location.hash==='#classes'?'classes':'competitions';
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.v;history.replaceState(null,'',cur==='classes'?'#classes':location.pathname);view(cur)});
document.addEventListener('click',e=>{if(e.target.closest('.lang button'))setTimeout(()=>view(cur),100)});
window.addEventListener('hashchange',()=>{cur=location.hash==='#classes'?'classes':'competitions';view(cur)});
view(cur);
})();
