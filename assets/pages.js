/* C2C Robotics — renderers for the data-driven pages (history, team, news, coaches,
   program finder, calendar). Loaded after main.js. Everything shown comes from
   assets/data.js and assets/robotevents.js; nothing here invents results. */
(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const D=window.C2C,RE=D.mergeAwards(window.C2C_RE||{teams:{},skills:[]});
const page=document.body.dataset.page;
const zh=()=>{try{return localStorage.getItem('c2c-lang')==='zh'}catch(e){return false}};
const Z=(en,cn)=>zh()?cn:en;
const AWZ=window.C2C_AWARD_ZH||{};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const aw=t=>{const b=String(t||'').replace(/\s*\(WC\)\s*$/,'');if(!zh())return b;if(AWZ[b])return AWZ[b];const m=b.match(/^(.*?)\s*\(([^)]+)\)$/);return m&&AWZ[m[1]]?AWZ[m[1]]+'（'+m[2]+'）':b};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dLong=iso=>{if(!iso)return'';const[y,m,d]=iso.split('-').map(Number);return zh()?`${y}年${m}月${d}日`:`${MON[m-1]} ${d}, ${y}`};
const shortEv=s=>window.C2C_UI&&C2C_UI.shortEv?C2C_UI.shortEv(s):String(s||'').split(/:\s| - /)[0].trim();
const tierL=x=>({World:Z('World','世锦赛'),State:Z('State','州赛'),Signature:Z('Signature','标志性赛事')}[x]||Z('Regional','地区赛'));
const teams=D.programs.flatMap(p=>p.teams.map(n=>({n,p,r:RE.teams[n]||{},loc:(RE.teams[n]||{}).location||D.locations[n]||'Bayside'})));
const awards=teams.flatMap(x=>(x.r.awards||[]).map(a=>({...a,team:x.n,prog:x.p.name}))).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
const today=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const upMap=new Map();teams.forEach(x=>(x.r.upcoming||[]).forEach(e=>{const k=e.sku||e.name;if(!upMap.has(k))upMap.set(k,{...e,teams:[]});upMap.get(k).teams.push(x.n)}));
const UPC=[...upMap.values()].filter(e=>(e.end||e.start)>=today).sort((a,b)=>a.start.localeCompare(b.start));
const awRow=a=>`<div class="aw-row"><span class="t">${esc(a.team)}</span><div><div class="n" title="${esc(window.C2C_AWTIP?C2C_AWTIP(a.title):'')}">${esc(aw(a.title))}</div><div class="e">${esc(a.event)}</div></div><span class="tier ${a.tier}">${tierL(a.tier)}</span></div>`;
const mailto=(subject,obj)=>`mailto:${D.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(Object.entries(obj).map(([k,v])=>`${k}: ${v}`).join('\n'))}`;

const R={};

/* ---------------- season history ---------------- */
R.history=()=>{
  const m=new Map();
  /* a few RobotEvents awards come without season or date: the SKU still gives the season (RE-VRC-23-… = 2023–24)
     and another award of the same program and season gives the game name */
  const GAME=new Map();awards.forEach(a=>{const y=((a.season||'').match(/(\d{4})-\d{4}/)||[])[1];if(y)GAME.set(a.prog+'|'+y,a.season)});
  awards.forEach(a=>{if(a.season)return;const y=((a.sku||'').match(/-(\d{2})-\d+$/)||[])[1];if(y){const yy='20'+y;a.season=GAME.get(a.prog+'|'+yy)||`${yy}-${+yy+1}`}});
  awards.forEach(a=>{const yr=((a.season||'').match(/(\d{4})-(\d{4})/)||[]);const key=yr[1]?`${yr[1]}–${yr[2].slice(2)}`:(a.date||'').slice(0,4)||Z('Earlier','更早');
    if(!m.has(key))m.set(key,{key,games:new Map(),items:[]});const g=m.get(key);g.items.push(a);const game=((a.season||'').split(':')[1]||'').trim();if(game)g.games.set(a.prog,game)});
  const list=[...m.values()].sort((a,b)=>b.key.localeCompare(a.key));
  $('#seasons').innerHTML=list.map(s=>{const w=s.items.filter(a=>a.tier==='World').length,st=s.items.filter(a=>a.tier==='State').length;
    return `<article class="season reveal in"><header><div><span class="mono blue">${[...s.games].map(([p,g])=>`${esc(p)}: ${esc(g)}`).join(' · ')}</span><h2 class="h d">${esc(s.key)}</h2></div>
      <div class="ph-stats"><div><b>${s.items.length}</b><span>${Z('awards','奖项')}</span></div><div><b>${w}</b><span>${Z('World','世锦赛')}</span></div><div><b>${st}</b><span>${Z('State','州赛')}</span></div></div></header>
      <details ${s===list[0]?'open':''}><summary>${Z('Show every award','查看全部奖项')} (${s.items.length})</summary>${s.items.map(awRow).join('')}</details></article>`}).join('')+(window.C2C_AWHELP?C2C_AWHELP():'');
};

/* ---------------- single team page ---------------- */
R.team=()=>{
  const n=new URLSearchParams(location.search).get('t')||document.body.dataset.team,x=teams.find(q=>q.n===n),el=$('#teamPage');
  $('#teamPick').innerHTML=`<option value="">${Z('Choose a team','选择战队')}</option>`+teams.map(q=>`<option ${q.n===n?'selected':''}>${esc(q.n)}</option>`).join('');
  $('#teamPick').onchange=e=>{if(e.target.value)location.href=C2C_TEAMURL(e.target.value)};
  if(!x&&!document.body.dataset.team){location.replace('teams.html');return}
  if(!x){$('#teamTitle').textContent=Z('Teams','战队');el.innerHTML=`<div class="team-grid">${teams.map(q=>`<a class="team" href="${C2C_TEAMURL(q.n)}"><div class="top"><span class="loc-tag ${q.loc}">${esc(q.loc)}</span></div><div><div class="num">${esc(q.n)}</div><div class="nm">${esc(q.r.name||q.p.name)}</div></div></a>`).join('')}</div>`;return}
  const r=x.r,a=r.awards||[],sk=(RE.skills||[]).find(s=>s.team===n);
  $('#teamTitle').textContent=n; $('#teamSub').textContent=[r.name,x.p.name,r.grade,x.loc].filter(Boolean).join(' · '); document.title=`${n} · Coast 2 Coast Robotics`;
  const bySeason=new Map();a.forEach(q=>{const k=((q.season||'').match(/\d{4}-\d{4}/)||[(q.date||'').slice(0,4)])[0];if(!bySeason.has(k))bySeason.set(k,[]);bySeason.get(k).push({...q,team:n})});
  el.innerHTML=`<div class="scoreboard t-kpi"><div class="sb"><b>${a.length}</b><span>${Z('Awards','奖项')}</span></div><div class="sb gold"><b>${a.filter(q=>q.tier==='World').length}</b><span>${Z('World Champ. awards','世锦赛奖项')}</span></div><div class="sb"><b>${a.filter(q=>q.tier==='State').length}</b><span>${Z('State Champ. awards','州锦标赛奖项')}</span></div><div class="sb"><b>${r.eventCount||0}</b><span>${Z('Events competed','参赛场次')}</span></div><div class="sb"><b>${sk?'#'+sk.worldRank:'—'}</b><span>${Z('World skills rank','世界技能排名')}</span></div></div>
  <div class="two">
    <div><h3 class="sub">${Z('Upcoming','即将参加')}</h3>${(r.upcoming||[]).length?(r.upcoming||[]).map(e=>`<div class="aw-row dt"><span class="t">${dLong(e.start)}</span><div><div class="n">${esc(shortEv(e.name))}</div><div class="e">${esc(e.city||'')}</div></div><span></span></div>`).join(''):`<p class="lead">${Z('Nothing scheduled yet.','暂无赛程。')}</p>`}
      <h3 class="sub" style="margin-top:40px">${Z('Recent events','近期比赛')}</h3>${(r.events||[]).filter(e=>!/^cancel/i.test(e.name)).sort((p,q)=>(q.start||'').localeCompare(p.start||'')).slice(0,8).map(e=>`<div class="aw-row dt"><span class="t">${dLong(e.start)}</span><div><div class="n">${esc(shortEv(e.name))}</div><div class="e">${esc(e.city||'')}</div></div><span></span></div>`).join('')||`<p class="lead">—</p>`}</div>
    <div><h3 class="sub">${Z('Awards by season','各赛季奖项')}</h3>${window.C2C_AWHELP?C2C_AWHELP():''}${a.length?[...bySeason].map(([k,l])=>`<div class="season-h">${esc(k.replace('-','–'))}<small>${l.length}</small></div>${l.map(awRow).join('')}`).join(''):`<p class="lead">${Z('No awards yet. The season is young.','暂无奖项，赛季才刚开始。')}</p>`}</div>
  </div>

  <a class="btn btn-ghost" style="margin-top:36px" target="_blank" rel="noopener" href="https://events.vex.com/teams/${x.p.id==='iq'?'VIQRC':x.p.id==='vexu'?'VURC':'V5RC'}/${encodeURIComponent(n)}">${Z('View on RobotEvents','在 RobotEvents 查看')} <span class="arr">→</span></a>`;
  if(window.C2C_ROSTER)C2C_ROSTER.section(n,el);
};

/* ---------------- news: results recaps + hosted events ---------------- */
R.news=()=>{
  const by=new Map(),groups=[];
  awards.forEach(a=>{const k=a.sku||a.event;if(!by.has(k)){const g={event:a.event,date:a.date||'',tier:a.tier,items:[]};by.set(k,g);groups.push(g)}by.get(k).items.push(a)});
  groups.sort((a,b)=>b.date.localeCompare(a.date));
  const sentence=g=>{const m=new Map();g.items.forEach(a=>{if(!m.has(a.team))m.set(a.team,[]);m.get(a.team).push(aw(a.title))});
    return[...m].map(([t,l])=>zh()?`${t} 获得${l.join('、')}。`:`${t} won ${l.length>1?l.slice(0,-1).join(', ')+' and '+l.at(-1):l[0]}.`).join(' ')};
  let shown=12;const draw=()=>{$('#newsList').innerHTML=groups.slice(0,shown).map(g=>`<article class="post"><div class="pm"><span class="mono">${dLong(g.date)}</span><span class="tier ${g.tier}">${tierL(g.tier)}</span></div><h3>${esc(shortEv(g.event))}</h3><p>${esc(sentence(g))}</p><small>${esc(g.event)}</small></article>`).join('');
    $('#newsMore').style.display=shown<groups.length?'':'none'};
  $('#newsMore').onclick=()=>{shown+=12;draw()};draw();
  // events with C2C in the name are the ones C2C hosts or co-hosts
  const hosted=new Map();teams.forEach(x=>[...(x.r.upcoming||[]),...(x.r.events||[])].forEach(e=>{if(/\bC2C\b/i.test(e.name)&&!hosted.has(e.sku||e.name))hosted.set(e.sku||e.name,e)}));
  const H=[...hosted.values()].sort((a,b)=>b.start.localeCompare(a.start));
  $('#hosted').innerHTML=H.length?H.map(e=>`<div class="aw-row dt"><span class="t">${dLong(e.start)}</span><div><div class="n">${esc(shortEv(e.name))}</div><div class="e">${esc(e.city||'')}</div></div><span class="tier ${e.start>=today?'State':'Local'}">${e.start>=today?Z('Upcoming','即将举行'):Z('Past','已结束')}</span></div>`).join(''):`<p class="lead">—</p>`;
};

/* ---------------- coaches ---------------- */
R.coaches=()=>{const L=(D.coaches||[]).filter(c=>!c.placeholder);
  $('#coaches').innerHTML=L.map(c=>`<article class="coach ${c.placeholder?'placeholder':''}">${c.placeholder?`<span class="ph-badge">${Z('Add real coach','待添加真实教练')}</span>`:''}<div class="coach-top"><div class="av">${c.photo?`<img src="${esc(c.photo)}" alt="${esc(c.name)}">`:esc((c.name||'?').split(/\s+/).map(w=>w[0]).slice(0,2).join(''))}</div><div><h3>${esc(c.name)}</h3><span class="mono blue">${esc(zh()&&c.zhRole||c.role||'')}</span></div></div><p>${esc(zh()&&c.zhBio||c.bio||'')}</p></article>`).join('')};

/* ---------------- program finder + tour request (form name stays "trial" for the forms backend) ---------------- */
const st={grade:'',goal:'',loc:''};
R.start=()=>{
  const pick=()=>{const out=$('#finderOut');if(!st.grade||!st.goal){out.innerHTML=`<p class="lead">${Z('Pick a grade and a goal to see a recommendation.','选择年级和目标即可查看推荐。')}</p>`;return}
    let list=D.courses.filter(c=>!st.loc||c.loc===st.loc);
    if(st.goal==='camp')list=list.filter(c=>c.k==='camp');
    if(st.goal==='try')list=list.filter(c=>st.grade==='hs'?c.k==='camp':c.k==='weekend'||c.k==='camp');
    if(st.goal==='team')list=list.filter(c=>c.k==='bootcamp'&&(st.grade==='k5'?/IQ/.test(c.t):st.grade==='hs'?/V5/.test(c.t):true));
    /* weekly Robotics classes (data.js weekly) whose grades overlap the chosen band; same ids as register.html */
    const band={k5:[0,5],ms:[6,8],hs:[9,12]}[st.grade],gn=v=>/^k$/i.test(String(v).trim())?0:+v;
    const wk=new Map();if(st.goal==='try'||st.goal==='team')(D.weekly||[]).forEach(([sub,name,g,time,l])=>{const[a,z]=String(g).split(/[–-]/).map(gn);
      if(sub!=='Robotics'||(st.goal==='team'&&!{k5:['Robotics 100'],ms:['Robotics 100','Robotics 200'],hs:['Robotics 200']}[st.grade].includes(name))||(st.loc&&l!==st.loc)||(z??a)<band[0]||a>band[1])return;const k=[l,name,g].join('|');
      if(!wk.has(k))wk.set(k,{id:'fall-'+k.toLowerCase().replace(/[^a-z0-9]+/g,'-'),loc:l,t:name,g,times:[]});wk.get(k).times.push(time)});
    const W=[...wk.values()].map(c=>`<a href="register.html?season=weekly&course=${c.id}" class="course shown"><div class="body"><span class="mono blue">${Z('Weekly class','每周课程')} · ${esc(c.loc)}</span><h3>${esc(C2C_CLS(c.t).name)}</h3><p>${esc(C2C_CLS(c.t).desc)}</p><p class="tu-price">${esc(C2C_TUITION(c.t))}</p><div class="meta"><span>${esc(C2C_CLS(c.t).tag)}</span><span>${Z('Grades ','')}${esc(c.g)}${Z('',' 年级')}</span><span>${esc((zh()?c.times.map(C2C_ZHT):c.times).join(' / '))}</span></div><div class="enroll">${Z('Register','报名')} <span class="circ">→</span></div></div></a>`);
    const cards=list.map(c=>`<a href="contact.html" class="course shown"><div class="body"><span class="mono blue">${esc(c.type)} · ${esc(c.loc)}</span><h3>${esc(c.t)}</h3><p>${esc(c.d)}</p><div class="meta"><span>${esc(c.g)}</span><span>${esc(c.s)}</span></div><div class="enroll">${Z('Ask about this program','咨询课程')} <span class="circ">→</span></div></div></a>`).join('');
    /* a competition team is a path, not one program: class first, then the bootcamp and an evaluation */
    if(st.goal==='team'){const step=(h,x)=>`<h3 class="sub">${h}</h3>${x?`<div class="courses">${x}</div>`:''}`;
      out.innerHTML=step(Z('1. Start with a class','1. 先上课程'),W.join(''))+step(Z('2. Then the summer Competition Bootcamp and an evaluation','2. 再参加暑期竞赛集训营和测评'),cards)
        +`<p class="tu-line">${Z('Teams are by invitation after the bootcamp and an evaluation. No class or camp guarantees a place.','战队采用邀请制：需先参加集训营并通过测评。任何课程或营地都不保证名额。')} <a href="team-path.html">${Z('Path to a team','入队路线')}</a></p>`;return}
    out.innerHTML=list.length||W.length?`<div class="courses">${W.join('')}${cards}</div><p class="tu-line">${Z('Tuition reflects small groups and coached lab time. We walk every family through it in person at a tour.','学费体现的是小班教学和教练指导下的实验室时间。我们会在参观时当面向每个家庭详细说明。')} <a href="start.html#tour">${Z('Schedule a tour','预约参观')}</a></p>`
      :`<p class="lead">${Z('No program matches that combination right now. Send us a message and we will help.','目前没有完全匹配的课程。请联系我们，我们会帮您安排。')}</p>`};
  $$('.finder .seg').forEach(s=>{if(s.dataset.ready)return;s.dataset.ready=1;window.C2C_UI.seg(s,v=>{st[s.dataset.k]=v;pick()})});
  $$('.finder .seg').forEach(s=>{const on=s.querySelector('button.on');if(on)st[s.dataset.k]=on.dataset.v});
  const qg=new URLSearchParams(location.search).get('grade');if(qg&&!st.grade){const b=[...document.querySelectorAll('.finder .seg[data-k=grade] button')].find(x=>x.dataset.v===qg);if(b){b.click();st.grade=qg}}
  pick();
  const mn=$('#mailNote');if(mn)mn.hidden=!!((D.registration||{}).endpoint);
  const f=$('#trialForm');if(f.dataset.ready)return;f.dataset.ready=1;f.addEventListener('submit',e=>{e.preventDefault();let ok=true;
    $$('[required]',f).forEach(i=>{const bad=!i.value.trim()||(i.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim()));i.closest('.field').classList.toggle('err',bad);if(bad)ok=false});
    if(!ok)return;const v=Object.fromEntries(new FormData(f)),btn=f.querySelector('[type=submit]');btn.disabled=true;
    window.C2C_SEND('trial',v,`${v.type} request – ${v.name}`).then(how=>{
      if(how==='sent'){$('#trialDone').innerHTML=`<b>${Z('Request sent.','申请已发送。')}</b><br><span>${Z('Thank you! We will email you with available times within two business days.','谢谢！我们会在两个工作日内通过邮件回复可预约的时间。')}</span>`}
      $('#trialDone').hidden=false;f.hidden=true})
     .catch(()=>{btn.disabled=false;if(confirm(Z('We could not send your request just now. Open your email app with it filled in instead?','暂时无法发送您的申请。要改为打开邮件应用并自动填好内容吗？')))location.href=mailto(`${v.type} request – ${v.name}`,v)})});
};

/* ---------------- calendar ---------------- */
R.calendar=()=>{
  let base=new Date();base=new Date(base.getFullYear(),base.getMonth(),1);
  const draw=()=>{const y=base.getFullYear(),m=base.getMonth(),first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();
    $('#calTitle').textContent=zh()?`${y}年${m+1}月`:`${['January','February','March','April','May','June','July','August','September','October','November','December'][m]} ${y}`;
    const iso=d=>`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const on=d=>UPC.filter(e=>e.start<=iso(d)&&(e.end||e.start)>=iso(d)&&(e.start===iso(d)||(e.end&&e.end!==e.start&&new Date(e.end)-new Date(e.start)<6*864e5)));
    const dn=zh()?['日','一','二','三','四','五','六']:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    $('#calGrid').innerHTML=dn.map(d=>`<div class="dn">${d}</div>`).join('')+Array(first).fill('<div class="pad"></div>').join('')+Array.from({length:days},(_,i)=>{const d=i+1,ev=on(d);
      return `<div class="day ${iso(d)===today?'today':''} ${ev.length?'has':''}"><b>${d}</b>${ev.slice(0,2).map(e=>`<span title="${esc(e.name)}">${esc(shortEv(e.name))}</span>`).join('')}${ev.length>2?`<i>+${ev.length-2}</i>`:''}</div>`}).join('');
    const mo=`${y}-${String(m+1).padStart(2,'0')}`,L=UPC.filter(e=>e.start.startsWith(mo)||(e.end||'').startsWith(mo));
    $('#calList').innerHTML=L.length?L.map(e=>`<div class="aw-row dt"><span class="t">${dLong(e.start)}</span><div><div class="n">${esc(shortEv(e.name))}</div><div class="e">${esc(e.city||'')}${e.end&&e.end!==e.start?' · '+Z('through','至')+' '+dLong(e.end):''} · ${e.teams.map(esc).join(', ')}</div></div><button type="button" class="ics-btn" data-ics="${esc(e.sku||e.name)}" title="${Z('Add to calendar','添加到日历')}" aria-label="${Z('Add to calendar','添加到日历')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg></button></div>`).join(''):`<p class="lead">${Z('No competitions posted for this month.','本月暂无已公布的比赛。')}</p>`};
  $('#calPrev').onclick=()=>{base=new Date(base.getFullYear(),base.getMonth()-1,1);draw()};
  $('#calNext').onclick=()=>{base=new Date(base.getFullYear(),base.getMonth()+1,1);draw()};
  draw();
};

if(R[page]){R[page]();document.addEventListener('click',e=>{if(e.target.closest('.lang button'))setTimeout(()=>R[page](),80)})}
})();
