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
// Moonlight, the viaduct and Miso's train share one stage with the cat.
// The train travels between story beats, never on a countdown.
function station(state, chapter) {
  const stops={letter:0,truth:1,secret:2,invite:3,understood:3,ready:4,working:5,steady:6,company:7,arrival:8};
  const stop=chapter>0?9:(stops[state]??(state==='done'||state==='close'||state==='rest'?9:5));
  const lamps = seq(13,i=>'<rect x="'+(8+11*i)+'" y="7" width="6" height="7" rx="1" fill="#ffd493"/>');
  return '<svg class="valley" aria-hidden="true" viewBox="0 0 1100 340" preserveAspectRatio="none">'+
    '<path fill="#a37ba6" d="M0 133Q50 140 138 194L268 135 397 181 692 93 915 168 1100 123V340H0Z"/>'+
    '<path fill="#795586" d="M0 102L120 176Q278 243 435 149L715 200Q869 129 961 167L1100 94V340H0Z"/>'+
    '<path fill="#543d73" d="M0 140Q218 251 375 172Q551 250 735 191L915 144 1013 169 1100 132V340H0Z"/>'+
    '<path fill="#392955" d="M0 194Q200 255 380 211T755 213Q961 146 1100 204V340H0Z"/>'+
    '<g fill="#fbc097">'+seq(46,i=>'<rect x="'+(i*73%1100)+'" y="'+(230-i*47%22)+'" width="2.4" height="2" opacity="'+(.25+i%5*.13)+'"/>')+'</g>'+
    '<g fill="#281e44"><rect y="245" width="1100" height="10"/>'+
    seq(14,i=>'<path transform="translate('+i*80+' 253)" d="M0 74V0H80V74H72V41A32 32 0 0 0 8 41V74Z"/>')+'</g>'+
    '<g fill="#302144" transform="translate(840 170)"><path d="M0 77V27L45 0 90 27V77M93 77V44H166V77"/>'+
    '<path d="M-9 29L45 -5 99 29M90 40H175" fill="none" stroke="#211633" stroke-width="6"/>'+
    '<g fill="#ffcd92">'+seq(6,i=>'<rect x="'+(12+i*25)+'" y="49" width="12" height="17" rx="2"/>')+'<circle cx="45" cy="25" r="9"/></g><path d="M45 18V25L49 28" stroke="#442543" fill="none" stroke-width="2"/></g>'+
    '<g transform="translate('+(stop===9?854:stop===8?723:25+stop*41)+' 220)"><path fill="#36213f" d="M0 24V0H142Q158 0 166 22V24Z"/>'+
    '<path stroke="#d58e93" stroke-width="2" d="M0 18H159"/>'+lamps+'<circle cx="161" cy="17" r="3" fill="#fff0b1"/></g>'+
    '<path d="M0 252Q130 314 280 280T620 291Q970 251 1100 268V340H0Z" fill="#241a3c"/>'+
    '<path d="M0 294L272 316 615 309 921 315 1100 282V340H0Z" fill="#19152e"/></svg>';
}
function popiPicture(scene,state,chapter) {
  const stars=seq(57,i=>'<i style="left:'+(i*31.17%99)+'%;top:'+(i*i*3.13%55)+'%;opacity:'+(.24+i%5*.16)+'"></i>');
  const moving=scene.pose==='kneading';
  const freeze=S.stillPopi??(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||false);
  return '<div class="window-seat"><div aria-hidden="true" class="night-stars">'+stars+'</div><span class="station-moon" aria-hidden="true"></span>'+
    station(state,chapter)+'<div class="sill"></div>'+
    '<div role="img" aria-label="'+esc(scene.alt)+'" class="kitten '+scene.pose+(freeze?' still':'')+'"><i></i>'+
    (moving?'<i class="second-paw"></i>':'')+'</div>'+
    (moving?btn('pop:motion',icon(freeze?'play':'pause')+(freeze?' Animate Popi':' Pause animation'),'mini motion-control',freeze?'Animate Popi':'Pause animation'):'')+
    '</div>';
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
  const tiny=popButton('tiny',t?.step?'Edit step':'Tiny step');
  const done=popButton('done','Task done',true);
  const help=popLink('help','I need a hand');
  const skip=popLink('skip',t?'Back to my task':'Go to tasks');
  switch(state){
    case 'letter':return row(popButton('page1','What happened?',true),skip);
    case 'truth':return row(popButton('page2','I’m listening',true),skip);
    case 'secret':return row(popButton('understand','I know that feeling',true),popButton('page3','I’ll sit with you'));
    case 'invite':case 'understood':case 'welcome':case 'second':case 'third':
      return t?row(popButton('skip','Back to my task',true)):taskInput();
    case 'ready':return row(popButton('start','Start together',true),tiny,help);
    case 'paused':case 'tired':case 'distracted':
      return row(popButton('return','Resume together',true),tiny,popLink('switch','Switch tasks'));
    case 'big':return row(popButton('tiny','Make it smaller',true),popButton('pause','Rest a bit'));
    case 'step':return row(popButton('next','Next step',true),popButton('done','Task done'),popLink('pause','Pause here'));
    case 'arrival':return row(popButton('reveal','Open the door',true),popLink('reopen','Undo completion'));
    case 'done':return row(popButton('listen','What did Miso say?',true),popLink('new','New task'));
    case 'rest':return row(popButton('close','Make room for Miso',true),popLink('new','New task'));
    case 'close':case 'secondDone':case 'thirdDone':case 'together':case 'nap':
      return row(popButton('new','New task',true),state==='nap'?'':popButton('rest','Rest together'),popLink('reopen','Undo completion'));
    default:return row(t.step?popButton('step','Step done',true):done,popButton('pause','Pause'),help,
      popLink('tiny',t.step?'Edit step':'Tiny step'),t.step?popLink('done','Task done'):'');
  }
}
function historyCount(){
  return Object.values(S.days).reduce((n,r)=>n+(r.tasks||[]).filter(t=>t.withPopi&&t.done).length,0)
}
function storyState(r,t,count){
  if((S.storyPage??0)<3)return ['letter','truth','secret'][S.storyPage||0];
  if(t){
    if(reply?.id===t.id&&reply.day===day)return reply.state;
    return PopiStory.stage(t)
  }
  const finished=r.tasks.find(x=>x.id===r.ending&&x.done);
  if(finished){
    if(r.resting)return 'nap';
    if(!finished.withPopi)return 'together';
    if(count===1)return ['arrival','done','rest','close'][r.epilogue||0];
    return count===2?'secondDone':count===3?'thirdDone':'together'
  }
  if(reply?.state==='understood')return 'understood';
  return ['invite','second','third'][count]||'welcome'
}
function sceneFor(state,count){
  const scene=PopiStory.scene(state);
  if(count>0 && state==='steady')scene.line='I’ll stay while you work.';
  if(count===1 && state==='ready')scene.title='Let’s keep her spot warm.';
  if(count===2 && state==='ready')scene.title='One paw on the blanket.';
  if(count>0 && state==='working')scene.line='I’m warming the blanket while you work.';
  return scene
}
function popiHome(){
  const r=daily(),t=PopiStory.current(r),count=historyCount(),state=storyState(r,t,count);
  const scene=sceneFor(state,count),intro=(S.storyPage??0)<3;
  const heading=header('ADHD mode',fmt(day),btn('pop:switch',icon('Today')+' My tasks','pill right'));
  const active=t&&!intro;
  const ending=r.tasks.find(x=>x.id===r.ending&&x.done);
  const finished=ending&&!intro?'<div class="finished-task">'+icon('ok')+' '+esc(ending.name)+'</div>':'';
  return heading+'<section class="pane story" data-scene="'+state+'" aria-labelledby="popi-title">'+
    popiPicture(scene,state,intro||state==='arrival'?0:count)+
    '<div class="dialogue"><div class="words"><div class="cap speaker">'+icon('paw')+scene.speaker+'</div>'+
    '<h2 id="popi-title" tabindex="-1">'+esc(scene.title)+'</h2><p id="spoken">'+esc(scene.line)+'</p></div>'+
    (active?taskCue(t):finished)+storyActions(state,t)+'</div></section>';
}
// Change only the spoken line, never the task, animation phase or keyboard focus.
function updatePose(){
  if(reply?.state==='returning'&&Date.now()-reply.at>=12000)reply=null;
  if(page!=='Popi'||modal.open||document.hidden||reply||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
  const t=PopiStory.current(daily()),story=$('.story');
  if(!story||t?.phase!=='working'||!t.since||(S.storyPage??0)<3)return;
  const next=PopiStory.stage(t);
  if(next===story.dataset.scene)return;
  const scene=sceneFor(next,historyCount());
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
  S.storyPage=3;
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
    S.stillPopi=!$('.kitten').classList.contains('still');
    render();save();$('.motion-control')?.focus({preventScroll:true});return
  }
  const last=r.tasks.find(x=>x.id===r.ending&&x.done);
  if(action==='pick' && r.tasks.some(x=>x.id===id && x.done)){
    remember();const item=r.tasks.find(x=>x.id===id);if(r.ending===id)clearFocus(r);if(r.ending===id)clearFocus(r);item.done=false;
    modal.close();refresh();return popiTasks()
  }
  remember();reply=null;
  const respond=state=>{reply={day,id:t?.id,state,at:Date.now()}};
  switch(action) {
    case 'replay':S.storyPage=0;break;
    case 'page1':S.storyPage=1;break;
    case 'page2':S.storyPage=2;break;
    case 'understand':S.storyPage=3;respond('understood');break;
    case 'skip':case 'page3':S.storyPage=3;break;
    case 'new': S.storyPage=3;clearFocus(r);showStory();$('#literal input')?.focus();return;
    case 'pick': {
      const item=r.tasks.find(x=>x.id===id);
      if(!item)return;
      S.storyPage=3;PopiStory.select(r,item); break;
    }
    case 'start': PopiStory.select(r,t,'working');break;
    case 'return': PopiStory.select(r,t,'working');respond('returning');break;
    case 'pause': PopiStory.select(r,t,'paused');break;
    case 'tired': case 'distracted': case 'big':
      PopiStory.select(r,t,'paused');respond(action);break;
    case 'step': t.step='';PopiStory.select(r,t,'paused');t.atStep=true;break;
    case 'done': PopiStory.finish(r,t);break;
    case 'reveal': r.epilogue=1;break;
    case 'listen': r.epilogue=2;break;
    case 'close': r.epilogue=3;break;
    case 'rest': r.resting=true;break;
    case 'reopen': if(!last)return;last.done=false;PopiStory.select(r,last,'paused');break;
    default: return;
  }
  showStory();
}
