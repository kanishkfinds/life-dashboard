'use strict';
// Popi's story has no network or DOM dependencies. The nine stills are numbered
// left to right, starting at the top of the square contact sheet.
const PopiStory = (() => {
  const portraits = [
    'Popi, a fluffy ginger kitten, tilts her head toward you.',
    'Popi studies a little pink star between her paws.',
    'Popi kneads the pink blanket with both paws.',
    'Popi looks up, one curious paw in the air.',
    'Popi peeks out from under the blanket.',
    'Popi gives a big sleepy yawn.',
    'Popi carries her knitted star back to the blanket.',
    'Popi cuddles the star in her new nest.',
    'Popi sleeps with her nose against the star.'
  ];
  const scenes = {
    hello: [0, 'Hi, I’m Popi.', 'I have ADHD. I’m stuck today.', 'Will you do this with me?'],
    welcome: [0, 'Hi again!', 'Want to team up?'],
    ready: [1, 'My star needs a nest.', 'Help me get started?'],
    working: [2, 'I’ll fluff the blanket.', 'You do your bit. I’m right here.'],
    carrying: [6, 'Got my star!', 'Still here with you.'],
    settling: [7, 'I’m keeping you company.', 'Take your time.'],
    distracted: [3, 'Ooh, a bird!', 'I lost my place too. Back together?'],
    big: [4, 'It feels big to me too.', 'One paw at a time?'],
    tired: [5, 'I’m sleepy too.', 'Let’s take a break.'],
    paused: [8, 'I saved our spot.', 'Come back when you’re ready.'],
    returning: [6, 'I brought my star.', 'Let’s pick up here.'],
    step: [7, 'One step together!', 'More to do, or all done?'],
    done: [7, 'We did it!', 'You helped me make my nest.'],
    rest: [8, 'So cozy. Thank you.', 'Let’s rest here.']
  };
  function scene(state) {
    const [photo, title, ...lines] = scenes[state];
    return {photo, title, lines, alt: portraits[photo]};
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
    if (task.phase === 'paused') return 'paused';
    if (task.phase !== 'working') return 'ready';
    const elapsed = now - (task.since ?? now);
    if (elapsed >= 120000) return 'settling';
    if (elapsed >= 45000) return 'carrying';
    return 'working';
  }
  function current(record) {
    return record.tasks.find(t => !t.done && t.id === record.chosen);
  }
  function clear(record) {
    for (const item of record.tasks) {
      delete item.phase;
      delete item.until;
      delete item.since;
    }
    delete record.chosen;
    delete record.resting;
    delete record.ending;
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
    record.ending = task.id;
  }
  return {scene, suggest, stage, current, clear, select, finish};
})();
