# Court IQ | Project status

*Updated 2026-12-16 for the visual identity work. Dated sections below are the record as of their dates.*

## Strategic direction and current phase (2026-12-16)
- **Direction:** Art of the Game is a basketball education, teaching and development platform supported by coaching software. The authoritative positioning, pillars, principles and six-phase roadmap are in `PRODUCT-BACKLOG.md` ("Strategic direction and roadmap").
- **Current phase: 1, Complete the Coaching Foundation.**

| Pillar | Status |
|---|---|
| Foundations | Eleven lessons drafted on the experiment branch. Perception & Awareness (second) approved 2026-12-16. Defensive Objective (eleventh, first on defense) approved 2026-12-16 |
| Basketball IQ | Developed lessons and demonstrations; expansion is Phase 2 |
| Drill Library | Built. Category index layout approved 2026-12-16 (Design Standard §13.11). One curated drill, approved: Denial & Backdoor Reads |
| Practice Planner | Built and approved, with history, drag-and-drop and three print formats. Analytics tab approved 2026-12-16 |
| Play Studio | Temporarily out of the active product (2026-12-17): hidden from navigation and the Overview; editor, route `#/studio` and saved plays kept. Expansion is Phase 6 |

- **Now:** initial Practice Analytics is built and approved (2026-12-16). Next, about 70% of effort goes to curriculum, curated drills and connected teaching resources.
- **Our Philosophy and Overview proportions (approved 2026-12-16; design refinement phase 1 complete):** smaller headlines, tighter spacing, and the Baseline Penetration recognition state in the Philosophy court. Design Standard §13.6.
- **Our Philosophy (approved 2026-12-16):** restyled as the opening editorial. Copy unchanged.
- **Curriculum organization (approved 2026-12-16):** an internal Curriculum Map (`BASKETBALL-CURRICULUM-MAP.md`) and curriculum standard §13: seven domains, content classification and seven Defensive Foundations concepts. No lessons changed. Each defensive concept and the Foundations restructuring need their own briefs.
- **Next session: outstanding design refinements.** Not started. Each needs its own brief and review.
  1. Spacing, alignment and proportions.
  2. Navigation refinement. The header now uses the shared identity on every screen (approved 2026-12-16).
  3. Foundations editorial presentation. Floor Spacing and Perception & Awareness refined and approved 2026-12-16 (Design Standard §13.8). The contents page was approved 2026-12-16. The other eight lessons are next, each with its own review.
  4. Basketball IQ interactive experience. Dribble Handoff approved 2026-12-16 as the benchmark (Design Standard §13.10). The other interactive lessons are not started.
  5. Practice Planner and Practice Analytics: visual refinements approved 2026-12-16 (Design Standard §13.12 and §13.13).
  6. Consistent application of the new visual identity. Shared styling approved 2026-12-16; page refinements follow.
- **Sidebar navigation (approved 2026-12-16):** new order, outline icons and the new identity on every screen. The header now follows it.
- **Visual identity (direction approved 2026-12-16):** an established direction requiring continued refinement, not a finalized platform-wide design. Applied to Our Philosophy, Home and Floor Spacing (all approved), in ink, graphite, editorial paper, stone and vermilion. The palette, header and shared controls now apply to every screen (approved 2026-12-16, §13.7); page layouts are unchanged. The direction is in `PRODUCT-DESIGN-STANDARD.md` §13. Dedicated refinements of Foundations, Basketball IQ, Drill Library, Practice Planner and Practice Analytics each need a separate brief. Static instructional courts: graphite approved 2026-12-16 and extended to all Foundations diagrams, also approved (§13.9). Basketball IQ library refinement, including graphite thumbnails and quiet cards: approved 2026-12-16.
- **Foundations numbering:** Perception & Awareness is Foundations 02, so Floor Spacing through Ball Reversal now show as 03 to 10. Dated sections below use the earlier numbers. Displayed numbers come from the contents table (`FDN_TOC`); lesson ids and permanent keys did not change.
- **Branch:** this work is on `experiment/foundations` and has not been merged into `main`.

## Help Defender Reads: development checkpoint (2026-12-16)

The working lesson before any further changes. Two later versions were approved on 2026-12-16: `approved-hdr-film-room` (`72817c3`, adds "If X5 recovers") and the current design, `approved-hdr-editorial` (`4fba0aa`). To restore either one, use its tag in the commands below.

| | |
|---|---|
| Tag | `hdr-checkpoint-2026-12-16` |
| Commit | `918b2097013bd820663d4d5036cbc29573a19c5e` (branch `experiment/foundations`) |
| `index.html` SHA-256 | `6a67fa471401c60572cb268490385c7e9a70a940b5658deb260aa32143ac1d53` |
| Previous design | tag `pre-hdr-film-room` (same basketball, older layout) |

The whole application is one file, so the tag holds every position, path, timing, animation and line of commentary. Nothing needs to be rebuilt.

### Restoring it
Run these from the project folder. Commit or tag current work first.

**1. Look at it without changing anything.** Writes a temporary copy outside the project; delete it afterwards.
```bash
git show hdr-checkpoint-2026-12-16:index.html > /tmp/hdr-checkpoint.html
```
**2. Undo later lesson changes and keep other work.** This is the usual route. List the later commits, then revert the lesson ones, newest first.
```bash
git log --oneline hdr-checkpoint-2026-12-16..HEAD -- index.html
```
```bash
git revert <commit>
```
**3. Put the whole application back.** This also removes later changes to every other page, because they share the file. Review, then commit.
```bash
git checkout hdr-checkpoint-2026-12-16 -- index.html
```
**Confirm the basketball matches.** Lists every protected data block that differs from the checkpoint, or reports that all are identical.
```bash
python3 -B -c "import sys,subprocess as p;sys.path.insert(0,'tools');import check_source as c;a=c.fingerprints(p.check_output(['git','show','hdr-checkpoint-2026-12-16:index.html']).decode());b=c.fingerprints(open('index.html',encoding='utf-8').read());print([k for k in sorted(set(a)|set(b)) if a.get(k)!=b.get(k)] or 'All protected data identical')"
```
Use this command for the Lab lesson. The standard source check lists the `LAB_` blocks as "ADDED" whether or not they changed, because its baseline is older than the Lab. The command covers data, not the playback code.

Saved plays, drills and practice plans live in the browser and are not affected. The Git history is in this folder only: there is no copy on another machine.

### Where the basketball lives in `index.html`
- **Shared with the published lesson:** the `R3…` blocks (positions, paths, phases, pathways, teaching notes `R3_TEACH`) and the lesson record `rule-oa-r003`. The Lab plays these as authored.
- **Lab only:** `LAB_SITS` (recommendations), `LAB_X3_GAP`, `LAB_SD_…` and `LAB_DHO_…` (geometry), `LAB_DEMOS` (animations), `LAB_ACTIONS` (options, reactions, commentary), `LAB_TOWARD`, `LAB_INITS`, `LAB_AWAY`, `LAB_OPTS`.
- **Behavior and display:** the `lab…` functions. Court treatment is `filmCourt`, shared with Dribble Handoff.

### What the lesson contains
**Initiating actions (2).** Middle Penetration and Perimeter Dribble (toward 3). Each plays to the read and pauses.

**Defensive reads (5 buttons, plus 1).** The sixth, "Perimeter dribble toward 3", is reached only by playing Perimeter Dribble.

| Read | Options marked "Consider here" | Reactions |
|---|---|---|
| Sinking into help: middle drive | Screen Down, Maintain Spacing | 11 |
| Sinking into help: perimeter dribble | Lift, Screen Down, Maintain Spacing | 11 |
| Overplay / denial | Screen Down, Backdoor Cut, Maintain Spacing | 10 |
| Lost visual awareness | Lift, Screen Down, Maintain Spacing | 11 |
| Balanced position | Screen Down, Maintain Spacing | 10 |
| Perimeter dribble toward 3 | none marked | 11 |

Every read offers Lift, Screen Down, Backdoor Cut and Maintain Spacing. In the dribble toward 3, Dribble Handoff takes the place of Lift.

**Offensive options and defensive reactions (64 pathways across the six reads).**

| Option | Reactions |
|---|---|
| Lift | Middle drive, Overplay, Balanced: X3 is late recovering. Perimeter dribble, Lost awareness: X3 stays in help as I lift. |
| Screen Down, middle drive | X4 caught or trails. Both defenders commit to 4, which pauses and branches: 3 spaces to the corner, or 3 cuts to the basket. Defenders switch. Defenders recover. |
| Screen Down, other reads | X4 caught or trails. Defense recovers. Both defenders commit to 4 and Defenders switch are explanation only. |
| Backdoor Cut | Lane stays open. X4 commits to help (pauses for discussion). X5 commits to help. Opportunities removed. |
| Maintain Spacing | Middle drive, Perimeter dribble, Lost awareness, Toward 3: X3 commits to stop the ball; X3 only stunts and recovers. Overplay: X3 stays up on me. Balanced: X3 stays balanced. |
| Dribble Handoff | 3 takes the handoff. |

**Animations.** 54 of the 64 pathways play an animation; 10 are explanation only. Some are borrowed from another read, and the lesson says so on the court and in the panel:
- Backdoor Cut always plays from Overplay / denial.
- Screen Down plays from its own position in Middle drive, Overplay and Balanced, and from Overplay elsewhere.
- Maintain Spacing plays from Middle drive in Perimeter dribble, Lost awareness and Toward 3.
- Lift plays from Overplay in Middle drive and Balanced, and from Perimeter dribble in Lost awareness.

**Commentary.** At the read: what X3 is doing, what 3 recognizes, the teaching question, each option's purpose, and "possibilities, not rules". With an option: When, How, the cue, and for Screen Down its four principles; options outside the main recommendations explain why. With a reaction: live movement notes, the discussion question and the advantage.

**Playback.**
- Restart returns to the initial alignment. Reset to Read, Return to Read and Escape return to the paused read with all options.
- Replay is available when a demonstration is paused or finished.
- A reaction plays when selected. Screen Down first plays to the set screen and pauses, where the read has its own screen; a reaction then continues from there.
- The court shows every pathway at the read and one pathway after an option is selected. Nothing plays on opening.

### Simplified, hidden or deferred
| Item | Status |
|---|---|
| 45 Cut | Removed from the options at the coach's request (2026-12-15). The action and its animation, from Lost visual awareness, remain in the data. |
| Dribble away from 3 | No play button. The lead-in stays in the data, and its read is the perimeter dribble button. |
| Backdoor Cut, "If X5 recovers" | Authored and working, but no button reaches it. Its button appears only with a reaction selected and not playing, which stopped happening when reactions began playing immediately (2026-12-13, `8e999d4`). Not caused by the film-room change. Restored after the checkpoint (see Design changes). |
| When, How, cue and principles | Hidden while a reaction is open (2026-12-16). "Back to" the action shows them. |
| Numbered headings; two lines describing sections not yet reached | Removed (2026-12-16). |
| Explanation-only Screen Down reactions | Deferred: animated only for the middle drive. |
| Dribble Handoff defensive reactions | Deferred: one exchange is authored. |
| "Copy Animation for Review" | Temporary development tool, still visible. |

### Design changes
Before this checkpoint, see `CHANGELOG.md` from "initiating actions and five options" (2026-12-15) to "film-room workspace" (2026-12-16). Add each later change here.

| Date | Change | Simplified, hidden or deferred | Commit |
|---|---|---|---|
| 2026-12-16 | Backdoor Cut: "If X5 recovers" is offered when "X5 commits to help" finishes, with its authored commentary (approved 2026-12-16) | None | `72817c3` |
| 2026-12-16 | Editorial redesign (approved 2026-12-16): Dribble Handoff structure; defensive reads as text navigation; panel organized as Recognize, Respond, Reassess; "Other responses to this read" links | See the list below | `4fba0aa` |

**Simplified or hidden by the editorial redesign.** The version before it is tag `approved-hdr-film-room`.
- The graphite scenario area, boxed options and boxed reactions are replaced by text controls. Every choice is still available.
- Panel labels removed: The read, Explore your options, Where can we create an advantage?, The possession develops, Execute, The screen is set, Read the defensive reaction, Capitalize · reassess. The moment headings and the playback status replace them.
- With an option or reaction open, the panel no longer repeats the read's name. It stays underlined in the reads above.
- On desktop windows up to 760 px tall, the introduction is hidden.
- No basketball content is hidden or deferred by this change.

### Version 2 (approved 2026-12-16)
A second presentation of this lesson, commits `9595f15` and `733b49c`. The approved version is tag `approved-hdr-v2-content` (`263104a`); the first approved version is tag `approved-hdr-v2` (`58d89ac`). Version 1 is unchanged and also approved. Both stay available; links from other pages still open Version 1.

**Opening each version.** Instructional Lab, then All Lessons. Version 1 is "01 Help Defender Reads" (`#/lab/help-defender-reads`); Version 2 is "01 Help Defender Reads: Version 2" (`#/lab/help-defender-reads-v2`). "Open Version 1" is at the top of Version 2. Links from Foundations and Basketball IQ still open Version 1.

**Shared, not copied.** Version 2 borrows Version 1's court, playback bar, controls and commentary while it is open and returns them when it closes. Both run the same data, so a basketball change to one changes both, except the starting defensive positions below.

**Structure.** Black opening; court with "Read before you move."; "Different reads. Different responses."; "Don't give away an advantage you already have."; "Your movement can get someone else open."; Common mistakes and Personnel and situations; Questions to ask your players; Practice connections. The coaching text is read from the lesson's existing records. New wording is limited to headings, labels and one line introducing the questions.

| Interaction | In Version 2 |
|---|---|
| Options after choosing a read | Shown automatically when play reaches the read, or when a read is chosen. The page scrolls just enough to bring them beside the court. |
| Potential paths on the court | Shown automatically at the read, as in Version 1. "Hide the paths" turns them off for that read. |
| Beside the animation | Adds why the read matters, and "Reconsider" for each option that has it in the published lesson. |
| Read names under Questions to ask your players | Choose one to open that read on the court. |
| 45 / Blind-side Cut | Still not offered on the court. It is taught in words in its own row under "Different reads. Different responses." |
| Colors | The page keeps its own black, graphite and cream in every theme. |
| Court | Editorial Canvas (below). Version 1 keeps the maple court and graphite bar. |
| Narrow windows and phones | The court and playback bar stay pinned above the teaching. |
| Deferred | Reactions and exchanges listed as deferred above; "Copy Animation for Review" still shows. |

**Editorial Canvas and playback (approved 2026-12-16).** Commit `e800b99`; the version before it is tag `pre-hdr-v2-canvas`.
- Court: flat `#DFDACC`, thin `#A39D90` markings, off-white offense with charcoal outlines, brick defense, orange ball, smaller Manrope labels. Same drawing code and coordinates.
- The active player is a solid blue marker: its halo and second ring are removed. The defender to read keeps one thin dashed ring.
- Solid charcoal is actual movement; dashed blue is a potential path. Open windows are a muted green, closed windows brick.
- Playback is one slim line on the same surface, with no divider: play (replay), restart, progress, "Return to read". The icons have names and tooltips. Progress uses the time the animation already keeps and is display only.
- "Reset to Read" is "Return to read" here. The status text is no longer shown: it is the progress line's tooltip and is kept for screen readers. The three buttons work as before.
- The court is inset slightly so the 5px corners show. It is about 3% narrower on desktop.

**Typography (approved 2026-12-16).** Commit `2dcc6e8`; the version before it is tag `pre-hdr-v2-type`.
- "Read before you move." sizes itself to its column, so it fills one line at desktop widths. On tablets and phones it stays below the main heading; on very narrow phones it wraps.
- "Help Defender Reads" is about 12% smaller on desktop and 7% smaller on phones.

**Corrections (approved 2026-12-16).** Commit `58d89ac`; the version before it is tag `pre-hdr-v2-playback`. Paths at the read, the compact playback strip, and the teaching line's desktop size, which a tablet limit had reduced.

**Coaching content (approved 2026-12-16).** Tag `hdr-v2-content`; the version before it is tag `pre-hdr-v2-content`.

| Existing content | Where it is in Version 2 |
|---|---|
| What starts it, The goal, Player perspectives | One introduction under the title |
| What to look at | All five questions before a read is chosen; at each read, the two it turns on |
| Each read's coaching points and "When to reconsider" | Beside the court, for the read being explored |
| My options | Six divided rows. "Explore in animation" opens: Maintain Spacing, Commit to Help; Lift, the dribble away from 3; Screen Down, Maintain Positioning; Backdoor, Denial. Drift and 45 / Blind-side Cut are words only |
| Opening "IF" statement, coaching note, note on comparing reads | Above the six rows; one sentence each under spacing and personnel |
| Movement and execution, Floor spacing | What coaches should emphasize |
| Teammate responsibilities, Where it can go next | Your movement can get someone else open |
| Teaching cues and all 15 questions | Questions to ask your players |
| See it in the playbook | Practice connections |

Consolidated, because the same point is already made in the place named:
- Backdoor versus 45 cut (Movement): the 45 row.
- "Use when" summaries for Drift, Screen Down, Backdoor and 45: their rows.
- Lift "do not lift into a teammate's space", Drift "occupied corner", Backdoor "occupied lane" and "empty lane", 45 "occupied interior": What to consider in each row.
- Backdoor note on shooters: Personnel and situations.
- "Find the window, not just the spot.", "Make the closeout long.": the Lift and Drift rows.
- Lift or Screen Down listed as alternatives for a read: shown as options at that read.
- 45 cut "settle in the dunker spot or clear out": "settle in an open spot" under After the read.

**Editorial Outline markers (approved 2026-12-16).** Tag `hdr-v2-markers`; the version before it is tag `pre-hdr-v2-markers`. Replaces the solid blue and solid brick markers described under Editorial Canvas.
- Offense: `#F7F4EB` fill, thin charcoal outline, charcoal number. Defense: `#DFDACC` fill, thin `#93432F` outline and matching label. Active player: the same cream marker with one heavier `#326CA6` outline.
- Radius: offense 1.6 to 1.45 ft, defense 1.3 to 1.25 ft. Numbers 2.05 to 1.85; X labels 0.98 to 1.15, so they stay readable on phones. All Manrope. The ball is unchanged.
- The defender to read keeps one thin dashed ring. Drawn paths start and end at the smaller marker's edge; their coordinates are unchanged.
- The shared drawing function accepts an optional outlined defender and single-ring active player. Only Version 2's court sets them.

**Starting defensive positions (approved 2026-12-16).** Tag `hdr-v2-positions`; the version before it is tag `pre-hdr-v2-positions`. Version 2 only; Version 1 keeps its starting spots, so this is the one place the two versions' basketball differs.

Feet from the middle of the baseline: negative is left, the second number is distance from the baseline. The ball is with 1 on the right wing.

| Defender | Before | Now | Why |
|---|---|---|---|
| X2 | 17.0, 11.9 | 15.8, 13.8 | In the gap toward the ball, one pass away, about 5.5 ft from 2 |
| X3 | -11.8, 20.2 | -6, 19 | Weak-side help on the left elbow, below the line from the ball to 3 (placed by the coach) |
| X4 | -13.0, 7.4 | -6.8, 7.4 | Low help at the weak-side lane line, level with X5 (moved over by the coach) |

- X1, X5 and all offensive positions are unchanged.
- Both initiating actions use the same start. Each defender moves smoothly from there to the position already authored for the read, so every read and everything after it is unchanged.
- In "Sinking into help: middle drive", X3's read position is about 2 ft from the elbow, so the sink is now a small adjustment.
- X4 moves back toward 4 during the lead-in (about 8 ft in middle penetration, 10 ft in the perimeter dribble), because the authored read positions have X4 nearer the corner.

**Defensive responses (pending review).** Tag `hdr-v2-responses`; the version before it is tag `pre-hdr-v2-responses`. Version 2 only. Version 1 keeps its five X3 positions and its own list of reads.

**Typography and spacing (approved 2026-12-17).** Tag `hdr-v2-typography`; the version before it is tag `pre-hdr-v2-typography`. Smaller headings and about 28% less section padding, Version 2 styles only.

**Mirrored court, selection controls and decision point (pending review).** Tag `hdr-v2-mirror-flow`; the version before it is tag `pre-hdr-v2-mirror`. V2 is drawn with 1 driving to his right (one canvas transform). Selection rows (defense reactions under How 3 responds, standalone paths toggle), a shared decision point for each initiating action, Stays with 3 without Lift, and a screen down placed from X4's actual position (not offered on Loses Sight of 3).

**Offensive Activation collection (pending review).** Tag `activation-collection`. Wing Entry, Dribble Handoff and High 5 side by side with editorial styling, coach-started playback and each play's existing decisions (High 5: either side).

**X1 decision, X4 help and 4's cut (pending review).** Tag `hdr-v2-x1-branch`. Middle Penetration asks Can X1 recover?; X1 is beaten offers X3 or X4 help. X4 help is authored without offensive continuations yet. 4 V-cuts inward and comes tight off the screen.

| Initiating action | Response | What the defense does | Options shown (first = consider here) |
|---|---|---|---|
| Middle Penetration | Maintain Positioning (default) | X1 contains the drive; X3 adjusts in the gap | Screen Down, Maintain Spacing; Lift |
| Middle Penetration | Stunt & Recover | X1 falls a step behind; X3 stunts, then recovers as X1 gets back in front | Maintain Spacing, Screen Down; Lift |
| Middle Penetration | Commit to Help | X1 is beaten; X3 commits; X2 drops toward the drive and X4 stays low | Maintain Spacing; Lift |
| Perimeter Dribble | Maintain Positioning (default) | X3 moves closer to 3 but stays in the gap | Dribble Handoff, Maintain Spacing; Screen Down |
| Perimeter Dribble | Denial | X3 steps into the passing lane | Backdoor, Dribble Handoff; Screen Down, Maintain Spacing |

- **Interaction.** The lesson opens with the two initiating actions only. Each plays its default response. "How X3 responds" then appears under the initiating action, in the same panel; choosing a response plays it from the starting alignment. Options and paths appear at each read. Restart returns to the two actions.
- **Execution breakdowns.** Lost visual awareness (unchanged) and Unnecessary help are links in the commentary of Maintain Positioning, not responses.
- **Reused.** The drives, 2's lift, the stunt, the commitment and kick-out, the screen and its reactions, the handoff, and the backdoor cut with its help and denied outcomes.
- **New.** Defender spots for each response; X1 a step behind in two responses; Unnecessary help's lead-in, with the authored kick-out; short continuations for Lift (X3 follows; X3 committed) and for Maintain Spacing from the two perimeter responses; and one dribble by 1 that opens the angle for the perimeter backdoor.
- **Left out where the pass is not there.** The screener's cut to the rim after X1 contains the drive (X1 is in the lane), and the skip pass to the corner from the perimeter dribble (X3 is in the lane; explained only). X5's help on the perimeter backdoor is also explained only.
- **Earlier reads.** The five X3 positions stay available from "Questions to ask your players", with their demonstrations unchanged.

**Removing only the canvas and typography refinements**
First undo the later work (defensive responses, starting positions, markers, then content), then:
```bash
git revert 58d89ac 2dcc6e8 e800b99
```
**Removing Version 2.** Version 1 is not affected. Undo the later work first here too.
```bash
git revert 58d89ac 2dcc6e8 e800b99 733b49c 9595f15
```
The state before Version 2 is tag `pre-hdr-v2`. Version 1's approved design is tag `approved-hdr-editorial`.

## Authoritative application
`index.html` at the project root (`Basketball Playbook/index.html`). Make every change there and record it in `docs/CHANGELOG.md`. Historical versions in `archive/applications/` are read-only.

## Approved product areas
- Home page:
  1. Introduction.
  2. Learn / Create / Teach.
  3. Explore the offense.
  4. Featured Basketball IQ.
- Basketball IQ learning library (visual cards, tactical thumbnails, search and category filters).
- Teaching workspace: lessons, decisions, alternative outcomes, commentary, presentation.
- Simplified instructional navigation (compact Activation and Reads navigation).

## Current functionality
- **Coach-facing library: six approved lessons.** Visibility follows `PRODUCT-DESIGN-STANDARD.md` §11 (approved only).
  - Offensive Activation: Wing Entry & Cut Through, Dribble Handoff, High 5 Entry.
  - Offensive Reads: Baseline Penetration, Middle Penetration, Help Defender Reads.
  - Coaching Resources is hidden from navigation because it has no approved standalone resources.
- **Developed, used inside lessons, not published standalone:**
  - Action definitions, including Screen Down, Lift, Backdoor, 45 Cut, Drift, Circle to Middle, Maintain Spacing and the ball-handler actions.
  - Reference concepts: Defensive Denial, Penetration Containment, Push/Pull.
  - The composite interactive "Offensive Activation — Initiate the Offense" (`oa-1`).
- **Retained planned curriculum (hidden, kept in the data):**
  - Principles OA-F001 to OA-F005 (name-only placeholders); the full curriculum is in `BASKETBALL-CURRICULUM-STANDARD.md`.
  - Potential containment actions: Retreat Dribble, Change Direction, Pivot & Protect.
  - Future lessons and features: `PRODUCT-BACKLOG.md`.
  - Six are interactive: Initiate the Offense, Dribble Handoff, High 5 Entry, Baseline Penetration, Middle Penetration, Help Defender Reads.
- **Lessons:**
  - They open paused.
  - Play is guarded at unresolved decisions.
  - Try another option, alternative outcomes, and Middle Penetration's four defensive reactions all work.
- **Presentation mode** for lessons with a court.
- **Play Studio:**
  - Editor; create, edit, duplicate and delete.
  - Video, GIF and play-code export.
  - Local storage (`bb-plays`), or the shared playbook when hosted in a Claude artifact.
- **Themes:** dark, light and hybrid. Layouts are responsive from 390 px to 1920 px.

## Deferred functionality
- Hidden, with code and data kept: My Playbook, concept bookmarks, My Team preview, player view, and the "Coming later: player perspective" preview on reference concepts.
- Not built: accounts, assignments, progress, analytics, team management, sharing or collaboration, licensing, payments, hosting.

## Known limitations
- **Small playback buttons:** Offensive Activation playback buttons are 36–40 px (under the 44 px target). Defense and Coaching Details now meet 44 px.
- **Short desktop windows:** at 1280×720 the Activation court is 317 px wide (333 before), so that the playback bar and decision panel stay on screen. Lesson courts are about 57 px narrower at desktop sizes, to keep the Coaching Details summary on screen.
- **"Play" after a completed outcome replays from the start.** This is intentional and unchanged.
- **Backdoor sell step:** as 3 plants to cut backdoor, 3 passes about 1.25 ft from X3. This comes from the preserved cut path and X3's position in the shared cut-off phase, used by every Look 5 option and by Middle Penetration. It was left unchanged.
- **Placeholder concept pages** still show a "Coming later" panel, with disabled player-perspective buttons for some reads.
- **No built-in play import:** moving plays between browsers or origins needs manual steps (`PRODUCT-ARCHITECTURE.md` §6).
- **Fonts need a network connection** (Google Fonts). Offline, system fonts are used.
- **Local-only storage:** data is not backed up or synced.

## Product direction recorded: Drill Library & Practice Planner (2026-12-14)
- The Connected Drill Library and the Practice Planner (with Practice History) are a committed core component of Art of the Game.
- **Roadmap:** the order recorded here was replaced on 2026-12-16 by the six-phase roadmap in `PRODUCT-BACKLOG.md`.
- Rosterly is on hold. Its practice-planning code will be evaluated for reuse, but the Planner must work without it.
- **Built 2026-12-15;** see the status table above.
- Details: `PRODUCT-BACKLOG.md` ("Committed product direction") and `PRODUCT-ARCHITECTURE.md` §8.

## Defensive Denial: corrected dribble-at backdoor (2026-12-14, awaiting coach review)
- **The demonstration is now the 1–2 dribble-at backdoor.**
  - Alignment: 1 at the top with the ball; 2 on the right wing; 3 on the left wing; 4 in the left corner; 5 on the left low block.
  - Sequence: 1 dribbles at 2 → 2 steps toward 1 → X2 jumps from between 2 and the basket up into the passing lane → 2 plants and cuts behind X2 → 1 passes during the cut → 2 finishes.
  - Defense: X2 is caught high and chases; X5 rotates late from the weak side; X1 stays with 1; X3 and X4 sink.
  - 2 is highlighted. 3 does not move.
- Observation points now reference 2 and X2. There is no reversal language.
- Total 5.9 s. Checkpoint: `pre-denial-dribble-at`.

## Defensive Denial: targeted revision (2026-12-14, superseded: wrong action, 1–3)
- **Comparison courts removed** (section A). The sections are now: A See It in Action, B When the Backdoor Isn't Available, C Talking Points, D Explore Further.
- **New focused demonstration** (`X3_PLAY`, this page only; the Help Defender Reads Backdoor sequence is untouched).
  - Alignment: left side cleared for 3 on the wing; 2 on the right wing, 4 in the right corner, 5 on the right low block.
  - Sequence, each step visually distinct: 1 dribbles toward 2 → X3 sinks to help → 3 lifts toward the slot to offer the reversal → X3 jumps into the passing lane → 3 plants and cuts behind X3 → 1 delivers the bounce pass → 3 finishes.
  - Defense: X3 trails, X5 shifts and rotates too late, X1, X2 and X4 hold.
  - Plays from the start (6.6 s) with the existing Play/Pause and Restart.
- **Observation points revised** to Set Up the Defender, Recognize the Denial, Change Direction and Connect the Timing, with the line "Show one direction. Read the defender. Attack the available space."
- **This is a new authored sequence** that needs coach review of positions and timing.
- Checkpoint: `pre-denial-revision`.

## Defensive Denial: Explain & Demonstrate prototype (2026-12-14, superseded by the revision above)
- **Lab Experiment 03 (Defensive Denial, OA-R004):** an editorial page in the Foundations visual language inside The Lab (picker: 01 / 02 / 03). It does not use the Lab workspace layout.
- **Sections:**
  - Opening statement.
  - A Recognizing the Opportunity: two courts, both the end of 3's backdoor cut in the authored Help Defender Reads outcomes, Lane open vs. Interior help.
  - B See It in Action: the authored Overplay / denial · Backdoor · Lane open demonstration with Play/Pause and Restart beneath the court, paused at the start, plus four observation points.
  - C When the Backdoor Isn't Available.
  - D Coaching Talking Points.
  - E Explore Further: opens Experiment 01 at Overplay / denial with Backdoor selected, plus links to Foundations 05–08.
- **Playback:** the demonstration compiles the existing authored sequence with the engine functions the Lab uses (`labCompile`, `draw`, `secOf`/`tOfSec`). A small play/pause loop in the established Experiment 02 pattern drives it. No basketball data is copied or changed.
- **Roadmap:** the three instructional formats and the future Drill Library / Practice Planner connection are recorded in PRODUCT-BACKLOG and PRODUCT-ARCHITECTURE §8.
- Checkpoint before this work: `pre-defensive-denial`.

## Foundations 07–09 (2026-12-14, awaiting coach review): all nine Foundations drafted
- **07 Defensive Recognition**
  - Sections: six dimensions; defensive behaviors; help positioning vs. help commitment; read the entire defense; recognize and reassess.
  - Courts: positioned = the Help Defender Reads read; committed = Middle Penetration Perimeter help; next defender = Middle Penetration Interior help; changing responsibilities = Baseline Penetration Weak-side corner help.
- **08 Passing Angles & Windows**
  - Sections: angle, lane and window; developing, available, closing; shared responsibility; creating better opportunities; pass to an advantage.
  - Courts: Baseline Penetration Primary defender beaten vs. Interior help commits (same alignment, different window); Middle Penetration Kick-Out final frame (lift); Baseline Penetration lane-open read with the 45 cut.
- **09 Swinging the Floor & Ball Reversal**
  - Sections: changing the point of attack; why reversal works; recovery conditions; all five read; maintain or recreate; connecting the nine Foundations; link to the Basketball IQ library.
  - Courts: Middle Penetration Perimeter help before and after the Kick-Out; Contained before and after the Pitch-Back.
- **All courts** are unchanged frames of approved lessons or the Lab read. No new animations or scenes.
- **One shared renderer** (`fdnXRender`/`fdnFrame`) serves 07–09.
- **Open items for the collective refinement:**
  - No approved example of a perimeter side-to-side reversal exists; Foundations 09 says so.
  - No illustrations exist for the three closeout conditions; they are text only.
  - The Baseline Penetration corner frame in Foundations 07 keeps the lesson's own "Drift" label over the Drift pass line. Foundations 05 adjusted this label; 07 shows the unchanged lesson.
  - The lesson picker now wraps to two rows at 1440 px.
- Checkpoint before this work: `pre-foundations-07-09`.

## Foundations 06: Timing (2026-12-14, awaiting coach review)
- Added as the sixth Foundations lesson. Sections:
  - Opening statement.
  - A Timing Creates Opportunities.
  - B Too Early, Too Late, Well-Timed.
  - C Anticipate Without Predetermining.
  - D Shared Timing.
  - E Connected Learning.
  - F Coaching Discussion.
  - G closing statement and the bridge to Foundations 07: Defensive Recognition.
- Visuals use the penetration and pitch-back relationship:
  - **Well-timed:** an unchanged frame of the Middle Penetration lesson (Contained) at the decision, with the authored pitch-back shown as a dashed pass.
  - **Too early and Too late:** provisional static illustrations drawn with the Foundations 04 scene component. They need coach review.
- **Fix:** Lab links from Foundations (01 Watch, 02–04 and 06 buttons) now always open Experiment 01. Before, they landed on Experiment 02 if it was the last experiment viewed; this was a side effect of the Lab experiment picker.
- Checkpoint before this work: `pre-foundation-06`.

## Foundations 05: Purposeful Movement (2026-12-14, awaiting coach review)
- Added as the fifth Foundations lesson, in the Foundations 04 page structure:
  - Opening statement.
  - A Movement With Purpose (Create, Capitalize, Maintain, Recreate).
  - B Recognize When to Move.
  - C Recognize When Not to Move.
  - D visual examples.
  - E Connected Learning.
  - F Coaching Discussion.
  - G closing statement and the bridge to Foundations 06: Timing.
- All four courts reuse approved visuals; nothing is redrawn or animated:
  - **A Create:** the Help Defender Reads read with the Screen down pathway.
  - **B Capitalize:** the production Baseline Penetration Weak-side corner help read, with its authored Drift and Drift pass pathways. The Drift label is moved below the pass line; paths are unchanged.
  - **C Maintain / Unnecessary movement:** the Foundations 04 scenes.
- Checkpoint before this work: `pre-foundation-05`.

## Approved Lab reference baselines (2026-12-14)
- Both Lab experiments are **approved working baselines** and serve as our instructional reference experiences. Further refinement is anticipated.
  - **Experiment 01: Help Defender Reads**
  - **Experiment 02: Baseline Penetration**
- Recovery checkpoint: Git tag `approved-lab-reference-baseline`.

## Instructional Lab: two experiments (2026-12-14, approved as reference baselines)
- **Production Baseline Penetration** is restored to its pre-experiment state, from checkpoint `pre-baseline-refinement`.
  - Original interaction, decision buttons, data and geometry: 3 is back at (-19.4, 16.2).
  - The Coaching Details Push/Pull link and corner-spacing additions are removed with it.
  - The regression check is also back to its original version: 32 of 32.
- **The Lab** (`#/lab`) now has an experiment picker:
  - **Experiment 01: Help Defender Reads.** The initial action buttons keep their descriptions. After an action is chosen they disappear, and the card shows its title and explanation. All Pathways is removed. One "↺ Reset" sits beside the defensive reaction pills: it returns to the paused read with every pathway and the initial actions, keeping the starting position. Esc does the same.
  - **Experiment 02: Baseline Penetration.**
    - Built on the Lab's own canvas and state, from a copy of the refined lesson data: approved geometry, 3 at (-17.6, 21.2), and the pathway legibility.
    - The six situations are pills. There is no control strip and there are no decision buttons below the court.
    - Action names in the commentary play at once. In Primary defender beaten, Finish plays from the read. The other five play their existing authored demonstrations from the start of the situation that demonstrates them, with a banner naming the different defensive situation.
    - One "↺ Reset" in the commentary returns to the paused read with all pathways and options.
    - Situations 2–6 list their authored options as triggers, plus their existing considerations.
- **Checkpoint before this work:** `pre-lab-experiments`.

## Baseline Penetration: second refinement (2026-12-14, superseded: moved to Lab Experiment 02)
- **Situation 1:** the actions are listed as Finish, Pitch-Back, Dump-Off, Drift Pass, Pass to Cutter, Maintain Dribble. Each line shows the action name and a one-sentence explanation from the existing commentary.
  - Selecting an action shows its full explanation and isolates its pathway.
  - It also offers one control: "▶ Play the demonstration" for Finish, or "Demonstrated in <situation> →" for the others.
  - The second control moves to that existing authored continuation, prepared and paused, with a visible return to the original read.
- **Every situation:** All pathways, Reset to Read and Replay are always shown below the court. They replace "Try another option".
- The commentary no longer shows situation numbering, and the pills show names only.
- In Situation 1 the status reads "At the read".
- **Pathway labels:** Finish under the rim (with a light halo under its path, drawn on top); Drift pass along the baseline strip; Dump-off beside its spot; Pitch-back beside its line.
- **Unchanged:** basketball geometry, timing and authored continuations. Situations 2–6 keep their decision buttons below the court.
- **Checkpoint:** tag `pre-baseline-refinement-2`.

## Baseline Penetration refinement (2026-12-14, superseded by the second refinement above)

- **Situation 1 prototype:** the offensive options now sit in the commentary under "How can I use my advantage?".
  - Each name is clickable and isolates its existing pathway at the paused read.
  - Finish is the authored demonstration, and Play runs it.
  - Pitch-Back, Drift pass, Pass to a cutter, Interior pass and Maintain Dribble have no Situation 1 continuation. Each shows its existing pathway, if one exists, plus a link to the situation that demonstrates it.
- **Controls below the court for Situation 1:** All pathways, Reset to Read and Replay. Restart is unchanged.
- **Situations 2–6:** keep their decision buttons below the court until the new model is approved.
- **Across the lesson:**
  - Pills select any of the six situations directly, loading each at its read, paused.
  - The commentary is compacted, with the perspective folded into the heading.
- **Coaching Details:**
  - The Push/Pull connection, with a link to Foundations 04 and a return button that restores the situation and selection.
  - An expanded explanation of the corner-spacing mistake.
- **Basketball geometry:** 3 moved from (-19.4, 16.2) to (-17.6, 21.2), with corresponding X3 adjustments and a longer lift in Situation 3. The 2-ft spacing check passes on every branch.
- **Checkpoint:** tag `pre-baseline-refinement`; branch `experiment/foundations`.

## Opening page: Art of the Game (2026-12-13, awaiting coach review)

- **What it shows:** the approved philosophy, at `#/philosophy`. The text is recorded in curriculum standard §12.
- **When it appears:** it is the default destination when the address has no route. Any named route opens directly as before: `#/overview`, `#/foundations`, `#rules/…`, `#/lab` and the rest.
- **Leaving and returning:** "Explore the Game →" goes to the Overview. A new "Our Philosophy" entry at the top of the navigation returns to the page.
- **No forced reading:** no onboarding, delays or stored state.
- **Branding:** all user-facing branding is now "Art of the Game": the header ("ART OF THE GAME"), the browser title, the Overview eyebrow, the Resources note and the review export label. The "Working name" label is removed. Internal identifiers are unchanged. It remains the preferred working brand until commercial naming and trademark clearance are complete.
- **Branch:** built on `experiment/foundations`; checkpoint tag `pre-art-of-the-game`.

## Foundations curriculum in development (branch `experiment/foundations`)

- **Branch and checkpoints:** branched from the approved Lab, which is tagged `lab-approved-middle-drive`. Checkpoint tags: `foundations-01-checkpoint`, `foundations-02-checkpoint`, `foundations-03-checkpoint`. Not merged.
- **Access:** a temporary "Foundations · Dev" entry in the navigation. A 01–04 picker switches lessons. Nothing is stored.
- **Lessons built:**
  - 01 The Offensive Advantage Framework
  - 02 Floor Spacing
  - 03 Gap Creation & Recognition
  - 04 Push/Pull
- **Lessons still to build:** 05 Purposeful Movement, 06 Timing, 07 Defensive Recognition, 08 Passing Angles & Windows, 09 Swinging the Floor & Ball Reversal.
- **Review plan:** the coach will do a comprehensive basketball, instructional and visual review after all nine lessons are built.
- **Provisional illustrations awaiting that review:** every new static court scene in lessons 02–04. Reused lesson frames are not redrawn.
- **Paused:** the remaining Instructional Lab starting positions (see the backlog).

## Experiment under coach review: Instructional Lab V2 (branch `experiment/instructional-lab`; V1 tagged `lab-v1`)

The Lab is available only on the experiment branch; `main` is unchanged. Merge only on coach approval. The changelog has what plays and what is illustrative.

## Stable development baseline (2026-12-13, awaiting coach approval)

- **Restored:** the version from just before the defensive recognition experiment, `backups/2026-12-13-pre-defensive-recognition/`.
- **Experiment kept for reference:** `backups/2026-12-13-defensive-recognition-experiment/`.
- **Version control:** local Git is initialised, and `main` holds the baseline commit.
- **Regression checks:** see `docs/REGRESSION-CHECKS.md`. The source check passes (110 protected blocks), and the browser behaviour check passes (32 of 32).
- **Next priority after approval:** the Offensive Advantage Framework, then Floor Spacing, then Gap Creation & Recognition. No UX experiments on `main`.

## Baseline Penetration complete, awaiting coach approval (2026-12-13)

Each read now shows the baseline family of considerations together: Finish, Dump-off, Pitch-back, Drift pass, Pass to a cutter and Maintain dribble. A consideration that would be misleading to draw is explained in the commentary, with its condition. No animations, timing or reactions changed. Stability principles are added to both standards.

**Next priority after approval:** the foundational curriculum, starting with the Advantage Framework and Floor Spacing. No further UX refinement cycles.

## Experimentation suspended (2026-12-13)

The instructional exploration prototype was withdrawn. The earlier decision controls and commentary are restored.

**Kept**
- The commentary width and spacing improvement.
- The baseline recognition oval: a visual aid only.
- The Backdoor consideration restored at the Help Defender Reads middle-drive read.

The changelog has the details. Instructional Scenario Navigation & Discoverability stays open in the backlog.

## Awaiting basketball review (2026-12-13, Baseline Penetration)
- **Alignment** (basket at the top): 1 right wing with the ball, 2 high right slot, 3 left wing, 4 left corner (a step up from the deep corner since the depth refinement), 5 left low block. X1 shades the middle, which leaves the baseline gap. 2 fills the right wing behind every drive.
- **Depth refinement (2026-12-13):**
  - Every drive now reaches the dunker area beside the block, instead of stopping about 12 ft out.
  - In Weak-side corner help, 1 continues under the basket.
  - In Penetration contained, X1 cuts 1 off at the dunker spot.
- **Six situations, nine playable continuations:**

  | Situation | Perspective | Continuations |
  |---|---|---|
  | Primary defender beaten | 1 | Finish |
  | Interior help commits | 1 | Dump-off and finish; Help recovers; Window closes (X3 tags 5, pitch-back) |
  | Weak-side corner help | 4 | Drift to the deep corner as 1 gets under the basket; pass behind the backboard; shot. Potential paths: drift or slide up |
  | Weak-side wing help: lane open | 3 | 45 Cut and finish |
  | Weak-side wing help: 5 in the middle | 3 | Maintain Spacing; dump-off to 5 |
  | Penetration contained | 1 | Pitch-Back; Maintain Dribble |

- **Situation 04 is split into two situations**, because its two continuations depend on different conditions (where 5 is), not on two answers to the same picture.
- **Corner help (revised):**
  - From the dunker area, the deep-corner pass would run through the rim area.
  - Once 1 is under the basket, the line behind the backboard is clear. 4 drifts from about 7 ft up the sideline to the deep corner, and X4 is caught in front of the rim.
  - Slide up remains a shown consideration for a drive that stops short.
  - Confirm 4's adjusted start and whether a pass along the baseline from under the board is the delivery you want taught.
- **Review items:**
  - X1's start position: the default on-ball spot. It shifts to the shaded and trailing spots as play starts.
  - X4's rotation spot (front of the rim) and the corner drift.
  - The dump-off past X5's shoulder: about 1.9 ft of clearance at delivery, from a helper walling 1 at the dunker spot.
  - Window closes now shows X3 tagging 5, so X5 keeps walling 1 (before, X5 recovered into the lane, which would have reopened 1's finish).
  - Early-drive containment is now taught in commentary only; the playable containment is at the dunker spot.
  - Rim-area spacing after each shot.
  - Whether Primary defender beaten should pause before the finish or play straight through. It currently pauses at the decision.
  - Whether Help recovers should show 5's next pass.

## Awaiting basketball review (2026-12-13, Help Defender Reads foundational refinement)
- **Five representative situations:**
  1. **Sinking into help: middle drive.** Maintain Spacing demo, with two reactions: Help commits (kick-out to 3) and Stunt and recover (pitch-back to 2, no forced pass).
  2. **Sinking into help: perimeter dribble.** Lift demo: 1 dribbles to the wing, 2 pushes to the corner, 3 fills the top.
  3. **Overplay / denial.** Lift, Screen Down, Backdoor and Maintain Spacing. Backdoor now has five reactions, including the new Corner help.
  4. **Lost visual awareness.** 45 / blind-side cut.
  5. **Balanced position.** Screen Down and Maintain Spacing.
- **Corner help** pauses after X4 commits, before 4's lift is revealed. This uses a new optional phase flag, `pause`.
- **Coaching Details** for each situation now include when to reconsider and a coaching cue.
- **Review items:**
  - X3 positions in situations 1 and 2.
  - The 3-to-1 reversal distance in situation 2 (about 26 ft).
  - X4's help spot and the rebounding spacing in Corner help.
  - Whether situation 1 should also animate a finish.
  - The upcoming-move arrow shown at the Corner help pause hints at 4's lift. That is existing engine behaviour.

## Awaiting review (2026-12-13, workspace usability)
- **Offensive Activation:** court column sized to the court (side wood 163 → 11 px at 1440×900, court unchanged). Commentary takes the recovered width and starts level with the court. Lesson navigation collapses during a lesson ("Show lessons"), without resetting playback. Defense toggle and key sit under the commentary on desktop. Decision panel grows and scrolls into view.
- **Lessons:** Coaching Details summary always visible on desktop.
- **Middle Penetration questions:** one per reaction (use / capitalize on / where has it shifted / maintain or recreate).
- **Play Studio layout unchanged.**

See `CHANGELOG.md` for before/after measurements and validation.

## Awaiting basketball review (2026-12-13, second pass)
- **Backdoor, three X5-help reactions:**
  - **Interior help:** 5 finishes; 3 takes weak-side rebounding position.
  - **Help recovers (new):** X5 recovers, so 5 protects the ball; 4 lifts and 3 fills the corner.
  - **Both denied:** pitch-back to 2; 3 clears the interior to the corner; 4 lifts to the wing.
- **3/X5 overlap fixed:** the closest distance is now 3.05 ft (it was 1.98 ft).
- **Middle Penetration question:** now "How can I use my advantage?" (since refined per reaction; see above).
- **Instructional header:** now the breadcrumb and title only.
- **Offensive Advantage Framework:** recorded in Development Standard §13.

## Earlier in the same review (2026-12-13, first pass)
- **Help Defender Reads, Backdoor, "IF X5 helps on my backdoor cut…":** 4 lifts out of the weak-side corner to the wing; 3 continues through along the baseline into that corner. Commentary and cue updated.
- **Middle Penetration "no help":** the decision now comes when 1 has a step on X1, just inside the free-throw line, instead of deep in the lane. The decision IF is now "IF I get past my defender…".
- **Control label:** "Different Defensive Reaction" replaces "See another outcome" and "See another defensive reaction".
- **45 Cut:** "See the numbers" cue added to the action and to Baseline Penetration.

See `CHANGELOG.md` for the timing details and validation.

## Validation (2026-12-13 consolidation, `index.html` served from 127.0.0.1)

**Executed in a real browser**

| Area | Result |
|---|---|
| Home navigation | Headings and order correct, no storage disclaimer. Destinations as in V3/V4 |
| Library | 29 cards, 29 thumbnails rendered. Search "pen" → 8. Reads 5, Actions 14, Principles 6; Principles + Planned 5 |
| Offensive Activation | 4 compact rows. DHO: Ready, then defensive decision (3 options), then offensive read (2 options), then Complete |
| Help Defender Reads | Opens Ready. Options: Lift, Screen Down, Backdoor, Maintain Spacing. Play at decision blocked (`aria-disabled`). Backdoor → "IF X5 stays with 5…". Try another option returns to the decision. Screen Down → "IF 4 gets open off my screen…". Different Defensive Reaction → Paused |
| Middle Penetration | Opens Ready. All four reactions cycle, with authored options: no help (Finish / Pitch-Back / Maintain Dribble), X5 commits (Finish / Interior Pass / Pitch-Back), X3 helps (Finish / Kick-Out / Pitch-Back), cut off (Finish / Pitch-Back / Maintain Dribble) |
| Presentation | Court 718 → 822 px → 718 px; decision state kept |
| UX cleanup | No record IDs or "Status:" text on concept pages. Availability chips correct. Present and the P key absent on pages without a court. Decision toast cleared on leaving the page and on switching lessons |
| Play Studio and data | A play saved in archived V4 appeared in `index.html` (same origin), and the theme carried over. Studio still shows Edit / Duplicate / Delete / export. The test play was removed and the storage snapshot restored afterwards |
| Themes, layouts and contrast | Dark, light, hybrid at 1920, 1440, 1280, 1024, 768, 390. No horizontal scroll. Minimum text contrast 6.36 : 1 |
| Court size | Identical to V4 at all six viewports. In a frame: lesson 920 / 714 / 527 / 582 / 730 / 352; activation 945 / 854 / 707 / 471 / 701 / 352. At full 1440×900 the lesson court is 718 |
| Console | No errors |

**Static inspection only:** V4 contains every ID, function, scene and rule from earlier versions.

**Not tested:**
- Real browser fullscreen.
- Video / GIF download.
- Clipboard copy.
- `file://` storage behaviour.
- Claude artifact shared storage.
- Screen readers, keyboard-only walkthrough, 200% zoom.
- Safari, Firefox and real devices.

## Technical debt
- V1–V4 integration layers remain in one file: 13 function wrappers, 7 renderer replacements, a six-step boot chain, about 60 `!important` rules, and some dead V1 renderers. See `PRODUCT-ARCHITECTURE.md` §5 and §7.
- Version-named comments and functions (`v3Pre`, `v4Boot` and similar).

## Curriculum and product direction (2026-12-13)
`BASKETBALL-CURRICULUM-STANDARD.md` (v1.1) governs all basketball content. Application code and data are unchanged by the curriculum work.

**All nine foundational concepts are approved:**
1. Offensive Advantage Framework
2. Floor Spacing
3. Push/Pull
4. Gap Creation & Recognition
5. Purposeful Movement
6. Timing
7. Defensive Recognition
8. Passing Angles & Windows
9. Swinging the Floor / Ball Reversal

Approval establishes the basketball philosophy. It does not mean the corresponding lessons exist.

**Next priority: basketball review of Baseline Penetration and the Help Defender Reads refinement** (see "Awaiting basketball review" above), against the completed standard. The review covers:
- defensive positioning and recognition;
- Push/Pull, gap creation and preservation;
- purposeful movement and timing;
- passing angles and windows;
- meaningful alternatives and maintaining spacing;
- commentary and potential paths;
- representative possessions and reads beyond penetration.

Further corrections wait for that review. After basketball approval of Baseline Penetration, the next proposed product refinement is Instructional Scenario Navigation & Discoverability (backlog, High).

**Also current:**
- **Baseline Penetration** is built (interactive draft, awaiting review).
- **Next product priority:** Instructional Scenario Navigation & Discoverability (backlog, High, before coach beta).
- **Coach learning pathway:** the 8-stage progression (standard §6) is an approved direction. No interface yet.
- **Future concepts:** Court Explorer and the player simulator.
- **Direction:** initial commercial development is coach-first. The project now moves from defining the curriculum to building lessons and preparing for launch.
- **Plan:** `PRODUCT-BACKLOG.md`.

## Individual Action Demonstrations (prototype, 2026-12-14)

Lab 04 Backdoor Cut and Lab 05 Screen Down are compact, reusable action demonstrations built on existing authored sequences. They await coach review. Planned (not built): open them from individual drills and practice plans.
