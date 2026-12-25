# Popi Planner

[Open Popi Planner](https://kanishkfinds.github.io/life-dashboard/)

## The empty chair

ADHD mode begins at your first support group. Look up from your mug to meet Popi, your reminder partner. Follow her home to Two Paws Bakery, meet Milo, and start one task while she kneads cookie dough.

- Each of the six opening scenes waits for your response. Use Back or Skip intro at any point. **My tasks → Replay Popi’s story** reopens the group without changing your task. Each scene dissolves into the next over 1.35 seconds. Reduced motion disables the dissolve and defaults to still paws.
- Add a task or choose one from **My tasks**. Select **Start together** to work alongside Popi. Pause her animation separately, or pause your task and come back to it.
- **Tiny step** suggests an editable first move. **Step done** keeps the main task open. **I need a hand** offers a break, a smaller step or a reminder of where you were.
- **Task done** reveals the cookies. You can undo completion, hear what Milo said or start something else.
- Widgets, My week, Notes, Coaches and Goals remain available throughout.

## Your data

The planner runs in the browser without a server account or shared database. Tasks and progress stay in this browser on this device. Emotional replies are temporary. Unsubmitted drafts disappear on reload. **Me → Export backup** saves a JSON copy. Importing replaces the current local entries and appearance. Version 1 backups and the original browser storage key remain supported. This story saves its own place in bakeryPage, so people who saw the night train can see the new intro.

The optional voice input in the widget dashboard may use an online speech service. Popi's responses and suggestions use local rules. The illustrated scenes use three generated WebP sheets with four frames each. The two kneading frames share a masked background.

## Running and testing

Serve the repository as a static site, or open the local copy of `index.html` with the adjacent `src` and `assets` folders. To make a portable single-file copy, run `node offline.cjs > popi-planner.html`. Different locations may have separate browser storage. Export your data first.

- `src/story.js` contains the story, task transitions and step suggestions.
- `src/popi.js` and `src/popi.css` handle the companion screen and the six poses in `assets/popi.png`.
- `src/planner.js` and `src/widgets.css` handle shared data, backups, routing and the widget dashboard.
- Run `node tests/story.cjs` for the offline state and rendering checks. No dependencies are required.

The embedded Ubuntu Sans font licence is in the HTML.

## Design background

The [NIMH adult ADHD overview](https://www.nimh.nih.gov/health/publications/adhd-what-you-need-to-know) describes challenges with attention and planning. [Adult ADHD skills training](https://pmc.ncbi.nlm.nih.gov/articles/PMC3874265/) includes breaking work into smaller pieces. [Research on procrastination](https://pubmed.ncbi.nlm.nih.gov/17201571/) links delay with factors including task aversion. Scores and streaks stay in the optional dashboard. [Compulsive checking and counting](https://www.nimh.nih.gov/health/publications/obsessive-compulsive-disorder-when-unwanted-thoughts-or-repetitive-behaviors-take-over) can be part of OCD. The story is a design choice. Popi Planner is an organizational tool with no clinical validation.
