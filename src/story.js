'use strict';
// A scene contains the pose, spoken lines and (occasionally) a second speaker.
// The story remembers its place, never the reader's emotional responses.
const PopiStory = (() => {
  const portraits = {
    hiding: 'Popi rests her chin on a folded blanket, ears down.',
    listening: 'Popi tilts her head toward you.',
    looking: 'Popi lifts a paw toward the night sky.',
    kneading: 'Popi kneads the blanket with alternating paws.',
    home: 'Miso, a little grey kitten, sleeps tucked against Popi.'
  };
  const scenes = {
    letter: ['hiding', 'I told her it was ready.', 'Miso’s on the night train. I promised her a warm bed.'],
    truth: ['hiding', 'I haven’t unfolded the blanket.', 'I have ADHD. I’ve spent all evening telling my paws to move.'],
    secret: ['listening', 'I say “almost done” when I haven’t started.', 'I’m scared she’ll think I don’t care.'],
    invite: ['listening', 'It’s easier with you here.', 'I’ll try one corner. What do you want to start?'],
    understood: ['listening', 'I thought it was just me.', 'I’ll try one corner. What’s one thing we can start together?'],
    welcome: ['listening', 'I left a spot for you.', 'Miso’s out exploring. I’m warming the blanket for her.'],
    second: ['looking', 'Miso asked me to save her seat.', 'Then she whispered, “Never mind.” I take back my asks, too.'],
    third: ['listening', 'We made up a signal.', 'One paw on the blanket means “sit with me.” No explaining.'],
    ready: ['listening', 'One corner. One small start.', 'I’ll make biscuits. You can take the first step.'],
    working: ['kneading', 'Left paw. Right paw.', 'That first fold finally moved. I’m here while you work.'],
    steady: ['kneading', 'This corner’s getting soft.', 'I can hear the train now. Keep going at your pace.'],
    company: ['kneading', 'I’m still here.', 'We can work quietly for a bit.'],
    distracted: ['looking', 'I followed a moth.', 'I lost my place, too. Let’s come back to this one thing.'],
    big: ['hiding', 'I keep seeing the whole blanket.', 'What if we just pick up one corner?'],
    tired: ['hiding', 'My paws need a rest.', 'I’ll keep our place. No rush.'],
    paused: ['listening', 'I kept our place.', 'The blanket can wait.'],
    returning: ['kneading', 'There you are.', 'Same corner. We can start again.'],
    step: ['looking', 'One corner down.', 'Was that enough, or is there another step?'],
    arrival: ['looking', 'I hear little paws!', 'The bed’s still lumpy. I’m going to open the door anyway.'],
    done: ['home', 'She picked the lumpy corner.', 'I told her I’d got stuck. She tucked her nose under my chin.'],
    rest: ['home', '“I nearly missed the train.”', '“I was afraid you didn’t really want me here.”', 'Miso'],
    close: ['home', 'I made room. She stayed.', 'Having you here helped me start. Tomorrow, I’ll save you a spot.'],
    secondDone: ['home', 'I saved her seat anyway.', 'She came back with a second blanket. It was for me.'],
    thirdDone: ['home', 'One paw on the blanket.', 'Miso scooted over before I could even ask.'],
    together: ['home', 'There’s room for all of us.', 'I’m glad you sat with me today.'],
    nap: ['home', 'We can stop here.', 'I’ll be here when you come back.']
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
    record.ending = task.id;
  }
  return {scene, suggest, stage, current, clear, select, finish};
})();
