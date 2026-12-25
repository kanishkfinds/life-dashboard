# Popi Planner

[Open Popi Planner](https://kanishkfinds.github.io/life-dashboard/)

Popi is a fluffy ginger kitten with ADHD. She wants to make a nest for her knitted star. She could use some company getting started.

## Work with Popi

ADHD mode opens by default. Enter one task, then choose **Start together**. Popi fluffs her blanket and brings her star while you work. Her pictures change quietly, with no countdown. A saved task stays open until you mark it done.

- **Tiny step** suggests one small action you can edit. A stopping point is optional. **Step done** leaves the main task open.
- **I need a hand** offers short replies for distraction, overwhelm or tiredness. You can pause without losing your place.
- **Task done** finishes the story. You can rest with Popi, add another task or undo completion.
- **Widgets → My tasks** lets you select, edit, schedule or reopen a task. Adding another task keeps unfinished ones here. Use **Earlier tasks** to bring one over from a past day.
- **Widgets → All widgets** opens the desktop dashboard with quick entry, habit tracking and progress rings. The menu also contains the calendar, goals, notes, coaches and settings. Choose **ADHD mode** in the sidebar to return to Popi.

## Your data

The planner runs in the browser without a server account or shared database. Tasks and progress stay in this browser on this device. Emotional replies are temporary. Unsubmitted drafts disappear on reload. **Widgets → Settings & backup → Export backup** saves a JSON copy. Importing replaces the current local entries and appearance. Version 1 backups and the original browser storage key remain supported.

The optional voice input in the widget dashboard may use an online speech service. Popi's responses and suggestions use local rules. The kitten portraits are generated illustrations in a photographic style.

## Running and testing

Serve the repository as a static site, or open the local copy of `index.html` with the adjacent `src` and `assets` folders. To make a portable single-file copy, run `node offline.cjs > popi-planner.html`. Different locations may have separate browser storage. Export your data first.

- `src/story.js` contains the story, task transitions and step suggestions.
- `src/popi.js` and `src/popi.css` handle the companion screen and the nine portraits in `assets/popi.png`.
- `src/planner.js` and `src/widgets.css` handle shared data, backups, routing and the widget dashboard.
- Run `node tests/story.cjs` for the offline state and rendering checks. No dependencies are required.

The embedded Ubuntu Sans font licence is in the HTML.

## Design background

The [NIMH adult ADHD overview](https://www.nimh.nih.gov/health/publications/adhd-what-you-need-to-know) describes challenges with attention and planning. [Adult ADHD skills training](https://pmc.ncbi.nlm.nih.gov/articles/PMC3874265/) includes breaking work into smaller pieces. [Research on procrastination](https://pubmed.ncbi.nlm.nih.gov/17201571/) links delay with factors including task aversion. Scores and streaks stay in the optional dashboard. [Compulsive checking and counting](https://www.nimh.nih.gov/health/publications/obsessive-compulsive-disorder-when-unwanted-thoughts-or-repetitive-behaviors-take-over) can be part of OCD. The story is a design choice. Popi Planner is an organizational tool with no clinical validation.
