// Exercise the actual scripts with an in-memory store and a minimal DOM.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html','utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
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
assert.equal(page,'Popi'); assert(main.innerHTML.includes('I have ADHD'));
assert(!/Day plan|Save for later|Streak|Quick log|Day rings|My week/.test(main.innerHTML));
assert.equal(dom.aside.innerHTML,'');
submit('literal','  ');assert.equal(daily().tasks.length,0);
submit('literal','Write <article>, make notes');
assert.equal(daily().tasks.length,1);assert(main.innerHTML.includes('Write &lt;article&gt;'));
assert(main.innerHTML.includes('My star needs a nest'));
act('pop:tiny'); assert(modal.innerHTML.includes('type the title'));
modalHandler({step:'Open the draft',stopAt:'One paragraph'});modal.close();refresh();
assert(main.innerHTML.includes('I’ll fluff'));assert(main.innerHTML.includes('Open the draft'));
let t=PopiStory.current(daily());
assert.equal(PopiStory.stage(t,t.since+45001),'carrying');
assert.equal(PopiStory.stage(t,t.since+500000),'settling');
assert.equal(t.done,false);assert(validBackup(S));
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
act('pop:step');assert(!t.done);assert(main.innerHTML.includes('One step together'));
act('pop:next');modalHandler({step:'Type the title',stopAt:''});modal.close();refresh();
act('pop:pause');assert.equal(t.phase,'paused');
act('pop:return');assert(main.innerHTML.includes('I brought my star'));
act('pop:done');assert(t.done);assert(main.innerHTML.includes('We did it'));
act('pop:rest');assert(main.innerHTML.includes('So cozy'));
`);
x=boot(x.state());
x.run(`
assert(main.innerHTML.includes('So cozy'));
act('pop:reopen');assert(!daily().tasks[0].done);
act('pop:new');assert.equal(daily().tasks.length,1);
submit('literal','Call Sam');
act('pop:menu');assert(modal.innerHTML.includes('All widgets'));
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
const legacy=JSON.parse(x.state());legacy.view='Widgets';
assert.equal(boot(JSON.stringify(legacy)).run('page'),'Popi');
assert.equal(boot(JSON.stringify(legacy)).state(),JSON.stringify(legacy));
console.log('Passed: entry, task steps, poses, support, pause, completion, undo, navigation, previous data and backup checks.');
