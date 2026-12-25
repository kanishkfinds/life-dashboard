'use strict';
// Emotional replies last only in this tab. Only task progress is saved.
let reply = null;
function clearFocus(record) {
  PopiStory.clear(record);
  reply = null;
}
function popiBrand() {
  return '<span class="popi-logo"><svg aria-hidden="true" viewBox="0 0 44 44" fill="currentColor">'+
    '<ellipse cx="8" cy="19" rx="4" ry="5.6" transform="rotate(-24 8 19)"/><ellipse cx="17" cy="10" rx="4.3" ry="6"/>'+
    '<ellipse cx="28" cy="10" rx="4.3" ry="6"/><ellipse cx="37" cy="19" rx="4" ry="5.6" transform="rotate(24 37 19)"/>'+
    '<path d="M11 27Q22 9 34 27C43 39 31 41 26 38Q22 36 18 38C8 43 3 36 11 27"/></svg>Popi Planner</span>';
}
// Each sheet has four widescreen exposures. Offline builds embed the same files.
const sheets = {group:'assets/group.webp',kitchen:'assets/kitchen.webp',baking:'assets/baking.webp'};
const exposures = {
  circle:['group',0],chair:['group',1],bag:['group',2],cookie:['group',3],
  milo:['kitchen',0],bowl:['kitchen',1],tray:['kitchen',3],
  kneading:['baking',0],sleeping:['baking',2],ready:['baking',3]
};
function reduceMotion(){
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false
}
function popiPicture(scene) {
  const [sheet,cell]=exposures[scene.pose], moving=scene.pose==='kneading';
  const freeze=S.stillPopi??reduceMotion();
  const film=(index,cls='')=>'<img class="cell-'+index+' '+cls+'" src="'+sheets[sheet]+'" alt="" draggable="false">';
  return '<div class="window-seat"><div class="exposure" data-pose="'+scene.pose+'" role="img" aria-label="'+esc(scene.alt)+'">'+
    '<div class="kitten'+(moving?' kneading':'')+(freeze?' still':'')+'">'+film(cell)+(moving?film(1,'second-paw'):'')+'</div></div>'+
    (moving?btn('pop:motion',icon(freeze?'play':'pause')+(freeze?' Animate Popi':' Pause animation'),'mini motion-control',freeze?'Animate Popi':'Pause animation'):'')+
    '</div>';
}
// Carry the outgoing picture across a planner render until the incoming one
// has decoded. A quick second tap never queues an extra scene or blocks input.
function dissolve(previous) {
  const target=$('.window-seat .exposure');
  if(!target||reduceMotion()||!target.animate||previous?.dataset.pose===target.dataset.pose)return;
  if(previous){
    previous.setAttribute('aria-hidden','true');
    previous.classList.add('outgoing');
    target.before(previous);
  }
  target.style.opacity='0';
  const show=()=>{
    if(!target.isConnected)return;
    target.style.opacity='';
    const fade=target.animate([{opacity:0},{opacity:1}],{duration:1350,easing:'ease-in-out'});
    fade.onfinish=fade.oncancel=()=>previous?.remove();
  };
  const picture=target.querySelector('img');
  if(picture.decode)picture.decode().then(show,show);
  else show();
}
function taskInput(){
  return '<form id="literal" class="quick"><input name="task" type="text" maxlength="160" aria-label="New task" autocomplete="off" placeholder="One thing to do…" required>'+
    '<button class="pill primary">'+icon('plus')+' Add task</button></form>';
}
function popButton(action,text,primary=false) {
  return btn('pop:'+action,text,'pill'+(primary?' primary':''));
}
function popLink(action,text) {return btn('pop:'+action,text,'link')}
function taskCue(t){
  return '<div class="together">'+btn('task:'+t.id,esc(t.name)+' '+icon('Notes','.85em'),'task-title','Edit '+t.name)+
    (t.step?'<p><b>Next</b> '+esc(t.step)+'</p>':'')+
    (t.stopAt?'<p><b>Stop at</b> '+esc(t.stopAt)+'</p>':'')+'</div>';
}
function storyActions(state,t){
  const row=(...buttons)=>'<div class="pop-actions">'+buttons.join('')+'</div>';
  const pageIndex=PopiStory.intro.indexOf(state);
  if(pageIndex>=0){
    const captions=['Look up','Sit here, Popi','I’m listening','Flour. I’ll remember.','How’s baking going?','Start with the flour'];
    const advance=popButton('advance',captions[pageIndex],true);
    const choice=state==='bowl'?popButton('understand','I do that too'):'';
    const skip=popLink('skip',t?'Back to my task':'Skip intro');
    return row(advance,choice)+'<div class="story-nav">'+
      (pageIndex?popLink('back','Back'):'')+'<span class="story-dots" role="img" aria-label="Scene '+(pageIndex+1)+' of '+PopiStory.intro.length+'">'+
      PopiStory.intro.map((_,i)=>'<i'+(pageIndex===i?' class="here"':'')+'></i>').join('')+'</span>'+skip+'</div>';
  }
  const tiny=popButton('tiny',t?.step?'Edit step':'Tiny step');
  const done=popButton('done','Task done',true);
  const help=popLink('help','I need a hand');
  switch(state){
    case 'invite':case 'understood':case 'welcome':return taskInput();
    case 'ready':return row(popButton('start','Start together',true),tiny,help);
    case 'paused':case 'tired':case 'distracted':
      return row(popButton('return','Resume together',true),tiny,popLink('switch','Switch tasks'));
    case 'big':return row(popButton('tiny','Make it smaller',true),popButton('pause','Rest a bit'));
    case 'step':return row(popButton('next','Next step',true),popButton('done','Task done'),popLink('pause','Pause here'));
    case 'done':return row(popButton('listen','What did Milo say?',true),popButton('new','New task'),popLink('reopen','Undo completion'));
    case 'reply':case 'together':case 'nap':
      return row(popButton('new','New task',true),state==='nap'?'':popButton('rest','Rest together'),popLink('reopen','Undo completion'));
    default:return row(t.step?popButton('step','Step done',true):done,popButton('pause','Pause'),help,
      popLink('tiny',t.step?'Edit step':'Tiny step'),t.step?popLink('done','Task done'):'');
  }
}
function storyState(r,t){
  const intro=PopiStory.intro[S.bakeryPage??0];
  if(intro)return intro;
  if(t){
    if(reply?.id===t.id&&reply.day===day)return reply.state;
    return PopiStory.stage(t)
  }
  const finished=r.tasks.find(x=>x.id===r.ending&&x.done);
  if(finished){
    if(r.resting)return 'nap';
    if(!finished.withPopi||!finished.baked||(!r.epilogue&&S.heardMilo))return 'together';
    return r.epilogue?'reply':'done'
  }
  return reply?.state==='understood'||reply?.state==='invite'?reply.state:'welcome'
}
function popiHome(){
  const r=daily(),t=PopiStory.current(r),state=storyState(r,t);
  const scene=PopiStory.scene(state),intro=PopiStory.intro.includes(state);
  const heading=header('ADHD mode',fmt(day),btn('pop:switch',icon('Today')+' My tasks','pill right'));
  const active=t&&!intro;
  const ending=r.tasks.find(x=>x.id===r.ending&&x.done);
  const finished=ending&&!intro?'<div class="finished-task">'+icon('ok')+' '+esc(ending.name)+'</div>':'';
  return heading+'<section class="pane story" data-scene="'+state+'" aria-labelledby="popi-title">'+
    popiPicture(scene)+
    '<div class="dialogue"><div class="words"><div class="cap speaker">'+icon('paw')+scene.speaker+'</div>'+
    '<h2 id="popi-title" tabindex="-1">'+esc(scene.title)+'</h2><p id="spoken">'+esc(scene.line)+'</p></div>'+
    (active?taskCue(t):finished)+storyActions(state,t)+'</div></section>';
}
// Change only the spoken line, never the task, animation phase or keyboard focus.
function updatePose(){
  if(reply?.state==='returning'&&Date.now()-reply.at>=12000)reply=null;
  if(page!=='Popi'||modal.open||document.hidden||reply||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  const t=PopiStory.current(daily()),story=$('.story');
  if(!story||t?.phase!=='working'||!t.since||(S.bakeryPage??0)<PopiStory.intro.length)return;
  const next=PopiStory.stage(t);
  if(next===story.dataset.scene)return;
  const scene=PopiStory.scene(next);
  story.dataset.scene=next;
  $('#popi-title').textContent=scene.title;
  $('#spoken').textContent=scene.line;
}
function popiTasks() {
  const r=daily(), list=r.tasks.slice().sort((a,b)=>Number(a.done)-Number(b.done)||(a.time||'99').localeCompare(b.time||'99'));
  const earlier=Object.keys(S.days).some(d=>d<day&&S.days[d].tasks?.some(t=>!t.done));
  const item=t=>'<div class="pop-item">'+btn('task:'+t.id,esc(t.name)+(t.time?'<small>'+esc(t.time)+'</small>':''),'grow','Edit '+t.name)+
    btn('pop:pick:'+t.id,t.done?'Reopen':'Choose','pill',(t.done?'Reopen ':'Choose ')+t.name)+'</div>';
  openBox('My tasks','<div class="pop-list">'+popButton('new','Add task',true)+
    list.filter(t=>!t.done).map(item).join('')+
    (list.some(t=>t.done)?'<details><summary>Completed</summary>'+list.filter(t=>t.done).map(item).join('')+'</details>':'')+
    (earlier?btn('earlier','Earlier tasks','pop-option'):'')+btn('task','Schedule a task','pop-option')+popLink('replay','Replay Popi’s story')+'</div>');
}
function popiHelp() {
  const options=[['distracted','I got distracted'],['big','It feels too big'],['tired','I’m tired']];
  openBox('I’m here with you.','<div class="pop-list">'+options.map(([key,label])=>
    btn('pop:'+key,label+icon('right'),'pop-option')).join('')+'</div>');
}
function smallStep(t, more) {
  const suggested = more?'':t.step||PopiStory.suggest(t.name);
  openBox(more?'What comes next?':'One tiny step',
    field('My next step','step',suggested,'text','maxlength="180" placeholder="One small action"')+
    field('I can stop at · optional','stopAt',t.stopAt||'','text','maxlength="180" placeholder="A rough draft"'),v=>{
      t.step=v.step; t.stopAt=v.stopAt;
      PopiStory.select(daily(),t,'working');reply=null;
    },'Start together');
}
function showStory() {
  modal.close(); page='Popi'; day=iso(); refresh();
  $('#popi-title')?.focus({preventScroll:true}); scrollTo(0,0);
}
function addPopiTask(name) {
  remember();
  S.bakeryPage=PopiStory.intro.length;
  const r=daily(), task={id:uid(),name,cat:0,time:'',done:false};
  r.tasks.push(task);
  PopiStory.select(r,task);
  reply=null;showWidget('Quick tasks');showStory();
}
function popiAction(action,id) {
  const r=daily(), t=PopiStory.current(r);
  if(action==='home'){reply=null;return go('Popi')}
  if(action==='switch')return popiTasks();
  if(action==='help')return popiHelp();
  if(action==='tiny'||action==='next')return smallStep(t,action==='next');
  if(action==='motion'){
    S.stillPopi=!(S.stillPopi??reduceMotion());
    render();save();$('.motion-control')?.focus({preventScroll:true});return
  }
  const last=r.tasks.find(x=>x.id===r.ending&&x.done);
  if(action==='pick' && r.tasks.some(x=>x.id===id && x.done)){
    remember();const item=r.tasks.find(x=>x.id===id);if(r.ending===id)clearFocus(r);item.done=false;
    modal.close();refresh();return popiTasks()
  }
  remember();reply=null;
  const respond=state=>{reply={day,id:t?.id,state,at:Date.now()}};
  switch(action) {
    case 'replay':S.bakeryPage=0;break;
    case 'back':S.bakeryPage=Math.max(0,(S.bakeryPage??0)-1);break;
    case 'advance':
      S.bakeryPage=(S.bakeryPage??0)+1;
      if(S.bakeryPage===PopiStory.intro.length&&!t){clearFocus(r);respond('invite')}
      break;
    case 'understand':S.bakeryPage=PopiStory.intro.length;if(!t){clearFocus(r);respond('understood')}break;
    case 'skip':S.bakeryPage=PopiStory.intro.length;break;
    case 'new': S.bakeryPage=PopiStory.intro.length;clearFocus(r);showStory();$('#literal input')?.focus();return;
    case 'pick': {
      const item=r.tasks.find(x=>x.id===id);
      if(!item)return;
      S.bakeryPage=PopiStory.intro.length;PopiStory.select(r,item); break;
    }
    case 'start': PopiStory.select(r,t,'working');break;
    case 'return': PopiStory.select(r,t,'working');respond('returning');break;
    case 'pause': PopiStory.select(r,t,'paused');break;
    case 'tired': case 'distracted': case 'big':
      PopiStory.select(r,t,'paused');respond(action);break;
    case 'step': t.step='';PopiStory.select(r,t,'paused');t.atStep=true;break;
    case 'done': PopiStory.finish(r,t);break;
    case 'listen':r.epilogue=1;S.heardMilo=true;break;
    case 'rest': r.resting=true;break;
    case 'reopen': if(!last)return;last.done=false;PopiStory.select(r,last,'paused');break;
    default: return;
  }
  showStory();
}
