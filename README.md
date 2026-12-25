# Popi Planner

[Open Popi Planner](https://kanishkfinds.github.io/life-dashboard/)

## The night train

Popi promised a warm bed to a kitten named Miso. The train is on its way. Popi has spent all evening trying to start.

**ADHD mode** opens in the same planner as your widgets. Follow Popi's conversation at your own pace or choose **Go to tasks**. Your place in the story is saved. Use **My tasks → Replay Popi’s story** to hear the opening again.

- Add a task or choose an existing one in **My tasks**. **Start together** starts a two-frame loop of Popi kneading the blanket. **Pause animation** stops the motion while your task stays active. The animation starts still if your device requests reduced motion.
- **Tiny step** suggests an editable first action. **Step done** leaves your main task open. Choose **I need a hand** to find a smaller step, pause or get back on track.
- **Task done** completes the task and advances the story. Follow the first ending to meet Miso. Further tasks bring short follow-up scenes. **Undo completion** reopens the task.
- Switch to **Widgets** for the dashboard. The same navigation, theme controls and saved data follow you through the week, notes, coaches and goals.

## Your data

The planner runs in the browser without a server account or shared database. Tasks and progress stay in this browser on this device. Emotional replies are temporary. Unsubmitted drafts disappear on reload. **Me → Export backup** saves a JSON copy. Importing replaces the current local entries and appearance. Version 1 backups and the original browser storage key remain supported.

The optional voice input in the widget dashboard may use an online speech service. Popi's responses and suggestions use local rules. The kitten portraits are generated illustrations arranged in a six-pose sprite sheet.

## Running and testing

Serve the repository as a static site, or open the local copy of `index.html` with the adjacent `src` and `assets` folders. To make a portable single-file copy, run `node offline.cjs > popi-planner.html`. Different locations may have separate browser storage. Export your data first.

- `src/story.js` contains the story, task transitions and step suggestions.
- `src/popi.js` and `src/popi.css` handle the companion screen and the six poses in `assets/popi.png`.
- `src/planner.js` and `src/widgets.css` handle shared data, backups, routing and the widget dashboard.
- Run `node tests/story.cjs` for the offline state and rendering checks. No dependencies are required.

The embedded Ubuntu Sans font licence is in the HTML.

## Design background

The [NIMH adult ADHD overview](https://www.nimh.nih.gov/health/publications/adhd-what-you-need-to-know) describes challenges with attention and planning. [Adult ADHD skills training](https://pmc.ncbi.nlm.nih.gov/articles/PMC3874265/) includes breaking work into smaller pieces. [Research on procrastination](https://pubmed.ncbi.nlm.nih.gov/17201571/) links delay with factors including task aversion. Scores and streaks stay in the optional dashboard. [Compulsive checking and counting](https://www.nimh.nih.gov/health/publications/obsessive-compulsive-disorder-when-unwanted-thoughts-or-repetitive-behaviors-take-over) can be part of OCD. The story is a design choice. Popi Planner is an organizational tool with no clinical validation.
