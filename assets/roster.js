/* Rosters: the roster page (roster.html), the member profile and the links into the page, built from data.js "members".
   Loaded after main.js. Names are added by script, on roster.html only, so they are
   not in any page as loaded (no JSON-LD, no meta text). With no members listed, nothing shows. */
(()=>{
const D=window.C2C,U=window.C2C_UI;if(!D||!U)return;
const esc=U.esc,zh=()=>U.LANG()==='zh',Z=(en,cn)=>zh()?cn:en;
const MEMBERS=(D.members||[]).filter(m=>m&&m.name&&(m.seasons||[]).length);
const RE=D.mergeAwards(window.C2C_RE||{teams:{},skills:[]});
const ROLE_ZH={Captain:'队长',Builder:'搭建',Coder:'编程',Driver:'操控手','Drive Team':'操控组',Notebook:'工程笔记',Member:'队员'};
const role=r=>zh()?ROLE_ZH[r]||r:r;

/* "2025-26" and RobotEvents seasons both reduce to the start year */
const year=s=>+String(s||'').slice(0,4);
const awardYear=a=>{const m=String(a.season||'').match(/(\d{4})-\d{4}/);if(m)return+m[1];
  const k=String(a.sku||'').match(/-(\d{2})-\d+$/);if(k)return 2000+ +k[1];
  const d=a.date||'';return+d.slice(0,4)-(+d.slice(5,7)<6?1:0)};
const seasonName=y=>`${y}–${String(y+1).slice(2)}`;
const progOf=team=>{const p=D.programs.find(x=>x.teams.includes(team));if(p)return p.id;
  const n=(RE.teams[team]||{}).program;return n==='VEX IQ'?'iq':n==='VEX U'?'vexu':'v5'};
const PROG={v5:'VEX V5',iq:'VEX IQ',vexu:'VEX U'};
const teamLabel=s=>s.team||PROG[s.program||'v5'];
const rolesText=s=>(s.roles||[]).map(role).join(' / ');
const awardsOf=(team,y)=>((RE.teams[team]||{}).awards||[]).filter(a=>awardYear(a)===y);
const wentWorlds=s=>{const y=year(s.season),t=RE.teams[s.team]||{};
  return!!s.worlds||awardsOf(s.team,y).some(a=>a.tier==='World')||(t.events||[]).some(e=>e.level==='World'&&awardYear({season:e.season,sku:e.sku,date:e.start})===y)};

/* the seasons a team has members listed for, latest first */
const seasonsFor=team=>[...new Set(MEMBERS.flatMap(m=>m.seasons.filter(s=>s.team===team).map(s=>year(s.season))))].sort((a,b)=>b-a);
const YEARS=[...new Set(MEMBERS.flatMap(m=>m.seasons.map(s=>year(s.season))))].sort((a,b)=>b-a);
const since=m=>+m.since||Math.min(...m.seasons.map(s=>year(s.season)));
function career(m){const years=new Set(m.seasons.map(s=>year(s.season))),worlds=new Set(m.seasons.filter(wentWorlds).map(s=>year(s.season)));
  return{awards:m.seasons.reduce((n,s)=>n+awardsOf(s.team,year(s.season)).length,0),seasons:years.size,worlds:worlds.size}}
/* same award counted once: name -> {n, world} */
function tally(list){const m=new Map();list.forEach(a=>{const world=a.tier==='World',name=U.awardName(a.title),k=name+(world?'|w':'');
  if(!m.has(k))m.set(k,{name,world,n:0});m.get(k).n++});return[...m.values()].sort((a,b)=>b.world-a.world||b.n-a.n)}
const awardText=a=>`${a.world?Z('World Championship ','世锦赛 '):''}${a.name}${a.n>1?` ×${a.n}`:''}`;
const countLabel=n=>Z(`${n} member${n===1?'':'s'}`,`${n} 名队员`);
const initials=name=>{const w=name.trim().split(/\s+/);return(w[0][0]+(w.length>1?w[w.length-1][0]:'')).toUpperCase()};
const ordinal=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th');
/* seasons on record up to and including y */
const seasonNo=(m,y)=>new Set(m.seasons.map(s=>year(s.season)).filter(v=>v<=y)).size;

/* ---------- member profile ---------- */
let dlg,opener;
function ensure(){if(dlg)return;dlg=document.createElement('dialog');dlg.className='tm rs';dlg.setAttribute('aria-labelledby','rsTitle');dlg.setAttribute('data-nosnippet','');document.body.append(dlg);
  dlg.addEventListener('click',e=>{if(e.target.closest('[data-close]'))dlg.close()});
  dlg.addEventListener('close',()=>{if(dlg.open)return;/* reopened before this late event */
    setUrl(null);if(opener&&opener.isConnected)opener.focus({preventScroll:true});dlg.innerHTML=''})}
const closeBtn=()=>`<button type="button" class="tm-close" data-close aria-label="${Z('Close','关闭')}">✕</button>`;
function showProfile(m){
  const c=career(m),seasons=[...m.seasons].sort((a,b)=>year(b.season)-year(a.season)),hasRoles=seasons.some(rolesText);
  dlg.innerHTML=`<div class="rs-top">${closeBtn()}<div class="rs-who"><span class="rp-av ${progFor(seasons[0])}" aria-hidden="true">${esc(initials(m.name))}</span><div><h2 id="rsTitle" tabindex="-1">${esc(m.name)}</h2><p class="rs-sub">${Z('Since','加入于')} ${since(m)}</p></div></div>
    <dl class="rs-line">${[[c.awards,Z('Career awards','生涯奖项')],[c.seasons,Z('Seasons active','参赛赛季')],[c.worlds,Z('Worlds appearances','世锦赛次数')]].map(([v,l])=>`<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
  <div class="rs-body">
    <h3>${Z('By season','各赛季')}</h3>
    <table class="rs-table"><thead><tr><th>${Z('Season','赛季')}</th><th>${Z('Team','战队')}</th>${hasRoles?`<th>${Z('Roles','分工')}</th>`:''}<th>${Z('Team awards','战队奖项')}</th></tr></thead><tbody>
    ${seasons.map(s=>`<tr><th scope="row">${seasonName(year(s.season))}<small>${esc(s.game||'')}</small></th><td data-l="${Z('Team','战队')}">${esc(teamLabel(s))}</td>${hasRoles?`<td data-l="${Z('Roles','分工')}">${esc(rolesText(s))}</td>`:''}
      <td>${tally(awardsOf(s.team,year(s.season))).map(a=>a.world?`<strong>${esc(awardText(a))}</strong>`:esc(awardText(a))).join(', ')||Z('No awards this season','本赛季暂无奖项')}</td></tr>`).join('')}
    </tbody></table>
  </div>`;
  dlg.scrollTop=0;dlg.querySelector('#rsTitle').focus({preventScroll:true});
}
function open(id,from){const m=MEMBERS.find(x=>x.id===id);if(!m)return;ensure();opener=from;showProfile(m);if(!dlg.open)dlg.showModal();dlg.scrollTop=0;dlg.querySelector('#rsTitle').focus({preventScroll:true});setUrl(id)}

/* ---------- links into the roster page (Teams page, team pages, team panel) ---------- */
function link(n,cls){const years=seasonsFor(n);if(!years.length)return'';const y=years[0],count=MEMBERS.filter(m=>m.seasons.some(s=>s.team===n&&year(s.season)===y)).length;
  return`<a class="${cls}" href="roster.html#${encodeURIComponent(n)}">${Z('Roster','队员名单')} ${seasonName(y)} · ${countLabel(count)} <span aria-hidden="true">→</span></a>`}
/* Teams page: a link under each card that has a roster */
function decorate(){document.querySelectorAll('#teamsWrap .team[data-team]').forEach(tile=>{
  if(tile.parentElement.classList.contains('team-wrap'))return;const html=link(tile.dataset.team,'roster-btn');if(!html)return;
  const wrap=document.createElement('div');wrap.className='team-wrap';tile.before(wrap);wrap.append(tile);wrap.insertAdjacentHTML('beforeend',html)})}
/* team page: a Roster section */
function section(n,el){const html=link(n,'btn btn-primary');if(!html)return;
  el.insertAdjacentHTML('beforeend',`<div class="rs-section"><h3 class="sub">${Z('Roster','队员名单')}</h3>${html}</div>`)}

/* ---------- roster page ---------- */
const list=document.getElementById('rosterList');
/* y: season start year; team: one team only (from a deep link) */
const S={y:YEARS[0],prog:'all',team:'',q:''};
function setUrl(member){if(!list)return;const q=new URLSearchParams(location.search);
  if(member)q.set('member',member);else q.delete('member');
  const hash=S.team?encodeURIComponent(S.team):S.y===YEARS[0]&&!location.hash?'':seasonName(S.y).replace('–','-'),qs=q.toString();
  history.replaceState(null,'',location.pathname+(qs?'?'+qs:'')+(hash?'#'+hash:''))}
function readHash(){const h=decodeURIComponent(location.hash.slice(1)),season=h.match(/^(\d{4})(?:-\d{2})?$/);
  const n=[...new Set(MEMBERS.flatMap(m=>m.seasons.map(s=>s.team)).filter(Boolean))].find(n=>n.toLowerCase()===h.toLowerCase()&&seasonsFor(n).length);
  if(n){S.team=n;S.y=seasonsFor(n)[0];S.prog='all'}
  else{S.team='';if(season&&YEARS.includes(+season[1]))S.y=+season[1];else if(!h)S.y=YEARS[0]}}
/* one member card. y set: that season's view (ordinal and New tag); without it: search results */
function person(m,prog,y,extra){const n=y?seasonNo(m,y):new Set(m.seasons.map(s=>year(s.season))).size;
  const count=y?Z(`${ordinal(n)} season`,`第 ${n} 个赛季`):Z(`${n} season${n===1?'':'s'}`,`${n} 个赛季`);
  const tag=n>=4?`<span class="rp-tag vet">${Z('Veteran','资深')}</span>`:y&&n===1?`<span class="rp-tag new">${Z('New','新队员')}</span>`:'';
  return`<li><button type="button" class="rp-tile ${prog}" data-member="${esc(m.id)}" aria-haspopup="dialog"><span class="rp-av ${prog}" aria-hidden="true">${esc(initials(m.name))}</span><span class="rp-who"><b>${esc(m.name)}</b><small>${Z('Since','加入于')} ${since(m)} · ${count}</small>${extra||''}</span>${tag}</button></li>`}
/* teams with a roster that season; members listed without a team number are grouped by program */
function groups(y){const out=[];
  U.teams.forEach(x=>{const members=MEMBERS.filter(m=>m.seasons.some(s=>s.team===x.n&&year(s.season)===y));
    if(members.length)out.push({n:x.n,title:x.n,name:x.r.name||'',prog:x.prog.id,loc:x.loc,members})});
  /* teams with members that are not on the Teams page: no name, lab or team page is claimed for them */
  [...new Set(MEMBERS.flatMap(m=>m.seasons.filter(s=>s.team&&year(s.season)===y&&!U.teams.some(x=>x.n===s.team)).map(s=>s.team)))].forEach(n=>{
    const members=MEMBERS.filter(m=>m.seasons.some(s=>s.team===n&&year(s.season)===y));
    out.push({n,title:n,name:'',prog:progFor(members[0].seasons.find(s=>s.team===n&&year(s.season)===y)),loc:'',members,unlisted:true})});
  Object.keys(PROG).forEach(p=>{const members=MEMBERS.filter(m=>m.seasons.some(s=>!s.team&&(s.program||'v5')===p&&year(s.season)===y));
    if(members.length)out.push({n:'',title:PROG[p],name:'',prog:p,loc:'',members})});
  const order=Object.keys(PROG);return out.sort((a,b)=>order.indexOf(a.prog)-order.indexOf(b.prog)||(!a.n)-(!b.n)||a.n.localeCompare(b.n))}
/* that team's season in a few words, from the award data only */
function highlights(n,y){if(!n)return[];const aw=awardsOf(n,y),w=aw.filter(a=>a.tier==='World').length,out=[];
  if(aw.length)out.push(Z(`${aw.length} award${aw.length===1?'':'s'}`,`${aw.length} 个奖项`));
  if(w)out.push(Z(`${w} World Championship award${w===1?'':'s'}`,`${w} 个世锦赛奖项`));
  else if(wentWorlds({team:n,season:String(y)}))out.push(Z('Competed at Worlds','参加世锦赛'));
  return out}
function teamBlock(g){const captain=m=>((m.seasons.find(s=>s.team===g.n&&year(s.season)===S.y)||{}).roles||[]).includes('Captain');
  const key=`${g.n}|${S.y}`,photo=(D.teamPhotos||{})[key],credit=(D.teamPhotoCredit||{})[key];
  const chips=[g.n&&PROG[g.prog],g.loc&&(g.loc==='Mineola'?Z('Mineola lab','Mineola 教室'):Z('Bayside lab','Bayside 教室')),countLabel(g.members.length)].filter(Boolean);
  const hi=highlights(g.n,S.y);
  return`<section class="rp-team ${g.prog}" aria-label="${esc(g.title)}"><header class="rp-band${photo?' has-photo':''}">${photo?`<img src="${esc(photo)}" alt="" loading="lazy">`:''}
    <div class="rp-band-in"><h2>${g.n&&!g.unlisted?`<a href="${C2C_TEAMURL(g.n)}">${esc(g.title)}</a>`:esc(g.title)}</h2>${g.name?`<p class="rp-name">${esc(g.name)}</p>`:''}
      <p class="rp-meta">${chips.map(esc).join(' · ')}</p>${hi.length?`<p class="rp-hi">${hi.map(esc).join(' · ')}</p>`:''}</div>
    ${photo&&credit?`<small class="rp-credit">${Z('Photo','照片')}: ${esc(credit)}</small>`:''}</header>
    <ul class="rp-grid">${g.members.sort((a,b)=>captain(b)-captain(a)).map(m=>person(m,g.prog,S.y)).join('')}</ul></section>`}
const progFor=s=>s.program||(s.team?progOf(s.team):'v5');
const inProg=(s,p)=>p==='all'||progFor(s)===p;
function results(){const words=S.q.toLowerCase().split(/\s+/).filter(Boolean);
  const found=MEMBERS.filter(m=>words.every(w=>m.name.toLowerCase().includes(w))&&m.seasons.some(s=>inProg(s,S.prog))).sort((a,b)=>a.name.localeCompare(b.name));
  return{n:found.length,html:found.length?`<ul class="rp-grid rp-found">${found.map(m=>{const last=[...m.seasons].sort((a,b)=>year(b.season)-year(a.season))[0];return person(m,progFor(last),0,
    `<em>${[...m.seasons].sort((a,b)=>year(b.season)-year(a.season)).map(s=>`<span>${seasonName(year(s.season))} ${esc(teamLabel(s))}</span>`).join('')}</em>`)}).join('')}</ul>`:''}}
const chip=(attr,v,on,label)=>`<button type="button" ${attr}="${v}" aria-pressed="${on}">${label}</button>`;
function page(){if(!list)return;
  const note=document.getElementById('rpNote'),searching=!!S.q.trim(),seasons=document.getElementById('rpSeasons');
  seasons.innerHTML=YEARS.map(y=>chip('data-year',y,y===S.y,seasonName(y))).join('');document.getElementById('rpSeasonNow').textContent=seasonName(S.y);
  document.getElementById('rpProgs').innerHTML=['all',...Object.keys(PROG)].map(p=>chip('data-prog',p,p===S.prog,p==='all'?Z('All','全部'):PROG[p])).join('');
  if(searching){const r=results();list.innerHTML=r.html;
    note.textContent=r.n?Z(`${countLabel(r.n)} found, all seasons`,`所有赛季中找到 ${r.n} 名队员`):Z('No member by that name. Try part of a first or last name.','没有找到这个名字，可以只输入名或姓的一部分。');return}
  const shown=groups(S.y).filter(g=>S.team?g.n===S.team:S.prog==='all'||g.prog===S.prog);
  list.innerHTML=shown.map(teamBlock).join('');
  note.innerHTML=!shown.length?esc(Z(`No roster listed for this program in ${seasonName(S.y)}.`,`${seasonName(S.y)} 赛季暂无该项目的队员名单。`))
    :S.team?`${esc(Z(`Showing ${S.team}, ${seasonName(S.y)}.`,`当前显示 ${S.team}，${seasonName(S.y)} 赛季。`))} <button type="button" data-all>${Z('Show all teams','查看所有战队')}</button>`:'';
}
if(list&&MEMBERS.length){
  const search=document.getElementById('rpSearch');
  search.addEventListener('input',()=>{S.q=search.value;S.team='';page()});
  const ddBtn=document.getElementById('rpSeasonBtn'),dd=document.getElementById('rpSeasons');
  const ddSet=open=>{dd.hidden=!open;ddBtn.setAttribute('aria-expanded',open);if(open)(dd.querySelector('[aria-pressed="true"]')||dd.querySelector('button')).focus()};
  ddBtn.addEventListener('click',e=>{e.stopPropagation();ddSet(dd.hidden)});
  document.addEventListener('click',e=>{if(!dd.hidden&&!e.target.closest('.rp-dd'))ddSet(false)});
  dd.parentNode.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dd.hidden){ddSet(false);ddBtn.focus()}
    else if(!dd.hidden&&/Arrow(Up|Down|Left|Right)/.test(e.key)){const bs=[...dd.querySelectorAll('button')],i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();
      const step={ArrowUp:-2,ArrowDown:2,ArrowLeft:-1,ArrowRight:1}[e.key];bs[Math.max(0,Math.min(bs.length-1,i+step))].focus()}});
  document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.member)open(b.dataset.member,b);
    else if(b.dataset.year){S.y=+b.dataset.year;S.team='';S.q=search.value='';history.replaceState(null,'',location.pathname+location.search+'#'+seasonName(S.y).replace('–','-'));page();ddSet(false);ddBtn.focus()}
    else if(b.dataset.prog){S.prog=b.dataset.prog;S.team='';page();document.querySelector(`[data-prog="${S.prog}"]`).focus({preventScroll:true})}
    else if(b.hasAttribute('data-all')){S.team='';history.replaceState(null,'',location.pathname+location.search+'#'+seasonName(S.y).replace('–','-'));page()}});
  addEventListener('hashchange',()=>{S.q=search.value='';readHash();page()});
  readHash();page();
  const who=new URLSearchParams(location.search).get('member');if(who)open(who,null);
}
window.C2C_ROSTER={decorate,section,link,page};
decorate();
})();
