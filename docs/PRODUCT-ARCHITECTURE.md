# Court IQ | Product architecture

Version 2.0 — consolidated, 2026-12-13. This document describes the application as it actually is. Earlier integration plans are kept in `archive/superseded-docs/` and `archive/integration-package/` for history only.

## 1. Authoritative source and ownership
- **The application** is `index.html` at the project root: one self-contained HTML file. All development happens in this file.
- **Origin:** it is the former Court IQ Integrated V4, adopted as the baseline on 2026-12-13, plus the consolidation cleanup recorded in `CHANGELOG.md`.
- **Governing documents** (all in `docs/`):
  - `BASKETBALL-CURRICULUM-STANDARD.md`: all basketball instructional content. `BASKETBALL-CURRICULUM-MAP.md` is its internal concept inventory.
  - `DEVELOPMENT-STANDARD.md`: basketball behaviour, authored logic, geometry, validation and the project workflow.
  - `PRODUCT-DESIGN-STANDARD.md`: visual identity and interface patterns.
  - This architecture document.
  - `CHANGELOG.md` and `PROJECT-STATUS.md`.
- **Historical applications** (original app, Integrated V1–V4) are read-only, in `archive/applications/`.
- **No build system, framework, package manager, Git or hosting** is used. The file opens directly in a browser. For testing, serve the folder from `127.0.0.1`.

## 2. Project structure
```text
Basketball Playbook/                 (project folder; location unchanged)
  index.html                         authoritative application
  README.md                          pointer to the above
  docs/                              governing standards, changelog, status
  reference/
    court-iq-design-v2.html          approved design prototype (supplied in the integration package)
    screenshots/                     representative screenshots of the approved state
  archive/
    applications/                    index-original.html (pre-Court IQ app), court-iq-integrated.html (V1) … -v4.html
      index-checkpoints/             pre-integration recovery copies of the original app, kept as found
    reports/                         V1–V4 implementation and validation reports
    review-screenshots/              screenshot evidence from every phase
    build-layers/                    scripts and CSS/JS layers that generated V1–V4 (historical; no longer used)
    integration-package/             the original Court IQ integration package (brief, standards, source, references)
    superseded-docs/                 standards as they were before consolidation
  backups/
    2026-12-13-pre-consolidation/    full recovery copy taken before consolidation, with MANIFEST.sha256
```

## 3. Current product
Art of the Game (formerly Court IQ) is a basketball education, teaching and development platform supported by coaching software. Its positioning, five pillars and roadmap are in `PRODUCT-BACKLOG.md` ("Strategic direction and roadmap"). The table below describes the interface as measured on 2026-12-13; later areas are in §8 and `CHANGELOG.md`.

| Area | Interface type | What it does |
|---|---|---|
| Overview (`#/overview`) | Content discovery | Hero; Learn (Explore the Game Your Way: Foundations, Basketball IQ); Teach panel (Practice Planner, Drill Library, Analytics). The Create panel (Play Studio) is kept in code and not shown (`OV_STUDIO`) |
| Basketball IQ library (`#/library`) | Content discovery | Concept cards with runtime thumbnails, search, category and status filters, state restored on return |
| Interactive lessons (`#rules/<id>`, route `lesson`) | Instructional | IF statement, court, playback, authored decisions, alternative outcomes and defensive reactions, commentary, coaching details, Lessons drawer, presentation mode |
| Concept pages (reference and planned) | Instructional | Definition, options and cues where authored; availability chip; no court or presentation for concepts without a scene |
| Offensive Activation (`#/activation`) | Instructional | Collection of Wing Entry, Dribble Handoff and High 5 side by side: court, purpose, Play / Restart, and each play's existing decisions as choices (2026-12-17) |
| Coaching Resources (`#/resources`) | Content discovery | Offensive actions, with links to where each is shown |
| Play Studio (`#/studio`) | Play creation | Editor, New play, Edit, Duplicate, Delete, video / GIF / play-code export, custom play list |

**Content.** Measured in the library on 2026-12-13: 29 concepts. By category: Activation 4, Reads 5, Actions 14, Principles 6, Continuity 1. Five concepts are interactive:
- Initiate the Offense
- Dribble Handoff
- High 5 Entry
- Middle Penetration (four defensive reactions)
- Help Defender Reads

Interactive activation entries also pause at authored decisions. Five of the six principles are planned. Curriculum detail lives in `window.OA_RULES` and `BUILTIN`; see the Development Standard.

## 4. Deferred and hidden functionality
The code and data for these features are kept, but they are not part of the current product.

| Feature | State | How it is reached |
|---|---|---|
| Play Studio (editor, custom plays, export) | Temporarily out of the active product (2026-12-17): hidden from navigation and the Overview; code unchanged | `#/studio` |
| My Playbook (saved concepts and custom plays) | Hidden from navigation | `#/playbook` |
| Concept bookmarks (`ciq-bookmarks`) | Buttons hidden; data untouched | My Playbook page only |
| My Team | Hidden preview page | `#/team` |
| Player view | Header button hidden | Code only |
| Edit / duplicate / export in instructional views | Hidden outside Play Studio | Play Studio |
| Shared playbook storage (`window.claude.use('db')`) | Used automatically only when the page runs inside a Claude artifact host that provides it; otherwise local storage | Automatic |
| Accounts, assignments, progress, analytics, team management, licensing, payments, hosting | Not built | — |

Re-promoting any hidden feature is a product decision. Product sequencing follows the roadmap in `PRODUCT-BACKLOG.md` ("Strategic direction and roadmap"). Initial analytics is Phase 1; hosting, accounts, sharing and subscriptions are Phase 5; Play Studio expansion and player-facing learning are Phase 6. Team management is not prioritized.

## 5. Technical architecture (review, 2026-12-13)

**File anatomy** (`index.html`, about 256 KB and 2,640 lines)
- **One `<style>` block**, in this order: the original engine styles, then the Court IQ product layer (tokens, themes, shell), then the V2, V3 and V4 sections. About 60 `!important` declarations, mostly in the V2–V4 layers, where they override earlier rules.
- **Script block 1, `rules-library`:** the `window.OA_RULES` data (categories, types, actions, rules).
- **Script block 2, the main script.** One block scope containing:
  - The engine: geometry, `BUILTIN` scenes, `flatten` / `compile`, canvas rendering with a `requestAnimationFrame` loop, decisions, commentary, editor, storage and exports.
  - The product shell, followed by the V2, V3 and V4 sections.
- **Boot sequence:** `v3Pre → v4Pre → ciqBoot → v2Boot → v3Boot → v4Boot`.

**Wrapping**
Later layers change earlier behaviour by reassigning function declarations: they save the original, then replace it with a function that calls it.
- **13 wrappers:**
  - `showView`, `renderDetail` and `selectRule`: two each.
  - `ciqGo`, `renderCommentary`, `play`, `renderList`, `applyPlayMode`, `tile` and `RENDER.overview`: one each.
- **7 `RENDER.*` replacements.**
- Some earlier renderers are now dead code: the V1 Overview, and parts of the V1 library tile. They are kept only because the layers were additive.

**Rendering and animation**
- **One court canvas** (`#court`) drives lessons, activation, presentation and the editor. Sizing is done by `size()` and the V2 `relayout()`.
- **Thumbnails** reuse `drawCourt`, `flatten` and `compile` with a temporary palette swap, and are cached as data URLs. There is no second engine.

**Exports**
- Video uses `MediaRecorder`.
- GIF uses an in-file encoder.
- Play code is copied to the clipboard.
- All of these are reachable from Play Studio only.

**External dependencies**
- Google Fonts only: Bebas Neue, Manrope, JetBrains Mono, plus Oswald, Inter and Roboto for canvas labels.
- Offline, the browser falls back to system fonts. Function is unaffected, but typography and canvas label metrics change.
- There are no script libraries.

**Addresses and browser history (2026-12-16).** `navAddr` works out the address from the current page or lesson; `navOpen` opens an address; `navMark` records a visit. New pages are covered automatically. A new kind of lesson inside a page needs its id in `navAddr` and `navOpen`, and a `navMark` where it opens. Never call `navMark` from playback or decisions, and do not write to `history` elsewhere. Lesson keys and ids are public addresses: do not rename them.

## 6. Data and persistence

| Key | Contents | Written by |
|---|---|---|
| `bb-plays` | Custom plays (array of play objects; format unchanged since the original app) | Play Studio save / delete |
| `bb-last` | Last play shown | Engine |
| `bb-opt` | Engine display options | Engine |
| `ciq-prefs` | Theme, navigation collapse, last item, migration flag | Shell |
| `ciq-bookmarks` | Concept bookmarks (hidden feature) | Shell |
| `ciq-theme`, `ciq-v2-saved` | Read once to migrate design-prototype settings, never written | Shell |
| `aotg-practice` | Coach drills, practice plans and the category list, in one versioned record. Created on first save. `aotg-practice-unreadable` keeps a damaged record when a backup is restored | Practice data; Drill Library page |

**Where data lives**
- **localStorage belongs to the browser origin, not to a file.**
  - Over `http://127.0.0.1:<port>`, every file in the folder shares one store. This was verified on 2026-12-13: a play saved in `archive/applications/court-iq-integrated-v4.html` appeared in `index.html`, and the theme carried over.
  - On `file://`, browsers differ: Chromium generally shares storage across local files, while other browsers may scope it more narrowly. This was **not tested**. Moving V4 to `index.html` in the same folder does not change the origin in any browser that shares `file://` storage.
- **Inside a Claude artifact host**, custom plays are stored in that host's shared database. That data is separate from local files and is not affected by this consolidation.

**Non-destructive recovery** (proposal; not implemented)
If plays appear to be missing after moving to `index.html`:
1. Open the archived file the way the coach used it before (same browser, same address style). The data was never deleted.
2. If it is there and not in `index.html`, the origins differ. In the old location, copy the value of `bb-plays` from the browser's developer tools.
3. In `index.html`, merge that value into `bb-plays` by play `id`, without overwriting newer entries, then reload.

A built-in import is out of scope until Play Studio work begins.

## 7. Maintainability recommendation
Consolidate gradually, inside the same single file, as part of planned work. Avoid a big-bang refactor.
1. **When a feature is next touched, fold its wrappers into the original function.** Start with Play Studio, which owns `renderDetail`, `renderList` and `applyPlayMode`. Each fold removes one layer and is validated with the same regression list.
2. **Retire version labels in comments.** Rename the V2–V4 sections by purpose (workspace, dashboard and library, instructional navigation), and merge the six boot functions into one ordered `boot()`.
3. **Merge CSS by component** (library, lesson bar, decisions, navigation), so each rule has one home and `!important` can be reduced.
4. **Delete dead renderers** (the V1 Overview) only after a regression pass confirms nothing calls them.
5. **Keep a single file** until Play Studio needs more. If a split is ever approved, the natural seams are the rules data, the engine, the shell, and the Studio, served as plain files without a build step.

## 8. Connected Drill Library and Practice Planner (approved 2026-12-14; both built, Practice Planner approved 2026-12-15)
**Instructional formats (approved 2026-12-14):**
- Explain & Compare, Explain & Demonstrate and Explore & Decide share one source of basketball truth: the authored scene records.
- A demonstration is referenced by scene, option and outcome, never copied. Defensive Denial (Lab Experiment 03) compiles the Help Defender Reads "Overplay / denial · Backdoor · Lane open" sequence in place, and the Drill Library and Practice Planner should reference demonstrations the same way.

**Drill Library built 2026-12-15 (pending review).** Page `drills`, block DRILL LIBRARY in `index.html`. It stores only through PRACTICE DATA.
- Categories hold an ordered list of group names. An entry marked `tagOnly` (Full Court, coaches' own tags) is a secondary tag only.
- Renaming a category or group updates library drills, never saved plans. Deleting one keeps its drills.
- A curated drill's playable demonstration is listed in `DL_DEMOS` by drill id and uses the shared Lab player. Denial & Backdoor Reads is the first (`DBR`, built with `actBuild`; X2 and the ball follow their own authored tracks).
- Curated drills go in `AOTG_DRILLS` (coach-approved only). Coaches cannot edit them; customizing saves a separate copy.
- The coach's 64 original Rosterly drills are in `MY_ORIGINALS`, with permanent `ros_` ids. `pdImportOriginals` adds them as coach drills the first time the page opens in a browser and records that in `imports`, so edits and deletions stay. They are not curated content.
- `DL.pick` holds the drill ids being selected; "Add to practice" passes them to `plFromLibrary`.

**Practice Planner (page `planner`, block PRACTICE PLANNER — LOGIC)**
- `PL.draft` is the practice being edited. Only `plSave` writes it, through `pdSavePlan`. `plStash` mirrors it to `sessionStorage` (`aotg-practice-draft`), so it belongs to one tab and is not part of backups.
- It shares the Drill Library's dialog (`dlOpen`), drill details (`dlBody`), search (`dlHas`), and the tag, lesson and link pickers (`dlTagBox`, `dlRefBox`, `dlLinkBox`). Drill Library styles apply to both pages.
- `plRes` gathers an activity's own lessons and links with its drills'. `plGo` opens one; `#ppBack` returns.
- `plGrip` adds a drag handle (pointer events, mouse and touch) to an item of one list. `plReorder` moves it in the draft and redraws without closing sections or moving the page. The up and down buttons use the same move and are the keyboard alternative.
- **Analytics tab** (block PRACTICE ANALYTICS — LOGIC). `pdAnalyze(plans, {status, measure, from, to})` in PRACTICE DATA does all the counting; the tab only displays it. It reads saved practices each time, stores nothing and ignores the practice being edited.
  - Minutes come from the activity, once, for its primary category. Concepts (activity and drill tags, except the activity's own primary) and drills (by library id) count distinct practices.
  - Planned and completed practices are never mixed, and actual minutes never borrow planned ones. A blank actual is missing; a recorded 0 means skipped, so that activity's tags and drills do not count.
  - The actual average uses fully recorded practices only. Undated practices are left out of date ranges and weeks. Weeks run Monday to Sunday. Names follow the current category, tag or drill.
- Printing is the PRINT — LOGIC block. `plPrint` (Practice Plan, Teaching Plan) and `prDrillPrint` (Drill Sheet) open the options, fill `#ppPrint` and print it alone through `prGo`. Choices (`PR`) last until the page is reloaded and are not saved.
- `prDiagram` returns frames of an existing demonstration (one per authored phase, with its note) or the opening of a Basketball IQ scene; `prCanvas` draws them with the engine in a white palette and restores the colors. A resource without either prints by title only.

**Foundation built 2026-12-15 (pending review).** The PRACTICE DATA block in `index.html`; check it with `node tools/practice-data-check.js`.
- Field names follow Rosterly's drills, plans and slots so its screens can be adapted. Minutes are numbers; category and group are fields on the drill.
- **Time:** an activity's minutes go to its one primary category. Secondary tags never carry minutes. Coaches are never asked to divide minutes. Planned and actual minutes are separate; a blank actual stays blank.
- **History:** drills are copied into a plan with their source id. A completed practice accepts actual minutes and a reflection; its plan is locked until reopened.
- **Backup:** one file. Restoring adds what is missing and never replaces or deletes.
- **Links:** `demo:thru`, `foundation:floor-spacing`, `rule:OA-R001`, `action:screenDown`, `play:pg-01`. Keys are permanent; lesson numbers and locations may change.

This is a committed core component; the full requirements are in `PRODUCT-BACKLOG.md`. These notes are constraints to carry into a future implementation brief, not a design.

- **Independence:** it runs entirely inside Art of the Game. There is no runtime dependency on Rosterly.
- **Reuse first:** the Practice Plans and Drill Library in Rosterly's `comms.html` are evaluated before anything is built: code, dependencies, data structures and interface components. Reused parts are adapted to the Art of the Game design language. Rosterly's team-management code is not brought over.
- **Drill–concept links:** many-to-many, referencing the existing stable identifiers: rule ids such as `OA-R001`, action keys, scene ids, and Foundations lessons as they gain identifiers. Existing identifiers are not renamed to suit drills.
- **Library drill vs. plan activity:** adding a library drill to a plan copies its content into the plan, keeping a reference to its source.
  - Edits inside a plan change only that plan.
  - Custom drills and free-form activities are first-class activities.
- **Historical integrity:** a saved or completed practice is a self-contained record of activities, durations, notes, emphasis and reflection. Library updates never rewrite it. Any "update from library" action is explicit and offered per activity.
- **Persistence:**
  - New storage keys or stores are added alongside the existing ones in §6. The existing keys (`bb-plays`, `ciq-bookmarks`, `ciq-prefs`, …) and their formats stay unchanged.
  - Reliable persistence, with the same origin caveats as §6, plus backup and export, is part of the implementation brief, not an afterthought.
- **Printing:** a print stylesheet for plans. No server is required.
- **Discovery:** lessons may link to their related drills. Those links appear only once drills exist: no placeholders.

## 9. Action Engine: experimental, Basketball Lab only (2026-12-21; paused, not coach-approved)

**Paused 2026-12-21.** The coach did not approve the prototype described here. Its unit, one player's path to a well-spaced spot, is the main fault. The proposed replacement, awaiting approval, makes the unit a five-player situation, and the engine chooses only between approved situations and connections. Assessment and plan: `PRODUCT-BACKLOG.md`.

The first pilot of the Action Engine is a Continuous Motion mode in the private Lab (`#continuous-motion`): five offensive players, generated as it runs, until paused. It is **not approved, not in AOTG and not published**. No defense, shots or possession resets.

| Layer | Answers | Where |
|---|---|---|
| Positioning | Where players should be | `AOTG_COURT`, `AOTG_POS` |
| Movement | How players move | `AOTGMovement`, `AOTG_MOVES` |
| Action | Which actions are eligible, chosen and coordinated | `AOTGAction` 0.1.1 (Lab only, BEGIN/END block) |

- **One timeline.** The engine keeps a list of moves and ball events. An action starts from the players' actual positions, and its end is the next action's start.
- **One state.** `state(t)` gives the ball, each player's position, velocity and current move, screens, active actions and spacing conflicts. The Lab's drawing code reads only this. A future defense or decision layer would read the same thing.
- **Movement stays in one place.** Spots come from the registry and paths are drawn with the Movement Engine's tools, but most paths were invented by the prototype (55% of moves); only 2% were an approved definition used as approved. The approved high ball screen and Screen Down definitions are bound to whoever is playing the action; `AOTG_MOVES` is never written to.
- **Two threads.** The ball action and up to two off-ball actions run together (a third only when the handler has no outlet or a drive is coming). Off-ball choices read the drive, the ball side, open spots and who is already moving. Holding the spacing is one of the choices.
- **Selection.** Each library entry states its preconditions, participants, space, destinations, timing, complements and completion. Eligible actions are weighted by context and recent use, chosen with a seeded random number, then checked for collisions, occupied spots, a crowded lane and the sidelines. If the check fails, another is tried.
- **Status.** *Approved*: an approved definition, its own players, its own situation. *Adapted*: approved rules with other players or from another spot. *Provisional*: built for the prototype (passes, cuts, drives, handoffs, spacing, roll and pop). Adapted and provisional movements need coach approval before they could enter `AOTG_MOVES`.
- **Check:** `node action-engine-check.js` in the Lab folder runs many long sequences and reports problems.
