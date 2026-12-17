/* Award names explained (short versions of guides/vex-awards.html): shown on hover over an award */
const AWTIP={'Tournament Champions':['The alliance that wins the final match of eliminations.','赢得淘汰赛决赛的联盟。'],
  'Tournament Finalists':['The alliance that reaches the final but does not win it.','进入决赛但未夺冠的联盟。'],
  'Teamwork Champion':['VEX IQ: the pair of teams with the best teamwork score.','VEX IQ：团队协作得分最高的两支战队。'],
  'Robot Skills Champion':['Best combined driver and autonomous skills score at the event.','本场比赛手动与自动技能赛总分最高。'],
  'Excellence Award':['Usually the top award: strong across matches, skills, notebook and interview.','通常是最高奖项：比赛、技能赛、工程笔记和面试都很出色。'],
  'Design Award':['A clear, well-documented design process in the notebook and interview.','工程笔记和面试展现出清晰、记录完整的设计过程。'],
  'Innovate Award':['A creative, well-documented solution to a design problem.','针对设计难题提出有创意且记录完整的方案。'],
  'Think Award':['Good programming, and the team can explain its code and autonomous strategy.','编程出色，并能讲清代码和自动策略。'],
  'Amaze Award':['A consistently high-scoring, well-built robot.','机器人稳定高分、制作精良。'],
  'Build Award':['A robot that is well built and reliable.','机器人制作扎实、运行可靠。'],
  'Create Award':['A creative engineering solution in the robot\'s design.','机器人设计中有创意的工程方案。'],
  'Judges Award':['Chosen by the judges for a team that stands out in another way.','评委为在其他方面表现突出的战队颁发。']};
window.C2C_AWTIP=t=>{const b=String(t||'').replace(/\s*\(WC\)\s*$/,'').replace(/\s*\((VEX )?(IQ|V5|VRC|VIQC|VIQRC)\)\s*$/i,'').replace(/\s+Award$/,' Award');
  const k=Object.keys(AWTIP).find(x=>b===x||b.startsWith(x.replace(/ Award$/,'')));const z=(()=>{try{return localStorage.getItem('c2c-lang')==='zh'}catch(e){return false}})();
  return k?AWTIP[k][z?1:0]:''};
window.C2C_AWHELP=()=>{const z=(()=>{try{return localStorage.getItem('c2c-lang')==='zh'}catch(e){return false}})();
  return`<p class="aw-help"><a href="guides/vex-awards.html">${z?'这些奖项是什么意思？':'What do these awards mean?'} →</a></p>`};
/* RobotEvents spells some 2026-27 event names "Overide": show the game's real name everywhere */
if(window.C2C_RE)window.C2C_RE=JSON.parse(JSON.stringify(window.C2C_RE).replace(/\bOveride\b/g,'Override'));
/* RobotEvents moved to events.vex.com; the old robotevents.com/<SKU>.html links now 404.
   Event page address by program, worked out from the SKU (RE-V5RC / VE-V5, RE-VIQRC / VE-IQ, RE-VURC / VE-U). */
window.C2C_REURL=sku=>{sku=String(sku||'');const p=/VIQ|-IQ-/.test(sku)?'vex-iq-competition':/VURC|-U-/.test(sku)?'college-competition':'vex-robotics-competition';
  return'https://events.vex.com/robot-competitions/'+p+'/'+encodeURIComponent(sku)+'.html'};
/* Gallery photo sizes: every photo exists at long side 640 (sm), 1100 (md) and 1600 px (lg).
   C2C_SRCSET(id) lets the browser pick the smallest one that is sharp on the screen it is on. */
window.C2C_SRCSET=id=>{const g=((window.C2C||{}).gallery||[]).find(x=>x.id===id),w=g&&g.p?[457,786,1143]:[640,1100,1600];
  return['sm','md','lg'].map((f,i)=>'assets/img/gallery/'+f+'/'+id+'.webp '+w[i]+'w').join(', ')};
/* Team page address: each team in assets/robotevents.js has a static page teams/<team>.html
   (written by scripts/build_teams.py); any other team falls back to team.html?t=. */
window.C2C_TEAMURL=n=>{n=String(n||'');const T=(window.C2C_RE||{}).teams||{};
  return T[n]?'teams/'+n.toLowerCase()+'.html':'team.html?t='+encodeURIComponent(n)};
/* C2C Robotics — shared site script (chrome, i18n, live data, components). */
(()=>{
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const D=window.C2C;
const RE=D.mergeAwards(window.C2C_RE||{teams:{},skills:[]});
RE.teams=RE.teams||{}; RE.skills=RE.skills||[];
const page=document.body.dataset.page||'home';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TODAY=new Date(); const todayISO=new Date(TODAY.getTime()-TODAY.getTimezoneOffset()*6e4).toISOString().slice(0,10);

/* ======================= i18n ======================= */
const ZH=window.C2C_ZH||{}, AWZ=window.C2C_AWARD_ZH||{};
let LANG='en'; try{LANG=localStorage.getItem('c2c-lang')||'en'}catch(e){}
const t=(k,en)=>LANG==='zh'&&ZH[k]!=null?ZH[k]:en;
const awardName=s=>{const b=String(s||'').replace(/\s*\(WC\)\s*$/,'').trim();if(LANG!=='zh')return b;if(AWZ[b])return AWZ[b];
  const m=b.match(/^(.*?)\s*\(([^)]+)\)$/);return m&&AWZ[m[1]]?AWZ[m[1]]+'（'+m[2]+'）':b};
const tierLabel=x=>({World:t('tier.world','World'),State:t('tier.state','State'),Signature:t('tier.sig','Signature'),Local:t('tier.local','Regional'),National:t('tier.nat','National')}[x]||x);
const MONTHS_EN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmtDate=iso=>{if(!iso)return'';const[y,m,d]=iso.split('-').map(Number);return LANG==='zh'?`${y}年${m}月${d}日`:`${MONTHS_EN[m-1]} ${d}, ${y}`};
const mon=iso=>{const m=+iso.slice(5,7);return LANG==='zh'?`${m}月`:MONTHS_EN[m-1]};
function applyStatic(){
  document.documentElement.lang=LANG==='zh'?'zh':'en';
  $$('[data-i18n]').forEach(el=>{if(el.dataset.en===undefined)el.dataset.en=el.innerHTML;el.innerHTML=(LANG==='zh'&&ZH[el.dataset.i18n]!=null)?ZH[el.dataset.i18n]:el.dataset.en});
  $$('[data-i18n-ph]').forEach(el=>{if(el.dataset.enph===undefined)el.dataset.enph=el.placeholder;el.placeholder=(LANG==='zh'&&ZH[el.dataset.i18nPh])||el.dataset.enph});
  $$('[data-i18n-alt]').forEach(el=>{if(el.dataset.enalt===undefined)el.dataset.enalt=el.alt;el.alt=(LANG==='zh'&&ZH[el.dataset.i18nAlt])||el.dataset.enalt});
  if(document.body.dataset.title){document.title=(LANG==='zh'&&ZH[document.body.dataset.title])||document.body.dataset.titleEn||document.title}
  else{const f=(location.pathname.match(/[^/]*$/)[0]||'index.html'),g=/\/guides\//.test(location.pathname)?'guides/'+f:f,k='title:'+g;
    if(window.__titleEn===undefined)window.__titleEn=document.title;
    document.title=LANG==='zh'&&ZH[k]?ZH[k]+' · Coast 2 Coast Robotics':window.__titleEn}
  /* blocks written in one language only (privacy policy, guides without a translation) */
  $$('[data-lang-only]').forEach(el=>el.hidden=el.dataset.langOnly!==LANG);
  const sk=$('a.skip');if(sk)sk.textContent=t('a11y.skip','Skip to content');
}
function setLang(l){LANG=l;try{localStorage.setItem('c2c-lang',l)}catch(e){}applyStatic();if(window.__splitMan)window.__splitMan();renderAll();if(onScrollRef)onScrollRef();requestAnimationFrame(()=>$$('.seg,.lang').forEach(placeThumb))}

/* ======================= data helpers ======================= */
const progOf=n=>D.programs.find(p=>p.teams.includes(n));
const teams=D.programs.flatMap(p=>p.teams.map(n=>{const r=RE.teams[n]||{};return{n,prog:p,r,loc:r.location||D.locations[n]||'Bayside'}}));
const awards=teams.flatMap(x=>(x.r.awards||[]).map(a=>({...a,team:x.n,program:x.prog.name,teamName:x.r.name})))
  .sort((a,b)=>(b.date||'').localeCompare(a.date||''));
const tierCount=(list,tier)=>list.filter(a=>tier==='Local'?!['World','State','Signature'].includes(a.tier):a.tier===tier).length;
function upcoming(){
  const m=new Map();
  teams.forEach(x=>(x.r.upcoming||[]).forEach(e=>{const k=e.sku||e.name;if(!m.has(k))m.set(k,{...e,teams:[]});m.get(k).teams.push(x.n)}));
  return [...m.values()].filter(e=>(e.end||e.start)>=todayISO).sort((a,b)=>a.start.localeCompare(b.start));
}
const UPC=upcoming();
/* event name without its sponsor/venue tail; twin sessions keep "· Morning Session" so they stay apart */
const shortEv=s=>{const n=String(s||''),m=n.match(/\s+-\s+(Morning|Afternoon|Evening)\s+Session\b/i);return n.split(/:\s| - /)[0].trim()+(m?' · '+(LANG==='zh'?{morning:'上午场',afternoon:'下午场',evening:'晚场'}[m[1].toLowerCase()]:m[1]+' Session'):'')};

/* ======================= chrome ======================= */
const NAV=[['about.html','nav.about','About','about'],['teams.html','nav.teams','Teams','teams'],['roster.html','nav.roster','Roster','roster'],['trophies.html','nav.trophies','Awards','trophies'],['compete.html','nav.compete','Compete','compete'],['programs.html','nav.programs','Classes & Camps','programs'],['gallery.html','nav.gallery','Gallery','gallery'],['community.html','nav.community','Community','community'],['contact.html','nav.contact','Contact','contact']];
const langToggle=()=>`<div class="lang" role="group" aria-label="${t('a11y.lang','Language')}"><span class="thumb"></span><button type="button" data-lang="en" lang="en" aria-pressed="${LANG==='en'}" class="${LANG==='en'?'on':''}">EN</button><button type="button" data-lang="zh" lang="zh" aria-pressed="${LANG==='zh'}" class="${LANG==='zh'?'on':''}">中文</button></div>`;
const top=document.createElement('div'); top.id='chrome-top'; document.body.prepend(top);
const foot=document.createElement('footer'); document.body.append(foot);
/* Teams, Roster, Awards, Compete and the path to a team sit together: one "Teams" menu in the header */
const IN_TEAMS=['roster','trophies','compete'];
const teamLinks=()=>[...NAV.filter(n=>n[3]==='teams'||IN_TEAMS.includes(n[3])),['team-path.html','foot.path','Path to a team','team-path']];
/* each entry is a page; the Teams entry brings its group with it (cls marks the ones under it) */
const grouped=fn=>NAV.filter(n=>!IN_TEAMS.includes(n[3])).map(n=>n[3]==='teams'?teamLinks().map((g,i)=>fn(g,i?'sub':'')).join(''):fn(n,'')).join('');
function renderChrome(){
  const link=([h,k,en,id])=>`<li><a href="${h}" class="${id===page?'active':''}"${id===page?' aria-current="page"':''}>${t(k,en)}</a></li>`;
  const inGroup=page==='team'||teamLinks().some(g=>g[3]===page);
  const mlink=([h,k,en,id])=>`<a href="${h}" class="${id===page?'active':''}"${id===page?' aria-current="page"':''}>${t(k,en)}</a>`;
  const links=NAV.filter(n=>!IN_TEAMS.includes(n[3])).map(n=>n[3]!=='teams'?link(n):
    `<li class="nav-group"><button type="button" class="nav-drop${inGroup?' active':''}" aria-expanded="false" aria-controls="navTeams">${t(n[1],n[2])}<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button><ul class="nav-sub" id="navTeams">${teamLinks().map(link).join('')}</ul></li>`).join('');
  top.innerHTML=`<div id="curtain"></div><div id="progress"></div>
  <nav class="top" id="nav"><div class="wrap nav-in">
    <a href="index.html" class="brand"><img src="assets/img/logo-96.png" width="48" height="48" alt="">C2C Robotics</a>
    <ul class="nav-links">${links}</ul>
    <div class="nav-right"><button class="nav-search" type="button" aria-label="${t('sr.open','Search')}" data-search><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>${langToggle()}<a href="start.html#tour" class="nav-try">${t('w.try','Schedule a tour')}</a><a href="register.html" class="btn btn-primary btn-sm nav-cta">${t('nav.register','Register')} <span class="arr">→</span></a>
    <button type="button" class="burger" aria-label="${t('a11y.menu','Menu')}" aria-expanded="false" aria-controls="mmenu" id="burger"><span></span><span></span><span></span></button></div>
  </div></nav>
  <div class="mobile-menu" id="mmenu" inert><a href="index.html" class="${page==='home'?'active':''}">${t('nav.home','Home')}</a>${NAV.filter(n=>!IN_TEAMS.includes(n[3])).map(n=>n[3]!=='teams'?mlink(n):
    `<details class="mm-group"${inGroup?' open':''}><summary class="${inGroup?'active':''}">${t(n[1],n[2])}</summary><div class="mm-sub">${teamLinks().map(mlink).join('')}</div></details>`).join('')}<div class="mm-cta"><a href="register.html" class="mm-btn">${t('nav.register','Register')} →</a><a href="start.html#tour" class="mm-btn alt">${t('w.try','Schedule a tour')}</a></div>${langToggle()}</div>`;
  const S=D.socials,C=D.contact;
  foot.innerHTML=`<div class="wrap">
  <div class="foot">
    <div><a href="index.html" class="brand"><img src="assets/img/logo-96.png" width="48" height="48" alt="" loading="lazy">Coast 2 Coast Robotics</a>
      <p style="margin-top:14px;max-width:340px;color:#8a93a8">${t('foot.tag','Founded in 2019. VEX V5, VEX IQ and VEX U teams in Bayside & Mineola, NY.')}</p>
      <div class="socials">
        <a href="${S.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5" fill="currentColor"/></svg></a>
        <a href="${S.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></a>
        <a href="${S.x}" target="_blank" rel="noopener" aria-label="X"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.2 8.2L23 22h-6.6l-5.2-6.8L5.3 22H2.2l7.7-8.8L1.8 2h6.8l4.7 6.2zm-1.1 18h1.7L7.3 3.9H5.5z"/></svg></a>
        <a href="${S.youtube}" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.5 6.4a2.8 2.8 0 0 0-2-2C18.9 4 12 4 12 4s-6.9 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6z"/><path d="m9.8 15.5 5.7-3.5-5.7-3.5z"/></svg></a>
      </div></div>
    <div><h2 class="mono fh">${t('foot.explore','Explore')}</h2><ul>${grouped(([h,k,en],cls)=>`<li${cls?' class="sub"':''}><a href="${h}">${t(k,en)}</a></li>`)}<li><a href="register.html">${t('nav.register','Register')}</a></li></ul></div>
    <div><h2 class="mono fh">${t('foot.more','More')}</h2><ul>${[['start.html','foot.start','Start here'],['team-path.html','foot.path','Path to a team'],['news.html','foot.news','News & results'],['history.html','foot.history','Season history'],['calendar.html','foot.calendar','Calendar'],['coaches.html','foot.coaches','Coaches'],['community.html','foot.community','Community & sponsors'],['competitions/index.html','foot.events','Competitions we host'],['volunteer.html','foot.vol','Volunteer'],['vex.html','foot.vex','VEX explained'],['guides/','foot.guides','Guides for parents'],['guides/iq-or-v5.html','foot.g1','IQ or V5? A parent guide'],['guides/competition-day.html','foot.g2','Competition day, explained'],['guides/join-a-team.html','foot.g3','How to join a team'],['faq.html','foot.faq','FAQ']].map(([h,k,en])=>`<li><a href="${h}">${t(k,en)}</a></li>`).join('')}</ul></div>
    <div><h2 class="mono fh">${t('foot.visit','Visit')}</h2><ul>
      <li><a href="tel:${C.bayside.tel.replace(/\D/g,'')}">${t('loc.bayside','Bayside')} · ${C.bayside.tel}</a></li>
      <li><a href="tel:${C.mineola.tel.replace(/\D/g,'')}">${t('loc.mineola','Mineola')} · ${C.mineola.tel}</a></li>
      <li><a href="mailto:${C.email}">${C.email}</a></li></ul></div>
  </div>
  <div class="mega" id="mega">${[...'C2C Robotics'].map((ch,i)=>`<span class="c${ch==='2'?' two':''}" style="transition-delay:${i*45}ms">${ch===' '?'&nbsp;':ch}</span>`).join('')}</div>
  <div class="legal"><span>© ${TODAY.getFullYear()} Coast 2 Coast Robotics. ${t('foot.rights','All rights reserved.')}</span><span><a href="privacy.html">${t('foot.privacy','Privacy & Terms')}</a></span></div></div>`;
  /* guided flow: each inner page ends with a link to the next step */
  const FLOW=['about','teams','trophies','compete','programs','register'];const fi=FLOW.indexOf(page);
  $('#nextband')?.remove();
  if(fi>-1&&fi<FLOW.length-1){const nx=FLOW[fi+1],it=NAV.find(n=>n[3]===nx)||['register.html','nav.register','Register'];
    foot.insertAdjacentHTML('beforebegin',`<a id="nextband" class="nextband" href="${it[0]}"><span class="wrap"><small>${t('flow.next','Next')} · ${String(fi+2).padStart(2,'0')} / ${String(FLOW.length).padStart(2,'0')}</small><b>${t(it[1],it[2])}</b><i>↗</i></span></a>`)}
  if(document.body.classList.contains('loaded')) $('#mega')?.classList.add('in');
  observe($('#mega'));
  $('#burger').onclick=()=>menu(!document.body.classList.contains('menu-open'));
  dropMenu($('.nav-group'));
  $$('#mmenu a').forEach(a=>a.addEventListener('click',()=>menu(false)));
}

/* the header's Teams menu: opens on hover, click, tap or keyboard; Esc, leaving it or clicking elsewhere closes it */
function dropMenu(li){if(!li)return;const b=li.querySelector('.nav-drop');let timer,hovered=false;
  const set=open=>{clearTimeout(timer);li.classList.toggle('open',open);b.setAttribute('aria-expanded',open);if(!open)hovered=false};
  li.addEventListener('pointerenter',e=>{if(e.pointerType!=='mouse')return;clearTimeout(timer);if(!li.classList.contains('open')){set(true);hovered=true}});
  li.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')timer=setTimeout(()=>set(false),180)});
  /* a click on a menu that hover just opened keeps it open */
  b.addEventListener('click',()=>{if(hovered){hovered=false;return}set(!li.classList.contains('open'))});
  li.addEventListener('keydown',e=>{if(e.key==='Escape'&&li.classList.contains('open')){set(false);b.focus()}
    else if(e.key==='ArrowDown'&&e.target===b){e.preventDefault();set(true);li.querySelector('.nav-sub a').focus()}});
  li.addEventListener('focusout',e=>{if(e.relatedTarget&&!li.contains(e.relatedTarget))set(false)});
  document.addEventListener('click',e=>{if(li.isConnected&&!li.contains(e.target))set(false)})}

function menu(open){const b=$('#burger'),m=$('#mmenu');if(!b||!m)return;document.body.classList.toggle('menu-open',open);b.setAttribute('aria-expanded',open);
  b.setAttribute('aria-label',open?t('a11y.close','Close menu'):t('a11y.menu','Menu'));open?m.removeAttribute('inert'):m.setAttribute('inert','');
  if(open)setTimeout(()=>{const f=$('a',m);if(f)f.focus()},60);else if(m.contains(document.activeElement))b.focus()}
document.addEventListener('keydown',e=>{if(!document.body.classList.contains('menu-open'))return;
  if(e.key==='Escape'){menu(false);return}
  if(e.key==='Tab'){const L=[$('#burger'),...$$('#mmenu a,#mmenu button')].filter(Boolean),i=L.indexOf(document.activeElement);
    if(e.shiftKey&&i<=0){e.preventDefault();L[L.length-1].focus()}else if(!e.shiftKey&&i===L.length-1){e.preventDefault();L[0].focus()}else if(i<0){e.preventDefault();L[0].focus()}}});

/* ======================= components ======================= */
function placeThumb(seg){const th=$('.thumb',seg),b=$('button.on',seg);if(!th||!b)return;th.style.width=b.offsetWidth+'px';th.style.transform=`translateX(${b.offsetLeft}px)`}
function seg(el,onChange){
  if(!el)return; if(!$('.thumb',el))el.insertAdjacentHTML('afterbegin','<span class="thumb"></span>');
  const pressed=()=>$$('button',el).forEach(x=>{x.type='button';x.setAttribute('aria-pressed',x.classList.contains('on'))});pressed();
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('on'))return;$$('button',el).forEach(x=>x.classList.toggle('on',x===b));pressed();placeThumb(el);onChange&&onChange(b.dataset.v,b)});
  requestAnimationFrame(()=>placeThumb(el));
}
addEventListener('resize',()=>$$('.seg,.lang').forEach(placeThumb));
document.addEventListener('click',e=>{const b=e.target.closest('.lang button');if(b&&b.dataset.lang!==LANG)setLang(b.dataset.lang)});
function countUp(el){const to=+el.dataset.to,from=+(el.dataset.from||0),dur=1500,t0=performance.now();if(RM||isNaN(to)){el.textContent=el.dataset.to;return}
  const f=t=>{const k=Math.min(1,(t-t0)/dur);el.textContent=Math.round(from+(to-from)*(1-Math.pow(1-k,4)));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('in');
  if(el.classList.contains('stagger'))[...el.children].forEach((c,i)=>c.style.transitionDelay=Math.min(i*60,600)+'ms');
  $$('.count',el).forEach(countUp);if(el.classList.contains('count'))countUp(el);io.unobserve(el)}),{threshold:.12,rootMargin:'0px 0px -50px 0px'});
function observe(el){if(el)io.observe(el)}

/* ======================= renderers ======================= */
const tierColor={World:'var(--gold)',State:'var(--blue)',Signature:'var(--sig)',Local:'#9aa3b8'};
function renderStats(){
  const set=(id,v)=>{const el=document.getElementById(id);if(el){el.dataset.to=v;el.textContent=v}};
  set('sAwards',awards.length);set('sWorld',tierCount(awards,'World'));set('sState',tierCount(awards,'State'));set('sTeams',teams.length);
  set('sSig',tierCount(awards,'Signature'));set('sLocal',tierCount(awards,'Local'));
  $$('[data-stat="teams"]').forEach(el=>{el.dataset.to=teams.length;el.textContent=teams.length});
  $$('[data-stat="awards"]').forEach(el=>{el.dataset.to=awards.length;el.textContent=awards.length});
}
let cdTimer;
function renderCountdown(){
  const el=$('#nextComp'); if(!el)return; clearInterval(cdTimer);
  // a short competition (3 days or less) happening right now shows "Competing now"; otherwise count down to the
  // next one that has not started yet, so a league that runs for weeks doesn't hold the countdown at zero
  const at=e=>new Date(e.start+'T08:00:00'),now=new Date();
  const days=e=>(new Date((e.end||e.start)+'T00:00:00')-new Date(e.start+'T00:00:00'))/864e5;
  const ev=UPC.find(e=>at(e)<=now&&days(e)<=2)||UPC.find(e=>at(e)>now);
  if(!ev){el.innerHTML=`<span>${t('hero.noNext','Next competition')}</span><div class="nm">${t('hero.tba','Schedule coming soon')}</div>`;return}
  const tick=()=>{
    const start=new Date(ev.start+'T08:00:00'),ms=start-new Date();
    const live=ms<=0;const d=Math.max(0,Math.floor(ms/864e5)),h=Math.max(0,Math.floor(ms/36e5)%24),m=Math.max(0,Math.floor(ms/6e4)%60),s=Math.max(0,Math.floor(ms/1e3)%60);
    const p=n=>String(n).padStart(2,'0');
    el.innerHTML=`<span class="${live?'live':''}">${live?t('hero.live','Competing now'):t('hero.next','Next competition in')}</span>
      ${live?'':`<div class="cd"><div><b>${p(d)}</b><span>${t('cd.d','days')}</span></div><div><b>${p(h)}</b><span>${t('cd.h','hrs')}</span></div><div><b>${p(m)}</b><span>${t('cd.m','min')}</span></div><div><b>${p(s)}</b><span>${t('cd.s','sec')}</span></div></div>`}
      <div class="nm">${esc(shortEv(ev.name))} · ${esc(ev.city||'')} · ${ev.teams.length} ${t('w.teams','teams')}</div>`;
  };
  tick(); cdTimer=setInterval(tick,1000);
}
function renderTicker(){
  const el=$('#ticker .mq'); if(!el)return;
  const items=awards.slice(0,18).map(a=>`<span>${esc(a.team)} · ${esc(awardName(a.title))} <em>${esc(shortEv(a.event))} ${(a.date||'').slice(0,4)}</em></span>`).join('');
  el.innerHTML=items+items;
}
function tierRows(list){const max=Math.max(1,...['World','State','Signature','Local'].map(x=>tierCount(list,x)));
  return [['World','tier.worldL','World Championship'],['State','tier.stateL','State Championship'],['Signature','tier.sigL','Signature Events'],['Local','tier.localL','Regional & Local']].map(([k,key,en])=>{const n=tierCount(list,k);
  return `<div class="tier-row"><div class="nm">${tierLabel(k)}<small>${t(key,en)}</small></div><div class="tr"><i style="--w:${n/max};background:${tierColor[k]}"></i></div><b>${n}</b></div>`}).join('')}
function renderRecord(){const el=$('#tierRows');if(el)el.innerHTML=tierRows(awards)}

function skillRows(prog,scope){return RE.skills.filter(s=>prog==='all'||s.program===prog).map(s=>({...s,rank:scope==='region'?s.regionRank:s.worldRank,of:scope==='region'?s.regionOf:s.worldOf})).sort((a,b)=>a.rank-b.rank)}
function renderBoard(el,prog,scope,limit){
  if(!el)return; const rows=skillRows(prog,scope).slice(0,limit||99);
  const max=Math.max(1,...rows.map(r=>r.score||0));
  el.innerHTML=rows.length?rows.map(r=>{const tm=RE.teams[r.team]||{};return `<div class="lb-row"><div class="pos">#${r.rank}${scope==='region'?'':`<small>${t('of','of')} ${r.of}</small>`}</div>
    <div class="who"><b>${esc(r.team)}</b><div>${esc(tm.name||'')} · ${esc(r.program)} · ${scope==='region'?esc(r.region):t('sk.world','World')}</div></div>
    <div class="sc">${r.score}<small>${t('sk.prog','Auto')} ${r.programming} · ${t('sk.drv','Driver')} ${r.driver}</small></div>
    <div class="lb-bar"><i style="width:${(r.score/max*100).toFixed(1)}%"></i></div></div>`}).join('')
    :`<div class="lb-empty">${t('sk.none','No skills runs posted yet this season for this program.')}</div>`;
}
function renderUpcoming(el,limit){
  if(!el)return; const list=UPC.slice(0,limit||99);
  el.innerHTML=list.length?list.map(e=>`<div class="upc-row"><div class="upc-date"><b>${+e.start.slice(8,10)}</b><span>${mon(e.start)} ${e.start.slice(0,4)}</span></div>
    <div><div class="upc-name">${esc(shortEv(e.name))}</div><div class="upc-sub">${esc(e.city||'')}${e.end&&e.end!==e.start?` · ${t('upc.thru','through')} ${fmtDate(e.end)}`:''}${e.level&&e.level!=='Other'?` · ${esc(e.level)}`:''}</div></div>
    <div class="upc-teams">${e.teams.slice(0,6).map(n=>`<span>${esc(n)}</span>`).join('')}${e.teams.length>6?`<span class="more">+${e.teams.length-6}</span>`:''}</div></div>`).join('')
    :`<p class="lead">${t('upc.none','No upcoming events are posted yet.')}</p>`;
}
function achCard(a){return `<div class="ach ${a.tier}"><span class="tier ${a.tier}">${tierLabel(a.tier)}</span><div class="aw">${esc(awardName(a.title))}</div><div class="ev">${esc(a.event)}</div><div class="ft"><b>${esc(a.team)}</b><span>${fmtDate(a.date)}</span></div></div>`}
function renderRail(){const el=$('#achRail');if(el)el.innerHTML=awards.slice(0,14).map(achCard).join('')}
function renderProgPanels(){$$('.prog[data-prog]').forEach(p=>{const pr=D.programs.find(x=>x.id===p.dataset.prog);if(!pr)return;const list=awards.filter(a=>a.program===pr.name);
  const set=(k,v)=>{const el=$(`[data-k="${k}"]`,p);if(el)el.textContent=v};set('teams',pr.teams.length);set('awards',list.length);set('world',tierCount(list,'World'))})}

/* ---- teams ---- */
const gearSvg='<svg class="gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>';
function teamCard(x){const a=x.r.awards||[],w=a.filter(q=>q.tier==='World').length;
  return `<button class="team" data-team="${x.n}" data-loc="${x.loc}"><div class="top"><span class="loc-tag ${x.loc}">${t('loc.'+x.loc.toLowerCase(),x.loc)}</span>${gearSvg}</div>
  <div><div class="num">${esc(x.n)}</div><div class="nm">${esc(x.r.name||x.prog.name)}${x.r.grade?` · ${esc(t('grade.'+x.r.grade,x.r.grade))}`:''}</div>
  <div class="tfoot"><span>🏆 ${a.length} ${t('w.awards',a.length===1?'award':'awards')}</span>${w?`<span class="g">★ ${w} ${t('w.world','World')}</span>`:''}<span>${x.r.eventCount||0} ${t('w.events',(x.r.eventCount||0)===1?'event':'events')}</span></div></div></button>`}
function renderTeams(){
  const tg=$('#teamGrid'); if(tg){const lim=+tg.dataset.limit||teams.length;tg.innerHTML=teams.slice(0,lim).map(teamCard).join('')}
  const wrap=$('#teamsWrap'); if(!wrap)return;
  wrap.innerHTML=D.programs.map(p=>{const list=teams.filter(x=>x.prog===p),aw=awards.filter(a=>a.program===p.name);
    return `<div class="prog-sec" id="${p.id}"><div class="prog-head reveal in"><div><span class="mono" style="color:var(--blue)">${esc(t('grades.'+p.id,p.grades))}</span><h3>${esc(p.name)}</h3></div>
    <div class="ph-stats"><div><b>${list.length}</b><span>${t('w.teams','teams')}</span></div><div><b>${aw.length}</b><span>${t('w.awards','awards')}</span></div><div><b style="color:var(--gold-d)">${tierCount(aw,'World')}</b><span>${t('w.world','World')}</span></div><div><b style="color:var(--blue)">${tierCount(aw,'State')}</b><span>${t('w.state','State')}</span></div></div></div>
    <div class="team-grid">${list.map(teamCard).join('')}</div></div>`}).join('');
  applyLocFilter();
  if(window.C2C_ROSTER)C2C_ROSTER.decorate();
}
let locFilter='all';
function applyLocFilter(){$$('#teamsWrap .team').forEach(c=>c.classList.toggle('dim',locFilter!=='all'&&c.dataset.loc!==locFilter))}
function openTeam(n){
  const dlg=$('#teamDialog'); if(!dlg){location.href='teams.html#'+encodeURIComponent(n);return}
  const x=teams.find(q=>q.n===n); if(!x)return; const r=x.r,a=r.awards||[];
  const sk=RE.skills.find(s=>s.team===n);
  const li=(arr,f,empty)=>arr&&arr.length?`<ul>${arr.map(f).join('')}</ul>`:`<p class="tm-empty">${empty}</p>`;
  dlg.innerHTML=`<div class="tm-top"><button class="tm-close" aria-label="Close">✕</button>
    <span class="loc-tag ${x.loc}">${t('loc.'+x.loc.toLowerCase(),x.loc)} · ${esc(x.prog.name)}</span>
    <div class="num" style="margin-top:12px">${esc(n)}</div><div class="sub">${esc(r.name||'')}${r.grade?` · ${esc(t('grade.'+r.grade,r.grade))}`:''}</div>
    <div class="tm-kpis"><div><b>${a.length}</b><span>${t('w.awards','awards')}</span></div><div><b style="color:var(--gold)">${a.filter(q=>q.tier==='World').length}</b><span>${t('w.world','World')}</span></div><div><b style="color:var(--sky)">${a.filter(q=>q.tier==='State').length}</b><span>${t('w.state','State')}</span></div><div><b>${sk?'#'+sk.worldRank:'—'}</b><span>${t('sk.worldRank','World skills')}</span></div></div></div>
  <div class="tm-body">
    <div><h5 class="mono" style="color:var(--muted);margin-bottom:4px">${t('tm.upcoming','Upcoming')}</h5>${li((r.upcoming||[]).slice(0,4),e=>`<li><div><b>${esc(shortEv(e.name))}</b><small>${esc(e.city||'')}</small></div><time>${fmtDate(e.start)}</time></li>`,t('tm.noUp','Nothing scheduled yet.'))}</div>
    <div><h5 class="mono" style="color:var(--muted);margin-bottom:4px">${t('tm.awards','Awards')}</h5>${li(a,q=>`<li><div><b>${esc(awardName(q.title))}</b> <span class="tier ${q.tier}">${tierLabel(q.tier)}</span><small>${esc(q.event)}</small></div><time>${(q.date||'').slice(0,4)}</time></li>`,t('tm.noAw','No awards yet — the season is young.'))}</div>
    ${window.C2C_ROSTER?window.C2C_ROSTER.link(n,'btn btn-ghost btn-sm rs-link'):''}
    <a class="btn btn-primary btn-sm" style="justify-self:start" href="${C2C_TEAMURL(n)}">${t('tm.full','Full team page')} <span class="arr">→</span></a>
    <a class="btn btn-ghost btn-sm" style="justify-self:start" target="_blank" rel="noopener" href="https://events.vex.com/teams/${x.prog.id==='iq'?'VIQRC':x.prog.id==='vexu'?'VURC':'V5RC'}/${encodeURIComponent(n)}">${t('tm.re','View on RobotEvents')} <span class="arr">→</span></a>
  </div>`;
  dlg.showModal(); $('.tm-close',dlg).onclick=()=>dlg.close();
}
document.addEventListener('click',e=>{const c=e.target.closest('.team[data-team]');if(c)openTeam(c.dataset.team)});
document.addEventListener('click',e=>{const d=e.target;if(d.matches&&d.matches('dialog.tm'))d.close()});


/* ---- trophy room page ---- */
/* State Championship awards use the same plaque card as the World Championship wall. */
const seasonOf=a=>{const m=String(a.season||'').match(/(\d{4})-(\d{4}):\s*(.+)$/);return m?`${m[3].trim()} ${m[1]}⁠–⁠${m[2].slice(2)}`:(a.date||'').slice(0,4)};
/* awards with their own official link (manualAwards in data.js) */
const awLink=a=>a.url?`<a class="aw-link" href="${esc(a.url)}" target="_blank" rel="noopener">${t('st.view','Official results')}</a>`:'';
const statePlaque=a=>`<div class="plaque State"><span class="tier State">${tierLabel('State')}</span><div class="aw">${esc(awardName(a.title))}</div><div class="ev">${esc(a.program||'')} · ${esc(seasonOf(a))}</div><div class="ev">${esc(a.event)}</div><div class="ft"><b>${esc(a.team)}</b><span>${(a.date||'').slice(0,4)}</span></div></div>`;
/* Pennant-style state banner, not used for now: kept for when the official VEX state banners are ready.
   Swap statePlaque for stateBanner above (and the #stateBanners class back to "banners") to bring it back. */
const stateBanner=a=>`<div class="banner ${a.program==='VEX IQ'?'iq':''}"><span class="r">${/southern new york|sny|southern nys/i.test(a.event)?t('tp.sny','SOUTHERN NEW YORK'):t('tp.ny','NEW YORK')}</span><span class="st">${t('tp.stateChamp','State Championship')}</span><div class="aw">${esc(awardName(a.title))}</div><div class="tm">${esc(a.team)}</div><div class="yr">${(a.date||'').slice(0,4)}</div></div>`;
let tpTier='all',tpProg='all',tpQuery='',tpAll=false;
function renderTrophies(){
  if(!$('#awList'))return;
  const base=awards.filter(a=>tpProg==='all'||a.program===tpProg);
  $('#tpTotal').textContent=base.length;
  $$('#tierPick button').forEach(b=>{const k=b.dataset.v;$('b',b).textContent=k==='all'?base.length:tierCount(base,k)});
  const W=base.filter(a=>a.tier==='World');
  $('#worldWall').innerHTML=W.length?W.map(a=>`<div class="plaque World"><span class="tier World">${tierLabel('World')}</span><div class="aw">${esc(awardName(a.title))}</div><div class="ev">${esc(a.event)}</div>${a.url?`<div class="ev">${awLink(a)}</div>`:''}<div class="ft"><b>${esc(a.team)}</b><span>${(a.date||'').slice(0,4)}</span></div></div>`).join(''):`<p class="lead">${t('tp.none','None in this filter.')}</p>`;
  const S=base.filter(a=>a.tier==='State').sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  $('#stateBanners').innerHTML=S.length?S.map(statePlaque).join(''):`<p class="lead">${t('tp.none','None in this filter.')}</p>`;
  let list=base.filter(a=>tpTier==='all'||(tpTier==='Local'?!['World','State','Signature'].includes(a.tier):a.tier===tpTier));
  if(tpQuery){const q=tpQuery.toLowerCase();list=list.filter(a=>(a.title+' '+awardName(a.title)+' '+a.event+' '+a.team+' '+(a.teamName||'')).toLowerCase().includes(q))}
  const shown=tpAll?list:list.slice(0,40); let yr='';
  $('#awList').innerHTML=shown.map(a=>{const y=(a.date||'').slice(0,4);const h=y!==yr?`<div class="season-h">${y}<small>${list.filter(q=>(q.date||'').startsWith(y)).length} ${t('w.awards','awards')}</small></div>`:'';yr=y;
    return h+`<div class="aw-row"><span class="t">${esc(a.team)}</span><div><div class="n" title="${esc(C2C_AWTIP(a.title))}">${esc(awardName(a.title))}</div><div class="e">${esc(a.event)}${a.url?' · '+awLink(a):''}</div></div><span class="tier ${a.tier}">${tierLabel(a.tier)}</span></div>`}).join('')||`<p class="lead">${t('tp.noMatch','No awards match.')}</p>`;
  $('#awMore').style.display=!tpAll&&list.length>40?'flex':'none';
  $('#awMore button').textContent=t('tp.showAll','Show all')+` ${list.length}`;
}

/* ---- courses / filters / hours / sponsors / quotes / gallery ---- */
const cT=(c,f)=>t(`c.${c.id}.${f}`,c[f]);
const artOf=c=>/^v5/.test(c.id)?['v5','V5']:/^iq/.test(c.id)?['iq','IQ']:c.k==='camp'?['camp','STEAM']:['found',LANG==='zh'?'入门':'101'];
function renderCourses(){const el=$('#courses');if(!el)return;const lim=+el.dataset.limit||D.courses.length;
  el.innerHTML=D.courses.slice(0,lim).map(c=>`<a href="contact.html" class="course" data-k="${c.k}" data-loc="${c.loc}">
  <div class="img art art-${artOf(c)[0]}" role="img" aria-label="${esc(c.t)}"><img class="art-logo" loading="lazy" src="assets/img/logo.png" alt=""><b class="art-word" aria-hidden="true">${artOf(c)[1]}</b><span class="type mono">${t('ctype.'+c.k,c.type)}</span><span class="loc mono ${c.loc.toLowerCase()}">${t('loc.'+c.loc.toLowerCase(),c.loc)}</span></div>
  <div class="body"><h3>${t('loc.'+c.loc.toLowerCase(),c.loc)} ${esc(cT(c,'t'))}</h3><p>${esc(cT(c,'d'))}</p><div class="meta"><span>${esc(t('g.'+c.g,c.g))}</span><span>${esc(cT(c,'s'))}</span></div><div class="enroll">${t('c.ask','Ask about this program')} <span class="circ">→</span></div></div></a>`).join('');
  applyCourseFilter();}
let cFilter='all';
function applyCourseFilter(){$$('.course').forEach(c=>c.classList.toggle('hidden',!(cFilter==='all'||c.dataset.k===cFilter||c.dataset.loc===cFilter)));
  const n=$$('#courses .course:not(.hidden)').length,lc=$('#coursesCount');if(lc)lc.textContent=LANG==='zh'?`显示 ${n} 个项目`:`${n} program${n===1?'':'s'} shown`}
function renderHours(){const el=$('#hours');if(!el)return;const td=TODAY.getDay();const days=LANG==='zh'?['星期日','星期一','星期二','星期三','星期四','星期五','星期六']:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const H=D.hours;
  el.innerHTML=[1,2,3,4,5,6,0].map(i=>`<li class="${i===td?'today':''} ${H[i][1]==='Closed'?'closed':''}"><span>${days[i]}${i===td?' · '+t('w.today','Today'):''}</span><span>${H[i][1]==='Closed'?t('w.closed','Closed'):LANG==='zh'?C2C_ZHT(H[i][1]):H[i][1]}</span></li>`).join('')}
function renderSponsors(){const el=$('#sponsors');if(!el)return;const S=D.sponsors;
  el.innerHTML=`<div class="sp-label"><span class="mono">${t('sp.primary2','Gold partners')}</span></div>
  <div class="sp-primary stagger">${S.primary.map(s=>`<a ${s.url?`href="${s.url}" target="_blank" rel="noopener"`:''} aria-label="${esc(s.name)}"><span class="tier World tier-tag gold">${t('sp.primaryTag2','Gold partner')}</span>${s.logo?`<img src="${s.logo}" alt="${esc(s.name)}">`:`<span class="wm">${esc(s.name)}</span>`}</a>`).join('')}</div>
  <div class="sp-label"><span class="mono">${t('sp.supporting2','Silver partners')}</span></div>
  <div class="sp-support">${S.supporting.map(s=>`<a href="${s.url}" target="_blank" rel="noopener" aria-label="${esc(s.name)}">${s.logo?`<img src="${s.logo}" alt="${esc(s.name)}" loading="lazy">`:esc(s.name)}</a>`).join('')}</div>
  <div class="sp-become"><a class="btn btn-ghost" href="mailto:${D.contact.email}?subject=Sponsorship">${t('sp.become','Become a sponsor')} <span class="arr">→</span></a></div>`;observe($('.sp-primary',el))}
function renderQuotes(){const el=$('#quotes');if(!el)return;const Q=(D.quotes||[]).filter(q=>!q.placeholder);el.hidden=!Q.length;
  el.innerHTML=Q.map(q=>`<figure class="quote ${q.placeholder?'placeholder':''}">${q.placeholder?`<span class="ph-badge">${t('q.ph','Add real quote')}</span>`:''}<p>${esc(LANG==='zh'&&q.zh?q.zh:q.placeholder?t('q.phText',q.text):q.text)}</p><figcaption class="who"><span class="av">${esc((q.name||'?')[0])}</span><span><b>${esc(q.placeholder?t('q.phName',q.name):q.name)}</b><span>${esc(q.role)}</span></span></figcaption></figure>`).join('')}
const GAL_STEP=48;let galShown=GAL_STEP,galList=[],galYear='all',galEv='all',galLabels=null;
const galInfo=id=>(D.galleryEventInfo||{})[id]||{};const galYearOf=id=>(galInfo(id).date||'').slice(0,4);
function renderGallery(keep){const el=$('#gallery');if(!el)return;
  if(!keep){galShown=GAL_STEP;if(galLabels)galLabels()}
  galList=D.gallery.filter(g=>(galEv==='all'||g.ev===galEv)&&(galYear==='all'||galYearOf(g.ev)===galYear));
  el.innerHTML=galList.slice(0,galShown).map((g,i)=>`<button type="button" class="g-item" data-i="${i}" aria-label="${esc(t('ga.open','Open photo'))} ${i+1}: ${esc(t('gev.'+g.ev,D.galleryEvents[g.ev]))}"><img loading="lazy" decoding="async" src="assets/img/gallery/sm/${g.id}.webp" alt=""></button>`).join('');
  const c=$('#galCount');if(c)c.textContent=galList.length;
  let mb=$('#galMore');if(!mb){el.insertAdjacentHTML('afterend','<p class="gal-more"><button type="button" class="btn btn-ghost" id="galMore"></button></p>');mb=$('#galMore');
    mb.onclick=()=>{const from=galShown;galShown+=GAL_STEP;renderGallery(true);const b=$(`#gallery .g-item[data-i="${from}"]`);if(b)b.focus()}}
  const left=galList.length-galShown;mb.parentNode.hidden=left<=0;
  mb.textContent=LANG==='zh'?`加载更多（还有 ${left} 张）`:`Load more (${left} more)`}

/* ======================= render all ======================= */
function renderAll(){
  renderChrome();renderStats();renderCountdown();renderTicker();renderRecord();
  renderBoard($('#homeBoard'),'all','world',5);
  if($('#board'))renderBoard($('#board'),skProg,skScope);
  renderUpcoming($('#upcoming'),+($('#upcoming')?.dataset.limit||0)||undefined);
  renderRail();renderProgPanels();renderTeams();renderTrophies();renderCourses();renderHours();renderSponsors();renderQuotes();renderGallery();
  if(window.C2C_REG)window.C2C_REG.render();window.C2C_ROSTER&&window.C2C_ROSTER.page();
  $$('.seg').forEach(s=>requestAnimationFrame(()=>placeThumb(s)));
  $$('.reveal,.stagger,.count,.tier-row').forEach(observe);
  wireLinks();
  const up=$('#updated'); if(up&&RE.updated) up.textContent=t('w.updated','Live from RobotEvents · updated')+' '+fmtDate(RE.updated);
}
let skProg='all',skScope='world',onScrollRef=null;
/* accessibility: skip link to the page content */
(()=>{const m=document.querySelector('main')||document.querySelector('header.phead~section,section');if(!m)return;if(!m.id)m.id='content';m.setAttribute('tabindex','-1');
  const a=document.createElement('a');a.className='skip';a.href=location.pathname+location.search+'#'+m.id;a.textContent=t('a11y.skip','Skip to content');document.body.prepend(a)})();
/* optional visitor statistics (off until a token is set in data.js) */
(()=>{const tk=D.analytics&&D.analytics.cloudflareToken;if(!tk)return;const sc=document.createElement('script');sc.defer=true;sc.src='https://static.cloudflareinsights.com/beacon.min.js';sc.setAttribute('data-cf-beacon',JSON.stringify({token:tk}));document.head.append(sc)})();
window.C2C_UI={t,esc,fmtDate,awardName,LANG:()=>LANG,seg,observe,UPC,teams,shortEv};

/* ======================= page transitions ======================= */
function wireLinks(){}
/* pages in a folder (scout/, guides/ ...) use <base href="../">, so a bare "#part" link would point at the home page: keep it on this page */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||!document.querySelector('base')||e.defaultPrevented)return;
  e.preventDefault();const h=a.getAttribute('href');if(h.length>1)location.hash=h.slice(1);else history.replaceState(null,'',location.pathname+location.search)});
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||RM)return;const href=a.getAttribute('href')||'';
  if(!/^(?:[\w-]+\/)*(?:[\w-]+\.html|[\w-]+\/)([?#].*)?$/.test(href)||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  e.preventDefault();document.body.classList.remove('menu-open');document.body.classList.add('leaving');const cur=$('#curtain');setTimeout(()=>location.href=href,cur&&getComputedStyle(cur).display!=='none'?480:0)});
addEventListener('pageshow',e=>{if(e.persisted){document.body.classList.remove('leaving');document.body.classList.add('loaded')}});

/* ======================= boot ======================= */
applyStatic(); renderAll();
seg($('#locSeg'),v=>{locFilter=v;applyLocFilter()});
seg($('#skProg'),v=>{skProg=v;renderBoard($('#board'),skProg,skScope)});
seg($('#skScope'),v=>{skScope=v;renderBoard($('#board'),skProg,skScope)});
seg($('#tpProg'),v=>{tpProg=v;renderTrophies()});
const tp=$('#tierPick'); if(tp)tp.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tpTier=tpTier===b.dataset.v?'all':b.dataset.v;$$('button',tp).forEach(x=>x.classList.toggle('on',x.dataset.v===tpTier&&tpTier!=='all'));renderTrophies();$('#awTools').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})});
const sq=$('#awSearch'); if(sq)sq.addEventListener('input',()=>{tpQuery=sq.value.trim();renderTrophies()});
const am=$('#awMore button'); if(am)am.onclick=()=>{tpAll=true;renderTrophies()};
seg($('#filters'),v=>{cFilter=v;applyCourseFilter();let n=0;$$('.course:not(.hidden)').forEach(c=>{c.classList.add('shown');if(!RM)c.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'none'}],{duration:500,delay:(n++)*60,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})})});
/* gallery filter: year chips + an event menu (custom listbox), built from data.js; the URL keeps #2026 or #<event id> */
(()=>{const ys=$('#galYears'),btn=$('#galEvBtn');if(!ys||!btn)return;
  const evs=Object.keys(D.galleryEvents).filter(id=>D.gallery.some(g=>g.ev===id)).sort((a,b)=>(galInfo(b).date||'').localeCompare(galInfo(a).date||''));
  const years=[...new Set(evs.map(galYearOf).filter(Boolean))];
  const count=id=>D.gallery.filter(g=>id==='all'?(galYear==='all'||galYearOf(g.ev)===galYear):g.ev===id).length;
  const short=id=>t('gevs.'+id,galInfo(id).short||D.galleryEvents[id]);
  const MON='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  const when=id=>{const [y,m]=(galInfo(id).date||'').split('-');return !m?y||'':LANG==='zh'?`${y}年${+m}月`:`${MON[m-1]} ${y}`};
  // in the All view, two events with the same short name (WPI) get their month and year instead
  const label=id=>{if(id==='all')return galYear==='all'?t('ga.all','All events'):t('ga.allY','All {y} events').replace('{y}',galYear);
    const s=short(id);if(galYear==='all'&&evs.filter(e=>short(e)===s).length>1)return s.replace(/\s*[（(][^）)]*[）)]\s*$/,'')+' · '+when(id);return s};
  const menu=document.createElement('div');menu.className='gal-ev-menu';menu.id='galEvMenu';menu.hidden=true;
  const scrim=document.createElement('div');scrim.className='gal-ev-scrim';scrim.hidden=true;document.body.append(scrim,menu);
  let opts=[],act=0;
  const item=id=>`<div role="option" class="gal-ev-o" id="galEvO-${id}" data-v="${id}" aria-selected="${id===galEv}"><span class="ck" aria-hidden="true">${id===galEv?'✓':''}</span><span class="nm">${esc(label(id))}</span><span class="n">${count(id)}</span></div>`;
  const build=()=>{const groups=galYear==='all'?years:[galYear];
    menu.innerHTML=`<div class="gal-ev-top"><span class="mono">${esc(t('ga.event','Event'))}</span><button type="button" class="gal-ev-x" aria-label="${esc(t('ga.close','Close'))}">✕</button></div>`+
      `<div class="gal-ev-list" role="listbox" id="galEvList" tabindex="-1" aria-label="${esc(t('ga.event','Event'))}">${item('all')}`+
      groups.map(y=>`<div role="group" aria-labelledby="galEvG-${y}"><div class="gal-ev-h mono" id="galEvG-${y}" role="presentation">${y}</div>${evs.filter(e=>galYearOf(e)===y).map(item).join('')}</div>`).join('')+`</div>`;
    opts=$$('[role=option]',menu)};
  galLabels=()=>{ys.setAttribute('aria-label',t('ga.year','Year'));
    ys.innerHTML=[['all',t('ga.yAll','All')],...years.map(y=>[y,y])].map(([v,l])=>`<button type="button" data-v="${v}" class="${v===galYear?'on':''}" aria-pressed="${v===galYear}">${esc(l)}</button>`).join('');
    $('.gal-ev-k',btn).textContent=t('ga.event','Event')+(LANG==='zh'?'：':':');$('#galEvVal').textContent=label(galEv);btn.setAttribute('aria-label',t('ga.event','Event')+': '+label(galEv));build()};
  const list=()=>$('.gal-ev-list',menu);
  const setAct=i=>{act=Math.max(0,Math.min(opts.length-1,i));opts.forEach((o,j)=>o.classList.toggle('act',j===act));const o=opts[act];if(!o)return;
    list().setAttribute('aria-activedescendant',o.id);const L=list(),top=o.offsetTop-L.offsetTop;
    if(top<L.scrollTop)L.scrollTop=top-(act===1?40:0);else if(top+o.offsetHeight>L.scrollTop+L.clientHeight)L.scrollTop=top+o.offsetHeight-L.clientHeight};
  const place=()=>{if(menu.hidden)return;const sheet=innerWidth<480;menu.classList.toggle('sheet',sheet);scrim.hidden=!sheet;
    if(sheet){menu.classList.remove('up');menu.style.cssText='';list().style.maxHeight='';return}
    const r=btn.getBoundingClientRect(),gap=8,pad=12,below=innerHeight-r.bottom-gap-pad,above=r.top-gap-pad;
    const want=Math.min(list().scrollHeight+60,440),up=below<want&&above>below;
    const h=Math.max(160,Math.min(want,up?above:below));menu.classList.toggle('up',up);
    const w=Math.max(r.width,280),left=Math.min(Math.max(pad,r.left),innerWidth-w-pad);
    menu.style.cssText=`left:${left}px;width:${w}px;${up?`bottom:${innerHeight-r.top+gap}px`:`top:${r.bottom+gap}px`}`;
    list().style.maxHeight=(h-56)+'px'};
  const open=()=>{build();menu.hidden=false;btn.setAttribute('aria-expanded','true');place();setAct(Math.max(0,opts.findIndex(o=>o.dataset.v===galEv)));list().focus({preventScroll:true})};
  const close=(focus=true)=>{if(menu.hidden)return;menu.hidden=true;scrim.hidden=true;btn.setAttribute('aria-expanded','false');if(focus)btn.focus({preventScroll:true})};
  const choose=v=>{galEv=v;close();renderGallery();toHash()};
  btn.addEventListener('click',()=>menu.hidden?open():close());
  btn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open()}});
  menu.addEventListener('click',e=>{if(e.target.closest('.gal-ev-x'))return close();const o=e.target.closest('[role=option]');if(o)choose(o.dataset.v)});
  menu.addEventListener('mousemove',e=>{const o=e.target.closest('[role=option]');if(o&&!o.classList.contains('act'))setAct(opts.indexOf(o))});
  menu.addEventListener('keydown',e=>{const k=e.key;
    if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();setAct(act+(k==='ArrowDown'?1:-1))}
    else if(k==='Home'||k==='End'){e.preventDefault();setAct(k==='Home'?0:opts.length-1)}
    else if(k==='Enter'||k===' '){e.preventDefault();if(opts[act])choose(opts[act].dataset.v)}
    else if(k==='Escape'){e.preventDefault();close()}
    else if(k==='Tab'){close(false)}
    else if(k.length===1&&/\S/.test(k)){const c=k.toLowerCase(),n=opts.length;
      for(let i=1;i<=n;i++){const j=(act+i)%n;if($('.nm',opts[j]).textContent.trim().toLowerCase().startsWith(c)){setAct(j);break}}}});
  scrim.addEventListener('click',()=>close());
  document.addEventListener('mousedown',e=>{if(!menu.hidden&&!menu.contains(e.target)&&!btn.contains(e.target))close(!e.target.closest('a,button,input,select,textarea,[tabindex]'))});
  addEventListener('resize',place);addEventListener('scroll',place,{passive:true});
  const toHash=()=>{const h=galEv!=='all'?galEv:galYear!=='all'?galYear:'';history.replaceState(null,'',location.pathname+location.search+(h?'#'+h:''))};
  const fromHash=()=>{const h=decodeURIComponent(location.hash.slice(1));galYear='all';galEv='all';
    if(years.includes(h))galYear=h;else if(evs.includes(h)){galEv=h;galYear=galYearOf(h)||'all'}renderGallery()};
  ys.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.v===galYear)return;galYear=b.dataset.v;galEv='all';renderGallery();toHash();const n=$(`button[data-v="${galYear}"]`,ys);if(n)n.focus()});
  addEventListener('hashchange',fromHash);fromHash()})();
$$('.rail-nav button').forEach(b=>b.onclick=()=>{const r=$('#achRail');r.scrollBy({left:(b.dataset.dir==='1'?1:-1)*Math.min(640,r.clientWidth*.8),behavior:'smooth'})});
// gallery lightbox
const lb=$('#lightbox'); if(lb){let cur=0,opener=null;const show=i=>{const L=galList.length?galList:D.gallery;cur=(i+L.length)%L.length;const g=L[cur];
    const cap=t('gev.'+g.ev,D.galleryEvents[g.ev]);{const im=$('img',lb);im.sizes='100vw';im.srcset=C2C_SRCSET(g.id);im.src='assets/img/gallery/md/'+g.id+'.webp';im.alt=cap}
    const cr=(D.galleryCredits||{})[g.ev];$('.cap',lb).textContent=cap+' · '+(cur+1)+' / '+L.length+(cr?' · '+t('ga.credit','Photo')+': '+cr:'');
    lb.setAttribute('aria-label',t('ga.viewer','Photo viewer'));$('.lb-prev',lb).setAttribute('aria-label',t('ga.prev','Previous photo'));$('.lb-next',lb).setAttribute('aria-label',t('ga.next','Next photo'));$('.lb-x',lb).setAttribute('aria-label',t('ga.close','Close'));
    if(!lb.open){opener=document.activeElement;lb.showModal()}};
  lb.addEventListener('close',()=>{if(opener&&opener.focus)opener.focus()});
  document.addEventListener('click',e=>{const g=e.target.closest('.g-item');if(g)show(+g.dataset.i)});
  $('.lb-prev',lb).onclick=()=>show(cur-1);$('.lb-next',lb).onclick=()=>show(cur+1);$('.lb-x',lb).onclick=()=>lb.close();
  lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});addEventListener('keydown',e=>{if(!lb.open)return;if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)})}
if(location.hash&&page==='teams'){const n=decodeURIComponent(location.hash.slice(1));if(teams.some(x=>x.n===n))setTimeout(()=>openTeam(n),700)}

requestAnimationFrame(()=>setTimeout(()=>{document.body.classList.add('loaded');$('#mega')&&observe($('#mega'))},60));

/* scroll-driven */
const pin=$('#pin'),panels=$$('#stage .panel'),stepsLi=$$('#stepsList li'),pinBar=$('#pinBar'),tl=$('.timeline'),tlFill=$('.tl-fill');
const wide=matchMedia('(min-width:861px)');let lastY=0,curStep=0;
if(pin&&!wide.matches)panels.forEach(p=>p.classList.add('on'));
const man=$('#manifesto');let words=[];
window.__splitMan=()=>{if(!man)return;const txt=man.textContent.trim();man.innerHTML=(LANG==='zh'?[...txt]:txt.split(/\s+/)).map(w=>`<span class="w">${w}</span>`).join(LANG==='zh'?'':' ');words=$$('.w',man);if(RM)words.forEach(w=>w.classList.add('lit'))};
window.__splitMan();
function onScroll(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  const pr=$('#progress');if(pr)pr.style.transform=`scaleX(${h>0?y/h:0})`;
  const nav=$('#nav');if(nav)nav.classList.toggle('hide',y>lastY&&y>400&&!document.body.classList.contains('menu-open'));lastY=y;
  if(pin&&wide.matches){const r=pin.getBoundingClientRect(),k=Math.max(0,Math.min(1,-r.top/(pin.offsetHeight-innerHeight)));pinBar.style.transform=`scaleX(${k})`;const i=Math.min(3,Math.floor(k*4));
    if(i!==curStep){curStep=i;panels.forEach((p,j)=>{p.classList.toggle('on',j===i);p.classList.toggle('past',j<i)});stepsLi.forEach((l,j)=>l.classList.toggle('on',j===i))}}
  if(tl){const r=tl.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight*.7-r.top)/r.height));tlFill.style.height=(k*(r.height-12))+'px'}
  if(man&&!RM){const r=man.getBoundingClientRect(),k=(innerHeight*.85-r.top)/(r.height+innerHeight*.35),n=Math.floor(Math.max(0,Math.min(1,k))*words.length);words.forEach((w,i)=>w.classList.toggle('lit',i<n))}}
addEventListener('scroll',onScroll,{passive:true});onScrollRef=onScroll;onScroll();

/* hero circuit traces */
function traces(svg,{w=1400,h=800,count=26,seed=7}={}){const NS='http://www.w3.org/2000/svg';svg.setAttribute('viewBox',`0 0 ${w} ${h}`);svg.setAttribute('preserveAspectRatio','xMidYMid slice');
  let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const G=20,snap=v=>Math.round(v/G)*G;
  for(let i=0;i<count;i++){const side=Math.floor(rnd()*2)?1:0;let x=side?w:snap(w*.5+rnd()*w*.5),y=side?snap(rnd()*h):(rnd()<.5?0:h),dx=side?-1:0,dy=side?0:(y?-1:1);
    let d=`M${x} ${y}`;const segs=2+Math.floor(rnd()*3);
    for(let k=0;k<segs;k++){const len=snap(60+rnd()*200);x+=dx*len;y+=dy*len;d+=` L${x} ${y}`;const turn=rnd()<.5?1:-1,dg=snap(30+rnd()*60);if(dx){x+=dx*dg;y+=turn*dg}else{y+=dy*dg;x+=turn*dg}d+=` L${x} ${y}`}
    const b=document.createElementNS(NS,'path');b.setAttribute('d',d);b.setAttribute('class','t');const p=b.cloneNode();p.setAttribute('class','p');
    const c=document.createElementNS(NS,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',4);svg.append(b,p,c);
    const L=b.getTotalLength();p.style.strokeDasharray=`24 ${L+24}`;p.style.strokeDashoffset=L+24;if(RM)continue;
    b.style.strokeDasharray=L;const dl=400+i*60;b.animate([{strokeDashoffset:L},{strokeDashoffset:0}],{duration:1600,delay:dl,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});
    p.animate([{strokeDashoffset:L+24},{strokeDashoffset:0,offset:.6},{strokeDashoffset:0}],{duration:3200+rnd()*2600,delay:dl+1500+rnd()*2500,iterations:Infinity,easing:'ease-in-out'})}}
const ht=$('#traces');if(ht)traces(ht,{count:22});
})();

/* =====================================================================
   Site search (press / or Ctrl+K), add-to-calendar files, Replay links.
   Plain JavaScript; everything is searched in the browser.
   ===================================================================== */
(()=>{
const U=window.C2C_UI;if(!U)return;const {t,esc}=U,$=s=>document.querySelector(s);
const zh=()=>U.LANG()==='zh';
const PAGES=[
 ['index.html','Home','首页','c2c robotics coast 2 coast'],['about.html','About','关于我们','mission story history coaches 使命 故事 教练'],
 ['teams.html','Teams','团队','v5 iq vex u bayside mineola 战队 队伍'],['roster.html','Roster','队员名单','roster members students team list 队员 名单'],['trophies.html','Awards','荣誉榜','awards trophy room world state champions 奖项 奖杯 世锦赛 州赛'],
 ['team-path.html','Path to a team','入队路线','team tryout evaluation bootcamp join invitation 战队 选拔 测评 入队 集训营'],['guides/seven-questions.html','7 questions to ask any robotics program','选择机器人课程前该问的 7 个问题','parents compare choose questions 家长 选择 问题'],
 ['history.html','Season history','历届赛季','seasons awards past'],['compete.html','Compete','赛事','skills rankings leaderboard upcoming'],
 ['calendar.html','Calendar','日历','competition dates schedule month 比赛 日期 日程'],['news.html','News & results','新闻与战报','recap results events hosted'],
 ['programs.html','Classes & Camps','课程与营地','classes camps bootcamp fall summer 机器人 课程 营地 集训营 秋季 暑期'],['start.html','Start here','从这里开始','program finder tour visit lab beginner 参观 预约 入门 推荐'],['competitions/index.html','Competitions we host','我们主办的比赛','host hosted competition tournament results awards directions'],['volunteer.html','Volunteer','志愿者','volunteer help referee queue event'],
 ['register.html','Register','报名','sign up enroll registration form 报名 注册'],['coaches.html','Coaches','教练团队','mentors staff'],
 ['community.html','Community & sponsors','社区与赞助商','sponsor volunteer donate social outreach press 赞助 志愿者 捐赠'],['gallery.html','Gallery','相册','photos pictures worlds 照片 相册'],
 ['faq.html','FAQ','常见问题','questions grades location 问题 年级'],['contact.html','Contact','联系我们','phone email address hours map wechat 电话 邮箱 地址 营业时间 地图 微信'],
 ['vex.html','VEX explained','VEX 介绍','iq v5 game override level up manual video'],
 ['guides/iq-or-v5.html','VEX IQ or VEX V5? A parent guide','VEX IQ 还是 VEX V5？家长指南','which program difference compare choose child grade beginner'],
 ['guides/competition-day.html','What happens at a robotics competition?','机器人比赛当天是怎样的？','competition day tournament qualifier judging notebook skills parents glossary worlds'],
 ['guides/','Guides for parents & students','家长与学生指南','guides help parents beginner'],
 ['guides/join-a-team.html','How to join a VEX robotics team','如何加入 VEX 战队','join team tryout bootcamp season'],
 ['guides/vex-awards.html','VEX awards explained','VEX 奖项介绍','awards excellence design think amaze judges trophy'],
 ['guides/override-season.html','VEX V5 Override, explained','VEX V5 Override 赛季介绍','override game scoring pins cups toggles midfield level up'],
 ['privacy.html','Privacy & Terms','隐私与条款','privacy terms']];
let dlg,items=[],sel=0;
function build(){const out=PAGES.map(([h,en,cn,k])=>({h,title:zh()?cn:en,sub:t('sr.page','Page'),k:(en+' '+cn+' '+k).toLowerCase()}));
  (U.teams||[]).forEach(x=>out.push({h:C2C_TEAMURL(x.n),title:x.n,sub:[x.r.name,x.prog&&x.prog.name,x.loc].filter(Boolean).join(' · '),k:(x.n+' '+(x.r.name||'')+' '+(x.prog&&x.prog.name||'')+' '+x.loc).toLowerCase()}));
  (U.UPC||[]).forEach(e=>out.push({h:'calendar.html',title:U.shortEv(e.name),sub:U.fmtDate(e.start)+' · '+t('sr.event','Competition'),k:(e.name+' '+(e.city||'')).toLowerCase()}));
  return out}
function open(){if(!dlg){dlg=document.createElement('dialog');dlg.className='sr';dlg.setAttribute('aria-label',t('sr.open','Search'));document.body.append(dlg);
    dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>document.body.classList.remove('sr-on'))}
  dlg.innerHTML=`<div class="sr-box"><div class="sr-in"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
    <input type="search" role="combobox" aria-expanded="true" aria-controls="srList" aria-autocomplete="list" placeholder="${t('sr.ph','Search pages, teams, events…')}" aria-label="${t('sr.open','Search')}" autocomplete="off"><kbd>Esc</kbd></div><p class="sr-only" id="srCount" aria-live="polite"></p><ul class="sr-list" id="srList" role="listbox" aria-label="${t('sr.res','Results')}"></ul></div>`;
  const all=build(),inp=dlg.querySelector('input'),ul=dlg.querySelector('.sr-list');
  const draw=()=>{const q=inp.value.trim().toLowerCase();const words=q.split(/\s+/).filter(Boolean);
    items=(q?all.filter(i=>words.every(w=>i.k.includes(w)||i.title.toLowerCase().includes(w))):all.slice(0,8)).slice(0,30);sel=0;
    ul.innerHTML=items.length?items.map((i,n)=>`<li role="option" id="sro${n}" aria-selected="${n===0}" class="${n===0?'on':''}"><a href="${i.h}" tabindex="-1"><b>${esc(i.title)}</b><span>${esc(i.sub||'')}</span></a></li>`).join(''):`<li class="sr-none">${t('sr.none','Nothing found. Try a team number like 62880A.')}</li>`;
    items.length?inp.setAttribute('aria-activedescendant','sro0'):inp.removeAttribute('aria-activedescendant');
    dlg.querySelector('#srCount').textContent=LANG==='zh'?`${items.length} 个结果`:`${items.length} result${items.length===1?'':'s'}`};
  inp.addEventListener('input',draw);
  inp.addEventListener('keydown',e=>{const li=[...ul.querySelectorAll('li[role=option]')];if(!li.length)return;
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+li.length)%li.length;li.forEach((x,n)=>{x.classList.toggle('on',n===sel);x.setAttribute('aria-selected',n===sel)});inp.setAttribute('aria-activedescendant','sro'+sel);li[sel].scrollIntoView({block:'nearest'})}
    if(e.key==='Enter'){e.preventDefault();location.href=items[sel].h}});
  draw();document.body.classList.add('sr-on');dlg.showModal();inp.focus()}
document.addEventListener('click',e=>{if(e.target.closest('[data-search]'))open()});
document.addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'');
  if((e.key==='k'&&(e.metaKey||e.ctrlKey))||(e.key==='/'&&!typing)){e.preventDefault();open()}});

/* ---------- add to calendar (.ics), made in the browser ---------- */
const pad=n=>String(n).padStart(2,'0');
const icsDate=iso=>iso.replace(/-/g,'').slice(0,8);
const nextDay=iso=>{const d=new Date(iso+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+1);return d.toISOString().slice(0,10)};
const icsEsc=s=>String(s||'').replace(/\\/g,'\\\\').replace(/[,;]/g,m=>'\\'+m).replace(/\n/g,'\\n');
function ics(list){const now=new Date();const stamp=now.getUTCFullYear()+pad(now.getUTCMonth()+1)+pad(now.getUTCDate())+'T'+pad(now.getUTCHours())+pad(now.getUTCMinutes())+'00Z';
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Coast 2 Coast Robotics//Competitions//EN','CALSCALE:GREGORIAN','X-WR-CALNAME:C2C Robotics competitions']
   .concat(...list.map(e=>['BEGIN:VEVENT','UID:'+(e.sku||e.name).replace(/\W/g,'')+'@c2crobotics.com','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+icsDate(e.start),'DTEND;VALUE=DATE:'+icsDate(nextDay(e.end||e.start)),
     'SUMMARY:'+icsEsc(U.shortEv(e.name)),'LOCATION:'+icsEsc(e.city||''),'DESCRIPTION:'+icsEsc((e.teams&&e.teams.length?'C2C teams: '+e.teams.join(', ')+'\n':'')+(e.sku?C2C_REURL(e.sku):'')),'END:VEVENT']))
   .concat(['END:VCALENDAR']).join('\r\n')}
function download(name,list){const b=new Blob([ics(list)],{type:'text/calendar'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
window.C2C_ICS={download,ics};
document.addEventListener('click',e=>{const b=e.target.closest('[data-ics]');if(!b)return;e.preventDefault();const v=b.dataset.ics,U2=U.UPC||[];
  if(v==='all')download('c2c-competitions.ics',U2);else{const ev=U2.find(x=>(x.sku||x.name)===v);if(ev)download((ev.sku||'competition')+'.ics',[ev])}});
/* calendar icon on every upcoming-competition row (Compete, home) */
function addIcs(){document.querySelectorAll('#upcoming .upc-row').forEach((r,i)=>{if(r.querySelector('.ics-btn'))return;const ev=(U.UPC||[])[i];if(!ev)return;
  r.insertAdjacentHTML('beforeend',`<button type="button" class="ics-btn" data-ics="${esc(ev.sku||ev.name)}" title="${t('ics.add','Add to calendar')}" aria-label="${t('ics.add','Add to calendar')}: ${esc(U.shortEv(ev.name))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/></svg></button>`)})}
addIcs();new MutationObserver(addIcs).observe(document.body,{childList:true,subtree:true});
})();

/* =====================================================================
   Form sending. Every website form calls C2C_SEND(formName, data).
   - endpoint set in data.js (Google Sheet web app or Formspree): sent there.
   - no endpoint yet: opens the parent's email app with everything filled in.
   Resolves 'sent' or 'mail'; rejects if the endpoint could not be reached.
   ===================================================================== */
window.C2C_SEND=async(form,data,subject)=>{
  const R=(window.C2C||{}).registration||{},url=(R.endpoint||'').trim();
  if(data._gotcha)return'sent';                                   // hidden field: only robots fill it in
  const clean={};Object.entries(data).forEach(([k,v])=>{if(k!=='_gotcha')clean[k]=v});
  const ref=window.C2C_REF&&C2C_REF.get();if(ref&&!clean.referredBy)clean.referredBy=ref;      // family that shared their link
  if(!url){const body=Object.entries(clean).filter(([k])=>k!=='programId').map(([k,v])=>`${k}: ${v}`).join('\n');
    location.href=`mailto:${R.email||'info@c2crobotics.com'}?subject=${encodeURIComponent(subject||form)}&body=${encodeURIComponent(body)}`;return'mail'}
  const payload=JSON.stringify({form,...clean,page:location.pathname,lang:(()=>{try{return localStorage.getItem('c2c-lang')||'en'}catch(e){return'en'}})()});
  let r;
  if(/formspree\.io/.test(url)){                                  // Formspree: clear email subject, Reply goes to the parent
    const fs={_subject:(subject||form)+' · C2C website',...JSON.parse(payload)};if(clean.email)fs._replyto=clean.email;
    r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(fs)})}
  else r=await fetch(url,{method:'POST',body:payload});            // plain text body: no preflight, works with Google Apps Script
  if(!r.ok)throw new Error('HTTP '+r.status);
  let j={};try{j=await r.json()}catch(e){}
  if(j&&(j.ok===false||j.errors))throw new Error(j.error||'rejected');
  return'sent'};

/* Search engines: describe the competitions C2C hosts as events (schema.org), on the
   calendar and compete pages. Other organisers' events are left for them to describe. */
(()=>{const U=window.C2C_UI,pg=document.body.dataset.page;if(!U||!['calendar','compete'].includes(pg))return;
  const host=(U.UPC||[]).filter(e=>/\bC2C\b/i.test(e.name));if(!host.length)return;
  const ld={"@context":"https://schema.org","@graph":host.map(e=>({"@type":"Event",name:e.name,startDate:e.start,endDate:e.end||e.start,
    eventStatus:"https://schema.org/EventScheduled",eventAttendanceMode:"https://schema.org/OfflineEventAttendanceMode",
    location:{"@type":"Place",name:e.city||"New York",address:e.city||"New York"},
    organizer:{"@type":"Organization",name:"Coast 2 Coast Robotics",url:"https://www.c2crobotics.com/"},
    url:e.sku?C2C_REURL(e.sku):"https://www.c2crobotics.com/calendar.html"}))};
  const sc=document.createElement('script');sc.type='application/ld+json';sc.textContent=JSON.stringify(ld);document.head.append(sc)})();

/* =====================================================================
   Referral links: c2crobotics.com/?ref=CODE. The code is remembered in this browser for
   90 days and sent along with any form (registration, tour request) as "referredBy".
   ===================================================================== */
window.C2C_REF=(()=>{const K='c2c-ref',ok=c=>/^[a-z0-9-]{3,40}$/.test(c||'');
  try{const q=(new URLSearchParams(location.search).get('ref')||'').toLowerCase();
    if(ok(q))localStorage.setItem(K,JSON.stringify({c:q,at:Date.now()}))}catch(e){}
  return{get(){try{const v=JSON.parse(localStorage.getItem(K)||'null');return v&&ok(v.c)&&Date.now()-v.at<90*864e5?v.c:''}catch(e){return''}},
    /* random code, no names: share links are public, so they never carry a family's name */
    make(){const a=new Uint8Array(6);(crypto.getRandomValues?crypto.getRandomValues(a):a.forEach((_,i)=>a[i]=Math.random()*256));
      return'fam-'+[...a].map(x=>'abcdefghjkmnpqrstuvwxyz23456789'[x%31]).join('')}}})();

/* =====================================================================
   Spots left. Capacity comes from data.js "seats", or from the portal once it is live
   (assets/seats.js merges it in and fires 'c2c-seats'). Any element with data-seat="classId",
   and any course card linking to register.html?course=ID, gets a small badge.
   ===================================================================== */
(()=>{const D=window.C2C||{};
  const zh=()=>{try{return localStorage.getItem('c2c-lang')==='zh'}catch(e){return false}};
  window.C2C_FALLID=(loc,name,g)=>'fall-'+[loc,name,g].join('|').toLowerCase().replace(/[^a-z0-9]+/g,'-');
  window.C2C_SEAT=id=>{const s=(window.C2C_SEATS||D.seats||{})[id];if(!s||!(+s.cap>0))return null;
    const left=Math.max(0,(+s.cap)-(+s.taken||0));return{left,full:left===0,low:left>0&&left<=3}};
  window.C2C_SEATHTML=id=>{const s=C2C_SEAT(id);if(!s)return'';const z=zh();
    return s.full?`<span class="seat full">${z?'已满 · 可候补':'Full · Waitlist'}</span>`:s.low?`<span class="seat low">${z?'仅剩 '+s.left+' 个名额':s.left+(s.left===1?' spot left':' spots left')}</span>`:`<span class="seat open">${z?'名额充足':'Spots open'}</span>`};
  const deco=()=>{document.querySelectorAll('[data-seat],a[href^="register.html?course="]').forEach(el=>{
    const id=el.dataset.seat||new URLSearchParams(el.getAttribute('href').split('?')[1]).get('course');
    const host=el.matches('a.course')?(el.querySelector('.body')||el):el;const old=host.querySelector(':scope > .seat');
    const html=C2C_SEATHTML(id);if(old){if(old.outerHTML!==html)old.outerHTML=html||'';else return}else if(html)host.insertAdjacentHTML('afterbegin',html)})};
  let q=0;const run=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;mo.disconnect();deco();mo.observe(document.body,{childList:true,subtree:true})})};
  const mo=new MutationObserver(run);run();document.addEventListener('c2c-seats',run)})();

/* =====================================================================
   Screen-reader state, kept in step with the visual state:
   - toggle buttons in .seg groups say which one is selected (aria-pressed)
   - a form field marked .err is announced as invalid, with its message read out
   ===================================================================== */
(()=>{let n=0;
  const sync=()=>{
    document.querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>{const v=b.classList.contains('on')?'true':'false';if(b.getAttribute('aria-pressed')!==v)b.setAttribute('aria-pressed',v)}));
    document.querySelectorAll('.field').forEach(f=>{const m=f.querySelector('.msg');if(!m)return;if(!m.id)m.id='fmsg'+(++n);
      const bad=f.classList.contains('err');m.setAttribute('role',bad?'alert':'presentation');
      f.querySelectorAll('input:not([type=hidden]),select,textarea').forEach(i=>{if(i.name==='_gotcha')return;
        if(bad){i.setAttribute('aria-invalid','true');const d=(i.getAttribute('aria-describedby')||'').split(' ').filter(Boolean);if(!d.includes(m.id))i.setAttribute('aria-describedby',[...d,m.id].join(' '))}
        else if(i.hasAttribute('aria-invalid'))i.removeAttribute('aria-invalid')})})};
  let q=0;const run=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;mo.disconnect();sync();mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})})};
  const mo=new MutationObserver(run);if(document.body)run();else addEventListener('DOMContentLoaded',run)})();
