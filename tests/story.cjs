// Exercise the actual scripts with an in-memory store and a minimal DOM.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html','utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
function boot(value) {
  function node(){
    return {classList:{toggle(){},contains(){return false}},dataset:{},style:{setProperty(){}},
      showModal(){this.open=true}, close(){this.open=false},focus(){},querySelector(){return null}};
  }
  const dom=Object.fromEntries(['main','aside','dialog','#silk','#photo','#floater','.toast','#storage','#import','#upload'].map(x=>[x,node()]));
  const events={};
  const ctx=vm.createContext({
    console,assert,dom,document:{body:node(),documentElement:node(),querySelector:k=>dom[k]??null,
      addEventListener:(k,f)=>events[k]=f},window:{addEventListener(){}},
    localStorage:{getItem:()=>value,setItem:(k,v)=>value=v},
    setTimeout(){},clearTimeout(){},setInterval(){},scrollTo(){},
    submit:(id,value)=>events.submit({preventDefault(){},target:{id,querySelector:()=>({value,focus(){}})}})
  });
  for(const file of scripts)vm.runInContext(fs.readFileSync(file,'utf8'),ctx,{filename:file});
  return {run:code=>vm.runInContext(code,ctx),state:()=>value};
}

let x=boot();
x.run(`
assert.equal(page,'Popi');assert(main.innerHTML.includes('My first ADHD support group.'));
assert(!/Day plan|Save for later|Streak|Quick log|Day rings/.test(main.innerHTML));
assert(dom.aside.innerHTML.includes('ADHD mode'));assert(dom.aside.innerHTML.includes('Widgets'));
assert(!main.innerHTML.includes('New task'));
assert(!main.innerHTML.includes('kitten circle'));
act('pop:advance');assert(main.innerHTML.includes('Is this seat taken?'));
act('pop:back');assert(main.innerHTML.includes('My first ADHD'));
act('pop:advance');
`);
x=boot(x.state());
x.run(`
assert(main.innerHTML.includes('Is this seat taken?'));
for(const pose of ['bag','cookie','milo','bowl']){
 act('pop:advance');assert(main.innerHTML.includes('data-pose="'+pose+'"'));assert(validBackup(S));
}
act('pop:understand');assert(main.innerHTML.includes('Oh. You too?'));
assert(!JSON.stringify(S).includes('understood'));
submit('literal','  ');assert.equal(daily().tasks.length,0);
submit('literal','Write <article>, make notes');
assert.equal(daily().tasks.length,1);assert(main.innerHTML.includes('Write &lt;article&gt;'));
assert(main.innerHTML.includes('Chocolate chips first?'));
act('pop:tiny'); assert(modal.innerHTML.includes('type the title'));
modalHandler({step:'Open the draft',stopAt:'One paragraph'});modal.close();refresh();
assert(main.innerHTML.includes('Left paw. Right paw.'));assert(main.innerHTML.includes('Open the draft'));
let t=PopiStory.current(daily());
assert.equal(PopiStory.stage(t,t.since+45001),'steady');
assert.equal(PopiStory.stage(t,t.since+500000),'company');
assert.equal(t.done,false);assert(validBackup(S));
assert(main.innerHTML.includes('second-paw'));

act('pop:motion');assert(S.stillPopi);assert(main.innerHTML.includes('kneading still'));
act('pop:motion');assert(!S.stillPopi);
assert.equal(t.phase,'working');
`);
x=boot(x.state());
x.run(`
assert(main.innerHTML.includes('One paragraph'));
let t=PopiStory.current(daily());
for(const state of ['distracted','big','tired']){
 act('pop:help');assert(modal.innerHTML.includes('I got distracted'));
 act('pop:'+state);
 assert.equal(t.phase,'paused');assert(main.innerHTML.includes(PopiStory.scene(state).title));
 assert(!JSON.stringify(S).includes(state));
 if(state==='big'){act('pop:tiny');modalHandler({step:'Open a file',stopAt:''});modal.close();refresh()}
 else act('pop:return');
 assert.equal(t.phase,'working');assert(!t.done);
}
act('pop:step');assert(!t.done);assert(main.innerHTML.includes('One step done'));
act('pop:next');modalHandler({step:'Type the title',stopAt:''});modal.close();refresh();
act('pop:pause');assert.equal(t.phase,'paused');
act('pop:return');assert(main.innerHTML.includes('There you are.'));
act('pop:replay');assert(main.innerHTML.includes('Back to my task'));
act('pop:skip');assert.equal(t.phase,'working');assert.equal(PopiStory.current(daily()),t);
act('pop:done');assert(t.done);assert(main.innerHTML.includes('See the heart?'));
act('pop:listen');assert(main.innerHTML.includes('Next time'));
act('pop:rest');assert(main.innerHTML.includes('We can stop here'));
`);
x=boot(x.state());
x.run(`
assert(main.innerHTML.includes('We can stop here'));
act('pop:reopen');assert(!daily().tasks[0].done);
act('pop:new');assert.equal(daily().tasks.length,1);
submit('literal','Call Sam');

act('pop:switch');assert(modal.innerHTML.includes('Call Sam'));
act('pop:pick:'+daily().tasks[0].id);assert(main.innerHTML.includes('Type the title'));
act('page:Today');assert(main.innerHTML.includes('Day rings'));
for(const k of ['My week','Goals','Coaches','Edit','Notes','Me']){
 act('page:'+k);assert(main.innerHTML.length>0);assert(!main.innerHTML.includes('Yanny'));
}
act('pop:home');assert(main.innerHTML.includes('Type the title'));
let old=JSON.parse(JSON.stringify(S));old.view='Widgets';assert(validBackup(old));
let bad=JSON.parse(JSON.stringify(S));bad.days[day].tasks[0].since='oops';assert(!validBackup(bad));
const yesterday=shift(day,-1);
daily(yesterday).tasks.push({id:'older',time:'09:00',name:'Old task',cat:1,done:false});
act('earlier');act('bring:older:'+yesterday);assert.equal(daily().chosen,'older');assert.equal(daily(yesterday).tasks.length,0);
act('undo');assert.equal(daily(yesterday).tasks.length,1);
act('pop:new');assert(!main.innerHTML.includes('Call Sam'));assert(validBackup(S));
`);
const legacy=JSON.parse(x.state());legacy.view='Widgets';delete legacy.bakeryPage;legacy.storyPage=3;
assert(boot(JSON.stringify(legacy)).run('main.innerHTML').includes('My first ADHD'));
assert.equal(boot(JSON.stringify(legacy)).state(),JSON.stringify(legacy));
let later=boot();
later.run(`
for(const scene of PopiStory.intro)act('pop:advance');
assert(main.innerHTML.includes('You remembered the flour'));
assert(!validBackup({...S,bakeryPage:99}));
for(const [name,end] of [['A','done'],['B','together']]){
 submit('literal',name);act('pop:start');act('pop:done');
 assert.equal(storyState(daily(),null),end);
 if(end==='done')act('pop:listen');
 act('pop:new');
}
assert(validBackup(S));
act('pop:replay');assert(main.innerHTML.includes('My first ADHD'));
act('pop:skip');assert(!main.innerHTML.includes('My first ADHD'));
`);
console.log('Passed: entry, task steps, poses, support, pause, completion, undo, navigation, previous data and backup checks.');
