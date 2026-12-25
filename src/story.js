'use strict';
// A scene contains the pose, spoken lines and (occasionally) a second speaker.
// The story remembers its place, never the reader's emotional responses.
const PopiStory = (() => {
  const portraits = {
    circle: 'From your chair, you see your paws around a mug, a circle of cats and an empty seat.',
    chair: 'A rain-soaked orange cat in a lavender scarf stops beside the empty chair.',
    bag: 'Popi searches through the loose recipe cards in her bag.',
    cookie: 'Popi holds out a cookie to you.',
    milo: 'Popi and Milo stand behind their kitchen counter with a basket of cookies.',
    bowl: 'Popi rests her chin on the counter, staring at an empty mixing bowl.',
    ready: 'Popi points to the chocolate chips beside a bowl of flour.',
    kneading: 'Popi kneads chocolate chip cookie dough with alternating paws.',
    tray: 'Popi holds up a tray of golden cookies. One is shaped like a heart.',
    sleeping: 'Popi naps on a lavender blanket by the kitchen window.'
  };
  const intro = ['circle','chair','bag','cookie','milo','bowl'];
  const scenes = {
    circle: ['circle','My first ADHD support group.','I hold my tea with both paws. The chair beside me is empty.','Tuesday evening'],
    chair: ['chair','Is this seat taken?','I’m Popi. Sorry, I… oh. I’m dripping on you.'],
    bag: ['bag','I wrote down my introduction.','I’ve found six cookie recipes. No introduction.'],
    cookie: ['cookie','They paired us up!','We’re reminder partners. Tomorrow, remind me to get the flour?'],
    milo: ['milo','Morning, partner.','That’s my husband, Milo. I bake the cookies. He sells them.','Popi · The next morning'],
    bowl: ['bowl','I told Milo I’d started.','I’ve been staring at this bowl for an hour. I was scared to tell him.'],
    understood: ['ready','Oh. You too?','Let’s start quietly. I’ll get the flour. What’s yours?'],
    invite: ['ready','You remembered the flour!','I’ll remember your first step. What are you working on?'],
    welcome: ['ready','I saved you a seat.','I’ve got a batch to bake. What’s your one thing?'],
    ready: ['ready','Chocolate chips first?','You start yours. I’ll start mine.'],
    working: ['kneading','Left paw. Right paw.','I got my paws in the dough. I’ll stay while you work.'],
    steady: ['kneading','The dough’s getting softer.','Still here with you.'],
    company: ['kneading','One batch at a time.','We can work quietly.'],
    distracted: ['ready','I lost my place too.','Oh, right. Chocolate chips. Here’s where you were.'],
    big: ['bowl','I keep seeing the whole order.','One scoop of flour. What’s your smallest step?'],
    tired: ['sleeping','Let’s rest.','I’ll keep our place.'],
    paused: ['sleeping','I saved your spot.','Come back when you’re ready.'],
    returning: ['kneading','There you are.','Here’s where we left off.'],
    step: ['ready','One step done.','Another little step, or is that enough?'],
    done: ['tray','See the heart?','That one’s yours. I finally told Milo how hard it was to start.'],
    reply: ['milo','“Next time, I’ll sit with you.”','That’s what he said. Just like you did at the group.'],
    together: ['tray','Another batch together.','I saved you the heart again.'],
    nap: ['sleeping','We can stop here.','There’s a warm spot by the window.']
  };
  function scene(state) {
    const [pose,title,line,speaker='Popi']=scenes[state];
    return {pose,title,line,speaker,alt:portraits[pose]};
  }
  function suggest(name) {
    const cues = [
      [/\b(email|mail|reply|message|text)\b/i, 'Open a draft and type a greeting.'],
      [/\b(clean|tidy|declutter|organize|organise)\b/i, 'Put one thing back in its place.'],
      [/\b(laundry|wash|fold)\b/i, 'Pick up one item.'],
      [/\b(study|learn|revise|exam|homework|read)\b/i, 'Open the page and read one line.'],
      [/\b(gym|walk|workout|exercise|run)\b/i, 'Put your shoes by the door.'],
      [/\b(call|phone|book|appointment)\b/i, 'Find the number or booking page.'],
      [/\b(write|draft|presentation|report|outline|essay|slides)\b/i, 'Open a document and type the title.'],
      [/\b(cook|meal|bake)\b/i, 'Take out one ingredient.'],
      [/\b(code|debug|build|website)\b/i, 'Open the project.']
    ];
    return cues.find(([pattern]) => pattern.test(name))?.[1] || 'Get one thing you need to start.';
  }
  function stage(task, now = Date.now()) {
    if (task.atStep) return 'step';
    if (task.phase === 'paused') return 'paused';
    if (task.phase !== 'working') return 'ready';
    const elapsed = now - (task.since ?? now);
    if (elapsed >= 120000) return 'company';
    if (elapsed >= 45000) return 'steady';
    return 'working';
  }
  function current(record) {
    return record.tasks.find(t => !t.done && t.id === record.chosen);
  }
  function clear(record) {
    for (const item of record.tasks) {
      delete item.phase;
      delete item.atStep;
      delete item.until;
      delete item.since;
    }
    delete record.chosen;
    delete record.resting;
    delete record.ending;
    delete record.epilogue;
  }
  function select(record, task, phase) {
    clear(record);
    record.chosen = task.id;
    if (phase) task.phase = phase;
    if (phase === 'working') task.since = Date.now();
  }
  function finish(record, task) {
    clear(record);
    task.done = true;
    task.withPopi = true;
    task.baked = true;
    record.ending = task.id;
  }
  return {intro, scene, suggest, stage, current, clear, select, finish};
})();
