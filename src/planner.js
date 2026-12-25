'use strict';
const $=q=>document.querySelector(q), main=$('main'),modal=$('dialog'), root=document.documentElement;
const esc=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join(''),pad=n=>String(n).padStart(2,'0'),clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const icons={paw:'M8 13Q12 7 16 13C23 22 17 22 12 20C7 22 1 22 8 13ZM3 8a1.5 2 0 1 0 .1 0M9 3a1.5 2 0 1 0 .1 0M15 3a1.5 2 0 1 0 .1 0M21 8a1.5 2 0 1 0 .1 0',pause:'M8 5V19M16 5V19',play:'M7 4L20 12L7 20Z',tiles:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',Today:'M3 15h18M6 18h12M8 12a4 4 0 0 1 8 0M12 3v2M4 6l2 2m14-2-2 2M2 11h2m16 0h2',
'My week':'M4 6Q4 4 6 4H18Q20 4 20 6V18Q20 20 18 20H6Q4 20 4 18ZM4 9H20M8 2v4m8-4v4',
Notes:'M12 4H6Q4 4 4 6V18Q4 20 6 20H18Q20 20 20 18V12M16 5l3 3M10 14l-1 2 3-1 9-9-3-3z',
Coaches:'M14 14H8L4 17V6Q4 4 6 4H14Q16 4 16 6V12Q16 14 14 14ZM10 15V16Q10 18 12 18H17L21 21V11Q21 9 19 9H17M8 9h.2m3.5 0h.2',
Edit:'M9 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0M9 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 9l12 10M8 15 20 5',
Goals:'M21 12a9 9 0 1 1-9-9M17 12a5 5 0 1 1-5-5M12 12l8-8m-3 3V3l3-2v3h3l-2 3z',
Me:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0M6 18q6-8 12 0',
plus:'M5 12h14M12 5v14',x:'M6 6l12 12M18 6 6 18',ok:'M5 12l5 5L20 7',moon:'M20 15a9 9 0 1 1-11-11 9 9 0 0 0 11 11Z',
spark:'M10 3Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 3ZM19 2v6m-3-3h6',up:'M5 12l7-7 7 7M12 5v14',right:'M9 5l7 7-7 7',left:'M15 5l-7 7 7 7',
undo:'M4 10a8 8 0 1 1 1 7M4 4v6h6',trend:'M2 18l7-7 4 4 8-9m-6 0h6v6',shift:'M4 7h15l-4-4M20 17H5l4 4',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v3M1 12h3m16 0h3M12 20v3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11a7 7 0 0 0 14 0M12 18v4',clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',palette:'M21 12q0 3-4 3h-2q-2 0-1 3 1 3-3 3A9 9 0 1 1 21 12ZM7 11h.2M10 7h.2M15 8h.2M17 11h.2',
minus:'M4 12h16',down:'M5 9l7 7 7-7',bolt:'M14 2 5 14h6l-1 8 9-12h-6Z',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v6M12 7v.3'};
function icon(k,w='1.13em'){return '<svg aria-hidden="true" width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'}
function btn(action,html,cls='pill',label=''){return '<button type="button" data-a="'+esc(action)+'" class="'+cls+'" '+(label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':'')+'>'+html+'</button>'}
const circ=(a,i,t,c='circle')=>btn(a,icon(i,'1.27em'),c,t),tick=(a,on,t)=>btn(a,on?icon('ok','.97em'):'','check '+(on?'on':''),t);
let serial=0;
function art(kind,size='1.8rem',color){
 const id='art'+serial++,g='url(#'+id+')',body={
 face:'<circle cx="20" cy="20" r="18"/><g stroke="#534269" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M14 18v3m12-3v3M17 26q3 3 6 0"/></g><ellipse cx="13" cy="9" rx="6" ry="3" fill="white" opacity=".65"/>',
 medal:'<circle cx="20" cy="20" r="18" fill="#ffffff14"/><circle cx="20" cy="20" r="15" opacity=".55"/><circle cx="20" cy="20" r="11" fill="#ef86a692"/><path d="M20 12Q21 19 28 20Q21 21 20 28Q19 21 12 20Q19 19 20 12Z" fill="#fff6d7"/>',
 brand:'<g transform="translate(0 1)"><rect x="13" y="0" width="16" height="41" rx="8" transform="rotate(35 21 20)"/><rect x="9" y="1" width="15" height="29" rx="7.5" transform="rotate(-35 16 16)"/></g>',
 sleep:'<path d="M22 2A18 18 0 1 0 39 25Q16 29 22 2Z"/>',
 food:'<path d="M20 2C18 9 6 18 6 26a14 14 0 1 0 28 0C34 18 23 9 20 2Z"/><path d="M11 25q-1 7 6 9" stroke-width="2.5" fill="none"/>',
 move:'<rect x="2" y="17" width="36" height="6" rx="3"/>'+[1,7,27,33].map((x,i)=>'<rect x="'+x+'" y="'+(i==0||i==3?12:8)+'" width="6" height="'+(i==0||i==3?16:24)+'" rx="3"/>').join(''),
 pill:'<g transform="rotate(43 20 20)"><rect x="11" y="1" width="18" height="38" rx="9"/><rect x="11" y="1" width="18" height="21" rx="9" fill="#fff4"/><path d="M11 20h18M16 7v9" stroke-width="2"/></g>',
 book:'<path d="M2 8Q11 4 20 10Q29 4 38 8V34Q29 30 20 36Q11 30 2 34ZM20 10v26"/>',
 heart:'<path d="M20 35Q-7 16 7 7Q15 2 20 12Q25 2 33 7Q47 16 20 35Z"/>',
 breathe:seq(6,i=>'<ellipse cx="20" cy="12" rx="8" ry="10" opacity=".78" transform="rotate('+i*60+' 20 20)"/>'),
 habit:'<path d="M20 14Q5 8 6 23Q9 40 20 36Q31 40 34 23Q35 8 20 14ZM20 11Q19 3 30 2Q29 11 20 11Z"/>',
 steps:'<path d="M2 11Q10 17 14 9L22 17Q26 22 34 22Q40 22 38 31H3Q0 28 2 11ZM3 27H38M15 17l4-3M19 20l4-3"/>',
 notes:'<rect x="5" y="5" width="30" height="31" rx="6"/><path d="M12 13h16M12 20h16M12 27h9" stroke-width="2"/>',
 star:'<path d="M20 1Q22 18 39 20Q22 22 20 39Q18 22 1 20Q18 18 20 1Z"/>'
 }[kind]||'<circle cx="20" cy="20" r="17"/>';
 const c=color||({brand:'#ff8bb1',food:'#72b8ff',sleep:'#929cff',move:'#ffa15d',habit:'#67cda9',book:'#ffb654',steps:'#9f95fa',breathe:'#a997fe',pill:'#f074ad'}[kind]||'#ff81b3');
 return '<svg class="glyph" width="'+size+'" height="'+size+'" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="'+id+'" x2=".75" y2="1"><stop stop-color="#fff"/><stop offset=".36" stop-color="'+c+'"/><stop offset=".68" stop-color="#ffefff"/><stop offset="1" stop-color="'+c+'"/></linearGradient></defs><g fill="'+g+'" stroke="#ffffffbc" stroke-width="1.2" stroke-linejoin="round">'+body+'</g></svg>'
}
const numerals=[[14,17,17,17,17,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[30,1,1,14,1,1,30],[2,6,10,18,31,2,2],[31,16,16,30,1,1,30],[14,16,16,30,17,17,14],[31,1,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,1,14]];
function digits(v,c='var(--gold)'){return '<span role="img" aria-label="'+esc(v)+'" class="digits" style="color:'+c+'">'+[...String(v)].map(a=>{
 let w=a==':'||a=='.'?1:5;
 return '<svg width="'+w/7+'em" height="1em" viewBox="0 0 '+w*10+' 70">'+seq(7,j=>{let bits=numerals[a]?.[j];return seq(w,k=>(w===1?(a==':'?j===2||j===5:j===6):(bits&(16>>k)))?'<circle cx="'+(k*10+5)+'" cy="'+(j*10+5)+'" r="4.35" fill="currentColor"/>':'')})+'</svg>'}).join('')+'</span>'}
const palettes={
 Yanny:['#100919','#36213e','#958098','#e994a8','#e7e3ff','#9357ff','#401f4a80','#ffcc83','#ffb5d3'],
 Day:['#f1e8ef','#e6d7ea','#fff4ed','#edbacc','#fff','#f8a5d4','#fff7','#ec9ca7','#bd4979'],
 Sky:['#ecedfb','#a5c7ff','#deecff','#eeeaff','#fff','#8ccfff','#fff8','#a7daff','#405c9e'],
 Glow:['#070a1a','#081a42','#183d72','#4941a4','#677fd5','#1548a7','#071746a6','#fff7ad','#8bbafe'],
 Berry:['#2c0213','#8e0638','#dc4281','#ff4f86','#ff9ded','#ff4b99','#bf18518c','#fffcef','#ffd6ec']
};
const themeDefault={theme:'Yanny',blur:26,brightness:96,dimming:11,glass:37};
const key='yanny.desktop.v1',uid=()=>Math.random().toString(36).slice(2,11);
function iso(d=new Date()){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
const dt=d=>new Date(d+'T12:00:00'),shift=(d,n)=>{let t=dt(d);t.setDate(t.getDate()+n);return iso(t)},monday=d=>shift(d,-((dt(d).getDay()+6)%7)),fmt=(d,opts={weekday:'long',month:'long',day:'numeric'})=>dt(d).toLocaleDateString('en-US',opts);
const cats=['Personal','Work','Family','Sport','Goals'],tints=['#ffb8dc','#a4c7ff','#ffd891','#99ebdd','#caacff'];
const library={Sleep:['In bed by 11','Phone away 30 min before bed','No caffeine after 2 pm','Same wake-up time'], 'Food & water':['Veggies with lunch','2 litres of water','Protein with every meal','Breakfast before work'],'Move my body':['Stretch 10 min','Pilates or strength 3× a week','8,000 steps','Walk after lunch'],'Calm mind':['Journal 5 min','One day off social media a week','No scrolling at night'],'People I love':['Call someone I love','Quality time','Send a thoughtful message'],'Content & blog':['Film a reel','Post','Write down three ideas']};
const lib=Object.entries(library).flatMap(([group,items])=>items.map(name=>({name,group})));
const widgets=['My mind today','Sleep','Food & water','Move my body','Days without','Habit of the week','Supplements','Content & blog','Breathe','People I love','Steps','How do you feel?','Reading','Calm mind','Quick tasks','My habits'];
const coaches=['Sleep','Food','Fitness','Content','Calm','People','Study','Work','Goals','Home','Reading','Planning'];
const coachTips=['Put your phone away 30 minutes before bed','Add vegetables to lunch','Stretch for 10 minutes','Outline a new post','Take a one-minute breathing break','Call someone you miss','Review notes for 15 minutes','Block 25 minutes for focused work','Choose one small step for your top goal','Tidy one surface','Read five pages','Pick three priorities for tomorrow'];
const times=['22:00','12:15','17:30','14:00','16:00','19:00','10:00','09:00','08:30','18:30','21:00','20:30'];
function fresh(){
 return {version:1,look:{...themeDefault},hidden:[],order:[...widgets],days:{},habits:[],goals:[],notes:[],supps:[],avoid:[],waterGoal:6,readGoal:20,stepGoal:8000,weekly:'Gym',sample:false}
}
let S;try{S=JSON.parse(localStorage.getItem(key))}catch{}if(!S)S=fresh();
let currentDate=iso();
let page='Popi',day=iso(),calendar=day,month=false,folder='All',goalTab='Goals',toastTimer,breathEnd=0,modalHandler=null,undoState;
const daily=(d=day)=>{let r=S.days[d]??={};for(const k of ['tasks','checks','water','supp'])r[k]??=[];return r};
const sum=a=>a.reduce((n,x)=>n+x,0),pct=(v,n)=>n?clamp(Math.round(v/n*100),0,100):0,liters=n=>+(n/4).toFixed(2);
function toast(msg,undo=false){let t=$('.toast');t.innerHTML=esc(msg)+(undo?' &nbsp; '+btn('undo', 'Undo','link'):'');t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,4200)}
function save(){
 try{localStorage.setItem(key,JSON.stringify(S));$('#storage').hidden=true}
 catch{$('#storage').hidden=false}
}
function remember(){if(undoState) $('.toast').hidden=true;undoState=JSON.stringify(S)}
function refresh(msg){render();if(msg)toast(msg,true);save()}
function theme(){
 let l=S.look,p=palettes[l.theme];$('#silk').dataset.finish=l.finish||'Mirror';['base','low','steel','rose','flare','violet','nav','glow','accent'].forEach((k,i)=>root.style.setProperty('--'+k,p[i]));
 if(l.accent)root.style.setProperty('--accent',l.accent);
 document.body.className=['Sky','Day'].includes(l.theme)?'light':l.theme==='Berry'?'berry':'';
 for(let [k,v] of Object.entries({blur:l.blur+'px',light:l.brightness+'%',dim:1-l.dimming/100,glass:l.glass/100}))root.style.setProperty('--'+k,v);
 $('#photo').style.backgroundImage=l.photo?'url("'+l.photo+'")':'none'
}
window.addEventListener('pointermove',e=>{if(page==='Popi')return;let p=e.target.closest?.('.pane');if(p){let b=p.getBoundingClientRect();p.style.setProperty('--px',e.clientX-b.x+'px');p.style.setProperty('--py',e.clientY-b.y+'px')}if(!matchMedia('(prefers-reduced-motion:reduce)').matches){root.style.setProperty('--x',(e.clientX/innerWidth-.5)*35+'px');root.style.setProperty('--y',(e.clientY/innerHeight-.5)*26+'px')}});
$('#floater').innerHTML=circ('look','palette','Look','circle switcher');
window.addEventListener('scroll',()=>$('#floater').hidden=scrollY<104,{passive:true});
function nav(){
 return '<div class="brand">'+popiBrand()+'</div>'+
  btn('pop:home','<i>'+icon('paw')+'</i>ADHD mode','nav '+(page==='Popi'?'active':''))+
  ['Today','My week','Notes','Coaches','Edit','Goals','Me'].map(k=>
   btn('page:'+k,'<i>'+icon(k,'1.18rem')+'</i>'+(k==='Today'?'Widgets':k),'nav '+(page===k?'active':''))).join('')
}
function header(t,sub='',a=''){return '<header class="head"><div class="title">'+(sub?'<small>'+esc(sub)+'</small>':'')+'<h1>'+esc(t)+'</h1></div>'+a+'<div class="row">'+circ('look','palette','Look')+circ('mode',document.body.classList.contains('light')?'sun':'moon','Toggle light and dark')+'</div></header>'}
function pane(content,cls=''){return '<section class="pane '+cls+'">'+content+'</section>'}
function stats(d=day){let r=daily(d);return [[r.tasks.filter(t=>t.done).length,r.tasks.length,'Day plan','done','#ff9bc7'],[sum(r.water),S.waterGoal,'Water','glasses','#82daff'],[r.checks.filter(x=>S.habits.includes(x)).length,S.habits.length,'Habits','done','#b4ffea']]}
function rings(){
 let data=stats(),dots=data.map(([v,n,,,color],i)=>seq(30,j=>{let a=j/15*Math.PI,r=71-i*16,x=82+Math.sin(a)*r,y=82-Math.cos(a)*r,on=j<Math.round(pct(v,n)*.3);return '<circle cx="'+x+'" cy="'+y+'" r="'+(6-i*.95)+'" fill="'+(on?color:'var(--fog)')+'" stroke="'+(on?color:'var(--line)')+'" style="'+(on?'filter:drop-shadow(0 0 3px '+color+'88)':'')+'"/><circle cx="'+x+'" cy="'+y+'" r="'+(6-i*.95)+'" fill="url(#bead)" opacity="'+(on?1:.36)+'"/>'})).join('');
 return pane('<div class="between"><span class="cap">Day rings</span>'+circ('stats','info','Day ring details','round')+'</div><div class="rings"><svg viewBox="0 0 164 164"><defs><radialGradient id="bead" cx=".32" cy=".25" r=".75"><stop stop-color="#fff"/><stop offset=".46" stop-color="#fff2"/><stop offset=".96" stop-color="#0002"/></radialGradient></defs>'+dots+'</svg><div class="ringdata">'+data.map(([v,n,k,u,c],i)=>btn('ring:'+i,'<i class="ball" style="--c:'+c+'"></i><div class="grow">'+k+'<br><span class="tiny">'+v+' of '+n+' '+u+'</span></div><small>'+pct(v,n)+'%</small>','row full')).join('')+'</div></div>','col grow')
}
function agenda(){
 let r=daily(),list=r.tasks.filter(t=>t.time).sort((a,b)=>a.time.localeCompare(b.time)),next=list.find(t=>!t.done);
 return pane('<div class="between"><h2>Your day</h2><div class="row">'+circ('task','plus','Add a task','round')+btn('shift',icon('shift')+' Shift','mini')+'</div></div>'+['Morning','Afternoon','Evening'].map((p,i)=>{
 let group=list.filter(t=>+(t.time<'12:00'?0:t.time<'18:00'?1:2)===i);
 return group.length?'<div class="period">'+p+'</div>'+group.map(t=>'<div class="task '+(t===next?'next':'')+'"><span class="time">'+t.time+'</span><i class="pin" style="--dot:'+tints[t.cat]+'"></i>'+btn('task:'+t.id,esc(t.name),'ell grow '+(t.done?'done':''))+(t===next?btn('task:'+t.id,'Next','mini primary'):'')+tick('complete:'+t.id,t.done,'Toggle '+t.name)+'</div>').join(''):''
 }).join('')+(!list.length?'<div class="center sp col">'+art('star','3rem')+'<h3>A clear day</h3>'+btn('task','Add your first plan')+'</div>':'')+(!next&&list.length?'<div class="small sp">All done for the day</div>':''),'agenda')
}
function mind(){
 let r=daily(),v=r.energy??0,f=r.focus??0,h=r.fatigue??0;
 const pixels='<div class="pixels">'+seq(75,i=>{let n=(i%15)*5+(4-Math.floor(i/15)),on=n<Math.round(.75*v),col=['#ffe2f2','#ffbedb','#ffa4ca','#fff5ff','#ef8fbf'][(i*13+Math.floor(i/5)*3+i*i)%5];return '<i style="--c:'+(on?col:'var(--fog)')+'"></i>'})+'</div>';
 const wave=[0,1,2].map(i=>{let pts=Array.from({length:9},(_,j)=>[j*37,36+(h?Math.sin(j*1.7+i*4)*(4+i*1.25+h*.095):0)]);return '<g opacity="'+(1-i*.31)+'"><polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" stroke="currentColor" fill="none" stroke-width="1.5"/>'+pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="2.55" fill="currentColor"/>').join('')+'</g>'}).join('');
 return pane('<div class="between"><h2>My mind today</h2>'+circ('mind','Notes','Update check-in','round')+'</div><div class="grid">'+[['Energy','sleep · mood · check-in',v,pixels],['Focus','focus blocks done',f,'<div class="meter" style="--w:'+f+'%"></div>'],['Fatigue','stress · sleep · plan',h,'<svg width="100%" height="100%" viewBox="0 0 296 72">'+wave+'</svg>']].map(([k,s,n,chart])=>btn('mind','<h3>'+k+'</h3><small>'+s+'</small><div class="chart">'+chart+'</div><div class="metric">'+n+'<sup>%</sup></div>','full')).join('')+'</div><div class="tiny">From your daily check-in. '+(r.energy==null?'Tap to check in.':'For reflection only.')+'</div>','mind')
}
function progress(){
 let streak=0,done=d=>S.days[d]?.tasks?.some(t=>t.done)||S.days[d]?.checks?.length;
 for(let d=day;done(d);d=shift(d,-1))streak++;
 let week=Array.from({length:7},(_,i)=>S.days[shift(monday(day),i)]?.tasks||[]).flat();
 return '<div class="duo">'+btn('stats','<b>Streak</b><span>'+streak+'</span> <small>d</small>','ribbon')+btn('page:My week','<b>This week</b><span>'+pct(week.filter(t=>t.done).length,week.length)+'</span> <small>% done</small>','ribbon')+'</div>'
}
// Earlier tasks remain opt-in through Widgets → My tasks.
function earlierTasks(){
 const list=Object.keys(S.days).filter(d=>d<day).sort().reverse().map(d=>
  (S.days[d].tasks||[]).filter(t=>!t.done).map(t=>'<div class="pop-item"><div class="grow">'+esc(t.name)+'<br><small>'+esc(d)+'</small></div>'+btn('bring:'+t.id+':'+d,'Move to today','pill')+'</div>').join('')).join('');
 openBox('Earlier tasks','<p class="small">Move one task to today without its old time.</p>'+list)
}
function bringTask(id,d){
 const from=daily(d),r=daily(),t=from.tasks.find(x=>x.id===id);
 if(!t||t.done)return;
 remember();
 if(from.chosen===id)clearFocus(from);
 from.tasks=from.tasks.filter(x=>x!==t);t.time='';r.tasks.push(t);
 S.bakeryPage=PopiStory.intro.length;PopiStory.select(r,t);reply=null;modal.close();refresh('Moved to today')
}
function dashboard(){
 let quick='<form id="quick" class="quick right">'+icon('spark','1.4rem')+'<input aria-label="Quick entry" placeholder="Tell me what you did or plan…">'+circ('mic','mic','Voice entry','round')+'<button aria-label="Add entry" class="circle primary">'+icon('up','1.32em')+'</button></form>';
 let visible=S.order.filter(k=>!S.hidden.includes(k));
 return header(day===iso()?'Today':fmt(day,{weekday:'long'}),fmt(day),quick)+'<div class="stack"><div class="top">'+agenda()+'<div class="stack">'+pane('<div class="between mb"><h3>Quick log</h3>'+circ('help','info','Quick entry examples','round')+'</div><div class="row wrap">'+['drank 2 glasses of water','took my vitamins','went for a walk'].map((a,i)=>btn('log:'+i,a,'mini')).join('')+'</div>')+rings()+'</div></div>'+progress()+(visible.includes(widgets[0])?mind():'')+'<div class="grid">'+visible.filter(k=>k!==widgets[0]).map(widget).join('')+'</div><div class="row center">'+btn('page:Edit',icon('Edit')+' Edit widgets')+(S.sample?btn('clean','Start fresh','link'):'')+'</div></div>'
}
function habits(group){
 let r=daily(),items=S.habits.filter(n=>(lib.find(x=>x.name===n)?.group||'My habits')===group),rows=on=>items.filter(n=>r.checks.includes(n)===on).map(n=>btn('habit:'+S.habits.indexOf(n),'<span class="check '+(on?'on':'')+'">'+(on?icon('ok'):'')+'</span><span class="'+(on?'done':'')+'">'+esc(n)+'</span>','cell')).join(''),done=rows(true);
 return '<div class="sp">'+rows(false)+(done?'<details class="small"><summary class="cell">› &nbsp; Done ('+items.filter(n=>r.checks.includes(n)).length+')</summary>'+done+'</details>':'')+(!items.length?btn('library',icon('plus')+' Add a habit','mini'):'')+'</div>'
}
const minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3)),asTime=m=>pad(Math.floor((m+1440)%1440/60))+':'+pad((m+1440)%60);
function dial(){
 let r=daily(),dur=r.wake?(minutes(r.wake)-minutes(r.bed)+1440)%1440:0,level=clamp(dur/600,0,1);
 let path=seq(61,i=>'<path d="M0 -104v'+(i%5===0?15:12)+'" transform="translate(128,122) rotate('+(i*3-90)+')" stroke="'+(i<level*60?'#f6eaff':'currentColor')+'" opacity="'+(i<level*60?.92:.36)+'" stroke-width="'+(i%5?1.55:2.1)+'"/>');
 return '<div class="dial" role="slider" aria-label="Hours of sleep" aria-valuemin="0" aria-valuemax="24" aria-valuenow="'+dur/60+'" tabindex="0"><svg width="100%" viewBox="0 0 256 126"><defs><linearGradient id="beam"><stop stop-color="#776aff" stop-opacity="0"/><stop offset="1" stop-color="#cbb9ff" stop-opacity=".95"/></linearGradient></defs><g transform="translate(128,122) rotate('+(180*level-90)+')"><path d="M0 0L-76 -76A107 107 0 0 1 0 -107Z" fill="url(#beam)" opacity="'+(dur?.85:0)+'"/><circle cy="-99" r="7" fill="#ffffff42" stroke="white"/></g>'+path+['Poor','Fair','Good','Great'].map((a,i)=>'<text transform="translate(128,122) rotate('+(i*45-67.5)+')" y="-111" font-size="9.2" text-anchor="middle" fill="currentColor">'+a+'</text>').join('')+'</svg><div class="sleepnum">'+digits(Math.floor(dur/60)+':'+pad(dur%60))+' <small>h</small></div></div><div class="between small"><span>'+(dur?r.bed+' to '+r.wake+' · '+(dur>=420?'great':dur>=300?'fair':'poor'):'Log your sleep')+'</span>'+btn('sleep','Exact times','link')+'</div>'
}
function water(){
 let n=sum(daily().water),g=S.waterGoal,y=149-125*clamp(n/g,0,1);
 return '<div class="water">'+btn('water:1','<svg width="100%" viewBox="0 0 96 166"><defs><linearGradient id="cup"><stop stop-color="#fff9"/><stop offset=".15" stop-color="#a99ded99"/><stop offset=".47" stop-color="#fff1"/><stop offset=".86" stop-color="#dbd5ff66"/><stop offset="1" stop-color="white"/></linearGradient><linearGradient id="aqua" x2="0" y2="1"><stop stop-color="#bcf4ff"/><stop offset=".1" stop-color="#65c8ff"/><stop offset=".92" stop-color="#436dfa"/><stop offset="1" stop-color="#aaccff"/></linearGradient><clipPath id="mask"><path d="M4 12L14 149Q48 163 82 149L92 12Z"/></clipPath></defs><path d="M3 11L13 153Q46 169 83 153L93 11" fill="url(#cup)" stroke="#efeaff" stroke-width="2"/><g clip-path="url(#mask)">'+(n?'<path d="M0 '+y+'q16 -5 35 0t35 0t35 0V170H0Z" fill="url(#aqua)" stroke="#ccfaff" stroke-width="2"/><ellipse cx="47" cy="'+y+'" rx="42" ry="4.5" fill="#bcdeff8a"/>'+seq(8,i=>'<circle cx="'+(18+(i*29)%58)+'" cy="'+(y+6+(i*31)%96)+'" r="'+(.65+i%3*.4)+'" fill="#ffffff9a"/>'):'')+'<path d="M8 13L19 151M86 12L78 151" stroke="#fff6" stroke-width="4"/></g><ellipse cx="48" cy="11" rx="45" ry="8" stroke="#f7f2ff" stroke-width="2.4" fill="#ffffff30"/><path d="M16 150Q45 161 80 150" stroke="#ffffffa3" fill="none" stroke-width="4"/></svg>','','Add a glass')+'<div class="grow"><div><span style="font-size:2.2rem">'+digits(n,'var(--water)')+'</span> of '+g+' glasses</div><small>'+liters(n)+' of '+liters(g)+' L</small><div class="seg">'+seq(g,i=>'<i class="'+(i<n?'filled':'')+'"></i>')+'</div>'+btn('watergoal','Goal: '+g+' glasses · '+liters(g)+' L','link')+'<div class="row wrap" style="gap:.4rem;margin-top:.58rem">'+btn('water:1','+ glass')+btn('water:2','+ bottle &nbsp;0.5 L')+btn('water:0',icon('undo')+' Undo')+'</div></div></div>'
}
function weather(j){
 const id='w'+serial++,sun='<circle cx="'+(j===3?25:20)+'" cy="'+(j===3?15:20)+'" r="13" fill="url(#sun'+id+')" stroke="#fffadb"/>',cloud='<path d="M10 30a7 7 0 0 1-2-14 10 10 0 0 1 18-2 8 8 0 1 1 4 16Z" fill="url(#'+id+')" stroke="#fff9"/>';
 return '<svg width="2.25rem" height="2.25rem" class="glyph" viewBox="0 0 40 40"><defs><radialGradient id="sun'+id+'" cx=".3" cy=".25" r=".85"><stop stop-color="white"/><stop offset=".6" stop-color="#ffed9e"/><stop offset="1" stop-color="#ffaa68"/></radialGradient><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="'+['#7767ed','#559dea','#bcafdb','#a4c6ef','#ffd564'][j]+'"/></linearGradient></defs>'+(j>=3?sun:'')+(j<4?cloud:'')+(j===0?'<path d="M19 24h7l-5 6h4l-10 10 3-8h-4Z" fill="#fff2a2"/>':j===1?'<path d="M13 31l-2 5m9-5-2 6m9-6-2 5" stroke="#8fd9ff" stroke-width="2.5" stroke-linecap="round"/>':'')+'</svg>'
}
function widget(k){
 let r=daily(),i=widgets.indexOf(k);
 let box=(glyph,content,action='',name=k)=>pane('<div class="between"><h3>'+art(glyph)+esc(name)+'</h3>'+action+'</div>'+content,'widget w'+i);
 const badge=j=>btn('coach:'+j,art('face','1.3rem',['#9bb6ff','#caed7b','#ffba86'][j])+coaches[j]+' coach','pill coach');
 const status=goal=>goal?'<div class="small mb sp">'+goal+'</div>':'';
 switch(i){
 case 1:return box('sleep',status('Goal: 7 to 9 hours')+dial()+habits(k),badge(0));
 case 2:return box('food',status('')+water()+habits(k),badge(1));
 case 3:return box('move',status('Goal: 3 workouts a week')+'<div class="sp mb" style="font-size:1.4rem;color:var(--gold)">'+btn('weekly',esc(S.weekly),'')+'</div><div class="slide"><small>'+(r.weekly?'Completed':'Slide to complete')+'</small><input aria-label="Slide to complete workout" type="range" min="0" max="100" value="'+(r.weekly?100:0)+'" id="move"></div>'+habits(k)+'<div class="row sp">'+btn('workout',icon('bolt')+' Quick workout','link')+'</div>',badge(2));
 case 4:{
 let n=S.avoid[0],days=n?Math.max(0,1+Math.round((dt(day)-dt(n.start))/86400000)):0;
 return box('star',n?'<div class="between sp"><div style="font-size:2.5rem">'+digits(days)+'</div>'+art('medal','4.2rem')+'</div><b>days '+esc(n.name.toLowerCase())+'</b><div class="small">Next medal at '+([3,7,14,30,90,365].find(v=>v>days)||days+1)+' days</div><div class="seg">'+seq(6,j=>'<i class="'+(days>=[1,3,7,14,30,90][j]?'filled':'')+'"></i>')+'</div><div class="between tiny mb">1d<span>3d</span><span>7d</span><span>14d</span><span>30d</span>90d</div>'+S.avoid.map((x,j)=>btn('avoid:'+j,esc(x.name)+icon('right'),'cell between')).join(''):'<div class="sp">Start counting from any day.</div>',circ('avoid','plus','Add a streak','round'),n?.name||k)}
 case 5:{let dates=Array.from({length:7},(_,j)=>shift(monday(day),j)),v=dates.filter(d=>S.days[d]?.weekly).length;
 return box('habit',btn('weekly',esc(S.weekly)+' '+icon('down'),'sp')+'<div class="sp"><span style="font-size:2rem">'+digits(v,'var(--water)')+'</span> / 7 days this week</div><div class="days" style="margin:2.5rem 0 1rem">'+dates.map((d,j)=>btn('weekcheck:'+d,'<span class="circle '+(S.days[d]?.weekly?'primary':'')+'" style="width:100%;height:auto;aspect-ratio:1;'+(d===iso()?'border:2px solid var(--gold)':'')+'">'+(S.days[d]?.weekly?icon('ok'):'')+'</span><small>'+'MTWTFSS'[j]+'</small>','center')).join('')+'</div><small>Tap a day to fill it</small>')}
 case 6:return box('pill','<div class="pillset sp">'+S.supps.map((x,j)=>'<div class="drug">'+btn('supp:'+j,art('pill','3.5rem',['#ff965d','#b098fa','#55c9ef'][j%3])+'<span class="mini">'+(r.supp.includes(j)?'Done ✓':x.time)+'</span>','center full')+btn('pill:'+j,esc(x.name),'center')+'</div>').join('')+'</div><small>Tap a capsule to log it. Select its name to edit.</small>',circ('pill','plus','Add supplement','round'));
 case 7:case 9:case 13:return box(i===7?'notes':i===9?'heart':'breathe',status('')+habits(k),badge(i===7?3:i===9?5:4));
 case 8:return box('breathe','<div class="center">'+btn('breathe','Tap','orb')+'<div class="small" id="btime">1 minute · in 4, out 4</div></div>');
 case 10:{let p=pct(r.steps||0,S.stepGoal);return box('steps','<div class="row sp"><div style="width:48%;position:relative"><svg class="steps" style="touch-action:none;cursor:crosshair" width="100%" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="var(--fog)" stroke-width="11"/><circle cx="60" cy="60" r="50" fill="none" stroke="var(--accent)" stroke-width="11" stroke-linecap="round" pathLength="100" stroke-dasharray="'+p+' 100" transform="rotate(-90 60 60)"/></svg><div class="center" style="position:absolute;inset:36% 0 auto;pointer-events:none"><h2>'+(r.steps||0).toLocaleString()+'</h2><small>/ '+S.stepGoal.toLocaleString()+'</small></div></div><div class="col">'+btn('steps:1000','+ 1,000')+btn('steps:0',icon('undo')+' Reset')+btn('stepgoal','Edit steps','link')+'</div></div><div class="small sp">Drag the ring or tap +1,000</div>')}
 case 11:return box('breathe','<div class="between sp">'+[0,1,2,3,4].map((x,j)=>btn('mood:'+j,weather(j),j===r.mood?'circle primary':'circle',['Stormy','Rainy','Cloudy','Bright','Sunny'][j])).join('')+'</div><h2 class="sp">'+(['Stormy','Rainy','Cloudy','Bright','Sunny'][r.mood]||'Check in')+'</h2><p class="small mb">'+(r.mood<2?'Choose what feels manageable today.':'Choose the weather that fits today.')+'</p>'+(r.mood<2?btn('lighter','Make today lighter'):btn('mind','Check in')));
 case 12:return box('book','<div class="between" style="margin:2.2rem 0">'+circ('read:-1','minus','One less page')+'<div class="center"><div style="font-size:2.4rem">'+digits(r.reading||0,'var(--water)')+'</div>pages today</div>'+circ('read:1','plus','One more page','circle primary')+'</div><div style="height:6px;background:var(--line);border-radius:6px"><div style="height:100%;background:var(--accent);width:'+pct(r.reading||0,S.readGoal)+'%;border-radius:6px"></div></div>'+btn('readgoal','Goal '+S.readGoal+' pages · hold + to speed up','small sp'));
 case 14:return box('notes','<div class="sp">'+r.tasks.filter(x=>!x.time).map(t=>'<div class="cell">'+tick('complete:'+t.id,t.done,'Toggle task')+btn('task:'+t.id,esc(t.name),t.done?'done':'')+'</div>').join('')+'</div>'+(!r.tasks.some(t=>!t.time)?'<div class="center sp">All clear</div>':''),circ('any','plus','New quick task','round'));
 case 15:return box('star',habits(k),circ('custom','plus','Create habit','round'));
 }
}
// Keep unfinished input in this tab only, scoped to the displayed day.
const drafts=new Map(),entryForms=['quick','literal'];
let renderedDay;
function render(){
 for(const id of entryForms){
  const input=$('#'+id+' input'),k=renderedDay+id;
  if(input){if(input.value)drafts.set(k,input.value);else drafts.delete(k)}
 }
 renderedDay=day;
 serial=0;theme();document.body.classList.toggle('popi',page==='Popi');$('aside').innerHTML=nav();
 const previous=$('.window-seat .exposure:not(.outgoing)');
 main.innerHTML=({'Popi':popiHome,'Today':dashboard,'My week':()=>planner(),'Notes':()=>notes(),'Edit':()=>edit(),'Coaches':()=>coachPage(),'Goals':()=>goals(),'Me':()=>me()})[page]();
 if(page==='Popi')dissolve(previous);
 for(const id of entryForms){const input=$('#'+id+' input');if(input)input.value=drafts.get(day+id)||''}
 updateBreath();
}
function updateBreath(){let b=$('.orb');if(!b)return;let n=Math.ceil((breathEnd-Date.now())/1000);b.classList.toggle('breathing',n>0);b.textContent=n>0?(60-n)%8<4?'Inhale':'Exhale':'Tap';$('#btime').textContent=n>0?n+' seconds · tap to stop':breathEnd?'One minute complete':'1 minute · in 4, out 4'}
setInterval(updateBreath,500);
setInterval(updatePose,3000);
setInterval(()=>{if(currentDate!==iso()&&!modal.open){if(day===currentDate){day=iso();if(page==='Today'||page==='Popi'){reply=null;render()}}currentDate=iso()}},30000);
function planner(){
 let first=calendar.slice(0,8)+'01',start=monday(month?first:calendar),count=month?Math.ceil((new Date(dt(first).getFullYear(),dt(first).getMonth()+1,0).getDate()+Math.round((dt(first)-dt(start))/86400000))/7)*7:7;
 return header('My week',fmt(calendar,{month:'long',year:'numeric'}),'<div class="row right">'+btn('calmode:week','Week',month?'tab':'tab chosen')+btn('calmode:month','Month',month?'tab chosen':'tab')+btn('new:'+calendar,'+ Event','pill primary')+'</div>')+
 '<div class="between mb"><div class="row">'+circ('date:-1','left','Previous')+btn('date:0','Today')+circ('date:1','right','Next')+'<h3>'+(month?fmt(first,{month:'long'}):fmt(start,{month:'short',day:'numeric'})+' – '+fmt(shift(start,6),{month:'short',day:'numeric'}))+'</h3></div><div class="row small">'+cats.map((x,i)=>'<i class="ball" style="--c:'+tints[i]+'"></i>'+x).join(' &nbsp; ')+'</div></div><div class="week">'+seq(7,i=>'<div class="center small">'+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]+'</div>')+seq(count,i=>{
 let d=shift(start,i),items=[...(S.days[d]?.tasks||[])].sort((a,b)=>a.time.localeCompare(b.time));
 return pane('<div class="between">'+btn('day:'+d,'<h2>'+Number(d.slice(8))+'</h2>','circle '+(d===iso()?'primary':''),'Open '+d)+circ('new:'+d,'plus','Add on '+d,'round')+'</div>'+items.map(t=>'<div class="event" style="--dot:'+tints[t.cat]+'">'+btn('task:'+t.id+':'+d,'<small>'+esc(t.time||'Anytime')+'</small><div class="'+(t.done?'done':'')+'">'+esc(t.name)+'</div>','full')+'</div>').join('')+(!month?btn('day:'+d,'Open day','link small sp'):''),'col '+(calendar===d?'current':''))
 })+'</div>'
}
const folders=['Inbox','Ideas','To-do','Shopping','Personal','Work'];
function notes(){
 let entries=S.notes.filter(x=>folder==='All'||folder==='Recent'||folder===x.cat);
 return header('Notes','',btn('note','+ New note','right pill primary'))+'<div class="tabs">'+['All','Recent',...folders].map(f=>btn('folder:'+f,f+(folders.includes(f)?' '+S.notes.filter(n=>n.cat===f).length:''),'tab '+(folder===f?'chosen':''))).join('')+'</div><div class="stack narrow">'+(folder==='Recent'?['Recent']:folders).filter(f=>folder===f||folder==='All').map(f=>{
 let set=f==='Recent'?entries.slice(0,10):entries.filter(x=>x.cat===f);if(!set.length&&folder==='All')return '';
 return pane('<div class="between mb"><b class="cap">'+f+'</b>'+circ('note::'+f,'plus','Add note','round')+'</div>'+set.map(n=>'<div class="cell">'+tick('checknote:'+n.id,n.done,'Toggle note')+btn('note:'+n.id,esc(n.name).replaceAll('\n','<br>'),'grow '+(n.done?'done':''))+'</div>').join('')+(!set.length?btn('note','Write a note','link'):''))
 }).join('')+(!entries.length&&folder==='All'?pane(btn('note','Write your first note')):'')+'</div>'
}
function edit(){
 return header('Edit','Shown in Widgets',btn('layout','Reset layout','right pill'))+'<div class="narrow stack">'+pane('<h2 class="mb">Widgets</h2>'+S.order.map((w,i)=>'<div class="cell">'+tick('hide:'+i,!S.hidden.includes(w),'Show '+w)+'<span class="grow">'+w+'</span>'+(i>1?circ('order:'+i+':-1','up','Move up','round'):'')+(i&&i<S.order.length-1?circ('order:'+i+':1','down','Move down','round'):'')+'</div>').join(''))+pane('<div class="between mb"><h2>Habits</h2>'+btn('library','Habit library')+'</div>'+S.habits.map((x,i)=>'<div class="cell between">'+esc(x)+circ('removehabit:'+i,'x','Remove habit','round')+'</div>').join('')+btn('custom','+ New habit','pill sp'))+'</div>'
}
function coachPage(){
 return header('Coaches','Local suggestions')+'<p class="small mb">Choose a short activity and add it to your plan. Suggestions are preset and work offline.</p><div class="grid">'+coaches.map((c,i)=>pane('<div class="row">'+art('face','2.8rem',tints[i%5])+'<h2>'+c+' coach</h2></div><p class="grow">'+coachTips[i]+'</p>'+btn('coach:'+i,'View suggestion'),'col')).join('')+'</div>'
}
function goals(){
 let tabs=['Goals','Habits','Modes','Wheel'];
 let body='';
 if(goalTab==='Goals'){
 body=pane('<div class="between mb"><h2>My goals</h2>'+btn('goal','+ New goal')+'</div>'+S.goals.map(g=>'<div class="cell"><div class="grow">'+btn('goal:'+g.id,'<h3>'+esc(g.name)+'</h3><small>'+esc(g.cat)+' · '+g.progress+'%</small>','full')+'<div class="seg">'+seq(20,i=>'<i class="'+(i*5<g.progress?'filled':'')+'"></i>')+'</div>'+esc(g.step)+'</div>'+btn('planGoal:'+g.id,'+ Plan step')+circ('goal:'+g.id,'Notes','Edit goal')+'</div>').join('')+(!S.goals.length?'<small>Set a goal and choose a first step for today.</small>':''))+pane('<div class="between"><h2>Daily habits</h2>'+btn('library','Habit library')+'</div>')
 }else if(goalTab==='Habits'){
 body='<div class="between"><small>Choose a habit to add it to Widgets.</small>'+btn('custom','+ New habit')+'</div>'+pane('<div class="between"><h3>Days without</h3>'+circ('avoid','plus','New streak')+'</div>'+S.avoid.map((n,i)=>btn('avoid:'+i,esc(n.name)+' · since '+esc(n.start),'cell')).join(''))+Object.entries(library).map(([c,list])=>pane('<h3 class="mb">'+c+'</h3>'+list.map(n=>'<div class="cell"><div class="grow">'+n+'<div class="tiny">'+(S.habits.includes(n)?'On Today':c)+'</div></div>'+tick('lib:'+lib.findIndex(x=>x.name===n),S.habits.includes(n),'Toggle '+n)+'</div>').join(''))).join('')
 }else if(goalTab==='Modes'){
 body=pane('<h2>Minimum day</h2><p class="small sp mb">Keep the first three open tasks and move the rest to tomorrow.</p>'+btn('lighter','Make today lighter'))+pane('<h2>Focus block</h2><p class="small mb sp">Reserve time for one thing.</p>'+btn('focus','Plan focus time'))
 }else{
 let scores=S.wheel||cats.map(()=>5);
 body=pane('<h2>Wheel of life</h2><div class="duo"><svg viewBox="-110 -110 220 220">'+seq(10,i=>'<circle r="'+(i+1)*10+'" stroke="var(--line)" fill="none"/>')+scores.map((v,i)=>'<path d="M0 0 L0 -'+v*10+' A'+v*10+' '+v*10+' 0 0 1 '+v*9.51+' -'+v*3.09+'Z" fill="'+tints[i]+'" opacity=".85" transform="rotate('+i*72+')"/>').join('')+'</svg><div class="col center">'+cats.map((c,i)=>'<div class="between"><span><i class="ball" style="--c:'+tints[i]+'"></i> '+c+'</span>'+scores[i]+' / 10</div>').join('')+btn('wheel','Rate')+'</div></div>')
 }
 return header(goalTab==='Habits'?'Habit library':'Goals','Pick what fits you')+'<div class="tabs">'+tabs.map(x=>btn('goalTab:'+x,x,'tab '+(goalTab===x?'chosen':''))).join('')+'</div><div class="stack narrow">'+body+'</div>'
}
function me(){
 let line=(t,v,a)=>btn(a,'<span>'+t+'</span><small>'+v+' '+icon('right')+'</small>','cell between');
 return header('Me','Your planner')+'<div class="stack narrow">'+pane('<h2 class="mb">App</h2>'+line('Look',paletteName(S.look.theme),'look')+line('Today widgets','Edit','page:Edit')+line('Habit library',S.habits.length+' habits','library')+line('Quick entry','Examples','help'))+pane('<h2 class="mb">My data</h2><p class="small mb">Saved in this browser on this device. Export a backup before moving the file, changing browsers or switching to GitHub Pages.</p>'+line('Export backup','JSON','export')+line('Import backup','JSON','import')+(S.sample?line('Start fresh','Clear all entries','clean'):line('Reset planner','Delete all entries','clean')))+pane('<h3>Popi Planner</h3><p class="small sp">ADHD mode pairs one task with Popi. Quick entry uses simple rules. Coaches offer preset activities. No account or cloud sync.</p>')+'</div>'
}
function go(k,d){modal.close();page=k;if(k==='Today'||k==='Popi')day=d||iso();if(k==='My week')calendar=day;if(k==='Goals')goalTab='Goals';render();scrollTo(0,0)}
function openBox(title,content,submit,cta='Save',del=''){
 modalHandler=submit;
 modal.innerHTML='<div class="between mb"><h2>'+esc(title)+'</h2>'+circ('close','x','Close')+'</div>'+(submit?'<form>'+content+(del?btn(del,'Delete','link'):'')+'<button class="primary pill full">'+esc(cta)+'</button></form>':content);
 if(!modal.open)modal.showModal();modal.scrollTop=0;
 modal.querySelector('input[type=text],textarea')?.focus()
}
function field(title,name,value='',type='text',options='required'){return '<label><small>'+title+'</small><input type="'+type+'" name="'+name+'" value="'+esc(value)+'" '+options+'></label>'}
function select(title,k,values,current){return '<label><small>'+title+'</small><select name="'+k+'">'+values.map(v=>'<option '+(current===v?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>'}
function range(k,v,label=k,max=100,min=0){return '<div class="row"><small style="width:6rem">'+label+'</small><input aria-label="'+label+'" type="range" name="'+k+'" class="grow" min="'+min+'" max="'+max+'" value="'+v+'"><output style="width:2.1em">'+v+'</output></div>'}
function paletteName(name){return name==='Yanny'?'Popi':name}
function look(){
 let l=S.look;
 openBox('Look','<p class="small">Theme changes the whole look. Colours change the accents.</p><div class="sp mb" style="display:grid;grid-template-columns:repeat(5,1fr);gap:.6rem">'+Object.entries(palettes).map(([name,p])=>btn('theme:'+name,'<span class="swatch" style="background:radial-gradient(at 32% 12%,'+p[4]+',transparent 55%),linear-gradient(146deg,'+p[1]+','+p[3]+' 43%,'+p[0]+' 74%);'+(l.theme===name?'outline:2px solid currentColor;outline-offset:2px':'')+'"></span>'+paletteName(name),'small center')).join('')+'</div><div class="cap sp mb">Colours</div><div class="row">'+['','#ff87be','#ffd59a','#b8a3ff','#7be4dd','#8dc5ff'].map((c,i)=>btn('accent:'+c,'<i style="background:'+(c||'linear-gradient(135deg,#ff8fbd,#998afe)')+';width:1.8rem;height:1.8rem;border-radius:50%;box-shadow:inset 0 1px 4px #fff8;display:grid;place-items:center;color:#452346">'+((l.accent||'')===c?icon('ok'):'')+'</i>','circle',i?c:'Theme colour')).join('')+'</div><div class="cap sp mb">Background</div><div class="row mb">'+['Mirror','Satin','Halo','Mist'].map(x=>btn('finish:'+x,x,(l.finish||'Mirror')===x&&!l.photo?'mini chosen':'mini')).join('')+'</div><div class="row">'+btn('photo','Upload a photo')+(l.photo?btn('unphoto','Use theme'):'')+'</div><div class="col sp" id="looksliders">'+range('blur',l.blur,'Blur',56)+range('brightness',l.brightness,'Brightness',150,40)+range('dimming',l.dimming,'Dimming',90)+range('glass',l.glass,'Glass',95,5)+'</div>'+btn('resetLook','Reset','link sp mb')+btn('close','Done','pill primary full'))
}
function taskForm(d=day,id='',prefill={}){
 let item=daily(d).tasks.find(x=>x.id===id),t=item||{name:'',time:'09:00',cat:0,...prefill};
 openBox(item?'Edit task':'Add to your day',field('Task','name',t.name,'text','required maxlength="160"')+'<div class="duo">'+field('Date','date',d,'date','required min="1900-01-01" max="2199-12-31"')+field('Time · optional','time',t.time,'time','')+'</div>'+select('Category','cat',cats,cats[t.cat])+(item?'':select('Repeat','repeat',['Once','Daily for 7 days','Weekly for 4 weeks'],'Once')),v=>{
 if(item){
  const from=daily(d);
  if(d!==v.date&&from.chosen===id)clearFocus(from);
  from.tasks=from.tasks.filter(x=>x.id!==id)
 }
 if(!item||d!==v.date){
  const destination=daily(v.date);
  delete destination.resting;delete destination.ending;
 }
 let count=v.repeat?.startsWith('Daily')?7:v.repeat?.startsWith('Weekly')?4:1;
 for(let j=0;j<count;j++)daily(shift(v.date,j*(count===4?7:1))).tasks.push({...item,id:id||uid(),name:v.name,time:v.time,cat:cats.indexOf(v.cat),done:!!item?.done});
 if(page==='My week')calendar=v.date;
 if(page==='Popi' && v.date===day && !item){
  S.bakeryPage=PopiStory.intro.length;PopiStory.select(daily(),daily().tasks.at(-1));reply=null
 }
 if(!v.time)showWidget('Quick tasks');
 return 'Saved for '+fmt(v.date)
 },'Save',item?'deleteTask:'+id+':'+d:'')
}
function numeric(title,label,value,max,apply,min=1){
 openBox(title,field(label,'v',value,'number','required min="'+min+'" max="'+max+'"'),v=>{apply(+v.v)})
}
function toggle(a,v){let i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1)}
function showWidget(w){S.hidden=S.hidden.filter(x=>x!==w)}
function addHabit(n){
 if(!S.habits.includes(n)){S.habits.push(n);showWidget(lib.find(x=>x.name===n)?.group||'My habits')}
}
function autoWater(r){
 let n='2 litres of water';
 if(S.habits.includes(n)&&(sum(r.water)>=8)!==r.checks.includes(n))toggle(r.checks,n)
}
function autoSteps(){let n='8,000 steps',a=daily().checks;if(S.habits.includes(n)&&(daily().steps>=8000)!==a.includes(n))toggle(a,n)}
function logText(input){
 let text=input.trim();if(!text)return;
 remember();let messages=[];
 for(let bit of text.split(/[,;]|\band then\b/i).map(x=>x.trim()).filter(Boolean)){
 let d=/\btomorrow\b/i.test(bit)?shift(day,1):day,r=daily(d);
 let water=bit.match(/(\d+|one|two|three|four|a)\s*(glasses|glass|bottles?|cups?)/i);
 if(water||/^(drank )?water$/i.test(bit)){let x=water?.[1].toLowerCase(),n=clamp((+x||['','one','two','three','four'].indexOf(x)||1),1,40)*(/bottle/i.test(bit)?2:1);r.water.push(n);autoWater(r);messages.push('+'+n+' glasses');showWidget('Food & water');continue}
 if(/took.*vitamin/i.test(bit)){let i=S.supps.findIndex(x=>/vitamin/i.test(x.name));if(i<0)i=S.supps.push({name:'Vitamins',time:asTime(new Date().getHours()*60+new Date().getMinutes())})-1;if(!r.supp.includes(i))r.supp.push(i);r.tasks.filter(x=>/vitamin/i.test(x.name)).forEach(x=>x.done=true);messages.push('Vitamins logged');showWidget('Supplements');continue}
 if(/^(buy |note[: ]|idea[: ])/i.test(bit)){S.notes.unshift({id:uid(),name:bit,cat:/^buy/i.test(bit)?'Shopping':/^idea/i.test(bit)?'Ideas':'Inbox'});messages.push('Added to Notes');continue}
 let m=bit.match(/(?:\bat\s+|\b)(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/i);
 if(m&&!m[2]&&!m[3]&&!/^at/i.test(m[0]))m=null;
 let name=bit.replace(/\b(tomorrow|today)\b/ig,'').trim(),time='',done=/^(went|did|finished|completed)\b/i.test(bit);
 if(m&&+m[1]<24&&+(m[2]||0)<60){let h=+m[1];if(m[3])h=h%12+(/pm/i.test(m[3])?12:0);time=pad(h)+':'+(m[2]||'00');name=name.replace(m[0],'').trim()}
 if(!time)showWidget('Quick tasks');
 r.tasks.push({id:uid(),name:name||bit,time,cat:/gym|walk|run/i.test(name)?3:0,done});messages.push((d===day?'':'Tomorrow · ')+(time||'Quick tasks')+' · '+(name||bit))
 }
 refresh(messages.join(' · '))
}
function act(action){
 let [a,b,c]=action.split(':'),i=Number(b),r=daily(),msg;
 if(a==='pop')return popiAction(b,c);
 if(a==='earlier')return earlierTasks();
 if(a==='bring')return bringTask(b,c);
 if(a==='undo'){if(undoState){reply=null;S=JSON.parse(undoState);undoState=null;refresh()}$('.toast').hidden=true;return}
 if(a==='close'){modal.close();return}
 if(a==='page')return go(b);
 if(a==='day')return go('Today',b);
 if(a==='look')return look();
 if(['theme','accent','resetLook','unphoto','finish'].includes(a)){
 if(a==='finish'){S.look.finish=b;delete S.look.photo}
 if(a==='theme'){S.look.theme=b;delete S.look.accent}
 if(a==='accent')S.look.accent=b;
 if(a==='resetLook')S.look={...themeDefault};
 if(a==='unphoto')delete S.look.photo;
 render();save();return look()
 }
 if(a==='photo')return $('#upload').click();
 if(a==='mode'){S.look.theme=document.body.classList.contains('light')?'Yanny':'Day';render();save();return}
 if(a==='help')return openBox('Quick entry','<p class="small mb">Type a task or use one of these patterns. Separate entries with commas.</p>'+['Gym at 6 pm','Dentist tomorrow at 11:30','Drank 2 glasses, took my vitamins','Buy milk','Note: call back','Went for a walk'].map(x=>btn('example:'+x.replace(':',''),x,'cell')).join('')+'<p class="small sp">Untimed entries go to Quick tasks. Voice input depends on your browser and may use an online speech service.</p>');
 if(a==='example'){modal.close();if(page!=='Today')go('Today');$('#quick input').value=b;$('#quick input').focus();return}
 if(a==='mic'){
 let Speech=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Speech)return toast('Voice entry is unavailable here. Type in the quick entry field.');
 return openBox('Voice entry','<p>Your browser may send audio to its speech service. Review the text before adding it.</p>'+btn('listen','Start listening','pill primary full sp'))
 }
 if(a==='listen'){
 modal.close();let Speech=window.SpeechRecognition||window.webkitSpeechRecognition,speech=new Speech();speech.lang='en-IN';
 speech.onresult=e=>{let q=$('#quick input');if(q){q.value=e.results[0][0].transcript;q.focus()}toast('Review and press Enter to add')};
 speech.onerror=()=>toast('Voice unavailable. You can type your entry instead.');
 try{speech.start();toast('Listening…')}catch{speech.onerror()}return
 }
 if(a==='log')return logText(['drank 2 glasses of water','took my vitamins','went for a walk'][i]);
 if(a==='ring'){let el=$(['.agenda','.w2','.w15'][i]);if(i===2)return openBox('Daily habits',S.habits.map((x,j)=>'<div class="cell">'+tick('habit:'+j,r.checks.includes(x),'Toggle habit')+esc(x)+'</div>').join('')+btn('library','Habit library','pill full sp'));if(el)return el.scrollIntoView({behavior:'smooth',block:'center'});return go('Edit')}
 if(a==='stats')return openBox('Day rings',stats().map(([v,n,k,u,color])=>'<div class="cell"><i class="ball" style="--c:'+color+'"></i>'+k+'<small class="right">'+v+' of '+n+' '+u+'</small></div>').join('')+'<p class="small sp">Streaks count consecutive days with a logged task or habit. This week shows completed tasks from Monday through Sunday.</p>');
 if(a==='task')return taskForm(c||day,b);
 if(a==='new')return taskForm(b);
 if(a==='any')return taskForm(day,'',{time:''});
 if(a==='shift')return openBox('Shift your day',field('Shift open tasks by minutes','v',30,'number','min="-720" max="720" required')+'<small>Completed tasks stay put. Tasks crossing midnight move to the adjacent day.</small>',v=>{
 for(let t of [...r.tasks])if(!t.done&&t.time){let x=minutes(t.time)+Number(v.v);t.time=asTime(x);if(x>=1440||x<0){if(r.chosen===t.id)clearFocus(r);r.tasks.splice(r.tasks.indexOf(t),1);daily(shift(day,x<0?-1:1)).tasks.push(t)}}
 return 'Open tasks shifted'
 },'Shift');
 if(a==='mind')return openBox('My mind today','<small>Rate how you feel right now.</small>'+['Energy','Focus','Fatigue'].map(t=>range(t.toLowerCase(),r[t.toLowerCase()]??50,t)).join(''),v=>{for(let k in v)r[k]=+v[k];return 'Check-in saved'});
 if(a==='sleep')return openBox('Exact times',field('Fell asleep','bed',r.bed||'23:00','time')+field('Woke up','wake',r.wake||'07:00','time'),v=>{Object.assign(r,v);return 'Sleep logged'});
 if(a==='weekly')return openBox('Habit of the week',field('Activity','name',S.weekly,'text','required maxlength="55"'),v=>{S.weekly=v.name});
 if(a==='watergoal')return numeric('Water goal','Glasses of 250 ml',S.waterGoal,40,x=>S.waterGoal=x);
 if(a==='readgoal')return numeric('Reading goal','Pages per day',S.readGoal,2000,x=>S.readGoal=x);
 if(a==='stepgoal')return openBox('Steps',field('Steps today','v',r.steps||0,'number','required min="0" max="200000"')+field('Daily goal','g',S.stepGoal,'number','required min="1" max="200000"'),v=>{r.steps=+v.v;S.stepGoal=+v.g;autoSteps()});
 if(a==='avoid'||a==='pill'){
 let isP=a==='pill',list=isP?S.supps:S.avoid,item=list[i];
 return openBox(isP?'Supplements':'Days without',field('Name','name',item?.name||'','text','required maxlength="45"')+(isP?field('Time','time',item?.time||'09:00','time'):field('Start date','start',item?.start||day,'date','required max="'+day+'"')),v=>{if(item)Object.assign(item,v);else list.push(v);showWidget(isP?'Supplements':'Days without')},'Save',item?'del'+a+':'+i:'')
 }
 if(a==='note'){
 let n=S.notes.find(x=>x.id===b);
 return openBox(n?'Edit note':'New note','<textarea aria-label="Note" name="name" rows="5" required placeholder="Write a note…">'+esc(n?.name)+'</textarea>'+select('List','cat',folders,n?.cat||c||folder),v=>{if(n)S.notes=S.notes.filter(x=>x!==n);S.notes.unshift({...v,id:b||uid(),done:!!n?.done});folder=v.cat;return 'Note saved'},'Save',n?'delnote:'+b:'')
 }
 if(a==='goal'){
 let g=S.goals.find(x=>x.id===b);
 return openBox(g?'Edit goal':'New goal',field('Goal','name',g?.name)+field('Next step','step',g?.step)+select('Area','cat',cats,g?.cat)+range('progress',g?.progress||0,'Progress'),v=>{v.progress=+v.progress;if(g)Object.assign(g,v);else S.goals.push({...v,id:uid()});return 'Goal saved'},'Save',g?'delgoal:'+b:'')
 }
 if(a==='planGoal'){let g=S.goals.find(x=>x.id===b);return taskForm(day,'',{name:g.step,cat:cats.indexOf(g.cat)})}
 if(a==='wheel')return openBox('Wheel of life',cats.map((k,j)=>range('r'+j,S.wheel?.[j]??5,k,10,1)).join(''),v=>{S.wheel=cats.map((_,j)=>+v['r'+j])});
 if(a==='coach')return openBox(coaches[i]+' coach','<div class="center sp mb">'+art('face','4rem',tints[i%5])+'</div><small>Offline suggestion</small><h2>'+coachTips[i]+'</h2><p class="small sp">Suggested time · '+times[i]+'</p>'+btn('coachAdd:'+i,'Add to my day','pill primary full sp'));
 if(a==='coachAdd')return taskForm(day,'',{name:coachTips[i],time:times[i],cat:i===2?3:i===7?1:0});
 if(a==='focus')return taskForm(day,'',{name:'Focus block · 25 min',cat:1});
 if(a==='workout')return openBox('Quick workout',field('Activity','name',S.weekly)+field('Duration in minutes','length',20,'number','required min="1" max="999"'),v=>{r.weekly=true;r.tasks.push({id:uid(),time:'',name:v.name+' · '+v.length+' min',cat:3,done:true});showWidget('Quick tasks');return 'Workout logged'},'Mark done');
 if(a==='custom')return openBox('New habit',field('Habit','name','','text','required maxlength="100"'),v=>{addHabit(v.name);return 'Added to Today'});
 if(a==='library'){go('Goals');goalTab='Habits';render();return}
 if(a==='breathe'){breathEnd=breathEnd>Date.now()?0:Date.now()+60000;updateBreath();return}
 if(a==='export'){
 let file=new Blob([JSON.stringify(S,null,2)],{type:'application/json'}),el=document.createElement('a');el.download='popi-planner-'+iso()+'.json';el.href=URL.createObjectURL(file);el.click();setTimeout(()=>URL.revokeObjectURL(el.href),3000);return
 }
 if(a==='import')return $('#import').click();
 if(a==='clean')return openBox('Start fresh','<p>This removes all entries, including anything you added. Your appearance settings stay. Export a backup first if you want to keep your entries.</p>'+btn('export','Export backup'),()=>{let l=S.look;drafts.clear();S=fresh();S.look=l;reply=null;day=iso();page='Popi';scrollTo(0,0);return 'Planner cleared'},'Clear all entries');
 if(a==='lighter')return openBox('Minimum day','<p>Keep the first three open tasks and move later ones to tomorrow. Completed tasks stay where they are.</p>',()=>{let move=r.tasks.filter(t=>!t.done).sort((x,y)=>(x.time||'99').localeCompare(y.time||'99')).slice(3);if(move.some(t=>t.id===r.chosen))clearFocus(r);daily(shift(day,1)).tasks.push(...move);r.tasks=r.tasks.filter(t=>!move.includes(t));return move.length+' moved to tomorrow'},'Confirm');
 if(a==='date'){if(!i)calendar=iso();else if(month){let d=dt(calendar.slice(0,8)+'01');d.setMonth(d.getMonth()+i);calendar=iso(d)}else calendar=shift(calendar,7*i);render();return}
 if(a==='calmode'){month=b==='month';render();return}
 if(a==='folder'){folder=b;render();return}
 if(a==='goalTab'){goalTab=b;render();return}
 remember();
 switch(a){
 case 'deleteTask':if(daily(c).chosen===b||daily(c).ending===b)clearFocus(daily(c));daily(c).tasks=daily(c).tasks.filter(x=>x.id!==b);msg='Task deleted';break;
 case 'complete':{let t=r.tasks.find(x=>x.id===b);if(r.chosen===b||r.ending===b)clearFocus(r);t.done=!t.done;break}
 case 'habit':toggle(r.checks,S.habits[i]);if(modal.open){refresh();return act('ring:2')}break;
 case 'water':if(i)r.water.push(i);else r.water.pop();autoWater(r);break;
 case 'weekcheck':daily(b).weekly=!daily(b).weekly;break;
 case 'supp':toggle(r.supp,i);break;
 case 'delpill':S.supps.splice(i,1);for(let x of Object.values(S.days))if(x.supp)x.supp=x.supp.filter(j=>j!==i).map(j=>j>i?j-1:j);msg='Supplement removed';break;
 case 'delavoid':S.avoid.splice(i,1);msg='Streak removed';break;
 case 'steps':r.steps=i?(r.steps||0)+i:0;autoSteps();break;
 case 'mood':r.mood=i;break;
 case 'read':r.reading=Math.max(0,(r.reading||0)+i);break;
 case 'checknote':{let n=S.notes.find(x=>x.id===b);n.done=!n.done;break}
 case 'delnote':S.notes=S.notes.filter(x=>x.id!==b);msg='Note deleted';break;
 case 'delgoal':S.goals=S.goals.filter(x=>x.id!==b);msg='Goal deleted';break;
 case 'hide':toggle(S.hidden,S.order[i]);break;
 case 'layout':S.order=[...widgets];S.hidden=[];break;
 case 'order':{let j=i+Number(c);[S.order[i],S.order[j]]=[S.order[j],S.order[i]];break}
 case 'removehabit':S.habits.splice(i,1);msg='Habit removed';break;
 case 'lib':{let n=lib[i].name;if(S.habits.includes(n)){toggle(S.habits,n);msg='Removed from Today'}else{addHabit(n);msg='Added to Today'}break}
 default:return
 }
 if(modal.open)modal.close();refresh(msg)
}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-a]');if(b){e.preventDefault();act(b.dataset.a)}
 if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
});
document.addEventListener('submit',e=>{
 e.preventDefault();if(e.target.id==='quick'){let x=e.target.querySelector('input'),v=x.value;x.value='';return logText(v)}
 if(e.target.id==='literal'){
  const input=e.target.querySelector('input'),name=input.value.trim();
  if(!name){input.focus();return}
  input.value='';return addPopiTask(name)
 }
 if(!modalHandler)return;
 for(let x of e.target.querySelectorAll('[required]'))if(!x.value.trim()){x.focus();return}
 let values=Object.fromEntries(new FormData(e.target));for(let k in values)values[k]=values[k].trim();
 remember();let msg=modalHandler(values);modal.close();refresh(msg)
});
document.addEventListener('input',e=>{
 let x=e.target;if(x.type==='range'&&x.nextElementSibling?.tagName==='OUTPUT')x.nextElementSibling.value=x.value;
 if(x.closest('#looksliders')){S.look[x.name]=+x.value;theme();save()}
});
document.addEventListener('change',e=>{if(e.target.id==='move'){daily().weekly=e.target.valueAsNumber>65;refresh()}});
let drag=null,hold;
document.addEventListener('pointerdown',e=>{
 let el=e.target.closest('.dial,.steps');
 if(el){e.preventDefault();drag={rect:el.getBoundingClientRect(),steps:el.classList.contains('steps')};moveDial(e)}
 if(e.target.closest('[data-a="read:1"]'))hold=setTimeout(()=>{act('read:1');hold=setInterval(()=>act('read:1'),105)},430)
});
function stopDrag(){clearTimeout(hold);clearInterval(hold);if(drag){drag=null;refresh()}}
window.addEventListener('pointerup',stopDrag);window.addEventListener('pointercancel',stopDrag);window.addEventListener('blur',stopDrag);
document.addEventListener('pointermove',e=>{if(drag)moveDial(e)});
function moveDial(e){
 let {rect:t,steps}=drag,r=daily(),x=e.clientX-t.left-t.width/2,y=e.clientY-t.top-t.height*(steps?.5:.965);
 if(steps){let angle=(Math.atan2(y,x)+Math.PI*2.5)%(Math.PI*2);r.steps=Math.round(angle/(Math.PI*2)*S.stepGoal/100)*100;autoSteps();$('.w10').outerHTML=widget('Steps')}
 else{let angle=Math.atan2(Math.min(0,y),x)+Math.PI;r.bed??='23:00';r.wake=asTime(minutes(r.bed)+Math.round(angle/Math.PI*40)*15);$('.w1').outerHTML=widget('Sleep')}
}
document.addEventListener('keydown',e=>{if(e.target.closest('.dial')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();let r=daily();r.bed??='23:00';r.wake=asTime(minutes(r.wake||r.bed)+(e.key==='ArrowLeft'?-15:15));refresh();$('.dial').focus()}});
$('#upload').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{let img=await createImageBitmap(file),canvas=document.createElement('canvas'),ratio=Math.min(1,1800/Math.max(img.width,img.height));canvas.width=img.width*ratio;canvas.height=img.height*ratio;canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);img.close();S.look.photo=canvas.toDataURL('image/jpeg',.8);refresh();look()}catch{openBox('Photo unavailable','Choose a PNG, JPEG or WebP photo.')}e.target.value=''
};
function validBackup(s){
 const str=x=>typeof x==='string',num=(x,min=0,max=1e7)=>Number.isInteger(x)&&x>=min&&x<=max,arr=(a,f)=>Array.isArray(a)&&a.every(f),date=x=>str(x)&&/^\d{4}-\d\d-\d\d$/.test(x)&&iso(dt(x))===x,time=x=>str(x)&&/^([01]\d|2[0-3]):[0-5]\d$/.test(x),id=x=>str(x)&&/^[a-z0-9]+$/.test(x),named=x=>str(x.name)&&id(x.id);
 if(!s||(s.bakeryPage!==undefined&&!num(s.bakeryPage,0,PopiStory.intro.length))||(s.heardMilo!==undefined&&typeof s.heardMilo!=='boolean')||(s.storyPage!==undefined&&!num(s.storyPage,0,3))||(s.stillPopi!==undefined&&typeof s.stillPopi!=='boolean')||(s.view!==undefined&&!['Quiet','Widgets'].includes(s.view))||s.version!==1||!s.look||!Object.hasOwn(palettes,s.look.theme)||!s.days||Array.isArray(s.days)||typeof s.days!=='object')return false;
 let l=s.look;if(l.finish&&!['Mirror','Satin','Halo','Mist'].includes(l.finish))return false;
 if(!num(l.glass,5,95)||!num(l.brightness,40,150)||!num(l.blur,0,56)||!num(l.dimming,0,90)||l.accent&&!/^#[0-9a-f]{6}$/i.test(l.accent)||l.photo&&!/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(l.photo))return false;
 if(!num(s.waterGoal,1,40)||!num(s.readGoal,1,2000)||!num(s.stepGoal,1,200000)||!str(s.weekly)||!arr(s.order,x=>widgets.includes(x))||s.order.length!==widgets.length||new Set(s.order).size!==widgets.length||!arr(s.hidden,x=>widgets.includes(x))||!arr(s.habits,str))return false;
 if(!arr(s.notes,x=>named(x)&&folders.includes(x.cat))||!arr(s.goals,x=>named(x)&&str(x.step)&&cats.includes(x.cat)&&num(x.progress,0,100))||!arr(s.avoid,x=>str(x.name)&&date(x.start))||!arr(s.supps,x=>str(x.name)&&time(x.time))||s.wheel&&(!arr(s.wheel,x=>num(x,1,10))||s.wheel.length!==5))return false;
 return Object.entries(s.days).every(([d,r])=>date(d)&&r&&typeof r==='object'&&!Array.isArray(r)&&(!('wake' in r)||time(r.bed)&&time(r.wake))&&(!('bed' in r)||time(r.bed))&&['steps','reading','mood','energy','focus','fatigue'].every(k=>!(k in r)||num(r[k],0,['steps','reading'].includes(k)?1e8:100))&&(!('epilogue' in r)||num(r.epilogue,0,3))&&(!('ending' in r)||id(r.ending))&&(!('chosen' in r)||id(r.chosen))&&(!('resting' in r)||typeof r.resting==='boolean')
  &&arr(r.tasks??[],x=>named(x)&&['withPopi','baked','atStep'].every(k=>!(k in x)||typeof x[k]==='boolean')&&['step','stopAt'].every(k=>!(k in x)||str(x[k]))&&
   (!('since' in x)||num(x.since,0,8640000000000000))&&(!('phase' in x)||['working','paused'].includes(x.phase))&&(!('until' in x)||num(x.until,0,8640000000000000))&&(x.time===''||time(x.time))&&num(x.cat,0,4))&&arr(r.supp??[],x=>num(x))&&arr(r.water??[],x=>num(x,0,80))&&arr(r.checks??[],str))
}
$('#import').onchange=async e=>{
 let file=e.target.files[0];if(!file)return;
 try{let data=JSON.parse(await file.text());if(!validBackup(data))throw Error();openBox('Restore backup','<p>This replaces all planner entries and appearance settings on this browser.</p>',()=>{drafts.clear();S=data;reply=null;day=calendar=iso();page='Popi';return 'Restored backup'},'Restore')}catch{toast('Invalid backup. Choose a planner JSON export.')}e.target.value=''
};
render();save();
