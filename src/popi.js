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
function popiPicture(scene) {
  const x = scene.photo % 3 * 50, y = Math.floor(scene.photo / 3) * 50;
  return '<div class="print"><div class="portrait" role="img" aria-label="'+esc(scene.alt)+'" style="background-position:'+x+'% '+y+'%"></div>'+
    '<svg aria-hidden="true" class="hearts" viewBox="0 0 90 92" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">'+
    '<path d="M32 65C-2 18 40 12 40 42C69 7 81 43 32 65Z"/><path d="M59 76C52 54 69 53 68 67C84 56 89 78 59 76Z" stroke-width="3"/></svg>'+
    '<svg aria-hidden="true" class="rays" viewBox="0 0 65 70" stroke="currentColor" stroke-width="5" fill="none" stroke-linecap="round"><path d="M18 30L4 19M33 21L27 4M12 48L1 47"/></svg></div>';
}
function taskInput() {
  return '<form id="literal"><input name="task" type="text" maxlength="160" aria-label="New task" autocomplete="off" placeholder="One thing to do…" required>'+
    '<button class="pop-button solid">'+icon('plus','1.2em')+' Add task</button></form>';
}
function popButton(action, text, primary = false) {
  return btn('pop:'+action, text, 'pop-button'+(primary?' solid':''));
}
function popLink(action, text) {
  return btn('pop:'+action, text, 'pop-link');
}
function taskCue(t) {
  return '<div class="together">'+btn('task:'+t.id,esc(t.name)+' '+icon('Notes','.82em'),'task-title','Edit '+t.name)+
    (t.step?'<p><b>Next</b> '+esc(t.step)+'</p>':'')+
    (t.stopAt?'<p><b>Stop at</b> '+esc(t.stopAt)+'</p>':'')+'</div>';
}
function storyActions(state, t) {
  const row = (...buttons) => '<div class="pop-actions">'+buttons.join('')+'</div>';
  const start = popButton('start','Start together',true);
  const tiny = popButton('tiny',t?.step?'Edit step':'Tiny step');
  const done = popButton('done','Task done', true);
  const help = popLink('help','I need a hand');
  switch (state) {
    case 'hello': case 'welcome': return taskInput();
    case 'ready': return row(start,tiny)+help;
    case 'paused': case 'tired': case 'distracted':
      return row(popButton('return','Resume together',true),tiny)+popLink('switch','Choose another task');
    case 'big':
      return row(popButton('tiny','Make it smaller',true),popButton('pause','Rest a bit'));
    case 'step':
      return row(popButton('next','Next step',true),popButton('done','Task done'))+popLink('pause','Pause here');
    case 'done': return row(popButton('rest','Rest together',true),popButton('new','Add task'))+popLink('reopen','Undo completion');
    case 'rest': return row(popButton('new','Add task',true))+popLink('reopen','Undo completion');
    default:
      return row(t.step?popButton('step','Step done',true):done,popButton('pause','Pause'))+
        '<div class="pop-links">'+help+popLink('tiny',t.step?'Edit step':'Tiny step')+
        (t.step?popLink('done','Task done'):'')+'</div>';
  }
}
function storyState(record, t) {
  if (t) {
    if (reply?.id === t.id && reply.day === day) return reply.state;
    return PopiStory.stage(t);
  }
  if (record.ending && record.tasks.some(x=>x.id===record.ending && x.done)) return record.resting?'rest':'done';
  return record.tasks.some(x=>x.done && !S.sample)?'welcome':'hello';
}
function speech(scene) {
  return '<h1 id="popi-title" tabindex="-1">'+esc(scene.title)+'</h1>'+
    scene.lines.map(line=>'<p>'+esc(line)+'</p>').join('');
}
function popiHome() {
  const r=daily(), t=PopiStory.current(r), state=storyState(r,t), scene=PopiStory.scene(state);
  return '<header class="pop-bar"><div class="pop-name">'+popiBrand()+'<span class="mode-label">ADHD mode</span></div>'+
    btn('pop:menu',icon('tiles')+' Widgets','pop-menu')+'</header>'+
    '<section class="story" aria-labelledby="popi-title" data-scene="'+state+'">'+popiPicture(scene)+
    '<div class="conversation"><div class="speech">'+speech(scene)+'</div>'+
    (t?taskCue(t):'')+storyActions(state,t)+'</div></section>';
}
// Two quiet changes of pose only. Never interrupt typing, take focus, or
// infer that the person has finished. The task always ends by explicit choice.
function updatePose() {
  if (reply?.state==="returning" && Date.now()-reply.at>=12000) reply=null;
  if (page!=="Popi"||modal.open||document.hidden||reply||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const t=PopiStory.current(daily()), story=$('.story');
  if (!story || t?.phase!=='working' || !t.since) return;
  const next=PopiStory.stage(t);
  if (next===story.dataset.scene) return;
  const scene=PopiStory.scene(next);
  story.dataset.scene=next;
  $('.portrait').style.backgroundPosition=(scene.photo%3*50)+'% '+(Math.floor(scene.photo/3)*50)+'%';
  $('.portrait').setAttribute('aria-label',scene.alt);
  $('#popi-title').textContent=scene.title;
  $('.speech p').textContent=scene.lines[0];
}
function popiMenu() {
  const options=[['switch','Today','My tasks'],['Today','tiles','All widgets'],['My week','My week','My week'],
    ['Notes','Notes','Notes'],['Goals','Goals','Goals & habits'],['Coaches','Coaches','Coaches'],
    ['Edit','Edit','Edit widgets'],['Me','Me','Settings & backup']];
  openBox('Widgets','<div class="pop-list">'+options.map(([key,mark,text])=>
    btn(key==='switch'?'pop:switch':'page:'+key,icon(mark)+text+icon('right'),'pop-option')).join('')+'</div>');
}
function popiTasks() {
  const r=daily(), list=r.tasks.slice().sort((a,b)=>Number(a.done)-Number(b.done)||(a.time||'99').localeCompare(b.time||'99'));
  const earlier=Object.keys(S.days).some(d=>d<day&&S.days[d].tasks?.some(t=>!t.done));
  const item=t=>'<div class="pop-item">'+btn('task:'+t.id,esc(t.name)+(t.time?'<small>'+esc(t.time)+'</small>':''),'grow','Edit '+t.name)+
    btn('pop:pick:'+t.id,t.done?'Reopen':'Choose','pill',(t.done?'Reopen ':'Choose ')+t.name)+'</div>';
  openBox('My tasks','<div class="pop-list">'+popButton('new','Add task',true)+
    list.filter(t=>!t.done).map(item).join('')+
    (list.some(t=>t.done)?'<details><summary>Completed</summary>'+list.filter(t=>t.done).map(item).join('')+'</details>':'')+
    (earlier?btn('earlier','Earlier tasks','pop-option'):'')+btn('task','Schedule a task','pop-option')+'</div>');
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
  const r=daily(), task={id:uid(),name,cat:0,time:'',done:false};
  r.tasks.push(task);
  PopiStory.select(r,task);
  reply=null;showWidget('Quick tasks');showStory();
}
function popiAction(action,id) {
  const r=daily(), t=PopiStory.current(r);
  if(action==='home'){reply=null;return go('Popi')}
  if(action==='menu')return popiMenu();
  if(action==='switch')return popiTasks();
  if(action==='help')return popiHelp();
  if(action==='tiny'||action==='next')return smallStep(t,action==='next');
  const last=r.tasks.find(x=>x.id===r.ending&&x.done);
  if(action==='pick' && r.tasks.some(x=>x.id===id && x.done)){
    remember();const item=r.tasks.find(x=>x.id===id);item.done=false;
    modal.close();refresh('Task reopened');return popiTasks()
  }
  remember();reply=null;
  const respond=state=>{reply={day,id:t.id,state,at:Date.now()}};
  switch(action) {
    case 'new': clearFocus(r);showStory();$('#literal input')?.focus();return;
    case 'pick': {
      const item=r.tasks.find(x=>x.id===id);
      if(!item)return;
      PopiStory.select(r,item); break;
    }
    case 'start': PopiStory.select(r,t,'working');break;
    case 'return': PopiStory.select(r,t,'working');respond('returning');break;
    case 'pause': PopiStory.select(r,t,'paused');break;
    case 'tired': case 'distracted': case 'big':
      PopiStory.select(r,t,'paused');respond(action);break;
    case 'step': t.step='';PopiStory.select(r,t,'paused');respond('step');break;
    case 'done': PopiStory.finish(r,t);break;
    case 'rest': r.resting=true;break;
    case 'reopen': if(!last)return;last.done=false;PopiStory.select(r,last,'paused');break;
    default: return;
  }
  showStory();
}
