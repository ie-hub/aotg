# Court IQ | Changelog

One consolidated history. Record future changes here, newest first, with the date, what changed, how it was validated, and any limitations. Detailed reports from earlier phases are in `archive/reports/`.

---

## 2026-12-21 — Phase 3B.3 flare pilot in the Basketball Lab, for coach review; Action Engine principles recorded (docs only)

- **Flares:** Screen Down–Flare and Corner-to-Wing Flare are defined in the private Lab, each shown with five players. The application is unchanged, and nothing is approved or integrated. Details, checks and open decisions: `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §14.
- **Action Engine:** recorded the coach's principles and answers in `PRODUCT-BACKLOG.md`. Development stays paused.
- **Limits:** the defenders' routes around the screens are illustrative, and the pilot has not been drawn in AOTG's own renderer.

## 2026-12-21 — Continuous Motion prototype paused; assessment and revised plan (docs only)

- The coach did not approve the prototype. It is paused and kept in the private Lab as a reference. The application is unchanged.
- Recorded why the basketball was poor and a smaller phased plan, awaiting approval (`PRODUCT-BACKLOG.md`). Corrected the statement in Product Architecture §9 about where its paths came from.

## 2026-12-21 — Continuous Motion prototype slowed (Basketball Lab only)

- Coach review: the first version is not accepted; updates to follow. At the coach's request the pace is slower (Action Engine 0.1.1): slower provisional movement and longer reads. Approved movement timing is unchanged.

## 2026-12-21 — Action Engine: Continuous Motion prototype (Basketball Lab only)

- **Experimental, for coach review:** a third Lab mode, Actions, generates a continuous five-player offense from the approved High Ball Screen start. Not in AOTG; the application is unchanged.
- **Documented:** the three-layer design in Product Architecture; what is built, what is not and the known problems in the backlog; the authorized exception in Development Standard §15.
- The roadmap is unchanged. Phase 3B.3 has not started.

## 2026-12-21 — Phase 3B.2 closed: one screen for Screen Down and Curl

- **Approved and integrated:** the straight cut and the curl come off one screen, angled about 15° toward the ball (`screen-down` 1.1.0, movement module 0.7.0). The straight cut's movement is unchanged.
- **7th Grade West comparison:** both cuts now come off the one screen drawn.
- **Screen Down drill:** the passer for the corner shot is at the right wide slot. The Curl's passer is unchanged.
- **Standards:** 15° is Screen Down's own setting, not a rule for every screen; what makes a screen effective is recorded in Development Standard §4.
- **Validated:** of 43 compiled timelines only these two drills changed; playback matches the approved Lab movement, native and mirrored; the High Ball Screen and flare drills are identical.
- **Open:** the pass from the wide slot runs 1.4 ft from the cutter on the wing (`PHASE-3B-MOVEMENT-ARCHITECTURE.md` §13).

## 2026-12-21 — Phase 3B.2: Screen Down final refinements (screen geometry for coach approval)

- **Screen Down drill:** the passer for the screener's corner shot moves from the baseline to the right top slot, as in the Curl drill.
- **Teaching language, both drills:** new cutter and screener cues, notes that match the animations, and objectives that put purposeful movement ahead of completing repetitions.
- **Basketball Lab only, not published:** the curl off the straight cut's screen (`screen-down` 1.1.0), and a screen-angle comparison (movement module 0.7.0).
- **Standards and roadmap:** screening and teaching principles in Development Standard §4; the movement development sequence and the retained migration inventory in the backlog; results in `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §12.
- **Validated:** of 43 compiled timelines, only these two drills changed, the Curl only in its notes. No player's path or timing changed; the High Ball Screen and flare drills are identical.

## 2026-12-21 — Phase 3B.2: Screen Down and Curl integrated (for coach review)

- **Shared definition:** `screen-down` 1.0.0 on movement module 0.6.0, copied whole from the Basketball Lab. It holds the approved straight cut and curl; the rejected straight cuts are removed.
- **Screen Down and Curl drills:** the screener and cutter now move from that definition, in the static diagram and the animation. The passers, passes, shots and notes are unchanged. After the straight cut, the screener now relocates to the corner.
- **7th Grade West screen comparison:** draws the same definition.
- **Animation engine:** moves can carry `part` and `until`, so speed carries across phase boundaries and a move can end inside its phase.
- **Flare drills:** unchanged; they no longer borrow from the Screen Down drill.
- **Validated:** of 43 compiled timelines only these two drills changed; the High Ball Screen is identical on both sides; playback matches the approved Lab paths within 0.001 ft, native and mirrored.
- **For coach review:** one screen for both reads, and the passer for the screener's corner shot (`PHASE-3B-MOVEMENT-ARCHITECTURE.md` §11).

## 2026-12-21 — Phase 3B.2: Screen Down straight cut approved (Basketball Lab; docs only)

- **Approved:** the straight cut that bends around 3 to the wing. It is now the `straight` read of `screen-down` 0.4.0 in the Lab. Not integrated; `index.html` is unchanged.
- **Development Standard §4:** a cut into open space is one movement that bends around the screener, and the screen is set where that path comes off the shoulder.
- **For coach review:** the curl off the same screen (`curl-matched`, movement module 0.5.0), beside the unchanged curl.

## 2026-12-21 — Phase 3B.2: Screen Down straight cut with the curve reversed (Basketball Lab; docs only)

- **Basketball Lab:** `screen-down` 0.3.0 on movement module 0.4.0 adds a proposed straight cut beside the current one: one movement from the plant, bending around 3 to the wing, with the screen set where that path comes off the shoulder. For coach review.
- **Unchanged:** the curl, the High Ball Screen and `index.html`.
- **Docs:** `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §10, roadmap status. The reusable principle is recorded after approval.

## 2026-12-21 — Phase 3B.2: Screen Down rebuilt after coach review (Basketball Lab; docs only)

- **Not approved:** `screen-down` 0.1.0. Its straight cut followed the tightest clear route instead of sound basketball movement.
- **Basketball Lab:** `screen-down` 0.2.0 on movement module 0.3.0: V-cut at the defender, plant, burst, one direct run at the screener's shoulder, then the read. Clearance is only a check. Straight cut and curl are shown side by side. For coach review; `index.html` is unchanged, and `ball-screen.high` resolves as before.
- **Development Standard §4:** principles for movement off a screen, for every future screening action.
- **Docs:** `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §9 rewritten, roadmap status.

## 2026-12-21 — Phase 3B.2: Screen Down pilot in the Basketball Lab (docs only, for coach review)

- **Basketball Lab:** a `screen-down` 0.1.0 definition (one screen; straight cut or curl) on movement module 0.2.0, compared with the Screen Down and Curl drills and Help Defender Reads. `index.html` is unchanged.
- **`sync.py`:** computes the Screen Down references from AOTG's own code, and allows the Lab's movement module to be ahead of AOTG only with a higher version.
- **Docs:** `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §9 (rules, results, differences for the coach, limits), Development Standard §4, roadmap.

## 2026-12-21 — High Ball Screen: the drive runs to the attack target (`ball-screen.high` 0.2.0, approved)

- **Shared definition, changed in the Basketball Lab and integrated by copying the block:** live play begins at the attack target shown in Creating Advantages With Ball Screens (was 35% of the way from the corner turn). The drive takes 1.8 s (was 1.2) for 21.4 ft (was 14.6), so the speeds stay about the same. 4-on-4 and 5-on-5, native and mirrored, all read it.
- **Unchanged:** setup step, screen spot and angle, clearance and paths; all static diagrams, including the four outcomes; the other actions.
- **Copy:** the live note says "as 1 attacks the middle" (was "as 1 turns the corner").
- **Docs:** Development Standard §4, `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §8, roadmap.

## 2026-12-21 — Phase 3B.1: movement module integrated into AOTG (playback for coach review)

- **Module:** `AOTGMovement` 0.1.0 and `AOTG_MOVES` (`ball-screen.high` 0.1.0) copied whole from the Basketball Lab into `index.html`, with the instance `AOTG_MV`. The Lab's `sync.py` now verifies that they are identical.
- **High ball-screen initiation:** `nbBallScreenGeom` is now a thin reference to `ball-screen.high`. Creating Advantages With Ball Screens and both High Ball Screen versions (native and mirrored) use the same resolved paths. The locally authored initiation geometry is removed.
- **Speed profiles in `compile()` and `stateAt()`:** backward-compatible. Only moves with a `profile` change; the High Ball Screen drive accelerates out of the turn.
- **Validated locally:**
  - the Lab and AOTG geometry are identical;
  - animated and static paths match exactly;
  - the screen is set at 1.6 s, before 1 arrives (1.94 s);
  - 1 accelerates from about 6 to 18 ft/s;
  - 4-on-4 and 5-on-5 play;
  - Zoom, Pistol, High Entry and Snap timing are identical;
  - the outcome diagrams are pixel-identical;
  - no console errors.
- **Docs:** Development Standard §4, `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §7, roadmap.

## 2026-12-21 — Phase 3B.1 pilot approved

- The coach approved the Basketball Lab movement pilot: `AOTGMovement` 0.1.0 and the definition `ball-screen.high` 0.1.0.
- **Also approved:** the three differences from the current geometry (the even approach curve, the rounded drive with the 2.5 ft clearance, the accelerating drive), the curve rule and the rule values.
- **Still in the Lab only:** integration into AOTG needs its own brief (roadmap).
- **AOTG `index.html`:** unchanged.

## 2026-12-20 — Phase 3B.1: Basketball Lab and movement module pilot (Lab only, for coach review)

- **Basketball Lab** (formerly the Positioning Lab), now at `~/Desktop/Basketball Lab/`, outside the repository and never published.
  - `sync.py` copies AOTG's court constants, helpers, `AOTG_POS`, court registry and man defense into the Lab word for word, with the commit and hashes. It checks that the engine is identical, and rebuilds a baseline of the approved high ball screen by running AOTG's own code.
  - Positioning mode now uses the registry templates instead of the Lab's old alignments.
- **Movement module** `AOTGMovement` 0.1.0 and the definitions library `AOTG_MOVES`, in the Lab only. Movement mode pilots the high ball-screen initiation: native and mirrored, static and playback from the same points, compared against the approved geometry with checks and a full list of differences.
  - **Identical:** alignment, X1, screen spot and orientation, setup step, screen-set time.
  - **For review:** the approach curve (up to 0.63 ft from the approved line), the drive (up to 0.26 ft; clearance 2.50 vs 2.51 ft), and the accelerating drive.
  - **Also:** the approved curves show slight reverse bends; the module's show none.
- **Docs:**
  - `DEVELOPMENT-STANDARD.md` §4: the Basketball Lab, sync and module workflow, and movement definitions;
  - `CLAUDE.md`: the Lab reference;
  - `PHASE-3B-MOVEMENT-ARCHITECTURE.md`: §6, the results;
  - `PRODUCT-BACKLOG.md`: the inventory of local movement definitions, the finding that diagrams use `defense()` rather than the engine, module follow-ups, and the superseded Pistol note marked.
- **AOTG `index.html`:** unchanged.

## 2026-12-20 — Phase 3B.1: shared movement architecture assessment (for review)

- **New `docs/PHASE-3B-MOVEMENT-ARCHITECTURE.md`:** an assessment and recommendation only.
  - **The gaps it records:** no shared movement module; path smoothing that can overshoot; sharp cuts that are all or nothing; phase-only timing; static diagram paths authored separately from animations; four local mirrors. It also notes that the Positioning Lab still tests the old five-out spots.
  - **What it recommends:** grow the Lab into a modular Basketball Lab, starting with a Movement mode, with a new self-contained movement module (`AOTGMovement`) on the same workflow as the positioning engine.
  - **The pilot it proposes:** the high ball-screen initiation alone.
- **Roadmap:** points to the new document.
- **Unchanged:** the app and the Positioning Lab.

## 2026-12-20 — Noblesville 7th West: High Ball Screen activity, Actions & Live Play description

- **New activity, High Ball Screen,** in Actions & Live Play beside Zoom, Pistol and High Entry (7th West only).
  - One card with two options, 4-on-4 Live (the default) and 5-on-5 Live. There is no 3-on-0 option.
  - 4-on-4: 1 between the left high wing and the wide slot, 2 left corner, 4 right corner, 5 right block. 5-on-5 adds 3 at the registry right wing.
  - Both versions use one action definition (`hbsPlay`): 5 comes from the block and sets the high ball screen, 1 sets up the defender, comes off tight and attacks the middle with the right hand.
  - Live play starts as 1 turns the corner. Nothing after that is scripted. In 5-on-5 the note says 3 and 4 can start weak-side movement as the screen develops.
  - The description is the coach's copy.
- **One ball-screen geometry (`nbBallScreenGeom`):** Creating Advantages With Ball Screens and High Ball Screen both read the alignment, screen, setup, drive and roll from it. It can mirror to the right side. The Creating Advantages diagrams are pixel-identical to before.
- **Actions & Live Play description:** now "Start an action, then read the defense and respond together. Each action can also be used to initiate 5-on-5 play, with additional emphasis on spacing, weak-side awareness and purposeful movement." The individual cards are unchanged, and there are no new 5-on-5 animations for the existing actions.
- **Layout:** both 7th West activity groups show four across on wide screens, two across below about 1120 px and one on phones. The card buttons wrap when they need to.
- **Validated:**
  - both versions at the action and the live point, at 1440 px and 1000 px;
  - the option buttons switch the play;
  - the mirrored version compiles;
  - no console errors.

## 2026-12-20 — Noblesville 7th West: ball-screen movement geometry (coach review)

The movement paths in Creating Advantages With Ball Screens only. Spacing, defense, windows, markers and layout are unchanged.

- **5's approach:** direct from the right block with a 1 ft bow, so 5 arrives a little squarer to X1. The intermediate waypoints are gone. The screen's angle comes from X1, not the approach.
- **The screen:** set 3 ft from X1, in X1's path as X1 follows 1 toward the middle. The earlier spot sat below that path, so X1 could have gone over the top untouched.
- **1:** one short setup step, then one continuous curve. 1 comes off the screen's top shoulder about 2.7 ft from 5, turns the corner and attacks downhill to the same spot right of the nail. It is now drawn with dribble notation; the "Attack the middle" label is drawn separately because potential dribbles carry no label.
- **One shared roll for Pick & roll, Weak-side help and Strong-side help:** 5 opens toward the basket, comes down just outside the left lane line, then angles to the rim. The ghost-to-current part and the remaining roll are one path.
- **Standards:** the natural-movement principles are recorded in `DEVELOPMENT-STANDARD.md` §4 and `BASKETBALL-CURRICULUM-STANDARD.md` §8. The shared movement-utility work is in the roadmap.
- **Unchanged:** the shared interpolation and rendering, other lessons and the drills.
- **Validated:** all five courts at 1440 px, checked for natural paths, screen proximity, 1–5 separation and roll continuity, with no console errors.

## 2026-12-20 — Noblesville 7th West: Take It to the Court note removed

- Removed the note "Develop and apply these principles in practice." beside the Take It to the Court heading (coach request). The heading, groups and cards are unchanged.

## 2026-12-20 — Noblesville 7th West: shared alignment for the four off-ball diagrams

7th West's four Playing Without the Ball diagrams only. The ball-screen subsection and the registry are unchanged.

- **One shared starting alignment, `NB_OFFBALL_START`:**
  - 1 at the registry right high wing;
  - 2 at the registry right low wing (more separation from 1, room for the lift and the pitch-back);
  - 3, 4 and 5 at the Help Defender Reads alignment (R3);
  - no offsets.
- **Defense recalculated:** the positioning engine (man), with the ball at 1, for all four diagrams. The diagrams no longer read the Help Defender Reads frame, so the temporary `LAB_X` pin is gone.
- **1's drive (`NB_OFFBALL_DRIVE`):** leaves the high wing past X1's top side to just right of the nail.
- **Weak-side actions preserved:** the screen down (curl or perimeter cut), the backdoor and lift, and the flare. The flare screen still sits on X3's recovery line; with X3 closer to 3 it is set at under half the gap, and 3's setup step is now toward the basket.
- **Unchanged:** descriptions and layout.
- **Validated:** all four diagrams at 1100 px, with no console errors.

## 2026-12-20 — Noblesville 7th West: ball-screen basketball accuracy (coach review)

7th West's Creating Advantages With Ball Screens diagrams only. The layout, sizing, captions and typography are unchanged.

- **Initiate the advantage:**
  - the same registry alignment, with engine defense;
  - the screen is set about 3 ft from X1, facing X1, on the side 1 attacks (right of the middle, with the nail as the reference);
  - 5 comes straight from the right block and arrives square;
  - 1 takes one visible setup step, then comes off shoulder to shoulder and attacks downhill;
  - the looping path is gone.
- **Outcomes are teaching moments with explicitly identified example defense** (`NB_BS`, labelled as examples in the code), because the man engine has no ball-screen coverage:
  - **Pick & roll:** 1 is right of the middle; 5 has opened and rolls just outside the left lane line, then angles to the rim; X1 trails; X5 has stepped up to contain (dashed original spot, rust arrow); 2 is at the lifted spot (faded start, blue arrow); the pass window to 5 is clear.
  - **Pick & pop:** 5 has popped to the registry high wing behind the drive (faded screen spot). X5 is committed to 1 and X1 trails directly behind, so neither sits in the window. 2 holds the corner.
  - **Weak-side help:** X4's original spot is dashed, its solid marker is in front of the roller, and a restrained rust arrow joins them. X3 splits 3 and 4. The window goes to 4 in the right corner.
  - **Strong-side help:** X2's original spot is dashed and its solid marker is tagging the roller. 2 is at the lifted spot with a faded start, and the pitch-back ends at 2.
  - The rust on-court text is removed; captions carry the explanation.
- **Development standard §4:** records the static diagram state convention, example defensive responses, and simultaneous off-ball movement.
- **Roadmap:** records this pass and the local convention helpers.
- **Validated:**
  - all five diagrams at 1440 and 390 px, checked for 1–5 separation, the paths, five-player defense, the windows, the markers and the lift;
  - no console errors.

## 2026-12-20 — Noblesville 7th West: off-ball diagrams simplified, takeaway updated (coach review)

7th West's four Playing Without the Ball diagrams and the red takeaway only.

- **Courts show the actions; captions explain the defense.** The rust on-court commentary and the defender arrows are removed. The defender markers, the blue paths and short action labels stay.
- **Stationary offense:** only 1's drive; the defenders are in their help positions from the read.
- **Screen down: curl or perimeter cut:** from the approved Screen Down and Curl drills, mirrored (their 3 and 4 start at the exact mirror of this alignment):
  - Screen Down's screen and angle;
  - the V-cut and plant;
  - two alternative reads from the plant, the perimeter cut and the curl (to the end of the curl, clear of the drive).
- **Backdoor & lift:** separate paths, starts and arrowheads. The lift (`perim()`) stops short of 3's start. The faint sight line from X3 to the ball stays.
- **Corner-to-wing flare:** the screen stays on X3's recovery line (the documented exception). Two alternative flare destinations, the low wing and the high wing. No defender arrows and no "caught inside".
- **Captions and takeaway:** the coach's descriptions for all four diagrams, and the takeaway rewritten to the coach's copy ("Defenders must see the ball and their assignment…"). The takeaway stays beneath both teaching subsections.
- **Roadmap:** the static-frame limits are recorded: screeners drawn at their starting spots, shortened cuts into vacated space, and the short high-wing flare.
- **Validated:**
  - the four diagrams at 1100 and 1440 px;
  - the takeaway text;
  - after a visit to Help Defender Reads V2 (`LAB_X` restored);
  - no console errors.

## 2026-12-20 — Noblesville 7th West: Creating Advantages With Ball Screens (coach review)

7th West only.

- **New subsection inside Playing Without the Ball,** after the four off-ball diagrams. The red "Make the Defense Do More" band now follows both subsections.
- **Layout:** one large primary court ("Initiate the advantage") beside a 2 × 2 of smaller outcomes. It stacks to one column below 1180 px, and the outcomes go to one column below 600 px. Same dark courts, colors and 5 px radius.
- **Alignment:** from the registry. 1 is midway between the left high wing and the left wide slot; 2 left corner, 3 right wing, 4 right corner, 5 right block. All five defenders come from the positioning engine at each frame.
- **Ball screen:** the approved Pistol ball screen, mirrored to the left and anchored to X1:
  - the screen is about 3.2 ft from X1 on its middle side, at Pistol's angle;
  - 1 takes a setup step, comes off tight and attacks the nail;
  - Pistol's roll and corner lift are reused, mirrored.
- **Outcomes:**
  - **Pick & roll:** roll, 2's lift, the pass window to the roller, and X5's contain-or-recover arrow.
  - **Pick & pop:** the pop to the wide slot, 2 holding the corner, and X5's recovery.
  - **Weak-side help:** X4's help arrow toward the roll, the window to 4 in the right corner, and X3's "Stay or rotate?".
  - **Strong-side help:** X2's tag on the roller, 2's lift and the pitch-back window.
  - All windows and arrows are potential reads.
- **Teaching note:** "The action away from the ball continues." uses the coach's copy, plus an example linking back to the screen down, flare and backdoor, which happen with the ball screen, not after it.
- **New copy for coach approval:** the five captions, the on-court labels and the example sentence.
- **Roadmap:** ball-screen coverage, roll and pop, lift timing, weak-side reads and simultaneous weak-side movement are recorded for shared movement development and GDE readiness. The roadmap also notes that the engine has no ball-screen coverage (the pop window looks contested), and that there is no shared play-mirroring utility.
- **Unchanged:** the four off-ball diagrams, drill animations, Pistol, the registry, the engine and other lessons.
- **Validated:** all five diagrams at 1440, 1000 and 390 px, with no console errors.

## 2026-12-20 — Noblesville 7th West: offensive movement and defensive responsibilities (coach review)

7th West's four-diagram comparison only. The layout, alignment, captions A–C, the takeaway band and the rest of the page are unchanged.

- **Colour language across all four:**
  - blue for offensive movement and opportunities;
  - rust dashed arrows for defensive potential movement, using the new shared `drawDefPot`. It was extracted, behaviour-identical, from the Foundations `dpot` drawing (Help & Recovery's "Full Commitment" checked).
- **A, Stationary offense:** the shaded areas are replaced by arrows. X3 helps toward the drive and recovers to 3 (the stunt-and-recover relationship), and X4 rotates toward the rim. Labels: "X3: Available to help and recover", "X4: Available to rotate".
- **B, Screen down:** X4 fights over the screen on Help Defender Reads' own `LAB_SD_OVER` path, and X3 has help and switch options. Labels: "X3: Help, recover or switch?", "X4: Navigate the screen".
- **C, Potential backdoor:** a dotted sight line from X3 to the ball shows why the backdoor opens, and X4 has a help arrow toward the cutter. Labels: "Backdoor (read)", "Lift (read)", "X3: Ball awareness vs. cutter awareness", "X4: Potential help on the cutter".
- **D, Corner-to-wing flare, geometry corrected (intentional exception, documented in the code and roadmap):**
  - 4's screen is set on X3's own recovery line to 3, about 3.4 ft from X3. The screener's back is toward the flare space and the bar is across X3's path.
  - X3 is not moved.
  - 3 sets up toward the screen, plants and flares to the low wing. The caption says the destination depends on the defense and the passing window.
  - X3 recovers over the screen, and X4 can stay with 4 or switch.
  - "X3 caught inside" is removed. Labels: "X3: Help or recover through the screen?", "X4: Stay connected or switch?". The caption is updated.
  - The Corner-to-Wing Flare drill is unchanged. Its screen has the same problem, which is recorded in the roadmap.
- **Removed from the page:** the internal source line. Its content stays in the roadmap and the code comments.
- **Roadmap:** the movement-development list is updated to the coach's wording.
- **New copy for coach approval:** the flare caption.
- **Validated:**
  - all four diagrams at 1440 and 1100 px;
  - after a visit to Help Defender Reads V2 (`LAB_X` restored);
  - the source line gone;
  - the Foundations Help & Recovery scenes still drawing their defender arrows;
  - no console errors.

## 2026-12-20 — Noblesville 7th West: page restructured around playing without the ball (coach review)

Presentation only, 7th West only.

- **New order:**
  1. the three principles (descriptions unchanged);
  2. Playing Without the Ball, directly beneath them, unchanged: its content, the four diagrams and the takeaway band;
  3. Take It to the Court, unchanged: the warm background, courts, animations, controls and both groups;
  4. Additional Learning Resources.
- **Additional Learning Resources** replaces the Understand the Game lesson cards and the dark Coaching Resources card. It is a compact, two-column section at the bottom of the page:
  - **Foundations:** links to Floor Spacing, Perception & Awareness, Gap Creation & Recognition and Timing.
  - **Coaching Resources:** a link to Help Defender Reads.
  - It has quieter type and a thin top rule, so the teaching sections stay primary. The columns stack on phones.
  - The same lessons are linked as before, with the same curriculum filtering.
- The unused 7th West styles for the old lesson cards (`.nbU*`, `.nbR*`) were removed.
- **Unchanged:** the diagrams, movement paths, animations and shared basketball logic.
- **Validated:**
  - the section order;
  - all five links, with a Foundations link and Help Defender Reads checked by opening them;
  - the four diagrams still draw;
  - desktop (1440 px) and phone (390 px) screenshots;
  - no console errors.

## 2026-12-20 — Noblesville 7th West: purposeful off-ball movement refinement (coach review)

Changes the 7th West page only.

- **Four-diagram comparison.** The page had two diagrams; the coach confirmed building all four. They share one alignment and drive (Help Defender Reads, "Sinking into help: middle drive"; 1's drive from the shared `R3_DRV`). They sit four across on wide screens, two across below 1180 px, and one across below 600 px.
  - **A, Stationary offense:** 1's drive path, soft shaded coverage areas at X3 and X4, and two labels: "X3: help · stunt · recover" and "X4: deeper help · rotate". The caption presents held spacing neutrally: the defense can give the ball more attention.
  - **B, Screen down:** the lesson's shared screen down (`LAB_SD_SCREEN`, `LAB_SD_BACK`) and 4's cut (`LAB_SD_CUT`), labelled "X3: ball or 3?" and "X4: through the screen".
  - **C, Potential backdoor:** the lesson's backdoor potential (`R3_POT.backdoor`) and 4's lift into the wing 3 vacates (the standard `perim()` relocation), labelled "Lift (read)" and described as a read.
  - **D, Corner-to-wing flare:** the Corner-to-Wing Flare drill's flare screen and cut (`MPW_PLAY`), mirrored to this side. That drill's 3 and 4 start at the exact mirror of the lesson's, so the mirror is exact. Labelled "X3 caught inside".
- **Movement paths are not coach-approved.** The source line says so. The nine movement and screening issues from the brief are recorded in the roadmap for future shared development. Nothing was corrected locally.
- **Teaching takeaway band:** "Make the defense do more." It sits directly beneath the comparison, full width, in the AOTG red (`#C53D25`, the light-mode accent) with off-white text, a 5 px radius and comfortable padding. It is reserved for significant teaching takeaways, and the CSS says so.
- **New copy for coach approval:** the four captions, the on-court labels and the source line.
- **Unchanged:** the registry, the positioning engine, the shared scenario data, other lessons, and the drill animations and controls.
- **Validated:**
  - all four diagrams draw at 1440, 900 and 390 px;
  - the band renders at desktop and phone;
  - the figures draw correctly after a visit to Help Defender Reads V2, and `LAB_X` is restored;
  - a Take It to the Court card still plays;
  - no console errors.

## 2026-12-20 — Noblesville 7th West: Team Development pilot (coach review)

A content and presentation update to the 7th West page only; separate from the court registry migration.

- **Opening principles:** Space the Floor / Move the Ball / Move with Purpose, with the coach's descriptions. "Read the Defense" is replaced by "Move the Ball".
- **New section, Playing Without the Ball** (between Understand the Game and Take It to the Court; off-white with a top rule, like Understand the Game):
  - the coach's opening copy and four principles in a simple grid, with no cards;
  - the primary coaching question with the 5 px accent rule;
  - one comparison, "Penetration alone" and "Penetration with weak-side action".
- **The comparison uses no new basketball data.** Both frames are the approved Help Defender Reads read "Sinking into help: middle drive": the same alignment, drive and defense that Purposeful Movement used.
  - The second frame adds that lesson's shared screen down (`LAB_SD_SCREEN`, `LAB_SD_BACK`) and 4's cut off it (`LAB_SD_CUT`) as dashed potential paths. The captions name the competing responsibilities for X3 and X4.
  - `nbOffBallDraw` reads the frame from the original lesson by pinning `LAB_X` only while reading, then restoring it (checked after visiting the V2 lesson).
  - The registry, the shared geometry and the animations are unchanged.
- **Take It to the Court:** the same animations, controls, layout and two groups. The note now reads "Develop and apply these principles in practice", and the group lines describe building and applying the principles.
- **Coaching Resources:** Help Defender Reads moved after Take It to the Court, under the heading Coaching Resources. Its card and link are unchanged.
- **New copy for coach approval:** the comparison captions and source line, the Take It to the Court note and group lines, and the Coaching Resources heading.
- **Validated:**
  - the section order and principles on the page;
  - both comparison figures at 1440 and 390 px;
  - the figures after a visit to Help Defender Reads V2, and the V2 lesson reopening afterwards;
  - a Take It to the Court card playing;
  - no console errors.

## 2026-12-20 — Phase 3A approved

- The coach approved Dribble Handoff, High Entry, Snap (with its 4-on-4 Live and 3-on-0 drill consumers), the combined entry's registry five-out start, and the reworded High Entry, Snap and setup notes. Phase 3A (Offensive Activation) is complete. Next in the registry migration: Phase 3C (Help Defender Reads, including its down-screen angle review) and Phase 4.

## 2026-12-20 — Phase 3A: High Entry and Snap migrated; combined entry starts from the registry (coach review)

**Shared references (`OA_REF`, new, right after the registry)**
- One source for every Offensive Activation entry:
  - the registry five-out;
  - the High Entry/Snap alignment (`align('five-out', {1: high slot R, 2: low wing R, 5: block L})`);
  - 5's lift to the top;
  - the weak-side down screens (`sdL` for the corner player, `sdR` for the low-wing player, each a spot plus an orientation authored at 27.5 degrees to the baseline);
  - the handoff meeting spots (5 and the cutter about 3 ft apart, 25 ft or more from the rim).
- Dribble Handoff's down screen now reads `OA_REF.sdL` (same values).

**High Entry (`pg-03`)**
- Was on the old NBA court and converted at load (1 started at 0, 26.5, only 21.3 ft from the rim; 2 at 20.8 ft). Now high-school court with no conversion.
- 1 starts on the high slot (8.7, 35) and dribbles toward the high wide slot (14, 35), keeping depth and opening the entry angle. The dribble is delayed so it arrives as 5 reaches the top (0, 31) on the lift up the lane. 2 starts on the low wing (20.6, 10.2), 3 on the left wing, 4 in the left corner, 5 on the left block.
- Both down screens: direct approach, authored orientation. 2 and 4 step down to set up their defenders, then come off tight. The handoffs meet at (±8.4, 30)/(±11.4, 30.2). Relocations end on registry spots (right corner, both wings).
- Defenders: still placed live by the man-to-man engine. The kick-out from 4 to 2 now has a clearer window: before, X2 sat on the passing line.

**Snap (`SNAP_SRC`)**
- Reads `OA_REF`: the same alignment, the same lateral entry and lift, the shared left down screen (was at -17.6, 10.4 with a 25-degree back) and the shared handoff spots.
- 2 lifts along the arc from the low wing to the right wing. All five reads (straight cut, handoff, backdoor with pass or not open, then space or come to 5) are kept, with paths ending on registry spots.
- Consumers follow automatically: Offensive Activation (`SNAP_FULL`), 4-on-4 Live (`SNAP_4`) and the 3-on-0 Snap drill (`SNAP`, whose 5 now starts at the registry top, matching the lift).

**Combined entry (`oa-1`)**
- Starts from the registry five-out, so Wing Entry and Dribble Handoff play exactly as they do on their own (Wing Entry now finishes in a balanced five-out).
- High Entry's setup now also brings 1 up to the high slot and drops 2 to the low wing, so High Entry plays from its own alignment.
- `OA_START`, the Entry 02 spot constants and their last consumer are retired. The Defensive Denial lab scene, which read two of them, keeps its exact values, now written inline.

**Copy changed with the animation (for coach approval)**
- High Entry, phase 1: "dribbles from the high slot toward the high wide slot … to the top".
- Both High Entry down-screen phases: "goes straight down … steps down to set up the defender".
- Snap, phases 1 and 3: the same wording.
- The combined entry's High Entry setup note now mentions 1 and the low wing.

**Not changed**
- The 7th West High Entry card (`TOP_ENTRY`, Phase 4).
- The Help Defender Reads screen angle (Phase 3C).

**Validation**
- `__pbCheck` on pg-01, pg-02, pg-03 and oa-1: no flags. Every Snap version compiles on all five outcomes.
- Frame sheets of every High Entry outcome, both High Entry branches of the combined entry, and every Snap outcome; a before/after comparison of the kick-out.
- All four Activation cards played to their first decision on the page; no console errors.

## 2026-12-20 — Movement and screening principles; Phase 3A: Dribble Handoff migrated (coach review)

**Standards (coach principles recorded)**
- Development Standard §4: offensive initiation provides sufficient depth above the arc; a lateral dribble entry keeps that depth while creating separation and an effective passing angle. The screens bullet now points to the screening standard.
- Basketball Curriculum Standard §10:
  - screening approaches are direct and purposeful;
  - orientation is independent of the approach;
  - a down screen's angle challenges both over and under recovery routes ("back toward the ball" is a general cue, not absolute);
  - a provisional 25–30 degree screen angle to the baseline for the representative weak-side down screen, pending further coach review.
- Development Standard §15: contextual screening-angle generation recorded as a future GDE requirement.

**Dribble Handoff (`pg-02`)**
- Start: `AOTG_COURT.align('five-out')`, replacing the legacy Entry 02 spots (top 0, 27.5; wings ±17.5, 17.5).
- Dribble entry with depth: 1 dribbles from the top (0, 31) toward the right slot area and meets 2 at (10.5, 28.6), 25.6 ft from the rim. Before, 1 sank to (9.3, 24.2), 20.6 ft, almost on the arc. 2 steps up from the registry wing to (13, 26.6), about 3 ft from 1, then wraps tightly over the top of 1 and attacks the middle. The drive ends where it did before (1.5, 16.5), so every branch keeps its reads. The handoff phase is 2.2 s (was 2.0) for the longer drive.
- Relocations: 1's refill, the slot slide, 5's lift, 4's lifts and the reset use registry spots (right slot, wings, corners; the reset re-balances to the registry five-out via `spots`). The 3 lift to (-8.5, 25.6) stays an authored relational destination: deep behind the drive for the pitch-back.
- Down screen: direct approach (3 goes straight to the screening spot); orientation authored with `back`, at 27.5 degrees to the baseline (within the provisional reference). 4 comes off tight to the registry wing.
- Defenders: still placed live by the man-to-man engine. The authored overrides near the lane are unchanged; the wing closeout and trailing spots for 4 are re-placed for the registry wing (same share of the closeout line, same offsets).
- Code: pg-02's start, phases and decisions are filled after the registry (block "Phase 3A: Dribble Handoff"). The global `passOut` helper, used only by pg-02, moved into that block. The registry's `scenarios` gains `dho`.

**Dependencies and follow-ups**
- `OA_START` (combined entry) still uses the legacy five-out until every entry has been reviewed.
- The Help Defender Reads down screen is at 35 degrees; noted for Phase 3C.

**Validation**
- `__pbCheck` on `pg-02` (11 outcomes) and `oa-1`: no flags.
- Every outcome rendered from start to finish with defense; the handoff and down-screen moments enlarged.
- Real-page playback to the first decision; no console errors.

## 2026-12-20 — Phase 3A: Wing Entry & Cut Through approved

- The coach approved the registry-based Wing Entry & Cut Through (a05c309). The remaining Offensive Activation entries and `OA_START` are not yet migrated.

## 2026-12-20 — Phase 3A pilot: Wing Entry & Cut Through migrated to the court registry (approved)

- **Problem found:** `pg-01` was authored on the old NBA-sized court and converted at load time by `courtMap`. The conversion put both corners at (±18.9, 4.1), 18.9 ft from the rim and inside the 19.75 ft arc. The wings were at 20.0 ft, barely outside, and the top at (0, 26.5).
- **Now:** `pg-01` is a high-school-court play (`court:'hs'`, no conversion, so nothing is scaled twice). Its start is `AOTG_COURT.align('five-out')`: top (0, 31), wings (±19.5, 19), corners (±21.5, 3).
  - Entry pass 1 to 2 is unchanged.
  - 1's basket cut keeps its authored ball-side path to the rim.
  - 3 fills the top (registry top), along the arc with `perim`, with a short delay so 3 fills behind the cut.
  - 1 clears along the baseline through the left short corner (registry) to the left corner (registry) as 4 lifts along the arc to the left wing (registry).
  - The offense finishes in the same approved five-out it started from. Notes, sequence and instructional purpose are unchanged.
- **Defense:** placed live by the man-to-man positioning engine, as before; no authored defender spots to migrate.
- **Wiring:** `BUILTIN` is defined before the registry, so pg-01's start and phases are filled immediately after `AOTG_COURT` (block "Phase 3A: Wing Entry & Cut Through"). The registry's `scenarios` gains `wingEntry`. The FIVE_OUT legacy note records that pg-01 has migrated.
- **Intentional exceptions:** the basket cut and clear-through are authored basketball paths, not registry spots.
- **Dependency kept:** the combined Offensive Activation entry (`oa-1`) still starts from `OA_START` (legacy FIVE_OUT), shared by all entries. Its Wing Entry branch now ends with 2 at (17.5, 17.5) and 4 at (19.5, 19) until the remaining entries migrate. Before, it ended with 1 inside the arc.
- **Validated:**
  - a 12-frame strip of the whole animation with defense, from start to finish;
  - a full playback on the Activation page to the final note;
  - the built-in spacing check (`__pbCheck`) on `pg-01` and `oa-1`, with no flags;
  - all relocations stay at least 21.6 ft from the rim;
  - no console errors.

  Saved personal edits of pg-01 (if any) are not affected.

## 2026-12-20 — Phase 2 cleanup

- **Defensive Positioning, Ball on the Wing (`dpWing`):** every defender's movement now runs from its faded starting spot (`DF_TOPD`) to its new spot (`DF_WING.def`). X3's move previously started at (-14.1, 18.9) instead of its faded spot (-10.5, 21.9). X2, which moved without a drawn path, now has one. The five moves are generated from the two shared definitions, so they cannot drift apart again.
- **Court Positioning & Terminology:** the introductory statement now reads "A shared language for describing locations on the floor. These reference positions provide a starting point for understanding spacing and movement."
- **Phase 3C dependency recorded:** the Help Defender Reads values still copied in Foundations (`FDN4_CD`, `FDN6_D`, `FDN4_C[1]`, and the Timing frames' 2 and 1 positions and drive points) are kept deliberately. They are marked in code and listed under the registry migration's Phase 3C in the backlog, to be consolidated when the interactive lessons migrate. No values changed.
- **Validated:** the rendered Ball on the Wing diagram (all five paths start on the faded spot and end on the defender), and the new statement on the page. No console errors. Phase 3 not started.

## 2026-12-20 — Development governance: CLAUDE.md and GDE readiness

- **New `CLAUDE.md`** (project root, loaded at the start of every Claude Code session in this folder):
  - a table of the authoritative sources to consult before any change (registry, geometry and templates, movement, defensive positioning, acceptance, scenario data, design, architecture, roadmap, GDE, workflow, status);
  - the standing rules in short form;
  - the project constraints.
  It references the documents rather than repeating them, and contains nothing personal (the repository is public).
- **Development Standard §11:** new Before implementing, Basketball validation, Completion report and Documentation maintenance rules. The Screenshots rule is clarified: delivering screenshots stays optional, but inspecting rendered diagrams and playback is required when they are affected. The Version control line now records the `live` branch publishing exception.
- **Development Standard §15 (new):** the single source of truth rules, the GDE readiness requirements, and "not authorized until explicitly approved".
- **Product Backlog:** a GDE entry (future direction, not authorized); the registry migration's Phase 5 is linked to it.
- **README:** points to `CLAUDE.md`.
- No application code changed.

## 2026-12-20 — Floor Spacing visual design pilot (for review)

- **Reusable section tones** (CSS block "FOUNDATIONS SECTION TONES"; applied only to Floor Spacing so far):
  - `.fTone-sand` (#E2DCCF, the 7th West Take It to the Court sand) for supporting concepts, comparisons and court positioning references.
  - `.fTone-char` (#111111 with off-white text) for selective emphasis on diagram-focused content.
  - `.fTone-verm` (deep vermilion #C53D25 with off-white text, chosen for legible contrast) for primary coaching questions and significant teaching statements.
  - Off-white stays the default for primary instruction. `fdn2Render`'s `sec()` takes an optional tone.
- **Floor Spacing rhythm:**
  - Off-white: title, opening statement, Purpose, Elements, Playing Without the Ball, See It in Action.
  - Sand: Court Positioning & Terminology, Distance vs. Effective Spacing, Teach & Reinforce.
  - Charcoal: Static vs. Dynamic Spacing (the court diagrams sit on it as #252525 panels).
  - Vermilion: the Primary Coaching Question.
- **Design rules followed:** backgrounds are section-wide and bleed to the column's gutters (clamped 14–32 px), so text alignment is unchanged. Square corners, no enclosing borders, shadows or boxed cards. The section divider line is dropped next to a toned section. The existing accent borders are kept (3 px; off-white on the vermilion band).
- **Unchanged:** content, diagrams, positioning data and behavior. Other Foundations are untouched.
- **Validated:** checked at 1440 px and 390 px, with no console errors.

## 2026-12-20 — Approach and Overview temporarily hidden

- **Flag:** `PAGE_OFF` (beside the router, like `FDN_OFF` and `LAB_OFF`) hides Approach (`philosophy`) and Overview (`overview`).
- **Effect:** their nav items are not shown. Any route to them, including the site's blank address that used to open Approach and the old Overview fallbacks, opens Foundations (`HOME_ROUTE`) instead.
- **Kept:** content, styles, markup, routes and render code are unchanged.
- **Restore:** remove a page from `PAGE_OFF`. If Approach returns as the landing page, also set `HOME_ROUTE` back.
- **Validated:** `#/`, `#/philosophy`, `#/overview` and unknown addresses open Foundations; other routes are unaffected; both nav items are hidden; no console errors.

## 2026-12-20 — Phase 2: Foundations migrated to the court registry (for coach review)

- **Single source:** a new `FPOS` (top, slots, wings, corners) is read from `AOTG_COURT`. Foundations no longer uses the legacy `TOP`/`RS`/`LS`/`RW`/`LW` constants, which stay untouched for Offensive Activation and Basketball IQ (Phase 3).
- **Foundations updated (28 diagrams):**
  - Floor Spacing: Varied Depth.
  - Gap Creation & Recognition: all ten diagrams. Its own slot and top definitions (10, 32.5 and 0, 32.5) are retired, and the copy now says "well beyond the three-point line" instead of "about halfway to half court".
  - Push/Pull: Read the Defender (1 starts at the registry left slot; 2's lift now ends with arc clearance at 14.4, 26).
  - Defensive Objective and Defensive Positioning: the five-around-the-arc sets.
  - Containment: all four, from the registry slot.
  - Defensive Rotations: all three.
  - Defensive Pressure: both.
  - Finishing the Possession: both.
  - The unused Push scene is also migrated.
- **Defenders re-placed relationally, not left behind:** an on-ball defender keeps the same offset toward the basket from the moved player. An off-ball defender keeps the same help share along assignment-to-ball and the same depth off that line. Help, gap and denial relationships are preserved, with no new universal rule. Drive paths, defender movement lines, ghosts, the ball in flight and the drive-gap shading follow the new spots. Two labels were nudged clear of defenders ("Helps", "Easier Path").
- **Shared scenarios:** the Help Defender Reads alignment in Push/Pull, Perception & Awareness, Help & Recovery and Defensive Recognition now references `R3`/`R3_PULL` instead of holding copies. No spot changed (verified to the decimal).
- **Intentional exceptions preserved:**
  - Congested Spacing and Limited Depth.
  - Unnecessary drift.
  - Timing's too-early and too-late frames.
  - Attached to the Assignment, Situation B (vulnerable defense), Pressure Without Support and Follow the Ball.
  - The approved Pressure wings (±20, 19.6).
- **Unchanged, and dependencies for Phase 3:** the Help Defender Reads frames (R3 alignment; the left corner at -20.9, 4.4 sits only 1.1 ft beyond the arc; the nail at 0, 19.6), the Baseline frame (LBX), Middle and Baseline Penetration lesson frames, and Floor Spacing's Improved Spacing and Dynamic Spacing (R3).
- **Validated:**
  - A before/after audit of every scene: exactly the 28 intended scenes changed and 16 were identical.
  - Every changed diagram was reviewed visually, with no console errors.
  - No Offensive Activation, Basketball IQ, Drill Library, 7th West or engine code changed.

## 2026-12-20 — Court registry: high wide slot added

- **New variation in `AOTG_COURT`:** high wide slot, at (14, 35) and (-14, 35). It is wider than the high slot at the same depth toward half court.
- **Purpose:** a reference for offensive initiation, lateral dribble entries, passing angles and creating separation.
- **Diagrams:** shown in Perimeter Positions and the Complete Court Reference with the variation styling (open ring). Its label sits beside the spot so it clears the high slot's. The caption names it.
- **Animations:** none changed. Applying it to Snap and High Entry (1 dribbles from the high slot toward the high wide slot as 5 lifts to the top) is on the roadmap for Phase 3.
- **Validated:** checked at 1440 px and 390 px, with no console errors.

## 2026-12-20 — Court registry: top, slot and wing refined (Phase 2 adjustment)

- **Refined in `AOTG_COURT`, with the left side mirrored:**
  - Top (0, 31). New variation: high top (0, 35).
  - Slot (8.7, 31.2), which is player 1's starting spot in Pistol. New variations: high slot (8.7, 35) and wide slot (14, 31.2).
  - Wing (19.5, 19).
- **High wing** moved from (15, 22) to (17.6, 25.2), between the wing and the wide slot: about 6.5 ft from the wing and 7 ft from the wide slot, so the locations stay distinct.
- **Labels:** the deep corner labels now sit above the baseline, clear of the sideline. Labels for the top and slot row sit above their spots, and labels for the high row below.
- **Diagrams:** all three Court Positioning & Terminology diagrams redraw from the registry. The Perimeter Positions caption names the new variations.
- **Foundations:** no Foundations diagram reads the registry yet (Phase 2 was paused before any migration), so no spacing, movement path or defensive relationship changed. `FIVE_OUT` (Offensive Activation) now differs from the five-out template; it is recorded in `AOTG_COURT.legacy` for Phase 3.
- **Validated:** every perimeter spot is outside the arc (top 25.8 ft from the basket, slot 27.4, wing 23.9). The closest pairs are the intended variations (top and high top 4 ft, slot and high slot 3.8 ft). Checked at 1440 px and 390 px, with no console errors.
- These are AOTG reference positions, not universal rules or mandatory spots in live play. They await visual approval before Phase 2 resumes.

## 2026-12-18 — Court positions approved

- The coach approved the position names and spots in the court registry (`AOTG_COURT`) and the three Court Positioning & Terminology diagrams. The "Provisional illustration · coach review" label is removed, and the registry comment and the roadmap record the approval. Phase 1 of the migration is complete; Phases 2 to 5 remain on the roadmap.

## 2026-12-18 — Court positioning registry, Phase 1

- **New single source of truth:** `AOTG_COURT` in `index.html` (between the "AOTG COURT REGISTRY" markers, just after the positioning engine is set up). It holds court geometry; 14 named positions (top, slot, wing, corner, block, mid-post, elbow, high post, nail, short corner) and variations (high wing, low wing, deep corner, dunker spot); the five-out and four-out, one-in alignment templates; the offensive movement standards; the defensive principles (it points to the positioning engine, v1.1.0, which stays the authority); references to the shared scenarios (Zoom, Pistol, High Entry, Snap); and a list of known legacy divergences.
- **Offsets and custom alignments:** `pos(id, side, [dx,dy])` and `align(template, overrides)`, where an override is a raw spot or a named spot with an offset.
- **Floor Spacing:** a new section, Court Positioning & Terminology, with three diagrams drawn only from the registry: Perimeter Positions, Interior Positions and the Complete Court Reference. It is labelled provisional for coach review.
- **Not migrated:** no existing play, scene or legacy constant (NAIL, R3, FIVE_OUT, each play's starting spots) was changed. They are listed in `AOTG_COURT.legacy` for review in Phases 2 to 5 (on the roadmap).
- **Validated:** every perimeter spot sits outside the arc and every interior spot inside it; the five-out template matches `FIVE_OUT` exactly; overrides resolve as expected. The diagrams were checked at 1440 px and 390 px, with no console errors, and the other Floor Spacing figures and lessons still render.
- **Limitation:** position names, spots and label placements are a draft until the coach approves them.

## 2026-12-18 — Approach closing statement shortened

- The Approach page's closing statement now reads "Art of the Game is a resource for exploring basketball’s concepts, connections and possibilities." The clause ", with the freedom to apply them in ways that fit your own coaching philosophy" is removed.

## 2026-12-18 — Build label hidden

- The "Local build" label at the bottom of the nav is no longer shown, at any width or with the nav collapsed. The element and its build-stamp script stay, hidden, so it can be shown again.

## 2026-12-18 — Approach page: title and closing statement

- The closing statement on the Approach (Philosophy) page now reads: "Art of the Game is a resource for exploring basketball’s concepts, connections and possibilities, with the freedom to apply them in ways that fit your own coaching philosophy." It replaces "The goal is not to tell you how to play basketball. It is to help you see the game differently."
- The page's large title now reads "Art of the Game." (was "The Art of the Game."), keeping the same two lines and the vermilion period.

## 2026-12-18 — AOTG logo in the header

- The "ART OF THE GAME" wordmark in the top bar is replaced by the AOTG logo: 44 px, or 38 px under 860 px.
- The logo is cropped from the supplied image with its background made transparent, so it sits on the page colour. It is embedded in index.html as a 192 px PNG (about 25 KB), so the app stays one file and works offline.
- Its alt text is "Art of the Game". It stays visible with the nav collapsed. Nothing else in the bar changed.

## 2026-12-18 — Basketball IQ catalog refined; nav: Approach, no Workspace label

- **Basketball IQ now shows 11 topics:**
  - Activation: Wing Entry & Cut Through, Dribble Handoff (DHO), High Entry.
  - Reads: Help Defender Reads (both lessons).
  - Actions: Backdoor Cut, Screen Down, Thru, Away, Zoom, Pistol, Pass — Screen Away.
- **Hidden from the catalog and the lesson menu, kept internally** (pages, animations, paths, coaching points and drill records unchanged; `LAB_OFF` records where each one's links and routes go meanwhile):
  - Defensive Denial goes to Help Defender Reads.
  - Baseline Drive — Pitch Back and Baseline Drift — Extra Pass go to Help Defender Reads: Baseline.
  - Pass — Screen Away & Slip goes to Pass — Screen Away.
  - DHO — Penetration & Continuity goes to Help Defender Reads.
- The roadmap (PRODUCT-BACKLOG) records each lesson's future placement: drills for the Drill Library, DHO for the Drill Library and Motion curriculum, and Slip as a variation of Pass — Screen Away.
- Checked: the catalog, every old route redirect, the lesson menu, and each retained lesson opening and playing, with no errors.
- **Nav:** "Philosophy" is now "Approach" (same page and route), and the small "Workspace" label above the nav is removed.

## 2026-12-18 — Defensive Denial no longer a standalone lesson

- Basketball IQ no longer lists Defensive Denial, and it is gone from the lesson menu. Backdoor Cut shares its demonstration, and Help Defender Reads covers overplay / denial more fully.
- Links now point to Help Defender Reads:
  - Backdoor Cut's Related instruction lists only Help Defender Reads (the Defensive Denial link is removed), and its source line no longer names the lesson.
  - The Denial & Backdoor Reads drill now references Help Defender Reads.
  - Any remaining `demo:defensive-denial` reference, the old `#/lab/defensive-denial` route and a remembered last lesson all open Help Defender Reads.
  - Help Defender Reads no longer links to itself under Demonstrations.
  - The Drill Library's reference list no longer offers the hidden lesson.
- Kept internally (`LAB_OFF`, with a comment): the lesson page, its content, the `X3_PLAY` demonstration and the OA-R004 rule. Backdoor Cut still plays its demonstration on its own.
- No demonstrations or content changed. Checked: the Basketball IQ library, the lesson menu, the old route, Backdoor Cut playback and the Help Defender Reads links, with no errors.

## 2026-12-18 — Pistol: 5 starts where Zoom's 5 does and moves as 1 drives

- Pistol (both formats): 5 now starts on the left lane line, halfway up (-6, 11.6), the same spot as Zoom's 5, instead of the right mid-post.
- 5 starts moving while 1 is still dribbling toward the wing, keeps coming through the handoff, and arrives at the ball-screen spot (16.6, 23.6, same angle) set and still before 2 uses it. 5 never waits along the way.
- Everything else is unchanged: the handoff at the wing, 2's drive, 5's roll, 1's corner and lift, and 3 in the 4-on-4. 5 stays at least 6 ft from 1, and 2 passes the screen at 2.55 ft.
- The drill record's setup line matches.

## 2026-12-18 — Offensive Activation laid out like 7th West

- The Offensive Activation page now uses the 7th West Movement & Execution & Shooting layout: the full content width, with courts at least 240 px wide.
  - All four cards sit in one row when they fit (about 1,100 px of content width; courts about 263 px at a 1440 window), then 2 × 2, then one column on phones.
  - `oaBalance` picks the column count from the width and never leaves a card alone in a row. The old 2 + 2-only rule (`oaCols`) is removed.
  - Cards share row tracks, so titles, courts and playback controls line up across each row.
- Checked at 1440, 1100, 900 and 390 px, with every card played to its choices: the choice rows fit without overflow. Titles, descriptions, animations and branching are unchanged.
- Scoped to Offensive Activation: 7th West and Help Defender Reads are unchanged.

## 2026-12-18 — High Entry: 1 to the wing; Pistol: handoff higher toward the wing

- **High Entry (7th West card):** after the pass to 5, 1 clears to the right wing (20.8, 20.4), not the corner. 1 is still the weak-side spacer: about 21 ft from 2 at the end, outside the arc, with no screen. Commentary and drill record say "wing". Nothing else changed.
- **Pistol (both formats):** the handoff happens higher, toward the wing.
  - 1 dribbles to (17.2, 19.4) and 2 lifts to (19.8, 20.4), both outside the arc. It was 19.3, 12.2. 2 leaves earlier so they still arrive together.
  - The rest moves up with it: 5's ball screen is set above the handoff (16.6, 23.6, same angle), and 2 comes off it 2.55 ft from 5 and penetrates to the same spot above the free-throw line.
  - 1 still spaces to the corner and lifts, and 5's roll ends at the same place.
  - Checked: spacing, both formats and the 7th West card, with no errors.

## 2026-12-18 — High Entry: continuous opposite-side action; Zoom: 5 starts on the left lane line

- **High Entry (the 7th West / Help Defender Reads 4-on-4 card):**
  - New start: 1 high with the ball, just right of the middle (3.6, 34); 5 on the left lane line, halfway up (-6, 11). 2 and 3 are unchanged.
  - 1 dribbles toward the right wing as 5 lifts up the lane to the top. 1 passes to 5 and clears straight to the right corner, in one continuous move across two phases with no stop. 1 sets no screen: there is no screen move, bar or wording for 1, and 3 is the only screener.
  - On the catch, 5 turns and dribbles toward the left side right away. 3's down screen starts at the same instant as 5's dribble and 1's clear. 5 is never stationary between the catch and the handoff.
  - 2 V-cuts, plants and comes tight off 3's screen (2.5 ft). 2 and 5 arrive together for the handoff (2.8 ft apart).
  - From the handoff on, unchanged: 2 attacks the middle, 5 rolls, 3 lifts to the left wing (about 19 ft from 2 at the end), 1 holds the corner (24 ft). Then live 4-on-4.
  - Verified on the 7th West card itself, from the first frame to the last. The drill record's setup, execution and cue match.
- **Zoom (both formats):** 5 starts on the left lane line (-6, 11.6) instead of the right (4.4, 11.6), and lifts up the left lane line to the same catch spot at the top. Everything from the catch on is identical: positions, timing and spacing. The drill record's setup matches.

## 2026-12-18 — Zoom: new starting alignment

- **New start (the shared Zoom, so the three-player version and the 7th West 4-on-4 both change):**
  - 1 starts high, just right of the middle (3.4, 31.6).
  - 5 starts halfway up the lane (4.4, 11.6).
  - 2 starts outside the arc, just below the right wing (20.8, 15.2), not near the corner.
- **Opening, rebuilt for the new spots:**
  - 1 brings the ball toward the right side as 5 lifts up the lane to the top of the key, and 1 passes to 5. This adds one phase.
  - 1 then sets the pin-down at (16.4, 15.6), higher than before to match 2's start, with the same screen angle.
  - 2 V-cuts down and in to plant at (18.6, 11.6) as the screen is set. 2 then comes straight off the screen's outside shoulder (19.4, 14.4; 2.6 ft from 1) in one line into the handoff (16.9, 24.2). The path is drawn with straight segments, no smoothing, and the export matches.
  - 5 dribbles toward 2 and they arrive together.
  - After the handoff: 2 turns the corner over 5 and attacks the middle as before. 5's roll runs a little further inside, keeping at least 6.3 ft from 1. 1 lifts behind the drive to the right wing.
- **Unchanged:** the sequence and phase lengths after the pass, and 3's weak-side lift in the 4-on-4, which is moved to the new phase number.
- The Zoom drill record's setup and execution and the Basketball IQ lesson's first step mention the new alignment.
- **High Entry:** checked against a report of 1 screening down. 1 clears to the right corner with a plain cut: there is no screen move, bar or wording for 1, and 3 is the only screener. The live site matches, so a view showing 1 screening is a cached copy of the page. No change made.

## 2026-12-18 — High Entry: the initiating dribble and entry pass

- High Entry (the 4-on-4 Actions & Live Play card) now starts with 1 holding the ball at the top and 5 at the high post. 3 is on the left wing and 2 in the left corner.
  - 1 dribbles toward the right wing as 5 lifts to the top, and 1 passes to 5.
  - 1 then clears to the right corner, and as 1 clears, 3 screens down for 2 on the opposite side.
  - From there it is unchanged: 2 V-cuts and comes off the screen as 5 dribbles toward the action, takes the handoff and attacks the middle; 5 rolls, 3 lifts behind the penetration, and 1 holds the weak side. Then live 4-on-4.
- Spacing: 1 and 5 stay at least 8 ft apart during the dribble and lift. 2 passes 3's screen at 2.5 ft.
- The drill record's setup, execution and cues match. The card is still a dedicated 4-on-4, with no toggle.

## 2026-12-18 — 7th West: Movement & Execution & Shooting

- Noblesville 7th West, Take It to the Court: the first group's heading now reads "Movement & Execution & Shooting". The subtitle "Develop screening, cutting and timing." is unchanged.
- The change is display only (`NB7W.court.titles`). The group key and Help Defender Reads are unchanged.

## 2026-12-18 — High Entry 4-on-4 with 1, 2, 3 and 5; Zoom 2's path set to the four coach points

- **High Entry (Actions & Live Play card only):**
  - Now played by 1, 2, 3 and 5, all four shown from the first frame: 5 at the top with the ball, 3 on the left wing, 2 in the left corner (same side as 3), 1 in the right corner.
  - 3 down screens for 2. 2 V-cuts, plants and comes tight off the screen (about 2.5 ft). 5 dribbles toward the action and hands off to 2. 2 attacks the middle, 5 rolls, 3 lifts behind the penetration for a passing window, and 1 holds the weak side. Then live 4-on-4.
  - The paths and timing are the previous 4-on-4 version's, with the roles reassigned.
  - Description: "A down screen into a dribble handoff that initiates live 4-on-4 play."
  - There is no 3-on-0 version, no 4-on-4 Live toggle and no fourth-player wording. The controls are Play, Restart and Copy animation. The drill record matches. Ids are unchanged.
- **Zoom, 2's path before the handoff:**
  - The path is now exactly the four coach points: start (22.8, 11.4), V-cut plant (19.9, 9.4), clear the screen (19.9, 12.1), handoff (16.4, 21.7). The in-between point at (18.1, 17.2) is removed, so the move off the screen is a single straight line.
  - It is drawn with straight segments, with no smoothing across the plant or the clear point.
  - Verified from the exported coordinates (`resolved_path`), not just the authored points, for both the three-player Zoom and the 7th West 4-on-4. After the screen the path stays within 0.005 ft of the straight line and never moves back.
  - Timing is unchanged: 2 plants at 2.0 s, reaches the handoff at 3.0 s, and passes 1's screen at 2.6 ft. The other players are unchanged.
  - The live site already carried the straight path, so an export that still shows the old curved path comes from a cached copy of the page.

## 2026-12-18 — Swinging the Floor & Ball Reversal: C and D pictures hidden for refinement

- Foundations, Swinging the Floor & Ball Reversal, Maintain or Recreate an Advantage: "C · The drive is cut off" and "D · Recreate" are no longer shown. The section's text is unchanged.
- Both pictures and their captions are kept in the file (`figsHold`, with a comment) for later refinement. Renaming it back to `figs` shows them again.

## 2026-12-18 — Passing Angles & Windows: C and D pictures removed

- Foundations, Passing Angles & Windows, Creating Better Passing Opportunities: removed "C · Lift into the window" and "D · Cut into the window" with their captions. The list and note are unchanged.
- Pictures A and B (Recognizing Passing Windows) are kept. The Middle and Baseline Penetration lessons the pictures came from are unchanged.

## 2026-12-18 — Timing: Too Early, Too Late, Well-Timed removed

- Foundations, Timing: removed the "Too Early, Too Late, Well-Timed" section, including its three pictures, captions and key. The page now goes from Timing Creates Opportunities straight to Anticipate Without Predetermining.
- The scene data and text (`FDN_06.vis`, the `t6early` and `t6late` scenes) are left in the file, unused, so the section can be restored. The Middle Penetration lesson it drew from is unchanged.

## 2026-12-18 — Floor Spacing caption removed

- Floor Spacing, Distance vs. Effective Spacing: removed the caption "Shaded area: the right-side driving area in both pictures." The diagrams, their text and the cue are unchanged. The caption line now appears only when a caption is set.

## 2026-12-18 — Overview wording

- Overview: the line under "See the game differently." now reads "Explore its possibilities, and bring that perspective to the court."

## 2026-12-18 — Philosophy wording

- Philosophy page: "We encourage coaches and players to question, explore…" now reads "It is to encourage coaches and players to question, explore…". The rest of the paragraph is unchanged.

## 2026-12-18 — Philosophy wording

- Philosophy page: "Basketball is a beautifully complex game." now reads "Basketball is a game of remarkable depth and complexity." Nothing else changed.

## 2026-12-18 — Small labels removed above two titles

- Removed the "Philosophy" label above "The Art of the Game" on the Philosophy page.
- Removed the "Art of the Game / Coaching workspace" label above "See the game differently." on the Overview.
- Nothing else changed. Checked both pages.

## 2026-12-18 — Light theme only; theme menu removed

- The Dark / Light / Hybrid menu in the top bar is removed, and the site always uses the light theme. That holds for visitors whose system is set to dark mode, and for visitors who had saved Dark or Hybrid. The page also starts light, so it never flashes dark while loading.
- A saved theme preference is left untouched in `ciq-prefs` and is simply not used. The dark and hybrid styles remain in the file, so they can return by restoring the menu.
- Checked Philosophy, Overview, Foundations, Offensive Activation, Noblesville 7th West and Help Defender Reads with a saved dark preference and a dark system setting.

## 2026-12-18 — High Entry: a single 4-on-4 initiating action (pending review)

- The High Entry card in Actions & Live Play (Noblesville 7th West and Help Defender Reads' Take it to the court) is now one 4-on-4 action with 2, 3, 4 and 5. 1 is not on the floor.
  - Start: 5 with the ball at the top, 3 on the left wing, 4 in the left corner, 2 in the right corner.
  - 3 down screens for 4. 4 V-cuts down and in toward the basket, plants, and comes up tight off the screen's outside shoulder (about 2.5 ft) as 5 dribbles toward the action, so they arrive together.
  - 4 takes the handoff at the left slot and attacks the middle. 5 rolls down the left of the lane, clear of the drive. 3 lifts behind the penetration to the left wing, about 19 ft from 4, for a passing window. 2 holds the weak-side corner.
  - Then live 4-on-4. No decisions, passes or shots.
- The 3-on-0 version and the 4-on-4 Live toggle are removed from this card. It is authored directly now rather than read from the High Entry (`pg-03`) record, which is unchanged.
- The drill record `aotg_top-entry` is updated to match: 4 players, new description, setup, execution, cues and progressions. Ids are unchanged.
- Snap is unchanged.

## 2026-12-18 — Zoom: 2's V-cut; Play aligned with the court; High 5 Entry renamed High Entry (pending review)

- **Zoom, 2's movement only:**
  - 2 now V-cuts down and in toward the basket during the screen phase (22.8, 11.4 → 19.9, 9.4) and plants as 1's screen is set.
  - 2 then comes straight up off the screen's outside shoulder (19.9, 12.1; about 2.6 ft from 1) and directly into the handoff (18.1, 17.2 → 16.4, 21.7). The intermediate point was moved 0.4 ft onto the line so the path has no extra bend.
  - The path is drawn with straight segments (`sharp`), so the plant shows as a corner, not a sweep.
  - Unchanged: 5's dribble, the handoff timing, 2's penetration, 5's roll, 1's lift and 3's 4-on-4 lift. The screen phase note mentions the V-cut.
- **Play controls:** on Noblesville 7th West and in Help Defender Reads' Take it to the court, the Play icon now lines up with the court's left sideline (1/52 of the canvas width, less the button's padding) in both Movement & Execution and Actions & Live Play. Measured within 0.6 px at 1440, 1024 and 390 px. Styling and spacing are unchanged.
- **High Entry:** "High 5 Entry", "High 5" and "Top Entry" are now "High Entry" everywhere they show: the Offensive Activation card, the Initiate the Offense option and its setup note, the library name, the Actions & Live Play card (7th West and Help Defender Reads) and its drill record. Internal ids (`pg-03`, `lab-top-entry`, `aotg_top-entry`) and routes are unchanged. Snap stays a separate lesson.

## 2026-12-18 — Snap: 5 at the top of the arc; Top Entry replaces Snap in Actions & Live Play (pending review)

- **Snap:** 5 now lifts to the top of the arc for the entry instead of the high post. As the down screen develops, 5 dribbles a step or two toward the action (to about -4.6, 24.8), timed with the screen and 4's setup.
  - Handoff reads (4, and 3 when the screener receives) now meet 5 at the left slot, outside the arc. 5 then rolls from there.
  - The straight cut, backdoor and pop-out paths are unchanged; the passes now come from 5's new spot (about 15 ft to the wing, and a bounce pass down the lane on the backdoor).
  - Every read was checked in all three versions. The screening relationship and the continuations are unchanged.
- **Top Entry** (the High 5 Entry for practice) replaces Snap in Actions & Live Play, on Noblesville 7th West and in Help Defender Reads' Take it to the court.
  - It is read from the High 5 Entry record at run time, not copied, and the record is unchanged.
  - 1 dribbles to the slot and 5 lifts to the top for the entry. 1 down screens for 2, and 2 comes off toward the wing as 1 fills the corner. Then live play, with no decisions and no prescribed finish.
  - 4-on-4 Live adds 3 on the left wing.
  - New drill record `aotg_top-entry`.
- Snap's detailed lesson with its reads stays on the Offensive Activation page in Basketball IQ. Its `aotg_snap` drill record is kept.

## 2026-12-18 — Offensive Activation: balanced rows (pending review)

- The four Offensive Activation cards now sit 2 + 2.
- `oaCols`/`oaBalance` choose the column count from the number of cards and the page width: up to 3, or 4 at 1240 px and wider. A single card left alone on the last row is avoided where possible:
  - 4 cards → 2 + 2; 5 → 3 + 2; 6 → 3 + 3; 7 → 4 + 3 on wide screens.
  - With 7 cards on a narrower screen (3 + 3 + 1) or 13, a lone card can't be avoided.
- Below 981 px the page stays a single column, as before.
- Cards in a row share row tracks (subgrid), so titles, descriptions, courts and playback controls line up even when descriptions differ in length. Court proportions are unchanged.
- Only the Offensive Activation page changed. 7th West's Actions & Live Play keeps its three columns. Checked at 1024, 1440 and 1920 px, plus simulated 5, 6 and 7 cards.

## 2026-12-18 — Snap: high-post activation with branching reads; Noblesville 7th West header (pending review)

- **Snap** comes from the High 5 Entry alignment, converted to the high school court. The High 5 Entry itself is unchanged.
  - 1 dribbles to the right slot and enters to 5 at the high post. 5 turns away from the entry, 3 down screens for 4, and 2 lifts to keep the floor spaced.
  - 4 reads the screen and the defender:
    - **Straight cut** to the wing for the pass. 3 refills the corner.
    - **Handoff** with 5, then penetration. 5 rolls and 3 lifts.
    - **Backdoor** under the screen. Then 5 reads the window:
      - **Pass to 4**, who finishes.
      - **Not open:** 4 clears to the far corner and 3 turns back toward 5. 3 then either **spaces for the pass** or **comes to 5 for the handoff**. 5 keeps the ball through these continuations.
  - Offense only, with concise phase commentary. The reads are choices in the same card controls as the other activations, not a sequence.
- One record (`SNAP_SRC`, `snapPlay`) produces three versions:
  - the five-player demonstration (Offensive Activation, card 04);
  - the 3-on-0 action (5 with the ball, 3 and 4) in Actions & Live Play;
  - 4-on-4 Live, which adds 1, the entry passer.
  `oaCard` now lets a play name its own 4-on-4 version; Zoom and Pistol are unchanged.
- Actions & Live Play now lists Zoom, Pistol and Snap, on Noblesville 7th West and in Help Defender Reads' Take it to the court. There is a new drill record `aotg_snap` with the coach's description and the four-step progression (3-on-0, live 3-on-3, live 4-on-4, live 5-on-5).
- Checked every read in all three versions frame by frame. The closest spacing is the cutter brushing past the screen (about 2.7 ft) and the handoff arrivals. Every perimeter catch is outside the arc.
- Noblesville 7th West: the first section's header is now "Concepts behind spacing, awareness and movement", replacing "Understand the Game" and its subtitle.

## 2026-12-18 — Positioning Lab moved out of AOTG into a standalone development file

- New standalone **Positioning Lab.html** on the desktop, outside the repository and not published. It works offline from a local file with no AOTG and no network. Headings use fallback fonts offline.
- It keeps everything the lab had: the graphite court and markers, draggable offense, ball assignment, the engine's defensive positions, per-defender help setting, distance and depth, both alignments, reference lines, Reset and Copy coordinates. The copied JSON now also includes the engine version.
- The positioning engine is now one versioned module, `AOTGPositioning(court)`, at engine 1.1.0, between BEGIN/END markers.
  - The block is word for word identical in the lab and in `index.html`, so approved versions are integrated by replacing the block.
  - AOTG's instance is `AOTG_POS`, and `defPlace`/`defPos`/`defTeam`/`DEF_HELP` are kept as names. Results are unchanged; checked against the lab's earlier numbers.
- AOTG: the Positioning Lab is removed, along with its nav item, Development label, page, styles and `#/poslab` route (it now opens the Overview), and the internal `__dposHarness` console harness. Nothing in lessons or animations changed.
- Docs: the engine development workflow is recorded in `DEVELOPMENT-STANDARD.md` §4 and on the roadmap. The engine is developed in the standalone lab, and only validated, approved versions come into AOTG.

## 2026-12-18 — Noblesville 7th West: team priorities, Timing, grouped court section; Baseline Penetration off the page for now (pending review)

- Three team priorities under the title replace the introductory line: Space the floor, Read the defense, Move with purpose. They sit in equal columns with a vermilion full stop and stack on phones.
- Understand the Game adds the Timing Foundation, for four equal columns. These wrap 4, then 2 + 2, then 1, never 3 + 1. Push / Pull is not restored.
- Read the Game shows Help Defender Reads alone, across the full width and compact. Baseline Penetration is off this page only; the Basketball IQ lesson is unchanged. Its refinement is recorded on the roadmap.
- Take It to the Court is now in two groups, each with a quiet heading, one line of description and a hairline divider:
  - Movement & Execution: Screen Down, Curl, Screen Down — Flare, Corner-to-Wing Flare.
  - Actions & Live Play: Zoom, Pistol.
  Each group spreads evenly across the width and wraps responsively. Titles, courts and playback rows still line up across each row.
- No new panels or card styles. Content still comes from Help Defender Reads' list (`hdrCourt`), and animations and 4-on-4 Live are unchanged. Checked at 1440, 1024 and 390 px.

## 2026-12-18 — Positioning Lab (development only; pending review)

- New page "Positioning Lab" (`#/poslab`) at the bottom of the side navigation under a Development label, behind `POSLAB_ON`. Setting it to false hides the nav item and sends the route to the Overview.
- One large graphite half court, using the shared Foundations court, markers and typography, with compact controls:
  - Five-out and Four-out, one-in alignments; drag offensive players; give the ball to any player.
  - Select a defender on the court or from the buttons; adjust its help setting, distance and depth; Use defaults; reference lines toggle.
  - The selected defender's values and constraints, plus a table for all five.
  - Reset, and Copy coordinates (JSON of the alignment, ball, offense, defense and settings).
- Defenders come only from `defTeam`/`defPlace`. State is in memory only and nothing is saved. The page is structured (state → solve → paint) for later phases, which are not built.
- Calibration fixes to the positioning model found in the lab:
  - Slot to slot (about 19 ft) counts as one pass.
  - A post player's defender may be in the paint and gets a tight auto default (15%, 1.2 ft).
  - On-ball coordinates are rounded.
- No lessons, animations or other pages changed.

## 2026-12-18 — Zoom: 1 lifts with 2's penetration; Dynamic Offensive Positioning Standard recorded (pending review)

- Zoom: after the pin-down, 1 lifts out of the screen as 2 turns the corner, to the right wing at the drive's free-throw-line depth (20.2, 16.8). That puts 1 outside the arc, with a flat pitch-back about 21 ft from 2's last spot. 1 stays at least 9.7 ft from 2 and 7.1 ft from 5. The phase note and the lesson's How it works list mention the lift.
- 4-on-4: 3's weak-side lift is unchanged. All other Zoom mechanics are unchanged. Checked frame by frame in 3-on-3 and 4-on-4.
- `DEVELOPMENT-STANDARD.md` §4: off-ball offensive destinations are relational, with the factors to weigh; Zoom is the reference case. `PRODUCT-BACKLOG.md`: a dynamic offensive positioning engine on the technical roadmap, not implemented.

## 2026-12-18 — Defensive positioning model, phase 1 (internal; pending review)

- New helpers next to `defense()`, which is unchanged:
  - `defPlace` places an off-ball defender by help distance along the assignment-to-ball line plus help depth on the basket side.
  - `defPos` returns the coordinates only; `defTeam` places all five.
  - Defaults: `DEF_HELP` (connected 15%, shallow 30%, standard 35%, extended 45%, weak 50%) and `DEF_DEPTH` (3.1 ft, 1.25 steps).
  - `auto` help counts passes from geometry: two when the assignment is across the midline from the ball, or the pass is longer than 26 ft.
- Basketball constraints run after the geometry:
  - weak side: midline hold and a low man who stays low;
  - no paint before penetration (ball more than 3 ft inside the arc);
  - at least 3.2 ft from the rim, 3 ft from the assignment and 3.2 ft from the ball; in bounds.
  - Scenario overrides are `{at}`, `{dx,dy}`, `{help,depth}` or a function.
- Internal harness: `__dposHarness()` in the browser console only. It shows seven ball locations on the graphite court, with sliders for help and depth, current `defense()` ghosts and reference lines. Nothing in the product calls the helpers, and no page or navigation changed.

## 2026-12-18 — Standards: Dynamic Defensive Positioning Standard (documentation only)

- `BASKETBALL-CURRICULUM-STANDARD.md` §14: the ball-to-assignment reference line, help distance and help depth, starting parameters with the supporting coaching references, and the dynamic positioning requirements. Cross-referenced from §8 (animation standards) and §11 (off-ball defenders).
- `DEVELOPMENT-STANDARD.md` §4: author off-ball defensive positions from §14.
- `PRODUCT-BACKLOG.md` Future: a reusable defensive positioning model on the technical roadmap, not scheduled.
- No animations rebuilt, no interface controls, no engine.

## 2026-12-18 — Roadmap: Open Motion and collective offensive decision-making recorded (approved, deferred)

- `PRODUCT-BACKLOG.md` (roadmap, Phase 2): the Open Motion Principles Foundation, a Motion category in Basketball IQ with its lesson opportunities, and the curriculum relationships.
- `BASKETBALL-CURRICULUM-STANDARD.md` §13.7: the governing philosophy (play within an offense, not run one; movements are potential responses, not assignments), the core concepts, the Motion lesson scope and the relationships.
- Documentation only. Nothing was built, and current priorities are unchanged.

## 2026-12-18 — Navigation: DEV tag removed from Foundations (pending review)

- The Foundations nav item no longer shows the "Dev" tag, and its tooltip now reads just "Foundations".

## 2026-12-18 — Movement & Execution: Corner-to-Wing Flare added (pending review)

- New animation and drill record, Corner-to-Wing Flare (`aotg_corner-wing-flare`, `MPW_PLAY`), fourth in Movement & Execution. It is built on the Screen Down base: same alignment, drive from the opposite slot, two-foot stop, controls, passing and staggered shots.
- Sequence: as 1 drives to the nail, 4 comes up from the corner and sets a flare screen inside 3, back to the corner. 3 steps up and in, plants, comes off the screener's outside shoulder (at least 3.8 ft between centers) and fades to the vacated corner. The kick-out leads 3 to the catch and 3 shoots. 4 opens toward the basket. Then 1 and 4 each receive a pass from a passer and shoot.
- Card text: "As penetration develops, the corner player sets a flare screen for the wing, creating perimeter separation and another scoring opportunity."
- The original Flare is renamed "Screen Down — Flare" (display name only; its id and animation are unchanged).
- Checked frame by frame with no errors.

## 2026-12-18 — Noblesville 7th West: responsive card rows (pending review)

- Understand the Game: equal flexible columns (`repeat(auto-fit, minmax(min(100%,220px),1fr))`) replace the fixed five-column grid. The three Foundation cards now span the full width, narrow as cards are added, and wrap below about 220 px each. No empty columns are reserved.
- Read the Game uses the same principle (minimum about 320 px), and the old breakpoint overrides for both grids are removed. Take It to the Court already used three equal columns that wrap, so it is unchanged.
- No content or styling changes. Checked at 1440, 900 and 390 px wide.

## 2026-12-18 — Defensive Pressure: X4 and X5 wider in Pressure With Support (pending review)

- X4 and X5 moved 2.6 ft outward toward their corners, at the same depth (±8.8 → ±11.4 ft from the middle). Everything else is unchanged; Pressure Without Support is untouched. Checked on screen.

## 2026-12-18 — Foundations: See It in Action removed from four lessons (pending review)

- Removed from Timing, Passing Angles & Windows, Help & Recovery, and Defensive Rotations & Collective Responsibility (their `FDN_WATCH` entries are deleted). Timing's own section call is removed, and its Coaching Discussion moves up from section F to E. No empty sections remain.
- Basketball IQ lessons are unchanged. See It in Action stays in every other Foundation. Checked the four pages on screen.

## 2026-12-18 — Defensive Pressure: both support diagrams refined (pending review)

- Both diagrams share a wider offensive alignment (`PR_POS`): 2 and 3 are about 2.5 ft wider and 2 ft higher. All other players are unchanged.
- **Pressure With Support:** X4 and X5 moved about 3.5 ft out toward their corners and slightly higher, ready to collapse rather than already collapsed. X2 and X3 stay in the gaps, and the caption is unchanged. Ball at the Top already had X4 and X5 farther out, so it is not changed.
- **Pressure Without Support:** X2 and X3 move with 2 and 3. The central oval is replaced by two subtle shaded driving gaps, one on each side of X1, carried down into the paint. A dashed drive by 1 runs through each. X4, X5 and the caption are unchanged.
- New `gaps` option in the Foundations scene drawer: blurred polygons with a soft gradient. Checked on screen.

## 2026-12-18 — Defensive Foundations: content and diagram refinements (pending review)

- **Containment → Influence the Direction:** one paragraph now covers lock-left and forcing baseline. The separate note below the figures is removed.
- **Defensive Positioning → Ball at the Top:** X2 and X3 move into the driving gaps beside X1, at the gap depth Help Defender Reads uses. The faded starting markers in Ball on the Wing match.
- **Defensive Positioning → Connected to Both:** X3 moves up to free-throw-line depth near the far elbow, still seeing both the ball and 3.
- **Defensive Pressure → Pressure With Support:** X2 and X3 are in the driving gaps, and X4 and X5 are in deeper help beside the lane. New caption.
- **Defensive Pressure → Pressure Without Support:** the backdoor path and label are removed. The drive and the empty lane are kept. New caption.
- Accessible labels are updated to match. Each figure was checked on screen. Offensive positions, other foundations and animations are unchanged.

## 2026-12-18 — Defensive Recognition: The Next Defender and Changing Responsibilities corrected (pending review)

- **The Next Defender:** the old Middle Penetration (Interior help) frame is replaced. It now uses the Help Defender Reads frame for Middle Penetration → X1 Is Beaten → X4 Commits to Help (`drND`, shared with Help & Recovery's Full Commitment). The diagram adds the potential pass 1 → 4, X3's potential rotation toward 4 and the callout "Who covers 4?". New caption: the X3/X4 scramble.
- **Changing Responsibilities:** restored the dashed drift pass from 1 (at the authored endpoint `LBX_UNDER_PT`) behind the backboard to 4's deep-corner destination. Kept the pitch-back to 2 and 5's circle to the middle. Moved X4 deeper toward the rim, X3 lower in weak-side help and X2 into the gap between 1 and 2. X1 trails clear of 1. New caption.
- Removed the "C ·" and "D ·" labels and the source references from both captions.
- Checked both rendered diagrams and captions in light and dark. Source animations and other Foundations sections are unchanged.

## 2026-12-18 — Defensive Recognition: baseline penetration diagram refined (pending review)

- Figure D (Changing responsibilities) is now a static Foundations scene (`drBL`) built from Help Defender Reads: Baseline (Weak-side corner help), instead of a frame of the Baseline Penetration lesson.
- 1 continues on the authored under-basket path (`LBX_DRV`) to `LBX_UNDER_PT`, with the completed dribble shown from the faded start. X1 trails on the baseline side, clear of the pitch-back.
- 2 is lower on the right wing for a better pitch-back angle. X2 drops toward the drive. X4 is at the front of the rim (committed help, ringed). X3 is in weak-side help between 3 and the ball. X5 stays with 5.
- Dashed options: pitch-back from 1's actual position (clear of the rim and backboard), 4's drift and slide up, and 5's circle to the middle (the authored `LBX_CIRCLE` path; 5 is not moved). The caption's note says these are available reads, not simultaneous movements.
- Baseline Penetration and Help Defender Reads animations are unchanged.

## 2026-12-18 — Help & Recovery: Full Commitment uses the Help Defender Reads frame (pending review)

- The Full Commitment diagram now uses the exact court state at the instructional pause of Help Defender Reads: Middle & Perimeter → Middle Penetration → X1 is beaten → X4 commits to help. All ten positions and the ball were read from the lesson.
- Added only: a dashed potential pass from 1 to 4, a dashed potential rotation from X3 toward 4 (X3 itself stays between 3 and 4), and the callout "Who covers 4?". The old faded markers, defender arrows and labels are gone from this diagram.
- Caption: explains that X3 waits for the pass, and that if X3 rotates to 4, X4 may need to recover to 3 (the scramble). The X5 rationale is kept.
- New `dpot` option in the Foundations scene renderer draws a defender's potential movement as a dashed arrow. The Help Defender Reads animation is unchanged.

## 2026-12-18 — Foundations: Purposeful Movement temporarily out of the active curriculum (pending review)

- Removed from the Foundations home page and sidebar (`FDN_PARTS`) and from Noblesville 7th West's Understand the Game list.
- New `FDN_OFF` set: links to an off lesson are dropped. This covers lesson intro links, Related Foundations on Defensive Denial, and lesson-card foundation references (`pdRef`). Its address (`#/foundations/purposeful-movement`) opens the Foundations home page.
- Curriculum references updated: Swinging the Floor's "Connecting the Foundations" map and the Floor Spacing internal "Later" note no longer mention it. Lesson numbers shown to users (`fdnRef`) renumber automatically: Timing is now Foundations 06 through Swinging the Floor at 09. The static accessible labels of those lessons match.
- No previous/next links pointed to it. All Purposeful Movement content, diagrams and code are kept. Push / Pull is unchanged.
- Roadmap: recorded the proposal to consolidate Purposeful Movement and Push / Pull into one broader Purposeful Movement foundation.

## 2026-12-18 — Push/Pull: Read the Defender shows two X2 positions (pending review)

- X2 now appears in two possible spots with dashed outlines (one defender, not two): lower, helping on the drive (labelled "Helps"), and higher, stunting toward 1 (labelled "Stunts"). The solid X2 and its ring are gone.
- Potential paths carry small end labels: "Lift" (toward the slot) and "Push", which now extends fully to the corner. "Where is X2?" stays as the main callout.
- Commentary updated with the coach's Lift / Push / Maintain wording. The "reads, not rules" note stays.
- Court, offensive positions and 1's dribble path are unchanged. The accessible description is updated.

## 2026-12-18 — Push/Pull: Maintain / Unnecessary Movement diagrams removed (pending review)

- Visualizing Push, Pull and Maintain now holds only the Read the Defender court and its commentary. The C · Maintain and C · Unnecessary Movement pair is no longer shown; its scenes and text (`keep`, `drift`, `vis.c1`, `vis.c2`) stay in the code.

## 2026-12-18 — Push/Pull: Read the Defender court, With the Action callout, two removals (pending review)

- Visualizing Push, Pull and Maintain: the A · Push and B · Pull diagrams are combined into one graphite court ("Read the Defender", scene `ppRead`) with compact commentary beside it on desktop and below it on mobile.
  - 1 starts in the left slot (dotted outline) and dribbles diagonally across the middle, finishing just outside the right lane line, a step below the free-throw line.
  - 2 stays on the right wing. Dashed potential arrows show the lift behind the drive toward the slot and the push toward the corner.
  - X2 has a subtle dashed outline and the callout "Where is X2?". No shaded areas.
  - Commentary is the coach's text: intro plus Lift, Push and Maintain. A short note says these are reads, not rules.
  - The C · Maintain and C · Unnecessary movement pair is unchanged. A/B data (`vis.a`, `vis.b`) is kept but unused.
- Removed the diagram legend ("Faded circles: where players started. Solid lines…").
- Move With the Developing Action: the "With the action" column is now a vermilion (`--accent`) panel with warm white heading and text, no top border, 22×24px padding and a 5px radius. Copy and the other two columns are unchanged.
- Playing Without the Basketball: removed "This is the team responsibility from Foundations 01: The Offensive Advantage Framework."

## 2026-12-18 — Foundations: standard See It in Action; Curriculum Connection and Coaching Cues removed everywhere (pending review)

- New reusable pattern: `FDN_WATCH` (one sentence, button label and destination per lesson) + `fdnSee(n)` (the compact `.fSee1` statement-and-button row from the Advantage Framework) + `fdnSeeGo` (one delegated click handler). A future Foundations page needs only a `FDN_WATCH` entry.
- See It in Action now uses that pattern on every foundation with a relevant demonstration. "Connected Learning" lists (lessons 06, 07, 08, 09, 10 in the old numbering) became See It in Action. Destinations are current Basketball IQ lessons only: retired Middle Penetration links now open Help Defender Reads: Middle & Perimeter, and the Wing Entry & Cut Through (Offensive Activation) link is no longer used.
  - Advantage Framework → Help Defender Reads screen-down scenario · Floor Spacing, Gap Creation, Defensive Recognition, Help & Recovery → Help Defender Reads: Middle & Perimeter · Push/Pull → Baseline Drive — Pitch Back · Purposeful Movement → Backdoor Cut · Timing → Screen Down · Passing Angles & Windows, Defensive Rotations → Help Defender Reads: Baseline · Swinging the Floor → Baseline Drift — Extra Pass · Perception & Awareness → Defensive Denial.
  - No section on Defensive Objective, Defensive Positioning, Containment, Defensive Pressure & Disruption or Finishing the Possession: no current demonstration fits.
  - The sentences are new and need coach review.
- Curriculum Connection / Connect to the Next Foundation / Continue to Basketball IQ sections removed from every foundation. Their text (`next`, `close`, `bridge`) stays in the data.
- Coaching Cues removed from every Teach & Reinforce / Coaching Discussion section; Discussion and Coaching Questions remain. Cue text stays in the data.
- The older per-lesson `see` / `G` lists stay in the data, unused.

## 2026-12-18 — Gap Creation & Recognition: callout removed (pending review)

- Playing Without the Ball: removed the callout "Don’t close your teammate’s gap." The coaching cue with the same words in Teach & Reinforce is unchanged.

## 2026-12-18 — Gap Creation & Recognition: Maintaining Position removed (pending review)

- Creating and Changing Gaps: removed the "Maintaining Position" item ("Holding an effective position can preserve a useful attacking area." / "Movement is not automatically beneficial."). The other five items and the closing statement are unchanged.

## 2026-12-18 — Floor Spacing: Dynamic Spacing diagram, compact See It in Action, Coaching Cues and Curriculum Connection hidden (pending review)

- Dynamic Spacing diagram (new scene `mpDev`; the old `mpDuring` drawing is kept but unused):
  - 1 drives from the right slot and stops near the free-throw nail: dotted circle at the start, solid dribble path, filled circle at the finish, X1 in front.
  - 2, 3, 4 and 5 stay at their starting spots. Dashed arrows (the established potential-movement convention) show 2's lift behind the drive, 3's two options (backdoor cut behind X3, screen down for 4) and a short cue of 5 stepping in to seal X5. 4 holds.
  - The "Outlet" label is gone. The accessible description is updated.
- Dynamic Spacing commentary replaced with the coach's introduction and five bullets. Heading and the closing line "Not every player moves whenever the ball moves." are unchanged.
- See It in Action: now one statement ("Explore how spacing and purposeful movement create opportunities as the defense adjusts.") beside a Watch in Basketball IQ button that opens Help Defender Reads, in the same compact layout as the Advantage Framework. The individual lesson cards (`FDN_02.see`) stay in the data.
- Teach & Reinforce: Coaching Cues no longer shown (`FDN_02.cues` kept). Discussion Questions unchanged.
- Curriculum Connection section removed from display (`FDN_02.next` kept).

## 2026-12-18 — Floor Spacing: Similar Depth becomes Limited Depth (pending review)

- Renamed "Similar depth" to "Limited depth".
- New in-possession alignment: 1 with the ball in the right slot, 2 right wing, 3 left slot, 4 left wing, 5 high post. Neither corner and no low-post area is occupied. Defenders: X1 on the ball, X2 in denial, X3 in the gap, X4 sunk to help side, X5 ball-side of 5. The accessible description is updated to match.
- Commentary replaced with the coach's text: "The offense has width but lacks depth, allowing defenders to remain compact and limit driving and passing windows."
- Varied Depth, the graphite court, markers, sizes and layout are unchanged.

## 2026-12-18 — Floor Spacing: Improved Spacing diagram refined (pending review)

- The isolated oval is replaced with a soft, tapering driving gap that starts just past X1 and fades toward the paint, so the lane does not read as uncontested.
- 5 moves from the right block to the weak-side dunker spot; X5 sits between 5 and the rim. X3 and X4 are slightly deeper in help.
- Graphite court, 1's and X1's positions, 2, 3, 4 and X2 are unchanged. The accessible description is updated to match.
- Commentary replaced with the coach's text: "With 2 providing width and 5 positioned opposite the drive, 1 has more room to attack. Help defenders must decide whether to commit to the ball or remain in position to guard their assignments. Either decision can create an offensive opportunity."
- The Congested Spacing diagram, the shared R3 alignment used by Help Defender Reads and the shading key are unchanged.

## 2026-12-18 — Perception & Awareness: screen coverage example (pending review)

- Defensive Awareness › Defending the Ball › Screens: added "For example, has coach implemented staying with your man, switching, trailing over or under." Nothing else changed.

## 2026-12-18 — Advantage Framework: See It in Action simplified; Coaching Cues hidden (pending review)

- See It in Action now shows only the heading, one statement ("Explore how a screen down creates an advantage when two defenders commit to the cutter.") and the Watch in Basketball IQ button, side by side on desktop and stacked on mobile. The scenario title, "In the Demonstration" breakdown and "Teaching Considerations" are no longer shown. Their data (`FDN_01.demo`) and the Basketball IQ scenario are unchanged; the button opens the same scenario.
- Teach & Reinforce: Coaching Cues removed from display; the cues stay in `FDN_01.cues`. Discussion Questions are unchanged.
- No other sections or lessons changed.

## 2026-12-18 — Advantage Framework: one sentence removed (pending review)

- Foundations 01, "Advantages Are a Team Responsibility": removed "Player capabilities, defensive responsibilities, available space and timing all influence the value of an offensive action." Nothing else changed.

## 2026-12-18 — Zoom 4-on-4 Live: 3 lifts with the penetration; Push / Pull off the Noblesville list (pending review)

**Zoom, 4-on-4 Live only** (coach: "This should only happen when 4v4 is selected")
- As 2 penetrates after the handoff, 3 lifts from the left corner along the perimeter to the left wing.
- 3 starts as 2 turns the corner and arrives as 2 reaches the middle. That opens a passing window about 17 ft from 2 and keeps the spacing.
- 3 stays behind the arc throughout (at least 20.7 ft from the basket) at a peak of about 17 ft/s.
- 5's roll, and every other movement of 1, 2, 5 and the ball, are identical to the original.
- The three-player Zoom and Pistol (both versions) are unchanged.

**Noblesville 7th West**
- Push / Pull is removed from Understand the Game, which now lists four lessons. Push / Pull stays in the Foundations curriculum.

The build identifier still shows "Local build" (deploy stamping on hold).

## 2026-12-18 — Noblesville 7th West: Take It to the Court from Help Defender Reads; 4-on-4 Live for Zoom and Pistol (pending review)

**Take It to the Court (Noblesville 7th West)**
- The section now shows exactly the drills in Help Defender Reads' Take it to the court: Screen Down, Curl, Flare, Zoom and Pistol.
- Both pages read one list (`hdrCourt`): change it once and both follow.
- Backdoor Cut, Baseline Drive — Pitch Back and Baseline Drift — Extra Pass are removed from this page only; their lessons are unchanged.
- The three-column layout and playback controls are kept.
- The decorative section numbers (01–03) and drill numbers are removed on this page. Help Defender Reads is unchanged.

**4-on-4 Live (Zoom and Pistol, on both pages)**
- A compact "4-on-4 Live" toggle sits beside Play. Selected, it shows as the vermilion pill; the original three-player animation is one click away.
- When selected, a fourth offensive player (3) is spaced on the weak side and holds the spot through the action:
  - **Zoom:** left corner. 2 drives to the middle, so the corner keeps the lane open; 3 stays at least 24 ft from the action.
  - **Pistol:** left wing. 2 penetrates just above the free-throw line; 3 stays at least 22 ft away.
- Zoom and Pistol's movement, screens, handoffs and rolls are unchanged: 1, 2 and 5 finish exactly where they do in the original.
- The action ends in a short "Live 4-on-4 from here" moment. No further offensive decisions and no defense are scripted.
- The card's description gives way to the coaching note: "Add a fourth offensive player and begin 4-on-4 with this action. Once the action begins, play live and respond to the defense. Emphasize spacing, awareness and purposeful movement."
- Checked on both pages: toggling on and off, play to the end, light and dark; no errors.

The build identifier still shows "Local build" (deploy stamping on hold).

## 2026-12-18 — Noblesville 7th West team development pilot; practice tools temporarily deferred (pending review)

**Noblesville 7th West**
- The page is now a curated team development page in three visually distinct sections:
  - **01 Understand the Game** (vermilion-ruled list): Floor Spacing, Perception & Awareness, Gap Creation & Recognition, Purposeful Movement, Push / Pull. Each shows its Foundations lede and links straight to the lesson.
  - **02 Read the Game** (graphite feature panel with the line-art court): Help Defender Reads and Baseline Penetration, described by their own rule's trigger and objective. Each opens the full interactive lesson.
  - **03 Take It to the Court** (warm court band): playable previews of Backdoor Cut, Screen Down, Screen Down — Curl, Screen Down — Flare, Baseline Drive — Pitch Back and Baseline Drift — Extra Pass. They reuse the existing court cards and plays (Play, Restart, Copy animation). The lessons' "Open the lesson →" sits in the playback row. Cards line up by row.
- All content is referenced, not copied. The curated list is a separate data object (`NB7W`) from the renderer; edit the list to change the page.
- No players, rosters, accounts, progress or curriculum builder.
- Checked: all 13 items render and every link opens the right destination. All six previews draw and play. Light, dark and phone width work with no overflow; no errors.

**Practice tools temporarily deferred**
- Drill Library and Practice Planner (which holds Practice Analytics) are hidden from the sidebar.
- The Overview's Develop with Purpose panel is removed. The Overview now ends with Explore the Game Your Way; the rest of its design is unchanged.
- Drill and practice links are removed from the Help Defender Reads court cards ("Explore drill →", "Add to practice"), the Backdoor lesson and Noblesville 7th West.
- Visibility only:
  - Code, routes, drills, saved practices and analytics are unchanged; `#/drills` and `#/planner` still open directly.
  - Drill animations inside lessons stay.
- One switch restores everything: `PRACTICE_ON` in `index.html`. Recorded in the roadmap as deferred, not abandoned. Develop with Purpose returns more compact.

The build identifier still shows "Local build" (deploy stamping on hold).

## 2026-12-18 — Screen Down when X3 commits to help, X1 recovers branch (pending review)

- **The gap:** the previous update added Screen Down only to X1 is beaten → X3. X1 recovers → Commit to Help is a separate read and still offered only Maintain Spacing.
- **Fix:** that read now offers Maintain Spacing and Screen Down, using the same working Screen Down:
  - The dynamic screen location and 4's V-cut.
  - X3 held on the ball.
  - The reactions X4 Trails (4 shoots) and X4 Goes Over (3 re-spaces to the corner for the kick-out).
- **Commentary:** maintaining spacing may present an immediate scoring opportunity; screening down can create an advantage for a teammate; neither is automatically right. The read is still described as unnecessary help.
- **Verified by clicking:**
  - Middle Penetration → X1 recovers → Commit to Help → Screen Down → both reactions.
  - Middle Penetration → X1 is beaten → X3 → Screen Down → both reactions.
  - Both play to the end; no script errors.
- Unchanged: all other reads, options and animations, and the recent panel design.

## 2026-12-18 — Help Defender Reads refinements; Noblesville 7th West page (pending review)

**Decision panel (UI)**
- "Read before you move." is about 18% smaller (up to 46px, was 56px).
- Every decision row uses one 140px label column, so all responses start at the same point. Long labels wrap; they are never cut off.
- Decision labels are smaller and lighter (12px, muted) than the selectable responses.
- Play icons and pill padding are slightly smaller.
- Unchanged: vermilion selected pills, unboxed unselected options and faint dividers.
- "Hide the paths" sits at the bottom right with a small eye icon (struck through when the paths are hidden).
- All decision stages stay visible.

**Commit to Help (basketball)**
- When X1 is beaten and X3 commits, the responses are Maintain Spacing, Screen Down and Lift. Nothing is preselected.
- Screen Down reuses the dynamic screen geometry, 4's V-cut and X4's routes. X3 stays committed on the ball, so nobody goes with 3. X4 has sunk toward the lane in this read, so the screen geometry accepts X4 up to 13 ft from 4 here only (12 ft elsewhere).
- Two reactions:
  - **X4 Trails:** 4 is open at the wing.
  - **X4 Goes Over:** 3, the screener, is open; 3 re-spaces to the corner for the kick-out.
- Commentary: this help is necessary. Maintaining spacing may present an immediate scoring opportunity; screening down can create an advantage for a teammate. Neither is automatically right.
- X1 recovers keeps Commit to Help. Its commentary now names it unnecessary help and contrasts it with the necessary help when X1 is beaten.
- All other reads, options, reactions and animations are unchanged.

**Noblesville 7th West**
- A standalone page with a header only, at `#/noblesville`.
- Last item in the sidebar, with a flag icon. Collapsed, it shows the icon only.
- Direct address, refresh and back/forward work. The navigation is otherwise unchanged.

The build identifier still shows "Local build" (deploy stamping on hold).

## 2026-12-18 — Five standalone offensive actions (pending review)

- **New Offensive Actions, beside Zoom and Pistol** (Basketball IQ → Actions, and the lesson selector): Baseline Drive — Pitch Back; Baseline Drift — Extra Pass; Pass — Screen Away; Pass — Screen Away & Slip; DHO — Penetration & Continuity. Each uses the existing lesson page, court, players, pathways and Play/Restart controls, and adds Copy animation beside Restart.
- **From the coach's recordings:** starting spots, paths and the order of actions are read frame by frame on a feet grid. The recordings use a larger court (about a 22 ft arc and a 47 ft half court), so every spot is scaled by 0.9 about the basket to keep it in the same place relative to the arc, lane and corners. Perimeter spots sit just behind the arc.
- **Timing:** movements the recordings draw one after another overlap where the action calls for it: 2 fills during 1's drive; 2 drifts and 1 relocates during 3's drive; 2 sets up as the screener arrives; the slip and 3's short dribble run with 2's cut; 1 spaces, 3 attacks and 2 lifts together in the DHO. Peak speeds are 16–24.5 ft/s, in line with Pistol.
- **Screen Away:** a direct screening path; the screener is set and stationary before 2 cuts, with the back to the middle; 2 comes off within about 2.2 ft. **Slip:** 1 never sets the screen and keeps at least 5.4 ft from 2.
- **DHO:** ends with 1's backdoor cut; no pass or finish is added.
- Offense only; not in Take it to the court; no drills. Lesson copy (purpose, how it works, coaching points) is new and needs coach review.

## 2026-12-18 — Take it to the court: group name in the introduction; court corners (pending review)

- The standalone "Movement & Execution" heading, its divider and its spacing are removed. The introduction now reads "**Movement and Execution** — Reinforce these concepts through purposeful practice." on one line, with the group name in semibold and the rest regular.
- The Take it to the court court panels keep their top corner radius; their bottom corners are square, flush with the playback row beneath. Scoped to Take it to the court only.
- Unchanged: the Actions & Live Play heading, all animations, controls, links and other styling.

## 2026-12-18 — Build identifier in the sidebar (pending review; stamping on hold)

- **What it shows:** a discreet line at the bottom of the expanded sidebar, in small, muted mono text; hidden when the sidebar is collapsed. Clicking it copies the build details and briefly shows "Copied".
- **Stamping on hold:** the line reads the `aotg-build` stamp in `index.html`. Filling that stamp at deploy needs a GitHub Actions publishing step, which waits until Pages is switched to "GitHub Actions" (the coach's call, 2026-12-18). Until then every copy, the live site included, shows "Local build".
- **Once stamped:** it will read, for example, "Build 5400965 · 18 Dec 09:05", and copy the short and full commit, UTC deploy time and page address. Because the stamp is written into the deployed page itself, a cached page will show its own older build.
- Unchanged: sidebar width (236 px expanded, 65 px collapsed), navigation and design.
- Validated with an unstamped and a test-stamped copy: label, position, fit in all three themes, hidden when collapsed, copy text, navigation unaffected; no script errors.

## 2026-12-18 — Flare: the cutter's path corrected to the approved guide points (pending review)

- **Flare only**, in the shared animation (Take it to the court, Drill Library). Screen Down and Curl unchanged.
- **V-cut:** from (20.90, 4.40) in through (17.50, 4.16) to a plant at (14.24, 4.33).
- **Approach:** one smooth curve through (15.60, 4.85), (16.15, 6.00), (16.24, 7.50) and (16.05, 8.85) up to (15.30, 10.31), 2.2 ft from the screener.
- **Flare:** plant, then one smooth curve through (16.75, 10.74), (18.10, 11.84) and (19.10, 12.70) to the catch at (20.21, 13.77).
- **Smoothness:** each segment is a single phase, since movement eases to a stop at a phase boundary. The cutter stops only at the two plants and the catch, and no turn is sharper than 7 degrees between samples.
- **Screen:** position (13.14, 10.03) and angle unchanged. It is set at the end of the drive phase, a full phase before the cutter reaches it.
- **Pass and shot:** the kick-out from the nail is in the flare phase (21.6 ft, 5.3 ft clear of the screener). The cutter catches 0.7 ft before the finish, settles and shoots from (20.21, 13.77).
- **Timing:** approach 1.3 s, flare and pass 1.4 s; the drill now has 8 phases (was 9). The shooting order (4, then 1, then 3) and passers are unchanged.
- **Wording:** the finish is 21.9 ft from the basket, just inside the three-point line, so Flare's text now says the catch is "on the wing" instead of "behind the arc".
- Validated: path points, stops, smoothness, screen timing, catch, pass clearance, shot location, full playback; Screen Down and Curl identical; no script errors.

## 2026-12-18 — Pistol starting alignment; Zoom screen inside the arc (pending review)

Both changed in the shared animations, so Basketball IQ, Take it to the court and the Drill Library all show them.

- **Pistol.** 1 starts at (8.7, 31.2) (was 12.7, 31.2) and 2 at (22.5, 8), higher along the perimeter (was the corner, 22.5, 4); 5 is unchanged. 1's dribble is reshaped to the same wing spot, and 2's lift is shorter and leaves later, so both arrive together (within 0.01 of a phase) and the handoff happens 2.3 ft apart, unchanged. The ball screen, penetration, 5's roll and 1's corner and lift are unchanged. Text that said 2 starts in the corner now says low on the wing.
- **Zoom.** 1's pin-down is at (17.2, 12), 18.5 ft from the basket, clearly inside the arc (was 20.2, 13.1), with the screen angle adjusted (screener's back −0.42, 0.91). 2's cut now comes tight off the screen's outside shoulder (2.2 ft at the closest), then back out to the arc for the handoff. The start, the handoff spot and 2-and-5 timing (3 ft apart on arrival), the middle penetration and 5's roll are unchanged.
- Validated the modified movements and timing only; no script errors.

## 2026-12-18 — Curl, Zoom and Pistol corrections (pending review)

Changed in the authoritative animations, so Basketball IQ, Take it to the court and the Drill Library all show them.

- **Curl.** Once the cutter has cleared (cutter at the lane shot, 8.7 ft away at the closest), the screener pops from the screen out beyond the three-point line on the screening side, to the right wing (20.4, 16.9), 23.5 ft from the basket (was 11.2, 8.4, inside the arc). That phase is 1.5 s (was 1.2 s) so the pop isn't rushed. The top passer moves wider, to the right top slot (9, 31.5), never closer than 13.9 ft to a player. The pass to the screener (18.5 ft) is 15 ft clear of the other players, and the screener shoots from the pop spot. The curl path, screening mechanics and staggered shots are unchanged. Description, setup, execution, demonstration text and step caption updated.
- **Zoom.** 5 rolls to the basket once 2 has the ball in the handoff, down the right side of the lane, below 2's path, so the two paths never overlap (at least 3 ft apart; 11 ft apart at the end, 5 about 6 ft from the basket). 5 is an interior option: no pass is shown. Commentary, coaching points, drill execution, cues and demonstration text updated.
- **Pistol.** After the handoff, 1 spaces to the corner while 5 comes up to screen. Once 2 has used the screen (closest 2.1 ft), 5 rolls to the basket and 1 lifts from the corner along the perimeter to the right wing, beyond the arc (24 ft), as an outlet. The three stay at least 8.7 ft apart. The drive phase is 2.3 s (was 2.1 s). Commentary, coaching points, drill execution, cues and demonstration text updated.
- Validated the modified movements, spacing, passing angle and timing only; no script errors.

## 2026-12-18 — Copy animation (review utility) on every drill animation (pending review)

- A small copy icon (tooltip "Copy animation") beside the playback controls of every drill animation: the Take it to the court drill cards and every Drill Library demonstration. One shared control; it doesn't change the layout (bar height unchanged) or interrupt playback, and shows a brief "Copied".
- It copies readable JSON of the animation as displayed: drill name; coordinate system (feet; basket at 0, 5.25); initial players with roles (player, unnumbered player, passer), defenders and ball; each phase's start, duration and caption; every move's type, start time, delay, authored control points and resolved path; screen positions, the screener's back and the bar angle; passes, handoffs, dribbler and shots; which moves are simultaneous; and positions every 0.1 s from the same state the court is drawn from (so movement calculated during playback, such as the defender in Denial & Backdoor Reads, is included).
- Curl wording follow-up to the passer move: Curl's setup, execution and step caption now say the screener's pass comes from the passer at the top of the key (it said the baseline/left-block passer). Approved copy, changed only for accuracy: please confirm.
- Validated: present on all five court cards and the Screen Down, Zoom, Pistol and Denial & Backdoor Reads demonstrations; JSON parses and matches each animation; playback kept running while copying; no script errors.

## 2026-12-18 — Curl: the screener's passer moved to the top of the key (pending review)

- In **Curl** only, the passer for the screener's shot moves from under the basket (−6.6, 4.3) to the top of the key (1.5, 31.5), out of the drill's way (nearest player 9.9 ft). The pass to the screener now starts there and travels to the screener's shooting spot, 7 ft clear of the ball handler at the nail and 4.8 ft clear of the cutter in the lane.
- Unchanged: the other passer, every player movement, shot locations, order and timing; Screen Down and Flare keep their passer under the basket.

## 2026-12-18 — Pistol connected to practice (pending review)

- **Pistol drill record** (`aotg_pistol`), Drill Library → Offense → Actions & Live Play, beside Zoom. Its demonstration is the Pistol lesson's animation (the same `PISTOL` play; identical positions), with the same four progressions as Zoom (3-on-0, Guided defense, Live 3-on-3, Live 5-on-5; written only) and the same emphasis that the action starts the possession but does not dictate its outcome.
- **Take it to the court**: Pistol joins Zoom in the Actions & Live Play group, with the same card size, alignment, Explore drill and Add to practice.
- Validated: both groups and their order; all five courts the same size, titles and playback rows aligned within each row; the Pistol card plays; Explore drill opens the Pistol record and its demonstration plays; progressions shown; library group lists Zoom, Pistol; Add to practice puts Pistol in a practice (test copy); no script errors.

## 2026-12-18 — Offensive Actions lesson: Pistol (pending review)

- New Basketball IQ lesson **Pistol** (Offensive Actions, after Zoom; `#/lab/pistol`), on the approved lesson layout, court styling and playback controls.
- Movement read from the coach's `Actions-Pistol.mp4` on a feet grid: 1 at the slot (12.7, 31.2), 2 in the right corner (22.5, 4), 5 at the right mid-post (5.7, 16.9). 1 dribbles to the wing (19.3, 12.2); 2 lifts up the sideline to (21.6, 12.6) and takes the handoff 2.3 ft from 1. 5 then curves up to a ball screen at (18, 17.2), angled toward 2 as drawn in the recording; it is set about 0.4 s before 2 moves. 2 comes off it (closest 2.1 ft) and penetrates across, just above the free-throw line, to (3.3, 20.3). 1 holds, as in the recording.
- Timing: the recording draws the dribble and the lift one after the other; here 2 leaves the corner late in 1's dribble so the handoff happens naturally on arrival. Otherwise the recording's order is kept.
- Commentary on the timing and coordination of the handoff and the ball screen.
- Validated side by side with the recording at seven moments; playback runs; listed in Basketball IQ → Actions; no script errors.

## 2026-12-18 — Sidebar: only the menu button expands or collapses it (pending review)

- The three-line menu button is now the only control that expands or collapses the sidebar, and its choice is saved (the existing `navCollapsed` preference) on every page, including lessons and Play Studio.
- Removed every navigation-driven change: opening a lesson, Play Studio or the court workspace no longer collapses the sidebar, leaving them no longer re-expands it, and resizing the window no longer collapses it on those screens.
- Unchanged: sidebar design, active-page indicators, navigation, the saved state on reload, and the phone drawer (an overlay that still closes after a tap so the page is visible).
- Validated in both states: every sidebar section (Philosophy, Overview, Foundations, Basketball IQ, Drill Library, Practice Planner), a Foundations lesson, Basketball IQ lesson cards, the lesson selector, the lesson crumb back, Take it to the court → Explore drill, Play Studio, and a reload. The state and the active indicator held everywhere; no script errors.

## 2026-12-18 — Zoom connected to practice; Take it to the court in two groups (pending review; Pistol waiting on its recording)

- **Zoom drill record** (`aotg_zoom`), Drill Library → Offense → Actions & Live Play. Its demonstration is the Zoom lesson's animation: the same `ZOOM` play object (identical positions at every moment), with its own controls in the library. Progressions: 3-on-0, Guided defense, Live 3-on-3, Live 5-on-5 (written instructions only); the objective and coaching points say the action starts the possession and does not dictate its outcome.
- **Take it to the court** (Help Defender Reads: Middle & Perimeter) now has two labelled groups: **Movement & Execution** (Screen Down, Curl, Flare) and **Actions & Live Play** (Zoom). Same compact cards, court size and row alignment; card numbers restart in each group. Explore drill and Add to practice open the same drill records.
- **Pistol is not built**: `Actions-Pistol.mp4` is not on the computer yet, so there is no approved Pistol animation to reuse. The second group is ready for it.
- Validated: groups and order; all four courts 394×344 with aligned playback rows; Zoom card plays through; Explore drill opens the Zoom record (Offense · Actions & Live Play) and its demonstration plays; the four progressions are shown; Add to practice puts Zoom into a new practice in the Practice Planner (test copy, its own storage); no script errors.

## 2026-12-18 — Offensive Actions lesson: Zoom (pending review)

- New Basketball IQ lesson **Zoom** (Offensive Actions, after Away; address `#/lab/zoom`), on the approved lesson layout, court styling and playback controls.
- Movement read from the coach's `Actions-Zoom.mp4` on a feet grid: 1 starts at the right slot (17.5, 23.8), 2 on the right wing low (22.8, 11.4), 5 at the top (3, 23.1). 1 passes to 5, then sets a pin-down at (20.2, 13.1), angled so 2 comes up toward the ball. Once the screen is set and still (about 0.5 s), 2 comes off it (closest 2.5 ft to the screener) while 5 dribbles toward the wing; both arrive together and the handoff happens 3 ft apart at about (15.5, 20.5). 2 turns the corner over 5 (never closer than 3 ft) and attacks to the top of the lane (−0.8, 17.1). 1 and 5 hold, as in the recording.
- Validated side by side with the recording at seven moments (start, pass, screen set, cut and dribble, handoff, corner, finish); playback runs; no overflow at 390 px; no script errors.
- Concise commentary: how it works, and coaching points on how the pin-down and handoff combine to keep 2's defender behind the play.
- Three players only: an opt-in `kind:'none'` mark leaves players 3 and 4 undrawn (nothing else drawn differently).
- Future extension, not built: the opposite-side pin-down (3 and 4) and 5 choosing either side. Recorded in the code and the backlog.

## 2026-12-18 — Drills renamed Screen Down and Curl; new drill Flare; three aligned drill cards (pending review)

- **Renamed** (ids, content and Practice Planner links unchanged): Middle Penetration & Screen Down is now **Screen Down**; Middle Penetration & Curl is now **Curl**.
- **Flare**, a copy of Screen Down (which is unchanged, as is Curl). Same setup, drive, two-foot stop, ball protection, screen down, V-cut and staggered shots. After the plant the cutter steps up toward the screener's outside shoulder to sell the screen (never closer than 3.7 ft), then bends away from it to the sideline wing in a smooth outward arc (turns of 36 degrees or less; not a reversed curl). The screen is angled toward the sideline for the flare. The ball handler's kick-out from the nail (23.5 ft, 4.1 ft clear of the screener) leads the cutter to a balanced catch behind the arc on the right wing (21.6, 11.6 in drill coordinates; 22.5 ft from the basket, 3.4 ft inside the sideline), about 8 ft from a defender who goes under the screen. Base drill unopposed with three players; description, objective, execution, coaching points and progressions bring in the read of a defender going under the screen.
- **Placement.** Flare is in the Drill Library (Offense / Reads & Decisions: Screen Down, Curl, Flare) with its own demonstration, and in Take it to the court on Help Defender Reads: Middle & Perimeter.
- **Take it to the court, three drills.** Three equal columns whose rows line up: number, title, description, court, playback, caption and links. All three courts are the same size at the same height whatever the text length or playback state (checked before and after playing one). One column below about 980 px.
- Validated: flare clearance, path, pass timing and lane, catch location, ball holders, full playback in the cards and the library; row alignment at 1440 px; 390 px with no overflow; no script errors.

## 2026-12-17 — Take it to the court: Middle Penetration & Curl added (pending review)

- Help Defender Reads: Middle & Perimeter now shows both drills in Take it to the court, Middle Penetration & Screen Down then Middle Penetration & Curl, as the compact Offensive Activation cards side by side (the layout set for several drills); each stacks on small screens. Each card has its own court, playback, Explore drill and Add to practice, from its one drill record.
- Validated: both cards paint on load without autoplay, play to the end (curl catch in the lane), Explore drill opens each drill's own view, Add to practice opens for each; 1440 and 390 px with no overflow; no script errors.

## 2026-12-17 — New drill: Middle Penetration & Curl (pending review)

- A copy of Middle Penetration & Screen Down, which is unchanged. Same setup, alignment, drive to the nail, two-foot stop, ball protection, screen down, V-cut, staggered shots for the ball handler and the screener, and presentation (unnumbered players, passer markers, HDR court and playback).
- **The curl.** After the V-cut and plant, the cutter comes up tight to the screener's outside shoulder and curls around the top toward the middle of the lane: 2.5 ft from the screener at the closest point, no turn sharper than 46 degrees. The screen is angled a little toward the lane for the curl (stance only; same spot and timing). The pass leaves as the cutter comes out of the curl and leads them 2.8 ft into a balanced catch in the lane (4.6, 11.6 in drill coordinates, 7.8 ft from the basket); the cutter shoots from there.
- **Record.** Description, objective, execution, coaching points and progressions emphasize recognizing a trailing defender and the interior space it leaves. The base drill stays unopposed with three players; defenders come in through the written progressions (X4 trailing, X4 live, X3, X1, live 3-on-3).
- Listed in Offense / Reads & Decisions beside Middle Penetration & Screen Down, with its own playable demonstration; Print, Customize a copy and Add to practice work as for every drill. Not added to Help Defender Reads' Take it to the court (not requested).
- Validated: curl clearance and smoothness, screen spot, pass timing (ball arrives with the catch), catch and shot location, ball holders through the staggered shots, full playback, library placement and actions, original drill unchanged; no script errors.

## 2026-12-17 — Help Defender Reads: Middle & Perimeter: X2 positions itself in the gap (pending review)

- In the middle-penetration sequence (1 to the nail, 2 lifting), X2 no longer moves to a fixed spot. Each frame its position is worked out from where the ball and 2 are at that moment, by a reusable gap-help rule (`gapSpot`): on the line from 2 toward the driving lane (the ball-to-basket line, at least a quarter of the way down it), deeper as the ball nears the basket, never more than about 7 ft off 2 so it can recover, and never higher than 2. It is averaged over the last moment, so X2 reacts to the play rather than mirroring 2. It never commits or closes out.
- Measured: alignment X2 15.8, 13.8 (unchanged; the rule gives 15.9, 14.1 there, eased in over the first moment); during the drive X2 shifts with the ball and the lift, 4 to 6 ft from 2; at the recognition point X2 is in the gap, 6.1 ft from 2 and 10.4 ft from the ball. Moving only the ball or only 2 changes X2's spot, confirming it is calculated rather than a path.
- Applies only to X2 in Middle & Perimeter's middle-penetration reads, and only until 1 goes deeper than the nail or X2 has an authored commitment (Commit to Help, X4 commits); those phases start from where X2 is. Every other movement, read, decision and presentation is unchanged.

## 2026-12-17 — Instructional Labs consolidated into Basketball IQ (pending review)

- **The Lab pages are the Basketball IQ lessons.** Cards open the approved pages themselves (nothing recreated): layout, branding, court, animations, decisions, commentary, saved selections and connected drills are unchanged.
- **Organization** on the unchanged landing page (filters All / Activation / Reads / Actions, in curriculum order): Activation: Wing Entry, Dribble Handoff, High 5 (demonstrations unchanged). Reads: Help Defender Reads, one card with direct links to Middle & Perimeter (the current HDR lesson) and Baseline (the current Baseline Penetration lesson); Defensive Denial. Actions: Backdoor Cut, Screen Down, Thru, Away. New cards use each lesson's own court for the thumbnail and its own introduction as the description.
- **Headers** read "Help Defender Reads: Middle & Perimeter" and "Help Defender Reads: Baseline" (also in the lesson selector and in drill links).
- **Navigation.** Instructional Lab is gone from the sidebar (the route and code stay); Basketball IQ is the active item on every lesson. Breadcrumbs read "Basketball IQ / Offensive Reads" or "/ Offensive Actions", and "Basketball IQ" returns to the library where it was. Foundations links, drill "Related lessons" and old lesson addresses open the authoritative lessons; link labels say "Open in Basketball IQ".
- **Retired from view (kept internally):** the standalone Middle Penetration lesson and the legacy Baseline Penetration and Help Defender Reads IQ lessons. Opening one, by link or old address, opens its Lab lesson (Middle Penetration and Help Defender Reads: Middle & Perimeter; Baseline Penetration: Baseline). Saved bookmarks to them are kept.
- Validated: every card and both Help Defender Reads links, breadcrumbs and return (scroll kept), lesson selector, nav state, old addresses, Foundations links, Explore drill and drill related-lesson links; no script errors.

## 2026-12-17 — Drill Library: category levels, a dedicated drill view, sticky toolbar (pending review)

- **Three levels.** Category: a warm cream band (5 px corners) with a Bebas Neue heading, a muted drill count and the existing add and edit controls; no divider above it and a smaller gap. Group: semibold Manrope with subtle dividers. Drill: regular Manrope in compact rows with a faint line between them. Off-white between the bands; a darker band in dark mode.
- **Drill view.** Choosing a drill now opens it in its own view inside the library instead of expanding it in the list. The app sidebar stays; the page title, toolbar, category index and listings are hidden. It shows "Back to Drill Library", the category and group, title, purpose line, tags and the existing actions (Edit or Customize a copy, Print, Add to practice, Delete for your own drills). Two columns: demonstration and setup (players, equipment, environment, setup) on the left; purpose and objectives, execution, coaching points, defensive reads and constraints, and common mistakes on the right; progressions, regressions, related lessons and external resources as expandable sections. Empty sections are not shown. Stacks below about 860 px. Back restores the filters (they are never changed) and the scroll position, and returns focus to the drill's row.
- **Same view everywhere.** Explore drill from Help Defender Reads, returning from a related lesson, the print sheet's Back and a saved edit all open this view. Still one record per drill.
- **Demonstrations** are drawn in the Help Defender Reads court styling (cream court, current markers), with understated text playback controls on a cream frame. Mechanics unchanged.
- **Scrolling (browsing view, desktop).** The title and introduction scroll away; the search, filters and actions toolbar stays at the top of the content area with a subtle bottom divider; the category index stays just below it and scrolls on its own only if it is taller than the window. Smaller screens scroll normally. The drill view is not sticky.
- Validated: band, group and row styles; sticky toolbar and index; opening a drill, Back (scroll, focus, filters kept); Customize, Print and its Back, Add to practice, expandable sections, demonstration playback; Explore drill from HDR; 1440 and 390 px, light and dark; no script errors.

## 2026-12-17 — Instructional Labs on the Help Defender Reads template (pending review)

- **One template.** Defensive Denial, Backdoor Cut, Screen Down, Thru and Away now use the Help Defender Reads page structure and its own styles (the HDR frame rules are shared, not copied): full-bleed graphite hero with the court art, breadcrumb, title with the vermilion period, one introduction and the lesson selector; the court workspace with playback beneath the court and the commentary beside it; then each lesson's remaining sections as alternating editorial bands. Baseline Penetration already used it. The legacy article container, its eyebrow headers and its padding are gone from these pages.
- **Dimensions matched to HDR at the same viewport.** Every lab page is now full-bleed in the content area (as HDR was alone before). At 1440 x 900: hero 252 px tall on every lesson (a minimum of HDR's height; it grows only when a lesson's text needs it), same padding, breadcrumb, title size and selector position; court 750 px wide using HDR's formula, commentary starting at the same x. The lessons' court is slightly taller (655 vs 635 px) because their court is cropped to a different shape; that was left alone, since changing it would change how plays are drawn.
- **Commentary.** Beside the court, every lesson's commentary is the height of the court and playback and scrolls on its own with the same thin scrollbar. Baseline Penetration's commentary now does the same. Stacked (below about 900 px), every lesson uses HDR's own stacking rules and the page scrolls normally.
- **Content.** Nothing rewritten. Defensive Denial's hero keeps its first introduction paragraph, as HDR has one; its other two intro paragraphs open the commentary, unchanged. Lesson elements and ids are moved, not recreated, so playback, links and the lesson selector work as before.
- Validated: dimensions of all seven pages at 1440 x 900 and 390 x 844 (no horizontal overflow), playback in every lesson, related links, switching lessons and back to HDR, dark mode; no script errors.

## 2026-12-17 — HDR: commentary matched to the court height (pending review)

- Beside the court, the right column is now exactly the height of the court and playback, top and bottom aligned. The heading, Start over and the selection rows stay put; the commentary below them scrolls on its own, with a thin warm-gray scrollbar and no added border or background. It returns to the top when a new response is chosen (the panel's existing view change), and keeps its place otherwise. Stacked (below about 900 px), the page scrolls normally with no nested scrolling. Content and transitions are unchanged.

## 2026-12-17 — HDR: Start over; drill redrawn and laid out for one drill (pending review)

- **Start over**: a small vermilion text control with a reset icon, right-aligned beside "Read before you move." It clears the initiating action, X1, X3 and 3's responses and the defensive reaction, clears their saved state, and returns the court and commentary to the initial alignment without playing. The coach's hidden-paths preference is kept and applies again when a read is chosen.
- **Middle Penetration & Screen Down**: only the three participating players, unnumbered; the two passers as small square "P" markers; mirrored so the ball handler drives right toward the nail with the screen down on the right. Cutting, screening, passing and staggered shooting are unchanged. Captions name the roles (ball handler, screener, cutter). The record's setup follows the new orientation and now notes that the base drill is unopposed and pop-up defenders, agility poles or live defenders can be added. Numbered players are unchanged everywhere else (the marker option is used by this drill only).
- **Take it to the court, one drill**: court and playback on the left at about the same size; title, purpose, setup, coaching emphasis (the record's objective), progressions and the action links on the right, all read from the drill record. Several drills would use the Offensive Activation cards side by side. Stacks below about 760 px.
- Validated: Start over clears everything and saves only the paths preference, nothing plays, hidden paths come back with the next read; drill positions mirrored, ball holders at each pass, full playback; layout at 1440 and 390 px with no overflow; no script errors.

## 2026-12-17 — Baseline Penetration on the Help Defender Reads page structure (pending review)

- Lesson 02 now uses HDR's page frame, not just its colors: a full-width graphite introduction (breadcrumb, lesson selector, Bebas title with the vermilion point, and the lesson's own trigger and objective from OA-R001), then the court beside the commentary on the off-white play section. The court sits at the page edge and stays in view as the commentary scrolls; below 900 px it stacks with the court on top.
- The defensive situations are an HDR selection row (label left, options right, vermilion when selected). The commentary keeps its content, with Manrope labels in place of the monospace ones.
- Integrated playback under the court: Replay, a progress line and Return to read. The "demonstrated in another situation" note sits under the court instead of over it.
- The lesson's court, situation row and commentary are moved into the page, so mechanics, authored paths, content and branching are unchanged. HDR's frame styles are shared, not copied. Other lessons are unchanged.
- Validated at 1440 and 390 px with no horizontal overflow; situation switching, a demonstration to its result, Replay, Return to read, and switching to other lessons and back; no script errors.

## 2026-12-17 — Help Defender Reads: Take it to the court above the responses (pending review)

- "Take it to the court" now comes before "Different reads. Different responses." The background sequence is kept: the upper section (now the drill) has the warm cream, the lower (now the responses) the off-white. Content placement only; typography, drill playback, expandable rows and animation links unchanged.

## 2026-12-17 — Instructional Lab: one Help Defender Reads, branded lesson selector, lessons 02–07 in the current branding (pending review)

- **Lesson cleanup.** The original Help Defender Reads is out of the lesson selector and the V2 page (no "Open Version 1", no "/ Version 2"). Version 2 is now titled **Help Defender Reads** and is lesson 01. Every route to the original (`#/lab/help-defender-reads`, Foundations links, the Library, "Explore in Help Defender Reads" from Defensive Denial and Screen Down) opens the current lesson; the Defensive Denial and Screen Down links open its matching read (Denial with Backdoor, Stays with 3 with Screen Down). Internal ids, the `help-defender-reads-v2` address and saved selections are unchanged. V1's code stays.
- **Lesson selector.** The native select is replaced by a small button and listbox (no existing component to reuse): graphite list, Manrope, 5 px radius, compact rows, muted numbers, cream titles, a subtle active row with a vermilion check, a chevron on the closed control, and light-mode colors. Arrow keys, Home, End, Enter and Space; Escape, Tab and a click outside close it. Same lessons, order and navigation.
- **Lessons 02–07 in the current branding** (benchmark: Help Defender Reads): the courts and player markers are drawn with Help Defender Reads' painter; Bebas titles with the vermilion point; the lesson statement and labels in Manrope; compact text playback controls; Baseline Penetration's situations as vermilion selected pills; subtle section dividers and tighter spacing. Mechanics, copy, animations and branching are unchanged; drill demonstrations keep their own look.
- **Take it to the court** now sits directly under "Different reads. Different responses."
- Validated: selector keys and dismissal, every lesson opens from it, the old address redirects, section order, playback in lessons 03–07 and a Baseline Penetration demonstration, light and dark. One benign browser notice ("ResizeObserver loop completed") appeared during the run; no script errors.

## 2026-12-17 — Help Defender Reads Version 2: compact response rows, first curriculum-connected drill (pending review)

- **Different reads. Different responses.** Each response is now an editorial row: title, purpose and "Explore in animation" (where one exists) stay visible; "Makes sense when" and "What to consider" open side by side under a plus/minus. All rows start closed; several can be open at once. Copy and animation links unchanged.
- **New curated drill: Middle Penetration & Screen Down** (Offense → Reads & Decisions; 3 players plus two passers, 3 basketballs), with setup, execution, coaching points and four written progressions (add X4, add X3, add X1, live 3-on-3 with one basketball) from the coach's brief. One record (`aotg_middle-penetration-screen-down`) serves Help Defender Reads and the Drill Library; Add to practice uses the existing Practice Planner flow.
- **Demonstration**: HDR V2's alignment and screen-down geometry, no defense. 1 drives to the nail, two-foot stop, pass to 4; 3 screens down; 4's V-cut, plant and cut; then 1 and 3 each receive a pass from a passer and shoot, staggered. One basketball is drawn at a time; each passer's ball enters on its pass. Progressions are written, not animated.
- **Take it to the court**: a new section below the instructional content using the Offensive Activation card (court, coach-controlled playback, title, purpose) with Explore drill and Add to practice, in a grid so later drills sit beside it. Nothing plays on its own.
- Validated: rows, animation links, playback and ball holders, Explore drill into the Drill Library with its demonstration, Add to practice from HDR and the library, one library row, no script errors, desktop and 390 px.

## 2026-12-17 — Help Defender Reads Version 2: 4's cut per the sketch, X4 Trails & X3 Helps, saved selections (pending review)

- **4's cut off the down screen**, redrawn from the coach's sketch and still computed from the adaptive screen spot and angle: the V-cut in along the baseline, a plant, then back **out** on a diagonal (a 105–114° change of direction) on the line that passes the screen's outside shoulder 5 ft from 3, past the outside of X4 and the screen, bowing out toward the sideline and curling back in to the wing catch. The previous version went straight up the floor and hugged 3.
- **"Both defenders commit to 4" is now "X4 Trails & X3 Helps"** (V2 only). X4 no longer goes under the screen: he is held at the screen, then trails 4 around the same outside shoulder, onto 4's line behind him, ending on 4's hip at the catch while X3 makes his existing help move. **X4 Trails** uses the same route, a step further behind. "X4 Goes Under" (a potential flare for 4) is recorded in the backlog, not built.
- **Saved selections.** V2 remembers the initiating action, Can X1 recover?, How X3 responds / Who commits to help?, How 3 responds, How does the defense react? and the paths preference across refreshes and updates, in the existing `ciq-prefs` record (`hdrV2`), using stable ids (`mid`, `rec`, `stays`, `screenDown`, `both` and so on), not labels. On opening, the pills and the court are restored to the same point without playing. A selection the lesson no longer offers is dropped with the choices after it; the earlier valid ones stay. Deselection and Restart work as before and update what is saved.
- Validated: 4 passes 3 at 5.0 ft; X4 never closer than 3.0 ft to 4 or 2.96 ft to 3 in any reaction; restore after refresh shows the right pills and court state with the demonstration paused; invalid saved choices are trimmed; no script errors.

## 2026-12-17 — Help Defender Reads Version 2: X4 Trails and 4's cut corrected (pending review)

- "X4 caught or trails" is named **X4 Trails** in V2. V1 keeps its approved label.
- **4's cut off the down screen**, matched to the coach's sketch and computed from the adaptive screen spot and angle: a V-cut 4.2 ft in along the baseline toward the basket (under X4's line) to set up X4; a plant and a sharp change of direction (83–92°); then straight up the outside past X4, tight past the outside shoulder of the screen (3.2 ft from 3), bowing out toward the sideline and curling slightly back in to the wing catch. The earlier path had no real change of direction.
- In X4 Trails, X4 is held on 3, then follows 4 around the same shoulder a step wider and later, and trails toward the wing.
- The adaptive screen position, X3's tracking and the other reactions are unchanged. No curl or flare.
- Validated on Stays with 3, Stunt & Recover and the perimeter response: 4 passes 3 at 2.9–3.0 ft; the path turns at most 9° per step after the plant; X4 never closer than 3.5 ft to 4 or 2.96 ft to 3 in any reaction; no script errors. Tag `hdr-v2-sd-cut`.

## 2026-12-17 — Offensive Activation: compact collection in the editorial design (pending review)

- Offensive Activation (`#/activation`, inside Basketball IQ) is now one page showing Wing Entry, Dribble Handoff and High 5 side by side on desktop, stacked on narrower screens (below about 980 px of content width). It replaces the separate full-lesson play view for this route.
- Each activation has its number, a Bebas Neue title, a one-line purpose, a court in the HDR V2 editorial style (cream court, outlined markers, Manrope labels), and a text-pill trigger: Play, Pause, Continue or Replay, and Restart. Nothing starts on its own. The current step's note appears under the court.
- The plays, phases and decisions are the existing records, unchanged. Where a play reaches a decision, its options appear as choices with active vermilion pills: High 5 offers Handoff to 2 or Turn to 3 side after 5 receives the entry; the Dribble Handoff keeps its defensive reactions and reads. Choosing another option replays from that decision; choosing the active one clears it. Wing Entry plays as a demonstration.
- Library tiles, Foundations links and `#/activation/<id>` open the collection with that activation in view. The combined "Initiate the Offense" lesson (`oa-1`) and the old play view stay in the code; the play view still serves Play Studio and lesson animations. Actions, Reads and Continuity are not reorganized.
- New copy for coach approval: the three purpose lines and the titles Wing Entry, Dribble Handoff and High 5.
- Validated: no autoplay; Wing Entry plays to the end; High 5 both sides; the Dribble Handoff branch chain, clearing and restart; deep links and library tiles; Play Studio still opens the play view. Light and dark themes, 1440 and 390 px. No script errors. Tag `activation-collection`; the version before it is `pre-activation-collection`.

## 2026-12-17 — Play Studio temporarily out of the active product (pending review)

- Play Studio is hidden from the navigation and its Create panel is no longer shown on the Overview. The Teach panel now spans the row, with a shorter art band on wide screens.
- Nothing is deleted: the editor, the `#/studio` route, saved plays (`bb-plays`) and the Create panel code (`OV_STUDIO`) are kept. The "Open in Play Studio" button was already hidden outside Play Studio. Instructional actions such as the Dribble Handoff stay in Basketball IQ.
- Roadmap: Play Studio stays a Phase 6 capability, a coach-controlled workspace to create, animate, customize, save and organize personal plays, actions and sets. The active product focuses on Foundations, Basketball IQ, Drill Library and Practice Planner.
- Validated: the navigation shows Philosophy, Overview, Foundations, Basketball IQ, Drill Library, Practice Planner (and the Instructional Lab under Development); no visible control mentions Play Studio; the Overview checked at 1440 and 390 px. Tag `hide-play-studio`; the version before it is `pre-hide-play-studio`.

## 2026-12-17 — Help Defender Reads Version 2: X1 decision, X4 help and 4's cut off the down screen (pending review)

- **Can X1 recover?** A new row beneath Initiating action on Middle Penetration. Choosing a branch plays nothing; the court holds at the shared decision point. Perimeter Dribble is unchanged.
- **X1 recovers** leads to How X3 responds: Stays with 3, Stunt & Recover, Commit to Help, Loses Sight of 3. Commit to Help here plays the authored Unnecessary help read (X3 leaves 3 although X1 contains the drive).
- **X1 is beaten** leads to Who commits to help?: X3 (the authored Commit to Help) or X4 (new). X4 help: the drive gets deeper, past the nail; X4 steps up from the weak side and stops the ball outside the restricted area; X1 chases to recover on 1's hip; X3 sinks between 3 and 4 while reading the ball (not sent to 4); X2 drops toward the drive; X5 stays with 5. No offensive continuations yet, so How 3 responds is hidden for it and the side panel explains the rotation.
- **4's cut off the down screen.** A small V-cut 2.4 ft inward toward X4, timed to arrive as 3 sets; a plant and change of direction while 3 is stationary; then tight around the outside end of the screen (2.4 ft from 3, was 4.8) and out to the wing. All from the calculated screen spot and angle. The adaptive screen position and X3's tracking are unchanged. In the trail reaction X4 is held a beat longer at the screen so X4 does not run into 4.
- Validated: branch selection, clearing and switching; X4 help spacing (no player closer than 2.97 ft); screen timing (4 reaches the V-cut as 3 sets); 4's path turns smoothly (at most 3 degrees per step after the plant); X4 never through 3 and never on top of 4 in any reaction. No script errors. Tag `hdr-v2-x1-branch`; the version before it is `pre-hdr-v2-x1-branch`.

## 2026-12-17 — Help Defender Reads Version 2: mirrored court, selection controls and decision point (pending review)

- **Orientation.** The court is drawn as a horizontal mirror, so 1 drives to his right on middle penetration. One shared transform in V2's canvas drawing mirrors every position, path, pass, screen and overlay; numbers and labels are flipped back so they read normally. This is now V2's working orientation. The lesson data, V1 and the other lessons are unchanged.
- **Selection area.** Four rows with muted labels on the left and options on the right: Initiating action, How X3 responds, How 3 responds, Paths. Faint dividers sit between rows. Every animation option has the play icon. The active choice is a vermilion pill, and choosing it again clears it. Nothing is preselected.
- **How X3 responds.** Loses Sight of 3 sits with the responses, and responses and breakdowns are one choice. The separate breakdown row is gone. Unnecessary help is no longer offered, but its animation and content are kept.
- **How 3 responds** lists the options for the selected response, or for the base response before one is chosen. They moved from the side panel. **How does the defense react?** sits directly beneath it, with the same row styling, once reactions are available (the same buttons that were in the side panel). The Paths row is gone: "Hide the paths" is a standalone light gray control beneath the selection area and reads "Show the paths" when the paths are hidden.
- **Adaptive screen down.** The screen is placed from X4's actual position at the read: body to body (3.05 ft) on the line X4 needs to chase 4 to the wing. 3's back is set between squarely facing X4 and back to the ball. 3 comes down on a curve and X3 goes with 3, a step off on the ball side. 4 V-cuts after the screen is set. X4 holds where the screen meets X4 instead of being moved to a fixed spot. The authored reactions (trail, both commit, switch, recover) continue from the set screen; points near the screen move with it, fading out by 11 ft, so 4 still comes off 3's outside shoulder (4.8 ft, as approved) and X4 never goes through 3. The potential path uses the same geometry. No screen is offered when the geometry does not suit one; today that is only Loses Sight of 3, where X4 is 14 ft from 4.
- The "Sees ball and man" label on X3 is removed in V2; the marker and X3's awareness behaviour are unchanged.
- **Decision point.** Each initiating action plays its opening and pauses before X3 has to act (middle: 1 turns the corner with X1 in front and 2 lifted; perimeter: 1's first dribble across the top with 2 filling). X3 and 3 hold until the coach chooses. Every response continues from that shared point, so changing the response replays only the response. Each response keeps its authored path and end positions; its first phase is shortened to cover the rest of the path.
- **Stays with 3** (was Maintain Positioning on the drive) no longer offers Lift or shows its path. Commit to Help keeps Lift; its explanation now says maintaining spacing may be best if 3 is already available, and that a lift should improve an existing angle.
- Validated: mirrored frames of every V2 read and option end state match the previous version flipped, apart from the re-readable text (under 1% of pixels); all mid responses share one decision state and all perimeter responses another; every read ends in its authored positions; selection, clearing and switching tested with no errors. Tag `hdr-v2-mirror-flow`; the version before it is `pre-hdr-v2-mirror`.

## 2026-12-17 — Help Defender Reads Version 2: typography and spacing (approved 2026-12-17)

- Smaller desktop maximums: page title 88px, Read Before You Move 56px, Different Reads. Different Responses. 64px, coaching statements 72px, option and supporting headings 40px, body text 15–17px, coaching questions 16–18px.
- Section padding reduced by about 28%, option rows tightened, text columns widened. The page is about 18% shorter at 1440px wide.
- Styles only, all scoped to Version 2. Court size, controls, content, animations and Version 1 are unchanged.
- Validated: viewed at 1440, 1024 and 390px wide in the light theme; headings fit without unnecessary wraps; no horizontal scrolling. Tag `hdr-v2-typography`; the version before it is `pre-hdr-v2-typography`.

## 2026-12-16 — Help Defender Reads Version 2: defensive responses (pending review)

- The lesson opens with the two initiating actions only, and each plays Maintain Positioning first. Coaches can then choose Stunt & Recover or Commit to Help (Middle Penetration), or Denial (Perimeter Dribble).
- In the stunt, X3 recovers as X1 gets back in front. X3 commits only when X1 is beaten.
- Lost visual awareness and Unnecessary help are execution breakdowns linked from the commentary.
- Each response shows only the options that fit it. The perimeter backdoor now plays from the perimeter denial, not from a middle drive.
- Backlog: X4 rotation and X3 to 4, X-out rotations, and the hybrid defensive engine.
- Validation: each response and reaction was checked for passing lanes, spacing and a continuous start from its read. Earlier reads keep their recorded sequences. Version 1 and Lab lessons 2–7 match in layout, court drawing and movement. Checkpoint: `pre-hdr-v2-responses`.

---

## 2026-12-16 — Help Defender Reads Version 2: starting defensive positions (approved 2026-12-16)

- Before 1 moves, X2 is in the gap toward the ball, X3 is on the left elbow, and X4 is at the weak-side lane line. Both initiating actions start from these spots.
- Only the starting spots changed. Defenders move smoothly into the same positions at each read, and everything after the read is unchanged.
- Validation: all six reads end in the same defensive positions as before. In the recorded sequences, only the three starting spots differ in movement data. No defender overlaps another player during the lead-ins. Version 1 and Lab lessons 2–7 match in layout and court drawing. Checkpoint: `pre-hdr-v2-positions`.

---

## 2026-12-16 — Help Defender Reads Version 2: Editorial Outline markers (approved 2026-12-16)

- Offense is cream with a charcoal outline, defense is canvas-colored with a brick outline, and the active player has one blue outline. Markers are slightly smaller and labels are better balanced. The ball is unchanged.
- Validation: 64 reactions and 121 recorded movement sequences match. Version 1 and Lab lessons 2–7 match in layout and court drawing. Checkpoint: `pre-hdr-v2-markers`.

---

## 2026-12-16 — Help Defender Reads Version 2: coaching content integrated (approved 2026-12-16)

- The lesson's existing coaching content is now part of Version 2. What starts it, the goal and player perspectives form the introduction; "What to look at", coaching points and "When to reconsider" sit beside the court.
- New section "Different reads. Different responses.": six divided rows replace the option cards. Four link to their existing animation; Drift and 45 / Blind-side Cut are words only.
- "Don't give away an advantage you already have." leads the coaching sections. All 15 player questions are included.
- Repeated points were consolidated. `PROJECT-STATUS.md` lists each one and where it is covered.
- Validation: each existing sentence was checked against Version 2. 64 reactions and 121 recorded movement sequences match. Version 1 and Lab lessons 2–7 match in layout and court drawing. Viewed at 1440 and 390 px. Checkpoint: `pre-hdr-v2-content`.

---

## 2026-12-16 — Help Defender Reads Version 2: paths at the read and compact playback (approved 2026-12-16)

- The potential paths appear on the court with the options as soon as play reaches the read. "Hide the paths" turns them off. This replaces the earlier choice to start with paths hidden.
- Playback is one slim line: play and restart icons, a progress line, and a small "Return to read". The divider and status text are removed.
- Fixed: the previous entry's tablet limit also shrank "Read before you move." on desktop.
- Validation: played through from Middle Penetration and Perimeter Dribble. 64 reactions and 121 recorded movement sequences match. Version 1 and Lab lessons 2–7 match in layout and court drawing. Checkpoint: `pre-hdr-v2-playback`.

---

## 2026-12-16 — Help Defender Reads Version 2: heading sizes (approved 2026-12-16)

- "Read before you move." now fills one line beside the court at desktop widths. "Help Defender Reads" is slightly smaller.
- Both sizes are responsive, with no letter compression. Spacing and page structure are unchanged.
- Validation: one line at six desktop widths from 1100 to 1920, with the sidebar open and closed. Checked at tablet and phone widths. Checkpoint: `pre-hdr-v2-type`.

---

## 2026-12-16 — Help Defender Reads Version 2: options at the read and Editorial Canvas (approved 2026-12-16)

- The offensive options appear as soon as play reaches the read. "Explore the options" is removed. "Show every path on the court" stays, and paths start hidden for each read.
- The maple court is replaced by a flat cream court drawn like the Overview and Play Studio illustrations.
- Playback controls are part of the canvas, with a thin progress line. "Reset to Read" is now "Return to read".
- Details and removal steps are in `PROJECT-STATUS.md`.
- Validation: 64 reactions and 121 recorded movement sequences match the previous version. Version 1 and Lab lessons 2–7 match in layout and court drawing. Viewed at 1440×900, 1280×680 and phone width in the light theme.
- Limitation: hybrid was not viewed. Checkpoint: `pre-hdr-v2-canvas`.

---

## 2026-12-16 — Help Defender Reads: Version 2 (approved 2026-12-16)

- A separate lesson page in the Instructional Lab, styled on the Overview panels. Version 1 is unchanged and one click away.
- Uses Version 1's own court, controls, animation and decisions. Options and court paths appear when asked for.
- Coaching details are part of the page: what to recognize, what to emphasize, common mistakes, personnel and situations, and a question and cue for each read. All come from existing lesson content.
- Links to four Foundations, three demonstrations and the Denial & Backdoor Reads drill.
- Structure, simplified interactions and removal steps are in `PROJECT-STATUS.md`.
- Validation: 64 reactions and 121 recorded movement sequences match the baseline in both versions. Version 1 and Lab lessons 2–7 match the approved version in layout and court drawing. Viewed at 1440×900, 1280×680 and phone width, in dark and light.
- Limitation: hybrid was not viewed. Checkpoint: `pre-hdr-v2`.

---

## 2026-12-16 — Help Defender Reads: editorial redesign (approved 2026-12-16)

- Follows the Dribble Handoff structure: the court starts at the top left with one quiet line for the initiating actions, and the breadcrumb, title, introduction and commentary are on the right. Replaces the film-room workspace layout below.
- Defensive reads are text links with a vermilion underline. The graphite scenario area is gone.
- Commentary follows three moments: Recognize (the defender's position), Respond (the options and the selected option), Reassess (defensive reactions and next decisions). Options and reactions are ruled text rows.
- New links: "Other responses to this read" opens another option without returning first. It uses the existing choices.
- The introduction is the published lesson's own sentence. Other basketball wording is unchanged. Removed labels are listed in `PROJECT-STATUS.md`.
- Validation: 64 reactions, 121 recorded movement sequences and all protected data match the approved version. Lab lessons 2–7 are unchanged. Viewed in dark, light and hybrid, at 1440×900, 1280×680, 1100×800 and phone width.
- Limitation: on short or narrow windows the commentary can need scrolling. Checkpoints: `hdr-checkpoint-2026-12-16`, `approved-hdr-film-room`, `pre-hdr-editorial`.

---

## 2026-12-16 — Help Defender Reads: "If X5 recovers" restored (approved 2026-12-16)

- When "X5 commits to help" finishes in Backdoor Cut, "If X5 recovers" plays the authored continuation. A button returns to "X5 commits to help", and Replay repeats whichever is showing.
- It ends with the published lesson's own commentary for this outcome instead of "Advantage → 5", because the finish is gone.
- Validation: played in all five defensive reads. The 121 recorded movement sequences and all protected data match the checkpoint. Checkpoint: `hdr-checkpoint-2026-12-16`.

---

## 2026-12-16 — Help Defender Reads: development checkpoint (documentation only)

- Tag `hdr-checkpoint-2026-12-16` on `918b209`. `PROJECT-STATUS.md` records the lesson's contents, restoration steps, and what is simplified, hidden or deferred. No application change.
- Found while recording: the authored Backdoor Cut continuation "If X5 recovers" has had no working button since 2026-12-13. Recorded, not changed.

---

## 2026-12-16 — Help Defender Reads: film-room workspace (approved 2026-12-16)

- Presentation only. The header is a breadcrumb, the title and All Lessons. Initiating actions and defensive reads share one graphite control area, without numbered headings.
- The court uses the approved film-room treatment (§13.10), about 55% wide, with the graphite playback bar attached beneath. On a short desktop window the court gets smaller so playback stays in view.
- The panel shows one decision at a time: The Read and Explore Your Options, then the selected action, then the selected defensive reaction. Return to Read restores the read and all options. "Back to" the action returns from a reaction.
- Removed wording: the numbered section headings and the two placeholder lines for sections not yet reached. All basketball commentary is kept; the When, How and principles text shows with the action and not while a reaction is open.
- Validation: 64 reactions and 121 recorded movement sequences match the previous version exactly, including positions, paths and timing. Lab lessons 2–7 are unchanged. Viewed in dark, light and hybrid themes, at 1440×900, 1280×680 and phone width.
- Limitation: on short windows the court is narrower than 55%. Checkpoint: `pre-hdr-film-room`.

---

## 2026-12-16 — Help & Recovery: levels of help (approved 2026-12-16)

- The three diagrams now show one middle drive at three depths. X1 contains it (X3 maintains), X1 can recover (X3 stunts and recovers), or X1 is beaten in the lane (X4, the weak-side low defender, fully commits). X5 stays with 5.
- X4 starts closer to the lane in all three, and X1's and 1's positions change with the depth. The approved Perception & Awareness scenes are not changed.
- Commentary: factors that decide the helper, X3 and X4 as examples rather than assigned helpers, the cost of leaving 5, and the principle "Help enough to neutralize the threat. Recover before creating another." Checkpoint: `pre-help-recovery-refinement`.

---

## 2026-12-16 — Defensive Foundations: six lessons (Help & Recovery approved 2026-12-16; five pending review)

- Added Defensive Positioning, Containment, Help & Recovery, Defensive Rotations & Collective Responsibility, Defensive Pressure & Disruption, and Finishing the Possession (internal ids 12–17). Each is reviewed separately.
- 18 static diagrams on the existing scene component, which gained optional faded defenders, defender movement arrows and a shot in flight. Help & Recovery reuses the approved Perception & Awareness situation and X3 positions.
- All six are in the contents page, the sidebar, the Previous/Next links and the address bar. Defensive Objective gained a Next link. Wording, diagrams and layout of the earlier lessons are unchanged.
- Definitions, teaching points and diagram positions are newly written and have not had coach review. Checkpoint: `pre-defensive-foundations`.

---

## 2026-12-16 — Advantage Framework: objective and paragraph open the panel (approved 2026-12-16)

- The "Offensive Objectives" heading above the panel is removed (kept as the section's label for screen readers), and the "interconnected objectives" paragraph moved inside the panel. The panel now opens with The Objective, Quality Scoring Opportunities and that paragraph, with the five concepts below. Wording is unchanged. Checkpoints: `pre-advantage-framework-note`, `pre-advantage-framework-objective-first`.

---

## 2026-12-16 — Basketball IQ cards: 5px corner radius (approved 2026-12-16)

- Each card's court graphic has 5px rounded corners, with no added padding (an earlier margin was a misreading and is removed). The drawings, card sizes, text and links are unchanged. Checkpoint: `pre-iq-thumb-padding`.

---

## 2026-12-16 — Advantage Framework: integrated panel, Curriculum Connection removed (approved 2026-12-16)

- Offensive Objectives is one full-width graphite panel: five equal-height rows, each with its concept heading beside the existing definition and teaching question, held by the vermilion bracket, with the objective below. Real text over a decorative court; headings stack above their text on narrow screens. Wording is unchanged and the duplicate headings are gone.
- The Curriculum Connection section is removed. The lesson ends with compact links to Foundations and Perception & Awareness, in the same style as that lesson.
- Every other section and lesson is unchanged. Checkpoint: `pre-advantage-framework-integrated`.

---

## 2026-12-16 — Advantage Framework: typographic graphic (replaced by the integrated panel above)

- The pills, connecting lines and central box are replaced by a graphite panel: Create, Recognize, Capitalize, Maintain and Recreate in equal type, held by one vermilion bracket, above "The objective: Quality scoring opportunities."
- The five are interconnected, so there are no numbers, arrows or order. Faint court lines sit behind the type.
- Only the graphic changed; the lesson's wording and demonstration link are the same. Checkpoint: `pre-advantage-framework-graphic`.

---

## 2026-12-16 — Overview: Practice Analytics in the Teach panel (approved 2026-12-16)

- The court in Develop with Purpose is replaced by a Practice Analytics snapshot: planned practices, planned minutes and the top four categories by time. It is worked out from the same built-in sample practice as the Practice Plan beside it; a coach's saved practices are never shown.
- New approved description. Links, in order: Practice Planner, Drill Library, Analytics (opens the planner's Analytics tab; the Practice Planner link returns to the practice list).
- Panel size, the Practice Plan graphic and the Analytics page are unchanged. Checkpoint: `pre-teach-analytics-panel`.

---

## 2026-12-16 — Foundations contents page: compact sections (approved 2026-12-16)

- All major sections start collapsed, with their descriptions still showing. Any number can be open at once, and they stay as the coach left them when returning from a lesson (until the app is reloaded).
- Section headings are about 22% smaller (36px, was 46px on wide screens); the space around each section is 30% less. Collapsed, the three sections fit on one screen.
- Understanding Defense has its approved description.
- Chapters, lessons, the lesson sidebar and the lesson pages are unchanged. Checkpoint: `pre-foundations-compact-contents`.

---

## 2026-12-16 — Overview: integrated Learn, Create and Teach panels (approved 2026-12-16)

- The Learn, Create and Teach rows and the scroll link are gone. "Explore the Game Your Way" is now the Learn section, with a small Learn label; its panels are unchanged.
- **Create** (warm neutral) shows Wing Entry & Cut Through as authored in Play Studio. **Teach** (graphite) shows the Help Defender Reads lesson beside rows from the built-in sample practice that uses it. Both courts are drawn by the engine, so positions and paths match the originals. A coach's own saved plans are never shown.
- Links: Foundations and Basketball IQ (Learn), Play Studio (Create), Drill Library and Practice Planner (Teach). Panels stack on narrower screens.
- Final refinement: Teach no longer repeats the Basketball IQ link, and its description was updated to the approved wording.
- Checkpoint: `pre-overview-panels`.

---

## 2026-12-16 — Foundations lesson sidebar: section bands and active states (approved 2026-12-16)

- Section headings sit on a faint neutral band with 5px corners; the band is stronger for the section holding the current lesson. The bands replace the divider lines between sections.
- The current chapter is darker and semibold, with a stronger guide line. Chapter headings are 12.5px, were 13px.
- The current lesson keeps its vermilion text and marker and gains a faint vermilion tint. Its text is slightly deeper so it reads at 4.8:1 or better in every theme.
- The states follow the current lesson automatically, including with Back and when its chapter is collapsed. Styles only; indentation, width and behavior are unchanged. Checkpoint: `pre-sidebar-active-states`.

---

## 2026-12-16 — Foundations: Defensive Objective (approved 2026-12-16)

- First lesson in Understanding Defense, under Defensive Objectives & Positioning, with the approved wording. Text only: no diagrams, interaction or closing sections.
- Understanding Defense now appears on the Foundations homepage and in the sidebar with this one lesson. The undeveloped defensive lessons stay hidden. The section has no homepage description because none has been approved.
- Address `#/foundations/defensive-objective`, permanent key `foundation:defensive-objective`, internal id 11. It ends with Previous and Foundations; there is no Next until another lesson follows.
- It shares the Perception & Awareness compact layout. The ten existing lessons are unchanged. Checkpoint: `pre-defensive-objective`.

---

## 2026-12-16 — Perception & Awareness: court borders and stunt path (approved 2026-12-16)

- The margin between the court lines and the graphite edge is equal on all four sides in the four comparison diagrams. The court's scale is unchanged; the extra space above it is removed.
- Stunt & Recover is two straight dashed arrows: a short step toward 1, then a direct recovery toward 3. The loop is gone. The recovery ends about half a foot from the earlier recovered spot.
- Other paths, positions, highlights, labels and commentary are unchanged, as are the other Foundations lessons. Checkpoint: `pre-awareness-diagram-fixes`.

---

## 2026-12-16 — Foundations lesson sidebar: three navigation levels (approved 2026-12-16)

- Sections are strong and flush left, chapters 12px in and muted, lessons 24px in at regular weight with a thin guide line under their chapter. Lessons in a section without chapters sit at 12px.
- Lessons are closer together, with more space between chapters. The full list is 527px tall, was 595px. Phone targets stay 44px.
- Styles only. Organization, collapsing, the active lesson, All Foundations and Hide are unchanged. Checkpoint: `pre-sidebar-hierarchy`.

---

## 2026-12-16 — Perception & Awareness: instructional, diagram and layout refinement (approved 2026-12-16)

- Commentary replaced with the approved wording in the introduction, Perspectives, Looking Versus Seeing, Offensive, Defensive and Continuous Awareness.
- Four diagrams instead of six, all from one middle penetration situation. Offense compares 3 (Ball Watching; Awareness Beyond the Ball, with Lift, Backdoor and Screen Down). Defense compares X3 (Attention on the Ball; The Ball and Other Responsibilities, with Maintain Gap, Stunt & Recover and Commit to Help). No legends or dashed awareness rings.
- Movement comes from Help Defender Reads: the Lift path, the Backdoor points (bend smoothed), the Screen Down spot and angle, and X3's recovery toward 3. Authored here and approved: the length of X3's stunt, and the commit spot near the nail.
- Comparisons are stacked rows, court left and commentary right; one column on phones. Text uses the full lesson width.
- Awareness Across the Foundations, Connected Learning, Coaching Discussion and Connect to the Next Foundation are removed from this lesson, replaced by Previous, Foundations and Next links. The relationships stay in curriculum standard §2.9; the earlier questions and cues are in tag `pre-awareness-refinement`.
- The other nine Foundations lessons are unchanged: same content, height and diagrams. Checkpoint: `pre-awareness-refinement`.

---

## 2026-12-16 — Browser-aware navigation (approved 2026-12-16)

- Every page and lesson has an address: `#/page`, `#/foundations/<key>`, `#/activation/<play id>`, `#rules/<rule id>` (unchanged) and `#/lab/<key>`. Refresh and direct links restore it.
- Back and Forward move through visited pages and lessons. Playback, decisions, filters and dialogs add nothing to the history.
- An unknown or unavailable lesson opens the page that lists it; any other unknown address opens the Overview.
- Going back from an unsaved play or a drill form with typed changes asks first, with the existing prompts. Staying keeps the work and the history.
- `navAddr`, `navMark` and `navOpen` replace the scattered address updates. Saved data and lesson code are unchanged.

---

## 2026-12-16 — Perception & Awareness: three teaching distinctions (approved 2026-12-16)

- Looking versus seeing: one sentence added to the existing section on why the information matters.
- Anticipating versus guessing: a short paragraph in Continuous Awareness.
- Recognizing versus reacting: a short paragraph in Defensive Awareness, covering both sides of the ball.
- Additions only. Existing wording, sections, diagrams, examples, questions, cues and navigation are unchanged. Curriculum standard §2.9 records the distinctions.

---

## 2026-12-16 — Foundations homepage: textbook table of contents (approved 2026-12-16)

- The enclosing cards and chapter accordions are removed. Lessons run in one column, in teaching order, under vermilion chapter labels with thin dividers and smaller arrows. The column is limited to 760px.
- Only the two major areas open and close. Their descriptions stay; the chapter descriptions are removed.
- The lesson sidebar, hierarchy, lesson order and lesson content are unchanged. All ten lessons open from the homepage.

---

## 2026-12-16 — Overview hero sized to match Philosophy (approved 2026-12-16)

- The Overview title size and line height, court size, position and fade, hero padding and phone layout now use the Philosophy values. The Philosophy page is unchanged.
- The Overview keeps its own wording, its plain court, its divider and everything below the hero.
- Title, court and padding measure the same on both pages at nine widths from 390 to 1920.

---

## 2026-12-16 — Foundations: homepage and lesson navigation restructured (approved 2026-12-16)

- New hierarchy: Understanding the Game, and Understanding Offense with four chapters. The homepage and the lesson sidebar are built from the same list (`FDN_PARTS`).
- Homepage: a short description for each part and chapter, compact chapter rows that open and close independently, direct lesson links, 5px corners. Chapters start open.
- Sidebar: the same parts and chapters. The current lesson's chapter always opens.
- Understanding Defense is stored with its chapters and lesson names but not displayed. No placeholder lessons were created.
- The two major-area descriptions are approved with the homepage; the chapter descriptions were later removed. In the contents, "The Advantage Framework" is now "Advantage Framework" and "Push & Pull" is "Push/Pull"; lesson titles are unchanged.
- Lesson order, numbers, keys, content and diagrams are unchanged. All ten lessons were compared with the previous version.

---

## 2026-12-16 — Basketball Curriculum Map and curriculum organization (documentation only)

- New internal document, `BASKETBALL-CURRICULUM-MAP.md`: concepts by domain, relationships, current coverage, gaps, overlaps and open progression questions. Coverage comes from the content in `index.html` on this date.
- Curriculum standard 1.6, §13: the two structures, curriculum standards, Retain / Refine / Reinforce / Develop, seven domains, seven approved Defensive Foundations concepts and development direction. §2.9 records the expansion of Perception & Awareness.
- The roadmap, architecture document list and project status point to the map and standard. All deferred areas and commitments are kept.
- Individual classifications in the map are proposals, except those marked approved.
- No changes to lessons, interface, application code or data.

---

## 2026-12-16 — "Our Philosophy" renamed "Philosophy"

- Renamed in the sidebar, its tooltip and the label above the page headline, at the coach's request. Page copy, address and behavior are unchanged. Earlier entries keep the old name.

---

## 2026-12-16 — Product principle: user ownership and portability (documentation only)

- Design Standard §14 records the principle, the commitments behind it, and the distinction between user-owned content and licensed Art of the Game materials.
- The roadmap carries the related capabilities for commercial infrastructure, Film Study & Scouting and Play Studio. Film Study & Scouting was not on the roadmap before; it is listed under Future without scope or phase.
- Open decision: how content that mixes the two kinds is owned and exported, such as a customized copy of a curated drill.
- No application, data or architecture changes.

---

## 2026-12-16 — Practice Analytics: visual refinement (approved 2026-12-16)

- Analytics uses the full page width. Time allocation and the weekly view sit side by side on wide screens when there are five weeks or fewer; otherwise the weekly view gets the full width.
- Larger metric numbers and section headings. Numbers line up at the right edge of each row, with thin dividers between records.
- Time allocation bars are graphite #252525 on a light track. On dark they are a lighter graphite, #7A7872, so they remain visible.
- The weekly view shades from pale to strong vermilion. The shading values are unchanged: a stronger shade is a larger share of that week.
- The storage guidance is small text at the foot of the Analytics tab. Other planner tabs keep it at the top.
- Compared with the previous version on the same practices: all 21 views match in every number, label, bar length, weekly shade value and record list, across completed and planned, planned and actual minutes, and every date range.
- Checked in three themes and at desktop, small laptop and phone widths.
- Checkpoint: `pre-practice-analytics-refinement`. Approved version: `approved-practice-analytics-refinement`.

---

## 2026-12-16 — Practice Planner: visual refinement (approved 2026-12-16)

- Start time and duration have their own columns in every activity row. Duration was beside the activity name; while editing, the minutes box sits in the same column.
- Order within an activity: name, category, coaching notes, then drills and teaching resources. On wide screens the drills sit beside the activity. Category names stay in words on every activity that has one.
- The coaching emphasis leads the open practice, larger and with a vermilion rule. The practice title is larger when open.
- Practices use the full page width. Analytics keeps its earlier width.
- Primary buttons are graphite: #252525 on light and hybrid, a lighter graphite with an outline on dark so they stand out. Corners are 5px. This applies to the planner only.
- Features, stored data and printed pages are unchanged.
- Checked on a separate copy: dragging an activity, the up and down buttons, minutes and running times, adding drills, the activity editor, saving, saving as a template, completing with actual minutes and a reflection, history, teaching resources, the print window and Analytics; three themes; desktop, small laptop and phone widths.
- Checkpoint: `pre-practice-planner-refinement`. Approved version: `approved-practice-planner-refinement`.

---

## 2026-12-16 — Drill Library: category index layout (approved 2026-12-16)

- Categories are a compact list on the left, with a drill count for each. The list stays in view while scrolling and can be collapsed. On narrow screens it starts closed above the drills.
- Categories are ruled sections instead of boxed cards. Group names sit on the left with their drills beside them, one line each where space allows.
- A drill opens in place under its row, one at a time, instead of in a dialog. Everything the dialog showed is there, including the demonstration, Print, Edit and Add to practice. Editing, moving, printing and adding to a practice still use dialogs.
- Category counts follow the search and filters. Corners are 5px on this page only.
- Drills, categories, groups and stored data are unchanged. The Practice Planner keeps its own layout.
- Checked: search, source and tag filters, categories, collapsing, adding, editing, moving and deleting a test drill, selecting several, adding to a practice, opening a lesson and returning; dark, light and hybrid; desktop, small laptop and phone widths.
- Roadmap: Player Development & Fundamentals recorded as a future curriculum initiative (Phase 3).
- Checkpoint: `pre-drill-library-category-index`. Approved version: `approved-drill-library-category-index`.

---

## 2026-12-16 — Dribble Handoff: film-room lesson workspace (approved 2026-12-16)

- The benchmark for future interactive lessons. It applies to Dribble Handoff only; other lessons are unchanged and adopt it with their own briefs.
- About a 55/45 split between court and commentary on desktop, with playback directly beneath the court. The lesson title and lesson list show no numbers.
- Court: pale maple #E5D8C3 with a subtle wood texture, white markings and even margins on all four sides.
- Playback bar: graphite #252525 in every theme, with off-white controls, a thin neutral timeline and vermilion progress and decision markers.
- Vermilion marks active offensive options and blue marks defensive reactions, in place of gold. Corners are 5px; the court and playback bar meet without a gap.
- Basketball movement, decisions, copy and playback code are unchanged. One full decision path, playback controls and three themes were checked. Not checked: the remaining decision branches against the previous version, the full phone layout and full screen.
- Checkpoints: `pre-dho-workspace-refinement`, `pre-dho-maple-prototype`. Approved version: `approved-dho-workspace`.

---

## 2026-12-16 — Basketball IQ library: card refinement (approved 2026-12-16)

- Each lesson has a thin neutral border again, around the thumbnail and its text, with 2px corners, modest text padding and no shadow.
- The card surface is slightly lighter than the page in each theme. In dark it stays darker than the graphite court.
- Thumbnails (graphite treatment approved in this brief), typography, Explore links, grid and aligned footers are unchanged. This replaces the borderless layout in the entry below.
- Checkpoint: `pre-basketball-iq-card-refinement`.

---

## 2026-12-16 — Basketball IQ library refinement (approved 2026-12-16, with the card refinement above)

- All six lesson thumbnails use the graphite court. The player to follow is the active blue instead of gold, and that player's movement is a heavier cream line.
- Card backgrounds and borders are removed. Thumbnails have 2px corners and one shared size; format labels and Explore links align across each row.
- The page header, spacing and descriptions are tighter, so all six topics fit in less height. Descriptions are never cut off.
- Compared with the previous version: thumbnail drawing steps and all library text are identical. The Overview page and the opening courts in the workspace, Lab and Play Studio are unchanged.
- Checked in three themes and at phone, tablet, laptop and large widths. Search, filters, clearing filters and all six Explore links work.
- Checkpoint: `pre-basketball-iq-library-refinement`.

---

## 2026-12-16 — Foundations: graphite court rollout (approved 2026-12-16)

- All 45 static diagrams in Foundations use the approved graphite court, through the shared drawing step. No gold lines, olive or wood grain remain.
- Shaded gaps and driving areas, and the awareness marks in Perception & Awareness, are muted blue instead of gold. The Floor Spacing legend swatch matches.
- Wording: the Perception & Awareness picture key says "Solid blue ring" and "Blue glow" where it said gold. No other text changed.
- All 45 diagrams were compared drawing step by drawing step with the previous version: court, positions, paths, labels and highlight shapes are identical.
- Animated courts, the Our Philosophy illustration and the Basketball IQ thumbnails are unchanged.
- Checkpoint: `pre-graphite-rollout`.

---

## 2026-12-16 — Foundations: navigation refinement (approved 2026-12-16)

- The lesson list now sits 20px from the global sidebar. On a 1920px screen it was about 170px away.
- The recovered width goes to the lesson. Diagrams grow on large screens; paragraphs keep their previous maximum line length.
- Chapter numbers 01–05 are removed from the lesson list and the contents page. Chapter headings, order and lessons are unchanged.
- Typography, lesson indentation, vertical spacing, the vermilion marker, separate scrolling and Hide/Show are unchanged.
- Checked in all ten lessons and the contents page at phone, laptop and large-monitor widths, in three themes.
- Checkpoint: `pre-foundations-navigation`.

---

## 2026-12-16 — Graphite instructional court: prototype (approved 2026-12-16)

- The Push and Pull diagrams in the Push/Pull lesson use a flat neutral graphite court (#252525) with warm gray markings (#999894). No wood grain, olive or gold.
- The shaded space in Push is a translucent muted blue with a dashed blue outline, in the same shape and place.
- Offense, defense, active player, ball and path colors are unchanged. Court size, positions, paths, arrowheads and labels were compared drawing step by drawing step and are identical.
- Every other court is unchanged, including the two Maintain diagrams below, the animated hardwood and the Philosophy illustration.
- Checked in three themes. Checkpoint: `pre-graphite-court`.

---

## 2026-12-16 — Foundations: editorial refinement of two lessons (approved 2026-12-16)

- Floor Spacing and Perception & Awareness now share one reading style: title, opening statement, section headings, teaching statements, explanations and captions each have one clear level.
- Floor Spacing: smaller title and headings, one column of reading for the six elements, and no black panel, ruled lists or figure numbers. About 1,000px shorter at desktop width.
- Perception & Awareness: terms and explanations in ruled rows, quieter captions, lesson names on one line. About 850px shorter.
- Links to lessons and the Lab are text links in rows. Discussion questions no longer carry numbers.
- Presentation only. Wording, diagrams, player positions, paths, links and the Foundations navigation are unchanged, and so are the other eight lessons and the contents page.
- Checked in three themes, at phone, laptop and large-monitor widths, with text contrast and both source checks.
- Checkpoint: `pre-foundations-editorial-refinement`.

---

## 2026-12-16 — Shared interface styling (approved 2026-12-16)

- The approved neutral and vermilion palette replaces the olive and gold interface colors on every screen, through the shared tokens. Colors were reassigned by role, not swapped.
- Primary buttons are solid black or paper; secondary buttons are outlined. Vermilion marks the current page, selected tabs and filters, and "Explore" links.
- Section titles, times and text links that were gold are ink; labels and badges are muted. The Coaching Details bar and the analytics bars and week table are neutral.
- Corners are 2px. Checkboxes, inputs, dropdowns, tabs and pills share one style. Remaining Oswald and Inter interface text is now Bebas Neue and Manrope.
- The header looks the same on every screen.
- Kept: courts, players, ball, paths, defenders, legend keys, the Lab's read and reaction colors, and gold for the lesson decision state. Error, success and printed-page colors are unchanged.
- Wording: the analytics note "Stronger gold is a larger share" now says "Stronger shade".
- Checked: Our Philosophy, Overview and the sidebar compared element by element in three themes, unchanged in view; court drawings match the previous version (lesson and Lab courts differ by 1–2px in size); text contrast at least 4.5:1 on the screens measured; phone widths; source and practice data checks.
- Checkpoint: `pre-shared-interface-styling`.

---

## 2026-12-16 — Our Philosophy: full recognition illustration (approved 2026-12-16)

- The court now shows the Baseline Penetration lesson's complete recognition state ("Primary defender beaten") instead of "Penetration contained": finish, drift, drift pass, slide up, 45 cut, circle to middle, dump-off and pitch-back, with 2 as the outlet. It also keeps the short unlabeled drive under the basket that the lesson draws.
- Positions, ball, paths, arrows and destination markers come from the lesson and its own path code. Text labels and the recognition oval are left out.
- Players, ball and paths use muted versions of the functional colors, for dark and for light.
- The left-to-right fade is kept; its faintest end is slightly stronger so 4's drift and slide up stay visible in the muted colors.
- Layout, headline, court size and position, copy and spacing unchanged. Checked in three themes, phone, tablet and desktop.
- Checkpoint: `pre-philosophy-illustration`.

---

## 2026-12-16 — Our Philosophy: targeted corrections (approved 2026-12-16)

- The court illustration is back to its earlier size, scale and position. The reduced headline is kept.
- Pathways: alongside the pitch-back and maintain dribble, it now shows the player movement authored inside those two options: 1 clears to the corner after the pitch-back, and 2 pushes up toward the slot when 1 keeps the dribble. The lesson holds 3, 4 and 5, so they have no path. Nothing comes from the other defensive situations.
- One left-to-right fade covers court lines, players, ball and paths together.
- The tagline and all paragraphs span the full content width beneath the hero, with slightly more open line spacing.
- On phones the court stays between the headline and the text, with the same fade, because the original placement would crop out the driver.
- Copy, headline size, closing statement and navigation unchanged. Checked in three themes, phone to 1920 wide.
- Checkpoint: `pre-philosophy-corrections`.

---

## 2026-12-16 — Our Philosophy and Overview: proportion and spacing (approved 2026-12-16)

- **Our Philosophy:** headline reduced by about a fifth; tagline and body in one reading column; divider removed; closing statement has a vertical vermilion rule at its left; spacing tightened. All copy unchanged.
- **Philosophy court:** now shows the Baseline Penetration lesson (OA-R001) at the "Penetration contained" decision point, with its two options, pitch-back to 2 and maintain dribble. Positions, ball and paths are read from the lesson and drawn by its own path code. Still image, no labels. It is decorative, so screen readers skip it.
- **Overview:** headline reduced by about a fifth; the introduction sits directly under it; the repeated "Learn. Create. Teach." heading is removed; the three rows use the full width, with heading, description and link on one center line and less height. Explore the Game Your Way keeps its design; only the space above it is smaller. All other copy unchanged.
- Product Design Standard 2.3 adds the proportion and space principles (§13.6).
- Checked: dark, light and hybrid; phone, tablet, 1440 and 1920 wide; every drawn position matches the lesson data; all Overview actions and Explore the Game work; no console errors.
- Checkpoint: `pre-philosophy-overview-refinement`.

---

## 2026-12-16 — Our Philosophy: editorial refinement (approved 2026-12-16)

- The opening page now uses the new identity in dark, light and hybrid; before, it was always olive and gold. The rounded panel around it is removed.
- Larger headline over the same court drawing; the tagline sits beside the essay as a standfirst; comfortable reading width; the closing statement is set large under a vermilion rule; the action is an underlined text link.
- All copy is unchanged, compared character for character with the previous version. One invisible wrapper keeps the tagline's second sentence together where it fits.
- Checked: three themes; desktop, tablet and phone; Explore the Game opens Overview; sidebar returns to the page; 21 views of other screens identical before and after; no console errors.
- Documentation: Product Design Standard 2.2 describes the identity as an established direction still being refined. Next-session priorities are in `PROJECT-STATUS.md`.
- Checkpoints: `pre-philosophy-refinement` (before), `checkpoint-visual-identity-2026-12-16` (after).

---

## 2026-12-16 — Sidebar navigation: editorial refinement (approved 2026-12-16)

- Order is now Our Philosophy, Overview, Foundations, Basketball IQ, Drill Library, Practice Planner, Play Studio; then a divider and a Development section holding the Instructional Lab.
- New outline icons drawn inline at one size (18px) and stroke (1.5). No icon library was added.
- The gold filled active state is replaced by a thin vermilion marker, vermilion text and heavier type. Inactive icons are muted; rounding and hover boxes are removed.
- The sidebar uses ink, editorial paper and vermilion on every screen, in all three themes. The header is unchanged.
- Labels are no longer truncated. The Lab tag is removed because its section now says it; the Foundations Dev tag is kept.
- The Teach heading is hidden while it has nothing under it. My Playbook, My Team and Coaching Resources keep their routes and stay hidden as before.
- Checked: every item opens its screen; expanded and collapsed; dark, light and hybrid; phone drawer; keyboard focus; tooltips; collapsed state kept after reload; no console errors.
- Checkpoint: `pre-sidebar-refinement`.

---

## 2026-12-16 — Visual identity prototype: Home and Floor Spacing (approved 2026-12-16)

- Design prototype on two screens only. Palette: ink #111111, graphite #222222, editorial paper #F5F3EE, stone #D8D6D0, vermilion #F26849 on dark and #C53D25 on light. Bebas Neue, Manrope and selective JetBrains Mono are kept.
- **Home:** full-width headline over a thin half-court plan, Learn / Create / Teach as a ruled contents list, and two large exploration panels. The small icons and 01–03 labels are hidden; all text, links and behavior are kept.
- **Floor Spacing:** larger type hierarchy, ruled two-column reference lists, numbered figures (Fig. 1–6), elements set side by side, one accented coaching question and one inverted question panel. All text and diagrams are kept.
- The header and navigation take the new colors only while these two screens are open. Styles sit in one block, "VISUAL IDENTITY"; three wrapper elements and a decorative court drawing were added to the markup.
- Court, player, defender, movement and highlight colors are unchanged.
- Checked: the other product areas and a sample of Foundations pages compute to identical styles and sizes before and after, in all three themes; links on both screens work; text contrast is at least 4.5:1; phone, tablet and desktop; no console errors.
- On approval the direction was recorded as Product Design Standard 2.0 (§13). No other screen was changed. Roles: Home, independent basketball publication; Foundations, illustrated instructional publication; Basketball IQ, film room; Drill Library, curated resource collection; Practice Planner, coaching workspace needing its own design exploration; Practice Analytics, developmental review; Play Studio, drawing and creation workspace.
- Checkpoint: `pre-visual-identity`.

---

## 2026-12-16 — Foundations: decorative numerals removed (approved 2026-12-16)

- The small 01, 02, 03 labels above nonsequential concepts are gone from seven lessons: Advantage Framework, Floor Spacing, Gap Creation, Push/Pull, Purposeful Movement, Timing and Defensive Recognition. A short gold rule takes their place.
- Kept: chapter and lesson numbers, the lesson references in Ball Reversal's concept map, figure letters and discussion question numbers.
- Copy, diagrams and layout are unchanged. Design Standard 1.10 (§12.3) and the Curriculum Standard (§1) apply the rule to future content.
- Checkpoint: `pre-visual-numbering`.

---

## 2026-12-16 — Foundations: Perception & Awareness (approved 2026-12-16)

- New lesson directly after the Advantage Framework, in the existing Explain & Compare presentation: perspectives on awareness, looking versus seeing, offensive awareness (with and without the ball), defensive awareness (on and away from the ball), continuous awareness, and links to eight related Foundations.
- Three comparisons (approved with the lesson) drawn with the existing scene component. The player positions within the offensive pair and within the defensive pair are identical; only the information marks differ. Marks are rings on the information, never sight lines.
- Headings no longer count conceptual collections: Offensive Objectives, Types of Offensive Advantages, Elements of Effective Spacing, Core Responses, Dimensions of Defensive Recognition. The content under them is unchanged.
- Later lessons show one number higher (Floor Spacing is 03, Ball Reversal is 10). The number is now read from the contents table. Lesson ids, links and keys are unchanged; new key `foundation:perception-awareness`.
- Closing and link text in Ball Reversal no longer says "nine Foundations"; its concept map includes the new lesson.
- Curriculum Standard 1.5: "Structure without limitations" and §2.9.
- Checked: all ten lessons open, every Foundations link and number, lesson and Lab links, dark, light and hybrid themes, desktop, tablet and phone, no console errors, both source checks.
- Checkpoint: `pre-perception-awareness`.

---

## 2026-12-16 — Strategic roadmap update (documentation only)

- `PRODUCT-BACKLOG.md` now opens with the approved positioning, five pillars, governing product principles, six-phase roadmap and development priorities. It is the only copy of the roadmap; the other documents point to it.
- The six-step order of 2026-12-14 is replaced. Analytics moves to Phase 1, curriculum to Phase 2, hosting and accounts to Phase 5, and Play Studio expansion to Phase 6.
- Added to the backlog: defensive understanding curriculum, team basketball and a curated Play Library. No backlog item was deleted.
- Corrected statements the new direction or finished work had made out of date: "three product pillars", and notes that the Drill Library and Practice Planner were not built.
- No application changes. Checkpoint: `pre-roadmap-update`.

---

## 2026-12-16 — Practice Analytics (approved 2026-12-16)

- New Analytics tab in the Practice Planner: practices, minutes and average length; time by primary category; minutes by week and category; concepts reinforced (secondary tags); drills used.
- Filters: completed or planned practices, planned or actual minutes, and dates (presets or custom). Completed practices show how much actual time was recorded.
- Totals, categories, weeks, concepts and drills open the practices behind them; choosing one opens it in the planner, with a way back.
- Opens on completed practices, or on planned ones when none are completed. The two are never added together. Templates and unsaved edits are not counted.
- Minutes follow the primary category only. A blank actual is missing, not zero. An activity recorded as 0 was skipped, so its concepts and drills are not counted.
- No new data entry, storage or saved fields. Saved practices are only read.
- Validated: hand-worked totals for the sample practice and edge cases, and 120 random practices against a separate recount in every filter (`tools/practice-data-check.js`). Checked in the Browser pane on desktop and phone, dark and light, including completing, reopening, templates and drafts. Checkpoint: `pre-practice-analytics`.

---

## 2026-12-16 — Instructional experience and editorial design standard (documentation only)

- `PRODUCT-DESIGN-STANDARD.md` 1.9: design identity (§1) and a new §12 covering the flagship benchmarks, the three-layer instructional experience, instructional copy and continuous refinement.
- Records how the three layers relate to the four approved headings in Help Defender Reads, which are unchanged.
- The roadmap's development priorities point to §12. Curriculum remains the primary priority.
- No application changes. No existing design rule was removed.

---

## 2026-12-15 — Print experience: Practice Plan, Teaching Plan, Drill Sheet (approved 2026-12-15)

- Print on a practice now opens a format choice. Practice Plan is the one-page schedule, with options for coaching notes, drill descriptions and player groups. Teaching Plan adds a details section for the activities and parts the coach selects; nothing is expanded by default.
- Print on a drill's details makes a Drill Sheet for curated and coach drills. Empty sections are omitted.
- Diagrams are frames of demonstrations already in the app, with their authored captions, redrawn on white with thin court lines. Available for Denial & Backdoor Reads, Defensive Denial, Backdoor Cut (the same demonstration), Screen Down, Thru and Away, and as an opening frame for Basketball IQ lessons that have a scene. Geometry is unchanged.
- Shared header, page numbers, one gold accent, no fills. Headings stay with their content across pages.
- Validated as PDFs from Chrome: the sample practice in both formats, the Denial & Backdoor Reads sheet, a coach drill with little detail, and a five-page Teaching Plan with everything selected. Printing an unsaved draft does not save it. The on-screen demonstration keeps its colors.
- Limits: Foundations lessons and Help Defender Reads in the Lab print by title only. Page numbers depend on the browser. Not checked in Safari or on paper. Checkpoint: `pre-print-formats`.

---

## 2026-12-15 — Practice Planner: drag-and-drop reordering (approved 2026-12-15)

- While editing a practice, activities and the drills inside an activity have a drag handle. A gold line shows where the item will land. The page scrolls near its edges, and Escape cancels.
- The whole activity moves, with its drills, minutes, notes and resources; start and end times recalculate. Moving a drill keeps its instructions and links and does not change the minutes. Drills cannot leave their activity.
- The drill list in the activity form has the same handles. Up and down buttons stay, less prominent.
- Opened sections stay open after a reorder, including with the up and down buttons.
- Validated in a test copy: mouse drag, simulated touch at phone width, times, Escape, dragging past the list, save and reopen. Not tried on a physical phone. Checkpoint: `pre-planner-drag`.

---

## 2026-12-15 — Sample practice built in (requested and approved by the coach)

- "Sample Practice: Denial & Backdoor Reads" (90 minutes, ten activities) is added the first time the Practice Planner opens in a browser. It can be edited or deleted; a deleted one does not return. Other practices are not changed.
- The planner now adds the original Rosterly drills itself, so its drill picker is complete even if the Drill Library was never opened.
- Printed text and row spacing are slightly tighter, so this practice fits one page instead of two.
- Checked by opening `index.html` directly in a new browser profile, and with new data checks.

---

## 2026-12-15 — Practice Planner (approved 2026-12-15)

- New Practice Planner page adapted from Rosterly: an accordion of practices, edit in place, an activity form, a multi-drill picker, duplicate, delete and print. Title, date, start time, emphasis, next game, notes and player groups are kept. Rosterly's sample plans, names and school are not imported.
- Start times, end time and total are calculated from each activity's minutes. An activity can have a fixed start; overlaps are flagged.
- Edits stay in a draft until Save. Cancel undoes everything. The draft survives lessons, other pages and a reload in the same tab (`sessionStorage`, key `aotg-practice-draft`).
- Drills: choose several from the planner, or use Add to practice in the Drill Library (selection or drill details) with a new or existing practice and activity. Instructions typed in a practice never change the library drill.
- Teaching resources: each activity lists its drills' lessons and links once, plus any attached to it. A Back to practice button returns to the same place.
- Mark completed keeps optional actual minutes and a reflection in History. Templates and one backup file for drills and practices.
- Print: black on white, no fills, schedule table. A sample with eight activities fits one Letter page.
- Data: activities can hold external links (`links`), and a copied drill remembers its curated original (`from`). Both are optional additions; format version unchanged.
- Validated in separate test copies: create, several drills in an activity, retiming, five lesson round trips, reload, save, reopen, duplicate, template, complete, backup and restore, print to PDF, phone width, dark and light themes. Data checks extended and passing.
- Limits: printed output was checked in Chrome only. Expanded teaching plans, drill sheets and analytics are not built. Checkpoint: `pre-practice-planner`.

---

## 2026-12-15 — First curated drill: Denial & Backdoor Reads (approved 2026-12-15)

- Added to Offense, Reads & Decisions, with its purpose, coaching points, four progressions, five secondary tags and five linked lessons.
- Playable demonstration inside the drill details: 1's dribble, 2's setup cut and sharp plant, X2's denial and late pursuit, a straight lead pass, the catch in stride and a layup. Coach-authored geometry.
- X2's path, the timing and the path from the catch to the rim were not specified; they were drafted for coach review and approved.
- Drills can now record an environment. Players, equipment and environment are editable.
- The engine, Defensive Denial and the other Lab demonstrations are unchanged (positions and ball compared before and after). Checkpoint: `pre-denial-backdoor-drill`.

---

## 2026-12-15 — Drill Library: original Rosterly drills (pending review)

- The 64 original drills (25 groups, 4 animation links) are added to My Drills the first time the Drill Library opens. Names, descriptions, groups, links and order match `comms.html` exactly.
- Finish Work became Finishing. Rebounding & Passing is split by its own groups: three to Passing, one to Rebounding. The other categories match.
- Runs once per browser. Existing drills are never changed, and one already entered with the same category, group and name is not doubled.
- New opening description; browser storage and backup guidance moved beside the Backup button. Checkpoint: `pre-rosterly-drills`.

---

## 2026-12-15 — Drill Library (pending review)

- New Drill Library page, adapted from Rosterly: categories and groups, compact rows, add, edit and delete, several-drill selection with Move.
- Added search, category and tag filters, drill details, optional teaching fields, links to existing Foundations, Basketball IQ and Lab lessons, external links, and backup export and import.
- A drill needs only a name. Curated and coach drills share the library; a source filter appears when both exist. No curated drills are included.
- Ten approved starting categories; Full Court is a secondary tag.
- Practice Planner and analytics not built. Checkpoint: `pre-drill-library`.

---

## 2026-12-15 — Practice data foundation (pending review; no screens)

- Structure, storage and backup for the upcoming Drill Library and Practice Planner, based on Rosterly's drills, plans and slots. Saved under its own key, `aotg-practice`, created only on first save. Existing saved data is not read or changed.
- One primary category per activity receives its minutes; optional secondary tags never add time. Planned and optional actual minutes are separate. Completed practices keep their content.
- Permanent names for the seven Lab demonstrations and nine Foundations lessons, so drills can link to them. Lab lesson titles now come from that list; nothing on screen changed.
- Starting categories are Rosterly's six plus Warm-Up and Full Court, for coach review. No curated drills yet.
- New check: `node tools/practice-data-check.js`. Checkpoint: `pre-practice-data`.

---

## 2026-12-15 — Away: 3 attacks the opposite lane line (pending review)

- 3's dribble now continues to the opposite lane line [6, 15.2], the same finish and pace as Thru (3.6 to 6.5 s). 5's roll leaves slightly later, 4.75 s, so 3 is clear first. 3 and 5 finish about 11 ft apart; 3 and 2 about 14 ft. The demonstration is now 6.95 s.
- 1, 2, 4 and all of Thru are unchanged. Checkpoint: `pre-away-extend`.

---

## 2026-12-15 — Thru and Away: 3 clears the screener; Away: 5 rolls (pending review)

- Coach-directed: 3 goes slightly wider around 5 at the screen in both. Closest pass is now 3.3 ft center to center (was 2.0 in Thru, 1.5 in Away), so the markers no longer overlap. Only the part of the route beside the screen moved; start, finish and timing are the same.
- Away: 5 rolls toward the basket once 3 clears, to the same spot as Thru (leaves 4.6 s, arrives 6.6 s). 3's finish in Away is unchanged. The demonstration is now 6.8 s.
- Checkpoint: `pre-screen-clearance`.

---

## 2026-12-15 — Away: immediate corner fill (pending review)

- 1 no longer holds: 1 leaves right after the pass, at the same time as 5 (0.3 s), and reaches the opposite corner at 3.2 s on the same authored interior path. Text updated to match. 5, 3, 4 and 2 are unchanged; the demonstration is now 6.1 s.
- Still for coach review: 3's dribble passes 1.5 ft from 5's center at the screen, so the two markers overlap (2.0 ft in Thru). Recorded routes left as supplied.
- Checkpoint: `pre-away-immediate-cut`.

---

## 2026-12-15 — Thru: ball screen continuation (pending review)

- 3's dribble continues past the recorded end [-0.4, 19.1] to the opposite lane line [6, 15.2]. 5 keeps the approved screen, then rolls toward the basket once 3 has cleared it (leaves 5.15 s, ends [-3, 8.4]). Both added routes are authored here. 3 and 5 finish about 11 ft apart. No pass or shot is shown.
- 2's push is unchanged. 1's cut and 4's lift are unchanged.
- Commentary updated: handler and roller separation, then 2's read.
- The recorded dribble is kept on its own (`ACT_DRIBBLE`), so Away still uses it as supplied. Checkpoint: `pre-thru-roll`.

---

## 2026-12-15 — Thru: weak-side spacing (pending review)

- As 3 comes off the ball screen toward the middle, 2 pushes along the perimeter toward the opposite corner (4.75 to 6.5 s). The path is authored here, outside the arc, ending at the mirror of 4's corner spot.
- "Read the Developing Space" commentary added; the push is presented as one read, not a requirement. Every other Thru movement and Away are unchanged. Checkpoint: `pre-thru-weakside`.

---

## 2026-12-15 — Thru and Away: movement smoothing (pending review)

- The hand-drawn routes are smoothed when the demonstration is built, removing freehand jitter. Start and end positions, screen locations and the -65 degree bar are exact; routes stay within about half a foot of the drawing. The recorded coordinates are kept as supplied.
- Speed now builds and eases smoothly, with fewer timing points. **Thru, in seconds:** 1 and 5 leave 0.3; 5 crosses just behind 1 about 1.6 to 2.1 (closest 3.6 ft); 5 is set 3.9; 3 goes 4.25; 4 lifts 4.7; 1 reaches the corner 6.0. **Away:** 5 is set 3.25; 3 goes 3.6; 4 lifts 4.1; 1 leaves 4.65 and arrives 7.5. These replace the times in the two entries below.
- Applies to Thru and Away only. Checkpoint: `pre-smoothing`.

---

## 2026-12-15 — Instructional Lab: Away, offensive demonstration (pending review)

- New Lab lesson 07, "Away", on the Thru setup, from the coach's Away.json. 3's dribble and 4's lift are the same recorded paths as Thru and are shared, not copied. Screen at [-13.7, 21.7], bar at -65 degrees. Offense only.
- **Timing (authored here, for coach review), in seconds:** 5 leaves 0.3 and is set 3.1; 3 goes 3.45; 4 lifts 3.95; 1 leaves 4.5 and reaches the corner 7.2.
- **For coach review:** the shared dribble passes 1.65 ft from 5's center here (2.0 ft in Thru) and crosses the lower end of the screen. Geometry left as supplied.
- Checkpoint: `pre-away`.

---

## 2026-12-15 — Instructional Lab: Thru, offensive demonstration (pending review)

- New Lab lesson 06, "Thru", opened from All Lessons, with the same Play and Restart controls as Backdoor Cut and Screen Down. Offense only; defensive reactions, reads and continuations are not authored.
- **Geometry:** every coordinate comes from the coach's Thru.json unchanged. 1's two recorded segments are one path, without the repeated starting point. 5's back direction [0.906, 0.423], bar at -65 degrees.
- **Timing (authored here, for coach review), in seconds:** pass released 0.2; 1 and 5 leave 0.3; 5 crosses closely behind 1 about 1.7; 5 is set 3.6; 3 goes 3.95; 4 lifts 4.35; 1 reaches the corner 5.5; end 6.35. Movements overlap and are continuous.
- The action is stored once (`THRU`, `thruBuild`), separate from the lesson page, so Offensive Continuity can play the same one later. Permanent home: Basketball IQ > Offense > Actions > Thru.
- Shared drawing and timing code unchanged; existing lessons unchanged. Checkpoint: `pre-thru`.

---

## 2026-12-15 — Help Defender Reads: Screen Down path and location (pending review)

- **Approach:** 3 goes straight from the wing to X4, inside the arc. The perimeter path is gone.
- **Location:** set from X4's position in each read: 3.05 ft away (2.9 ft is body contact), on X4's high side, across X4's route to chase 4. Before, it was 5.4 ft from X4 in the shared version and 3.4 ft in the middle drive. The potential path and marker use the same spot. Angle unchanged.
- **Adjusted only to fit the new spot:** X4 is held at the screen instead of passing through 3, and goes around it when pursuing; X3's spot while the screen is set; 3's exit route to the same corner spot. Outcomes, passes, timing and 4's cut unchanged.
- Body spacing checked through every playable reaction: 3 and X4 never overlap.
- **For the next pass:** 4's cut was authored for the old spot and now passes about 5 to 6 ft from 3 (body contact is 3.2 ft), so 4 does not yet come off the screen tightly.
- The Screen Down lesson and one Foundations illustration share the middle-drive screen and follow it. The production lesson is unchanged. Checkpoint: `pre-hdr-sd-path`.

---

## 2026-12-15 — Help Defender Reads: Screen Down angle corrected in every X3 position (pending review)

- **Why the previous update looked unchanged:** 3's down screen for 4 has two authored sources. Only the one for "Sinking into help: middle drive" was rotated. Every other X3 position, including Balanced position (where Middle Penetration lands), uses the lesson's shared screen, which has no orientation of its own and took its angle from 3's approach.
- Both sources now use the approved back vector [0.574, 0.819] in the Lab. Measured on the rendered court: -35.0 degrees for the marker, the screen during playback and the set screen in all five positions, and for the marker in the dribble toward 3. Before: +12.1 (middle drive) and +10.5 (the others), a rotation of 47.1 and 45.5 degrees.
- Applied to Lab copies only; the production lesson and its data are unchanged. Locations, paths, reactions and the pause unchanged. Checkpoint: `pre-hdr-sd-angle-2`.

---

## 2026-12-15 — Help Defender Reads: Screen Down angle (pending review)

- The authored Screen Down (Sinking into help: middle drive) uses the coach-approved orientation: back vector [0.574, 0.819], bar at -35 degrees. 3's back points diagonally toward X3, about 13 degrees off X3 when the screen is set.
- The potential marker and the set screen share that one value. The bar now stays drawn while 3 holds the screen; before, it faded out as 3 arrived.
- The screen's commentary described the old orientation ("chest to X4, back to the wing"), so that clause now describes the new one.
- The same authored screen appears in the Screen Down lesson and a Foundations illustration, so both show the new angle. Screens from Overplay / denial and Balanced position are separate and unchanged.
- Location, path, cutter, reactions, timing and pause unchanged. Checkpoint: `pre-hdr-sd-angle`.

---

## 2026-12-15 — Instructional Lab: compact lesson navigation (pending review)

- The horizontal lesson navigation is replaced by one "All Lessons" selector on the title line, in all five Lab lessons. The Lab has no lesson selection view, so there is no page for a "← All Lessons" link to return to yet; it becomes that link, to the Basketball IQ Library, at integration.
- The reclaimed height goes to the court. Checkpoint: `pre-hdr-lesson-nav`.

---

## 2026-12-15 — Help Defender Reads: Screen Down reaction progression (pending review)

- **Placement:** for Screen Down only, "How does the defense react?" and its pills sit directly under the offensive options, above the commentary.
- **Progression:** choosing Screen Down plays the authored screen and pauses when it is set; the reactions then appear, and each one plays on from that point. Choosing another reaction, or deselecting one, goes back to the set screen. Reset still returns to the read; Restart to the initial alignment.
- **Conflict for coach review:** from "Sinking into help: middle drive", "X4 caught or trails" has X3 in a different place while the screen is set (recovering toward 3, not helping on the drive). It plays in full from the read, with a note, rather than moving X3.
- **No pause where no screen is authored:** Sinking into help: perimeter dribble, Lost visual awareness, and the dribble toward 3. Reactions there still play from Overplay / denial.
- **Explanation only** (no authored animation) from Overplay / denial and Balanced position: "Both defenders commit to 4" and "Defenders switch". The set screen stays on the court.
- Authored movement and timing unchanged. Checkpoint: `pre-hdr-sd-pause`.

---

## 2026-12-15 — Help Defender Reads: instructional hierarchy and UI (approved 2026-12-15)

- **Four numbered parts** with one heading style: 1 Initiating Action and 2 Read the Defender above the court; 3 Explore the Offensive Options and 4 Explore the Selected Action beside it. Nothing is gated or collapsible; "When & how" is now always open.
- **Choices stay visible:** the read, teaching question and options remain after an option is selected.
- **Highlights show what is on the court** in both groups, including demonstrations that come from another position (the selected read keeps a dashed outline). A label names the two situations without their own button: the dribble away from 3, and X3 during the dribble toward 3. Middle Penetration now selects the X3 position it shows.
- **Header:** quiet text navigation with a divider, shared by all Lab lessons. Both pill groups sit on one line on desktop, so the court is slightly larger.
- **Control row under the court:** Restart, Reset to read, Replay and a short status. Continue and continuation choices stay with the commentary.
- Basketball data unchanged. Checkpoint: `pre-hdr-hierarchy`.

---

## 2026-12-15 — Help Defender Reads: perimeter dribble refinement and Dribble Handoff (pending review)

- 1 stops about 2 ft sooner on the dribble toward 3 (about 18 ft from 3). X1's position follows.
- Lift is no longer offered in this read. It is unchanged in every other read.
- **Dribble Handoff** added as an option for this read only, with paths for both 3 and 1 and one demonstration of the exchange. It mirrors the approved DHO (`pg-02`) and stops as 3 turns the corner. No defensive reactions to the handoff are authored.
- Commentary explains why a handoff can work here and how X3's position affects it. Checkpoint: `pre-hdr-handoff`.

---

## 2026-12-15 — Help Defender Reads: perimeter dribble toward 3 (pending review)

- **Perimeter Dribble** now plays a new Lab sequence (`LAB_TOWARD`, 2.2 s): 1 dribbles across the top to the left slot, about 16 ft from 3. X1 slides to stay in front, X3 leaves help and steps up toward the passing lane, 2 fills behind the dribble, X2 sinks and X5 shifts toward the rim.
- The read has its own commentary, option notes and potential paths. Lift is short here because the shared Lift would finish on 1's new spot. The 45 Cut was removed here too at the coach's request, so every read shows four options.
- The dribble-away sequence is unchanged. It still belongs to "Sinking into help: perimeter dribble", which opens directly at its read; no button plays its lead-in.
- **Open:** no continuations are authored from this alignment. Reactions play existing demonstrations from other alignments, labelled on the court. Checkpoint: `pre-hdr-dribble-toward`.

---

## 2026-12-15 — Help Defender Reads: 45 Cut removed (pending review)

- The 45 Cut option and its potential path no longer appear in the Lab lesson, in any X3 position. Four options remain: Lift, Screen Down, Backdoor Cut, Maintain Spacing.
- "Lost visual awareness" keeps its other three recommendations. The authored 45 Cut sequence stays in the data, and other lessons are unchanged. Checkpoint: `pre-hdr-remove-45`.

---

## 2026-12-15 — Help Defender Reads: separate Backdoor and 45 Cut paths (pending review)

- The authored cuts share one line for their second half, so the two potential paths overlapped at the read. The 45 Cut is now drawn as the straight, sharp cut of its demonstration, about 1 ft to the baseline side while both are shown. Selected alone, it is drawn exactly on its authored line.
- Display only. Animations, options and recommendations are unchanged. Checkpoint: `pre-hdr-paths`.

---

## 2026-12-15 — Help Defender Reads: initiating actions and five options (pending review)

- **Initiating actions.** Middle Penetration and Perimeter Dribble play from the initial alignment and stop at the read. They reuse each X3 position's authored lead-in; no new movement was authored.
- **Opens at the initial alignment, paused.** Choosing an X3 position still goes straight to its read. Links from other pages still open at their read.
- **Recognition point.** Shows the teaching question and all five options (Lift, Screen Down, Backdoor Cut, 45 Cut, Maintain Spacing) with authored pathways. Once an X3 position is selected, the existing recommendations are marked "Consider here" and the other pathways are drawn lighter.
- **Options outside the recommendations** show the lesson's own note for that position where one exists, otherwise a short generic line. Any demonstration from another position is labelled, including when it follows a different initiating action.
- **Restart** returns to the initial alignment. **Reset** still returns to the selected read.
- **Conflicts for review:** the approved perimeter dribble goes toward the right wing, away from 3, not toward 3's side. "Sinking into help: middle drive" pauses before 1 is contained. Both were left as approved.
- Checkpoint: `pre-hdr-extension`.

---

## 2026-12-15 — Basketball IQ library: final presentation refinements (pending review)

- The six visible cards use short "what the coach will learn" descriptions (`LIB_DESC`). Lesson and play records keep their own text, which search still covers.
- Every card link reads "Explore". Format labels unchanged.
- Thumbnails are 12% shorter (400×208, was 400×236), redrawn at the new size: same framing, no stretching or cropping.
- Desktop cards share one height, with footers aligned.
- `check_source.py` reports `const THUMB` as changed: that is this thumbnail size. The baseline was not updated.

---

## 2026-12-15 — Basketball IQ library: editorial refinement (pending review)

- Page title is Basketball IQ, with Offense as the current curriculum area. Category filters still appear only when a category has approved content (today: Activation and Reads); Actions, Principles and Continuity stay in the catalog.
- Status filter removed. The Overview's "Interactive lessons" link still opens the library narrowed to interactive lessons, now with a "Show all" control.
- Cards show category, title, description, format and one gold text link. Format comes from the record (`itemFormat`): Interactive Lesson, Demonstration or Concept. Status chips, animation badges and lesson counts removed.
- Thumbnails draw through `fdnCourt` (the Foundations charcoal hardwood). Scene data, positions and paths unchanged.
- Three columns at desktop widths. Publication rule (`coachVisible`), search fields and card destinations unchanged.

---

## 2026-12-15 — Foundations: editorial presentation standardized (pending review)

- The Floor Spacing and Offensive Advantage Framework presentation is now the shared `.fR` style on all nine lessons. Section order, layouts and lesson copy are kept.
- Section padding around dividers is 60px (was 64 in lesson 01, 76 in lesson 02). Embedded teaching statements are bold and slightly larger.
- Opening statements in lessons 02–09 use `.fOpen` (Bebas Neue). Question grids in Push/Pull and Purposeful Movement use `.fAsk`, the gold coaching-question style.
- Headings display in title case through `fdnTitles`; the lesson data keeps its original wording.
- Development labels, "Later:" notes, frame-source notes and provisional tags use `.fInt`: kept in the markup, hidden from readers, including on the landing page.
- The quieter hardwood texture approved in Floor Spacing (65%) is the default for every Foundations court. Geometry, positions, paths and labels unchanged.

---

## 2026-12-15 — Floor Spacing: second editorial reference (pending review)

- Typography: Bebas Neue for the title, opening statement, section headings and primary coaching question; bold Manrope title case for illustration headings and subheadings; semibold Manrope for coaching statements. Body line height 1.6 → 1.7.
- More space around the section dividers and the Six Elements; narrower element title column; all six coaching questions share one gold style.
- Hardwood texture at 65% strength in this lesson only (`fdnCourt(..., .65)`). Surface, markings, players and geometry unchanged.
- Development labels and internal notes carry the class `fInt`: kept in the markup, hidden in this lesson. Covers the coach-review labels, the three "Later:" curriculum notes and the Middle Penetration source note.
- Lesson 01's shared question/cue rows are now scoped to lesson 01, with no visual change there.

---

## 2026-12-15 — Foundations: editorial court on every illustration

- All 39 court illustrations in lessons 02–09 use the charcoal hardwood court (lesson 01 has none).
- Arrows, labels, dashed outlines and defender rings use lighter tones of their existing meaning so they read on the dark surface: offense paths cream, potential movement light blue, defender notes light brick, open space #DAA520. The blue focus player is unchanged.
- Colours are swapped only while a Foundations court is drawn (`fdnCourt`, settings in `FDN_COURT`). The Lab, Basketball IQ lessons and Play Studio keep the standard court. Geometry, positions, paths and copy are unchanged.

---

## 2026-12-15 — Floor Spacing: editorial court reference

- Similar depth and Varied depth now share the editorial court palette: near-black stained hardwood (#141510) with faint vertical planks and grain, and thinner muted-gold markings (#B99A50). This replaces the Clean Wood / Brand Accent comparison below.
- The court looks the same in the light and dark page themes. Player, defender and ball colours already matched the palette.
- Improved spacing now uses the same court, with its open driving area outlined in #DAA520.
- Refined: the surface is now warm charcoal-stained hardwood (#2D2B24, was #141510), with lighter plank and seam shading and slightly more visible grain.
- Geometry, positions, marker sizes, copy and layout are unchanged, and so is every other court. Settings are in `FDN_COURT`.

---

## 2026-12-15 — Floor Spacing: temporary court styling comparison

- Similar depth uses Option A, Clean Wood (warm hardwood, subtle grain, white lines). Varied depth uses Option D, Brand Accent (#1c1e15 surface, #DAA520 lines).
- Only the surface and line colours differ. Geometry, positions, markers, ball and illustration size are unchanged, and so is every other court.
- Temporary, pending coach review. To end it, remove the `FDN_COURT_TEST` block, its use in `fdn2Draw` and the `canvas[data-scene="varied"]` style.

---

## 2026-12-15 — Foundations: lesson sidebar and reference presentation (lesson 01)

- All nine lessons: the horizontal lesson picker is replaced by a collapsible left-side table of contents using the five chapters (`FDN_TOC`). It marks the active lesson, scrolls independently and gives its width back to the lesson when hidden. Below 1100 px it sits above the lesson, closed by default. The open or closed state is not stored.
- The Offensive Advantage Framework only (`.fR` styles): Bebas Neue for the lesson title and section headings; Manrope for teaching statements, subsection headings, labels, cues and body. Sections have equal spacing and a thin divider.
- See It in Action: Create, Recognize and Capitalize are grouped under "In the Demonstration" with the Lab button; Maintain and Recreate under "Teaching Considerations", marked "Not animated".
- Teach & Reinforce: each coaching cue shares a row with its numbered discussion question, top-aligned, with equal gaps between rows. On narrow screens the two lists stack.
- Instructional copy, diagrams and animations are unchanged. The other eight lesson bodies await review of this reference.

---

## 2026-12-15 — Foundations: editorial landing page

- Foundations now opens on a landing page: a table of contents grouping the nine lessons into five chapters. Previously it opened on lesson 01 or the last lesson viewed. Every lesson opens directly.
- The lesson picker stays inside each lesson and gains an "All Foundations" link. Links into a specific lesson still open that lesson.
- Removed the repeated "Foundations 0N" labels, with their section letters, from lesson and section headers. Cross-references to other lessons keep their numbers.
- Lesson copy, lesson structure, diagrams and animations are unchanged.

---

## 2026-12-14 — Overview: final presentation refinements

- The Learn card's button now reads "Explore the Game" and scrolls to the "Explore the Game Your Way" section, then focuses its heading. It no longer opens Basketball IQ.
- The two exploration paths have no card background or border. Each has a thin gold accent on its left, a gold label and a gold text link with an arrow. Both paths are styled the same. The two columns stack on narrow screens as before.
- The copy, destinations, headline, introduction and the Learn, Create and Teach cards are unchanged.

---

## 2026-12-14 — Overview: editorial refinement

- Opening: "See the game differently." and a new lede, followed by "Learn. Create. Teach."
- Learn, Create and Teach cards: new supporting copy. The card design, icons, buttons and destinations are unchanged.
- New "Explore the Game Your Way" section with two open paths: Guided exploration (Explore Foundations) and Independent exploration (Browse Basketball IQ). There is no sequence, progress tracking or locked content.
- Removed from the Overview only: the Featured Basketball IQ lessons and the "Explore the offense" category shortcuts. Their content and the library filters are unchanged.
- The connected coaching workflow section is deferred until the Drill Library and Practice Planner are functional.

---

## 2026-12-14 — Individual Action Demonstrations (prototype): Lab 04 Backdoor Cut, Lab 05 Screen Down

- Two compact Explain & Demonstrate pages in the Lab picker. Each page has a purpose, one animated demonstration (starts paused; Play/Pause, Restart, Play again), when the action is effective, coaching points and related-instruction links.
- 04 Backdoor Cut plays the Defensive Denial demonstration (`X3_PLAY`) exactly as authored. It links to Defensive Denial and to Help Defender Reads (Overplay / denial, Backdoor).
- 05 Screen Down plays the authored Help Defender Reads "X4 caught or trails" sequence (`LAB_DEMOS.sdTrail` with its read lead-in), assembled the same way the Lab assembles it. Playback starts at the screen and the lead-in is skipped. It links to Help Defender Reads (Sinking into help, Screen Down) for the other defensive reactions.
- Experiment 03's playback loop is now shared across the three editorial pages (`XD`/`xdDef`/`xdRun`). It behaves the same as before, and no authored sequence changed.
- Not connected to drills or practice plans yet.

---

## 2026-12-14 — Defensive Denial: V-cut setup refinement

- 2 starts lower on the right wing, at (19.2, 13.6).
- 2's two steps toward 1 now start with 1's dribble, in the same phase. X2 moves alongside, slightly higher toward the ball, about 3.6 ft centre to centre.
- 2 then plants and cuts backdoor in one straight, sharp phase, with 1's pass thrown during it. Splitting the cut into phases had made 2 slow down mid-cut, because each phase eases in and out.
- The separate step and denial-hold phases are removed. Total 3.6 s.
- Other players' positions and movements, the commentary and the page are unchanged; the step descriptions are merged to match the new phases.

---

## 2026-12-14 — Defensive Denial: X2 fine-tuning

- X2 only: X2 now moves with 2's step to the ball and establishes the denial slightly higher toward 1, staying at least 3.1 ft (centre to centre) from 2, so the markers never overlap.
- X2 holds the denial through the next step, then recovers toward the cut more directly.
- No other movement, timing or content changed.

---

## 2026-12-14 — Defensive Denial: corrected dribble-at backdoor

Checkpoint tag: `pre-denial-dribble-at`.

- `X3_PLAY` replaced with the 1–2 dribble-at backdoor (six phases), with `focus` set to 2.
- Observation commentary and court description updated. Only this independent demonstration changed.

---

## 2026-12-14 — Defensive Denial: targeted revision

Checkpoint tag: `pre-denial-revision`.

- Removed both comparison courts, `x3Frame` and `x3Ch`.
- Added `X3_PLAY`, a separate six-phase backdoor demonstration compiled with `compile()` and played by the existing Experiment 03 loop.
- Observation points rewritten; sections relettered. No other lesson, Foundation or Lab experiment touched.

---

## 2026-12-14 — Defensive Denial: Lab Experiment 03 (Explain & Demonstrate)

Checkpoint tag before the work: `pre-defensive-denial`.

- Lab picker gains "03 Defensive Denial". The editorial article is `#labMain3`, with scoped `.x3Doc` styles mirroring the Foundations values.
- Logic: `x3Render`, `x3Frame`, `x3Run` and `x3Explore`.
- `labPickX` handles a third experiment, and re-entering the Lab restores the last experiment viewed.
- Courts and the demonstration compile the authored Help Defender Reads backdoor outcomes in place.
- Docs: PRODUCT-BACKLOG and PRODUCT-ARCHITECTURE record the three instructional formats and the future Drill Library / Practice Planner connection.

---

## 2026-12-14 — Foundations 07–09

Checkpoint tag before the work: `pre-foundations-07-09`.

- New lessons: 07 Defensive Recognition, 08 Passing Angles & Windows, 09 Swinging the Floor & Ball Reversal.
- Content is in `FDN_07`, `FDN_08` and `FDN_09`, rendered by one shared renderer (`fdnXRender`).
- Courts are drawn by `fdnFrame`: unchanged frames of the Middle Penetration and Baseline Penetration lessons (at the read or at the end of an authored option) and of the Help Defender Reads Lab read.
- `fdnPick` extended. Earlier lessons are unchanged.

---

## 2026-12-14 — Foundations 06: Timing

Checkpoint tag before the work: `pre-foundation-06`.

- New lesson picker entry "06 Timing".
- Content in `FDN_06`; renderer in `fdn6Render`/`fdn6Draw`. `fdnPick` extended.
- Two provisional scenes added to `FDN4_SCENES` as new keys only (`t6early`, `t6late`); the existing Foundations 04 scenes are unchanged.
- Well-timed is a Middle Penetration (Contained) frame.
- Connected Learning buttons open Foundations 04 and 05, the Middle Penetration and Baseline Penetration lessons, and Screen Down in Lab Experiment 01.
- **Fix:** `fdn2Go` and `fdnWatch` are wrapped so Foundations Lab links select Experiment 01 before opening it.

---

## 2026-12-14 — Foundations 05: Purposeful Movement

Checkpoint tag before the work: `pre-foundation-05`.

- New lesson picker entry "05 Purposeful Movement".
- Content in `FDN_05`; renderer in `fdn5Render`/`fdn5Draw`.
- `fdnPick` extended for a fifth lesson. Foundations 01–04 content is unchanged.
- Courts reuse existing frames and scenes: the Lab read (Screen down), the Baseline Penetration corner read, and the Foundations 04 Maintain and Unnecessary movement scenes.
- Connected Learning buttons open Foundations 02–04, Lab Experiment 01 and the Middle Penetration lesson.

---

## 2026-12-14 — Instructional Lab: Experiment 01 and Experiment 02 (experimental isolation)

Checkpoint tag before the work: `pre-lab-experiments`.

- **Production restored:**
  - `index.html` and `tools/regression-check.js` are back to their `pre-baseline-refinement` state for Baseline Penetration: original interaction, data, 3's position and Coaching Details.
  - The only remaining `index.html` differences from that tag are the Lab additions below. Regression check: 32 of 32.
- **Lab experiment picker:** 01 Help Defender Reads, 02 Baseline Penetration. Both are independently reachable at `#/lab`.
- **Experiment 01 (Help Defender Reads):**
  - The action buttons hide once an action is chosen; the card carries its title and explanation.
  - "← All pathways" is removed. A single "↺ Reset" sits beside the reaction pills and restores the paused read, every pathway and the initial actions, keeping the starting position.
  - Reaction pills still play immediately.
- **Experiment 02 (Baseline Penetration):**
  - Uses a copy of the refined lesson data (constants `LBX_*`, play `lab-bl-x2`, not in `BUILTIN`) and the Lab's own canvas, demo runner and layout.
  - Commentary: title, perspective, Observe, Understand, the question with "↺ Reset", and clickable action names that play immediately.
  - Finish plays from the read. Pitch-Back and Maintain Dribble → Penetration contained; Dump-Off → Interior help commits (with its three defensive reactions); Drift Pass → Weak-side corner help; Pass to Cutter → Weak-side wing help: lane open. These play from the start of that situation with a "Demonstrated in …" label and court banner.
  - After a demonstration: "In this example" (IF, result, cue) from the authored outcome.
  - Uses the playback speed control's value. No new animations.
- **Docs:** PROJECT-STATUS updated. REGRESSION-CHECKS restored to match the restored check.

---

## 2026-12-14 — Baseline Penetration: second refinement (coach review)

Checkpoint tag before the work: `pre-baseline-refinement-2`.

- **Why Finish "didn't work":** it did respond, but too quietly. Selecting it only isolated a short path partly hidden under 1, and nothing invited playback. A selected action now shows its full explanation and a "▶ Play the demonstration" control. Reset to Read and All pathways were greyed out at the read; they are now always available.
- **Commentary:**
  - Title, then "Perspective: Player 1 — Driver", Observe, Understand, the question, and the six actions with one-sentence explanations taken from the existing considerations.
  - Removed: the "Situation 1 of 6" heading, the pill numbers and the "Animated" / "Pathway" badges.
- **Existing demonstrations connected:**
  - Pitch-Back and Maintain Dribble → Penetration contained.
  - Dump-Off → Interior help commits.
  - Drift Pass → Weak-side corner help.
  - Pass to Cutter → Weak-side wing help: lane open (45 Cut).

  Each is opened explicitly, prepared at the read and paused, with "Exploring … in a different defensive situation" and "← Back to Primary defender beaten" (which restores the selection).
- **Controls below the court (all situations):** All pathways, Reset to Read, Replay, plus Different Defensive Reaction where it is authored and the return when exploring.
- **Status:** Situation 1 reads "At the read" instead of "Your decision", because it has no decision panel.
- **Pathways:**
  - The Finish label moved below the rim; a light halo sits under the Finish path, which is drawn on top.
  - The under-basket dribble is lighter.
  - The Drift pass label moved to the baseline strip away from 4.
  - The Dump-off and Pitch-back labels were separated.
  - No geometry changed.
- **Regression check:** accepts "At the read" as the read status. Result: 34 of 34.

---

## 2026-12-14 — Product direction: Connected Drill Library & Practice Planner (documentation only)

- **`PRODUCT-BACKLOG.md`:** new "Committed product direction" section covering:
  - the roadmap order;
  - the See It → … → Reflect cycle;
  - drill content and many-to-many concept links;
  - Planner requirements, including copy-on-use plan activities and preserved history;
  - coaching freedom;
  - Rosterly reuse and independence.
  - The old Future bullet now points to it.
- **`PRODUCT-ARCHITECTURE.md`:** §8 adds constraints for a future brief: independence, reuse evaluation, stable-id links, snapshot history, new storage alongside the existing keys, print, and no placeholders. §4's "next initiative is Play Studio" line now defers to the roadmap.
- **`DEVELOPMENT-STANDARD.md`:** the drills note references the committed direction. Implementation still needs its own brief.
- **`PROJECT-STATUS.md`:** summary added.
- **Unchanged:** `index.html`. No code, navigation or storage changes.

---

## 2026-12-14 — Baseline Penetration: instructional refinement (Situation 1 prototype)

Checkpoint tag before the work: `pre-baseline-refinement`.

- **Commentary:**
  - The 18 px grid gap between every line is removed, and the label and section spacing tightened. Font sizes are unchanged.
  - The heading now reads "Situation 1 of 6 / Primary defender beaten / Perspective: Player 1 — Driver" in every situation.
- **Situation 1 options:**
  - The options sit directly under the question: Finish, then the existing considerations in their authored order and wording.
  - Names are clickable, with restrained tags: ▶ Animated or Pathway. Where relevant, a link opens the situation that demonstrates the option.
  - Removed: "Demonstrated… choose it below the court" and "Also consider · explained, not animated", plus the duplicate decision buttons below the court.
- **Interaction:**
  - Selecting an option isolates its existing pathway at the read and stays paused. Play runs the authored Finish.
  - All pathways restores the full read and clears the selection.
  - Reset to Read keeps the selection.
  - Replay reruns the demonstration. Restart is unchanged.
  - Nothing plays automatically, and selecting never changes the defensive situation.
- **Situation pills:** all six situations by name. The Different Defensive Situation cycle button gives way to them.
- **Pathways:** heavier Finish and Drift pass; a lighter under-basket dribble so Finish no longer reads as joined to the Drift pass. Drift-pass and Drift labels sit on opposite sides of the line, and 4's Drift and Slide up spots have filled destinations with arrowheads. All pathway geometry is unchanged.
- **Player 3:** moved higher to a true weak-side wing, with matching X3 adjustments in Situations 1, 2 and 6 and the starting alignment. Situation 3's lift to the slot was lengthened to match. The 45-cut label moved off X3.
- **Coaching Details:** a Push/Pull connection under "2 moves with the drive…", with a link to Foundations 04 and a return button. The corner-spacing mistake gains its explanation.
- **Regression check:** the Baseline Penetration branch now checks the new Situation 1 model. Help Defender Reads checks are unchanged. Result: 34 of 34. Source check: only the BL data blocks changed.

---

## 2026-12-13 — Opening page: The Art of the Game

Checkpoint tag before the work: `pre-art-of-the-game`.

- **New page `#/philosophy`:** the approved copy, exactly as given.
  - "Our Philosophy" label, then a Bebas headline, "THE ART OF THE GAME.", with a gold full stop.
  - The gold tagline, a short gold rule, the five full-width body paragraphs, the closing statement with a gold left accent, and a single "Explore the Game →" button that opens the Overview.
- **Look:** an always-dark olive-charcoal card with a subtle depth gradient.
  - Behind it sits an oversized half court drawn as faint gold lines, using the same geometry as the app's court.
  - The court fades out before the body copy. It shows no players or paths and has no animation.
- **Navigation:**
  - The page opens when the address has no route. Named routes are unchanged.
  - An "Our Philosophy" entry sits at the top of the Workspace navigation.
  - No onboarding, delays or stored state.
- **Branding:** user-facing branding changed from Court IQ to Art of the Game.
  - Changed: the header brand ("ART OF THE GAME", same Bebas, gold and size; header height still 52 px), the browser title, the Overview eyebrow, the Resources note and the Lab review-export label.
  - The "Working name" label is removed.
  - Unchanged: identifiers, CSS classes, functions, storage keys, scene IDs, filenames and routes. Code comments still say Court IQ.
- **Docs:** curriculum standard §12 records the philosophy and its curriculum principles. PROJECT-STATUS updated.
- **Checks:** behaviour check 32 of 32; source check: 0 changed.

---

## 2026-12-13 — Foundations 04: Push/Pull (prototype)

Checkpoint tag before the work: `foundations-03-checkpoint`. Lessons 01–03 are not revisited. The only shared edit is the picker, which now handles a fourth lesson. The Lab and production are unchanged.

- **Lesson 04:** opening statement and introduction with links to 01–03, then sections A to I: Three Core Responses; Visualizing; Read the Floor; Move With the Developing Action; Beyond the Ball Handler; Playing Without the Basketball; See It in Action; Coaching Discussion; Next Foundation.
- **Visuals:**
  - **A · Push (provisional, new):** top-based spacing. 1 dribbles toward the right wing, 2 pushes along the arc to the open corner, and the cleared area is shaded. Faded start positions and the app's own cut and dribble lines.
  - **B · Pull (reused):** a mid-drive frame of the existing Middle Penetration lesson, No help reaction. 2 is lifting behind the drive. Not redrawn.
  - **C · Maintain vs. unnecessary movement (provisional, new):** the Help Defender Reads alignment, with X3 at the Lab's approved gap position. 3 holds, compared with 3 drifting toward the ball. The defence is the same in both.
- **Links to existing content:** the Middle Penetration lesson, the Lab with Maintain Spacing selected, and Wing Entry & Cut Through.
- **Docs:** PROJECT-STATUS gains a Foundations section.
- **Checks:** behaviour check 32 of 32; source check: 0 changed.

---

## 2026-12-13 — Foundations: instructional copy uses the full content width

- **Change:** removed the shared reading-width caps in Foundations: paragraphs (66ch), notes (66ch) and the lesson lede (40ch). Teaching statements were already full width.
- **Effect:** the change is at the shared Foundations style level, so future lessons inherit it.
- **Unchanged:** copy in illustration captions, grids and comparison panels keeps its column width. The action map and See It in Action rows keep their two-column structure. Typography, spacing and grids are untouched.

---

## 2026-12-13 — Foundations 03: spacing structures, gaps in both, Situation A help

- **Spacing structures (new):** two side-by-side reference visuals open section B.
  - Slot-based: six positions, with the slots at [±10, 32.5] and no top.
  - Top-based: five positions, with the top at [0, 32.5] and no slots.
  - Wings and corners are the same in both. The text explains they are representative, not mandatory, and neither is better.
- **Gaps in both structures:**
  - Slot-based: right slot to right wing; right slot to right corner; left slot to right corner.
  - Top-based: top to right wing; top to right corner; left wing to right corner.
  - No diagram combines all seven positions.
  - Open positions between the players are labelled, and the gap band extends to cover them.
- **Situation A:** X2 now stands at the edge of the driving lane, at [9.6, 13.6], between the drive and the rim.
  - A dashed, faintly shaded circle shows the area X2 can influence. The sight lines to the ball and to 2 stay.
  - X2 is not in front of the ball, so the help is positioned, not committed.
  - The offense and Situation B are unchanged.

---

## 2026-12-13 — Foundations 03: gap reference positions and Situation A help

- **Reference positions:** the gap illustrations now use six positions: both corners, both wings and both slots. The top-of-key spot is gone.
  - The slots are set high, at [±10, 32.5], about halfway between the arc and half court. These are Foundations-only reference spots; the app's shared slot spots are unchanged.
- **Examples:**
  - Single gap: right slot to right wing.
  - Double gap: right slot to right corner.
  - Triple gap: left slot to right corner.
- **Gap band:** it now extends to reach the high slots.
- **Situation A:** X2 has left the corner and moved to a real help position, [9.2, 10.2]. That is outside the lane between the block and the elbow, below the line from the ball to 2, at the inner end of the gap.
  - Dashed lines from X2 to the ball and to 2 show the help triangle: positioned, not committed.
  - Captions updated.
- **Unchanged:** the offensive alignment and Situation B.

---

## 2026-12-13 — Foundations 03: gap illustrations use seven reference positions

- **Reference positions:** the single, double and triple gap illustrations now use seven perimeter spots, taken from the app's shared constants: LC, LW, LS, TOP, RS, RW, RC. The slots sit above the arc between the top and the wing.
- **Examples:**
  - Single gap: right slot to right wing.
  - Double gap: right slot to right corner, with the wing open.
  - Triple gap: top to right corner, with the slot and wing open.
- **Labels:** the intro and the screen-reader labels were updated to match.
- **Unchanged:** all other content and layout.

---

## 2026-12-13 — Foundations 03: Gap Creation & Recognition (prototype)

Checkpoint tag before the work: `foundations-02-checkpoint`. Lessons 01 and 02 are not revisited. The only shared edit is the lesson picker, which now handles a third lesson. The Lab and production are unchanged.

- **Lesson 03:** opening statement, then sections A to I: Understanding Gaps; Single/Double/Triple; Gap vs. Driving Lane; Creating and Changing Gaps; Recognizing an Attackable Gap; Playing Without the Ball; See It in Action; Teach & Reinforce; Curriculum Connection.
- **Single, double and triple gaps (provisional, new):** three simplified perimeter illustrations, labelled as such.
  - They use the app's five-out spots (LC, LW, TOP, RW, RC) as reference positions. Dashed rings mark open spots.
  - The gap is shown as a shaded band between the two players, explicitly not a driving lane. No distances are used.
- **Gap vs. available driving lane (provisional, new):** the same five offensive positions with a double gap between 1 (top) and 2 (right corner), under two plausible defences.
  - A: help positioned. X2 sags into the gap and X5 is in the lane.
  - B: defence vulnerable. X1 is caught on 1's left, X2 stays attached in the corner, X3 is denying and X5 is fronting.
- **Drawing:** the new scenes are drawn with the shared court, player and label drawing.
- **Links to existing content:**
  - Wing Entry & Cut Through (pg-01, opened as the action library does).
  - The Middle Penetration lesson.
  - The Lab with Maintain Spacing selected.
  - The Wing Entry description sticks to the authored behaviour and claims no gap classification.
- **Checks:** behaviour check 32 of 32; source check: 0 changed.

---

## 2026-12-13 — Foundations: efficient use of available width

- **Container:** the Foundations container cap rose from 920 px to 1320 px. It is centred, with equal side padding that scales with the window. The lesson picker uses the same cap.
- **Grids:**
  - The six advantage types and the "Keep asking" questions now use even columns: 3 across, 2 below 1100 px wide, 1 on phones.
  - The comparative court pictures, depth pair included, fill the content width.
- **Reading widths kept:** paragraphs and notes stay at 66ch, statements at 24ch, the lede at 40ch. The action map and See It in Action lists are held to reading width.
- **Unchanged:** the framework diagram size, fonts, content, colours and illustrations.
- Applies to both lessons. Scoped Foundations styles only.

---

## 2026-12-13 — Foundations 02: Floor Spacing (prototype)

Checkpoint tag before the work: `foundations-01-checkpoint`. Lesson 01 code, the Lab and production are unchanged.

- **Lesson picker:** a "01 / 02" switcher at the top of Foundations. It is held in memory only; nothing is stored.
- **Lesson 02:** Floor Spacing.
  - Primary teaching statement, then sections A to H: Purpose; Distance vs. Effective Spacing; Six Elements; Static vs. Dynamic; Playing Without the Ball; See It in Action; Teach & Reinforce; Curriculum Connection.
  - Section H links back to lesson 01 and names Gap Creation & Recognition as next.
- **New static illustrations (provisional):** drawn with the shared court renderer, and not animated.
  - Congested vs. improved spacing: the same ball handler at the same spot. The improved picture uses the approved Help Defender Reads alignment (R3). Defenders stay with their assignments or in help, and the right-side driving area is shaded.
  - Similar vs. varied depth.
- **Reused frames:** the Static vs. Dynamic comparison uses two frames from the existing Middle Penetration lesson, No help reaction: its start, and its decision pause. Nothing is redrawn.
- **Links to existing content:**
  - The Middle Penetration lesson (OA-R002).
  - The Lab with Maintain Spacing selected.
  - The Lab with Screen Down selected.
  - The Lab links open with no reaction chosen, so the coach picks one.
- **Checks:** behaviour check 32 of 32; source check: 0 changed.

---

## 2026-12-13 — Foundations: purpose-centred objectives diagram

- Replaced the all-to-all five-objective diagram in `fdnWeb()`.
- New layout: Quality Scoring Opportunities at the centre. Create, Recognize and Capitalize sit above it; Maintain and Recreate sit below it.
- Each objective has one restrained gold line to the centre. No crossing lines, circular arrangement or arrows.
- The accessible description was rewritten for the new layout.
- Only scoped Foundations styles changed. The objective descriptions and questions are unchanged.

---

## 2026-12-13 — Foundations V1 prototype: The Offensive Advantage Framework

Branch `experiment/foundations`, created from the approved Lab, which is tagged `lab-approved-middle-drive`. The Lab and production are unchanged.

- **Navigation:** a temporary "Foundations · Dev" entry opens `#/foundations`.
- **Code:** marked FOUNDATIONS MARKUP, STYLES, CONTENT and LOGIC sections in `index.html`. Styles are scoped to `#foundationsView`. No storage, persistence, quizzes or progress tracking.
- **Lesson:** Foundations / 01, sections A to H.
  - A, B and C: the objective of offense; five connected objectives; six types of advantage.
  - D and E: team responsibility; actions mapped to their potential purposes.
  - F: See It in Action. G: Teach & Reinforce. H: Curriculum Connection, naming Floor Spacing as next.
- **Demonstration:** "Watch in the Instructional Lab" opens the existing Lab with Sinking into help: middle drive → Screen Down → Both defenders commit to 4 selected. The reaction plays at once and stops at the approved decision. It uses only existing Lab functions.
- **Animated vs. not:** Create, Recognize and Capitalize are labelled "In the demonstration". Maintain and Recreate are labelled "Teaching consideration · not animated".
- **Provisional visuals:** the five-objective connection diagram, where every node links to every other to show they are not sequential. The six advantages use a text treatment; no court diagrams were drawn.
- **Backlog:** the remaining Lab defensive starting positions are recorded as deferred.
- **Checks:** behaviour check 32 of 32; source check: 0 changed.

---

## 2026-12-13 — Lab: active decision stays in view

- When a Lab demo starts, reaches a decision or ends, the commentary area scrolls once so the whole active card is in view: the question plus all response buttons, or its top if the card is taller than the area. Playback never moves the scroll position continuously.
- Continuation buttons wrap if needed.
- Persistent controls are unchanged and never overlap the card.
- Verified on the both-commit pause at 1440×900 and 1280×720.
- **Docs:** design standard, "Instructional decisions stay in view".
- **Checks:** behaviour check 32 of 32.

---

## 2026-12-13 — Lab: persistent reaction controls

- **Right panel layout:** the panel is split into a scrolling commentary area and a fixed control area at the bottom.
  - The control area holds "How the defense reacts", Reset to Read and the reaction pills. The pills wrap onto more rows when needed.
  - The commentary area shrinks to the height the controls need and never sits under them.
  - During a demo the commentary area scrolls so the developing text and its buttons stay in view.
  - No horizontal overflow.
  - On narrow or short screens (under 980 px wide or 640 px tall) the page scrolls normally instead.
- **Unchanged:** court size and alignment, content, interactions and basketball content.
- **Checks:** behaviour check 32 of 32.

---

## 2026-12-13 — Lab: Reset to Read; X3 recovery timing in "X4 caught or trails"

- **Reset to Read:** a compact button beside "How the defense reacts", shown while a reaction is selected or playing.
  - It stops the demo and returns everyone to the exact paused read.
  - It keeps the X3 position and the selected action with its pathway.
  - It clears the reaction and any continuation, restores the pre-demonstration commentary, and leaves every reaction pill available.
  - Pills still play immediately, so resetting is optional.
- **X3 recovery (middle drive → Screen Down → X4 caught or trails only):**
  - As 3 leaves the wing to screen, X3 starts recovering toward 3, from `[-7.6,17.8]` to `[-12.4,12.6]`, about 4.6 ft off 3 between 3 and the basket, while keeping the ball in view.
  - When 3 releases to the corner, X3 goes with 3 on time-keyed waypoints, ending about 3.7 ft from 3.
  - X3 is never in the 1 → 4 passing lane, so 4's scoring opportunity is unchanged. X4 still has 4. This is not a switch or a double.
  - The phase notes for this demo now describe X3's recovery.
  - The switch, recover and both-commit demos are unchanged.
- **Docs:** curriculum standard §11, off-ball defenders keep playing.
- **Checks:** production data unchanged; behaviour check 32 of 32.

---

## 2026-12-13 — Lab: coordinated "X4 caught or trails" screen action; commentary fit

- **X4 caught or trails (middle drive, Lab only):** 3, 4 and X4 are now authored as one action.
  - X4 stays on 4's inside hip through the V-cut, ending at `[-16.4,5.2]`, directly under the screen.
  - 4 cuts straight at 3 and comes off the outside (left) shoulder, about 3.3 ft between centres.
  - X4 runs into 3 and is held for a moment, then trails around the same shoulder behind 4. Minimum distance to 3 is 3.15 ft, so X4 never passes through 3.
  - Separation is about 5 ft at the wing and comes from the contact, not a detour. The pass and the shot are unchanged.
  - X4's waypoints are time-keyed: an optional `times` on Lab defender waypoints, linear between waypoints.
  - The advantage sentence now says X4 was held up by the screen and trailed around 3.
- **Shared screen orientation:** the back now faces the receiving area, `[-0.21,0.98]` (bar about 12°), instead of `[-0.65,0.76]`.
  - The screen location `[-16.6,10]` and 3's interior approach are unchanged.
  - One screen precedes every reaction, so the orientation changes for all four, and the read marker matches.
  - In the approved switch, recover and both-commit demos only the bar orientation data changed, and the bar sits under 3's icon during playback. No movement changed.
- **Commentary fit:** the Lab now sizes to the space below the app header, so the commentary's scroll area ends inside the window and the last lines are reachable. A stable scrollbar gutter keeps text clear of the scrollbar. No horizontal clipping.
- **Checks:** production data unchanged; behaviour check 32 of 32; movement confirmed with the review export.

---

## 2026-12-13 — Lab: temporary "Copy Animation for Review" utility

- **Temporary development button** in the Lab playback controls. It copies a JSON review package for the playing demonstration, then confirms with "Copied ✓".
- **The package contains:**
  - The selection: position, action, reaction and continuation.
  - The court units, coordinate system, basket and icon radius.
  - Starting positions.
  - Every phase, with duration, note, pause, ball holder, pass, shot, each move's authored waypoints and sampled path, delay and screen back direction, defender start and end spots, authored overrides and Lab waypoints.
  - Screens: location, back and chest direction, and bar angle.
  - The potential pathways displayed at the read.
  - Continuation options.
  - Pause points and the current playback position.
  - The interpolation rules, with the source of `ease`, `pointAt`, `sample` and `labPolyAt`.
  - A full timeline at 0.1-phase steps: all ten players and the ball.
- **Scope:** Lab only and read-only. No mechanics, animations or production behaviour changed.

---

## 2026-12-13 — Lab: screen placement and orientation, immediate playback, workspace layout

- **Middle-drive Screen Down screen (Lab only):** 3 keeps the interior approach and now sets the screen at `[-16.6,10.0]`. That is 3.4 ft from X4's actual help position `[-14.4,7.4]`: adjacent, no icon overlap, on X4's high side and on X4's route to the wing.
  - **Orientation is authored:** chest to X4, back toward the wing where 4 is going (`back:[-0.65,0.76]`). The bar is drawn perpendicular to that, not from 3's approach.
  - **4** V-cuts, then comes off 3's outside shoulder at about 3.3 ft between centres.
  - **X4** fights over the top, around the screener's high side and the long way, never the baseline side or through 3. The minimum distance to the screener is 3.25 ft.
  - The read pathway, screen marker, screener position and all four reactions share the same geometry.
  - **Screen orientation in the renderer:** a minimal, backward-compatible change. It is an optional `back` on a screen move or potential, used only when authored; every existing screen draws as before.
- **Immediate playback:** every playable defensive reaction in the Lab plays when selected; the Watch button is removed.
  - Explanation-only reactions are unchanged.
  - Authored pauses are kept. Both defenders commit pauses, then offers the corner or basket response, which plays at once. "Back to the commitment" returns to the pause so the other response can be compared.
- **Workspace:**
  - The court is left-aligned with the header at its unchanged size (745×650 at 1440×900), with a 22 px gap to the commentary.
  - The commentary takes the remaining width (about 508 px).
  - Action cards are equal width.
  - All pathways shows only when there is something to return from.
  - No horizontal clipping.
- **Docs:** screening authoring standard (curriculum standard §10). Backlog: ten offensive-action curriculum candidates, switching vs. recovery review for the other positions, and body-orientation indicators.
- **Checks:** production data unchanged; behaviour check 32 of 32.

---

## 2026-12-13 — Lab: corrected middle-drive Screen Down movement and Lab header

- **3's screening path (middle drive, Lab only):** the authored approach bows out along the arc via `[-20.4,15]`. The Lab mirrors that curve to the interior side, `[-16.4,15.2]`, and finishes at `[-16.9,9.6]`, on the high side of X4 sitting in help. That is the line X4 needs to follow 4 to the wing. The same path is drawn as the read's potential pathway and used in all four reaction animations.
- **Four Lab demonstrations** (`LAB_DEMOS.sdTrail`, `sdBoth` with corner and rim branches, `sdSwitch`, `sdRecover`). In every one, 3 is set before 4 moves, and 4 V-cuts to the baseline, then comes off the screener's outside shoulder.
  - **X4 caught or trails:** X4 follows 4 down on the V-cut, then trails 4's own path around the outside of the screener, over the top, never the lane side. X4 reacts late and stays at least ~2.8 ft from the screener. Separation is about 4–5.6 ft at the wing; 1 passes and 4 shoots.
  - **Both defenders commit to 4:** same over-the-top pursuit, while X3 jumps out to contain 4. The demo pauses for "Where has the advantage shifted?" with two choices: 3 spaces to the corner and shoots, or 3 cuts to the basket and finishes.
  - **Defenders recover:** X4 goes over the top and stays attached to 4; X3 shows help, then recovers to 3; 1 swings the ball to 2.
  - **Defenders switch:** X3 takes 4 at the wing, X4 stays with 3; no advantage is assumed and the ball moves.
- **Lab playback:** within one phase a defender can now follow several waypoints. This is done in Lab code only; the shared engine is unchanged.
- **Lab header:** gold pill, then the title, then "X3's starting position:", then the pills, all left-aligned. The gray header background inherited from the global `header` style is removed.
- **Docs:** the Basketball Acceptance Standard is added to the curriculum standard (§9).
- **Checks:** production data unchanged; behaviour check 32 of 32.

---

## 2026-12-13 — Lab: Screen Down switching vs. recovery (middle drive only)

- **Defenders switch:** the authored Screen Down "Window denied" demo is a switch: X3 switches out onto 4 and X4 stays with 3. In the middle-drive Lab it is now labelled "Defenders switch". It is unchanged and comes from Overplay / denial, under a banner. The switch is not treated as an advantage.
- **Defenders recover:** a new Lab-only demonstration (`LAB_DEMOS.sdRecover`), labelled "Lab demonstration (not in the production lesson)".
  - X4 steps to the ball side and goes over the screen with 4.
  - X3 shows help for a moment, then recovers to 3.
  - The windows close, and 1 moves the ball back to 2.
  - Offensive movement reuses the authored screen, 4's cut and 3's corner re-space; only the defender spots are new.
- **Auto-start:** both reactions start their animation as soon as they are selected.
- **Other positions:** they keep their earlier labels. They still pair "Defense recovers" with that switch demo; this is flagged for coach decision.
- **Checks:** production data unchanged; behaviour check 32 of 32.

---

## 2026-12-13 — Instructional Lab V2 refinement (branch `experiment/instructional-lab`, not merged; V1 tagged `lab-v1`)

All changes are inside the Lab sections; production is unchanged.

- **X3 help gap (Lab only):** in the middle-drive position X3 now sinks to `[-7.6,17.8]` at the left lane line, between 3 and the drive, labelled "In the gap · not committed". Commitment would be at the nail. Production keeps `[-11.4,17.4]`. Lab demos from this position use the same adjusted lead, so there is no jump.
- **Considerations per position** (coach list): middle drive gets Maintain Spacing and Screen Down; perimeter dribble gets Lift, Maintain Spacing and Screen Down; Overplay / denial gets Backdoor, Screen Down and Maintain Spacing (no Lift); Lost visual awareness gets 45 Cut, Maintain Spacing, Lift and Screen Down; Balanced gets Screen Down and Maintain Spacing.
  - Only those pathways are drawn, filtered from the approved geometry. No pathway is redrawn.
  - Screen Down appears in all five.
- **Exploration:** the heading is now "Where can we create an advantage?" Each action shows its one-line purpose. Screen Down adds the creating-an-advantage principle.
- **Commentary:**
  - Shows the name, purpose, When & how (an expandable that is open until a reaction is chosen) and the reactions.
  - During a demo it follows the authored phase notes (Execute → Read the defensive reaction → Capitalize · reassess).
  - The advantage and the capitalizing player's highlight are revealed only after the demo. Explanation-only reactions have "Reveal the advantage".
- **Authored pause honoured:** Backdoor › X4 commits (Corner help) stops after X4 commits, before 4's lift is drawn, and asks "Who now has the advantage?" with a Continue button. This is the only authored pause in the data.
- **Changing the position pill** stops the demo, clears the action and reaction, and restores that read.
- **Checks:** no production block changed; behaviour check 32 of 32; Lab reviewed at 1440×900 with no panel scrolling in any position or action.

---

## 2026-12-13 — Instructional Lab V1 (experiment branch `experiment/instructional-lab`, not merged)

This is a temporary **Instructional Lab** nav entry and page for evaluating teaching interactions on Help Defender Reads. Production lessons are not modified. The code lives in four marked sections of `index.html`: MARKUP, STYLES, LOGIC and CONTENT.

**How it works**
- The Lab compiles its own copy of the approved possession with the existing pure engine functions (`flatten`, `compile`, `draw`) and draws it on its own canvas.
- It starts at the paused read with every pathway, and no production data or playback state is touched.
- Choosing an action shows only that action's pathway and its teaching rows: when, how, creates, defense may, who capitalizes. A note says how the action stands from the selected starting position.
- Reactions open the advantage and who capitalizes.
- "Watch" plays the authored continuation in the Lab's own loop, with the capitalizing player highlighted. A banner names the situation whenever the demo comes from a different X3 starting position.
- "← All pathways" or Esc returns to the read.

**Demonstrations actually playable**

| Action | Reaction | Plays from |
|---|---|---|
| Backdoor | Lane stays open; X4 commits; X5 commits (and "If X5 recovers"); Opportunities removed | Overplay / denial only |
| Screen Down | X4 caught or trails (Direct pass) | Overplay / denial |
| Screen Down | Defense recovers (Window denied: the authored demo shows the direct pass denied, then a reversal) | Overplay / denial |
| Maintain Spacing, Lift | The authored reactions of the selected position, or of the first position that has one, labelled | as labelled |

**Illustrative only (no animation):** Screen Down "Both defenders commit to 4" and "Defenders switch".

**Checks**
- Source check: no production block changed; only the 3 Lab constants were added.
- Behaviour check: 32 of 32.
- Lab review at 1440×900: read, action isolation, reactions, the cross-situation banner, in-place demos, reaction switching, All pathways and Esc.

---

## 2026-12-13 — Restored, protected baseline (defensive recognition experiment withdrawn)

- **Restored:** `index.html` is byte-identical to `backups/2026-12-13-pre-defensive-recognition/index.html`; that backup's manifest verified.
- **Removed:** only the experiment: the situation chips, the "What does 3 recognize?" panel, the playable/explained buttons and the gold Return arrow. Basketball data was not part of it.
- **Experiment kept:** `backups/2026-12-13-defensive-recognition-experiment/`.
- **Preserved:**
  - All six lessons and all movement, timing and reactions.
  - Help Defender Reads simultaneous pathways.
  - Baseline Penetration oval and pathways, including Drift and Slide up, the 45 cut and Circle to Middle.
  - Controls, commentary width, the gold Coaching Details bar, presentation, visibility, identifiers and saved data.
- **New tools:**
  - `tools/check_source.py`, with baseline `tools/protected-baseline.json`.
  - `tools/regression-check.js`.
  - `docs/REGRESSION-CHECKS.md`.
- **Results:** the source check passes, and the behaviour check passes 32 of 32. The source check flags the earlier pathway geometry as changed when run against older backups, which confirms it is sensitive to such changes.
- **Docs:**
  - Principles added to both standards; development categories A/B/C added to the development standard.
  - X3 movement concern recorded in the backlog.
  - Curriculum priorities set.
- **Version control:** local Git initialised with the baseline commit on `main`. `backups/` and `archive/` are not committed.

---

## 2026-12-13 — Help Defender Reads: defensive recognition and offensive exploration (prototype, withdrawn; see above)

Backup: `backups/2026-12-13-pre-defensive-recognition/`. Interface code only. No positions, geometry, timing, animations, reactions, pathways or commentary changed. Other lessons are untouched (checked Baseline Penetration).

**Defensive situation chips.** The row below the court now holds named chips for the five authored looks. They replace the Different Defensive Look cycling button in this lesson only. A chip loads that possession paused at the start; the coach presses play, and it stops at the authored read with every pathway.

**Your Decision panel (Help Defender Reads only)**
- At the read it asks: "What does 3 recognize?", followed by prompts for X3, the ball, teammates, space and 3's threat. It is not a popup or a required step.
- **Playable options (▶):** continue the animation from the pause, as before.
- **Explained-only considerations (dashed):** selecting one draws only its existing pathway and shows the look's existing explanation. Where another look demonstrates it, the panel offers "Watch it in … (different defensive alignment)". It does not substitute that animation silently.
- **← Return to read (gold):** restores the exact paused read, using the existing `goToDecision`. The options stay clickable during a continuation.
- The panel now has a fixed height of 100px, so the court no longer resizes. The court is about 48px shorter than with the old 52px strip.

**Playable continuations by situation**

| Situation | Playable | Explained only |
|---|---|---|
| Sinking into help: middle drive | Maintain Spacing | Lift, Screen Down, Backdoor |
| Sinking into help: perimeter dribble | Lift | Screen Down, Maintain Spacing |
| Overplay / denial | Lift, Screen Down (reactions), Backdoor (5 reactions), Maintain Spacing | none |
| Lost visual awareness | 45 / Blind-side Cut | Lift, Screen Down, Maintain Spacing |
| Balanced position | Screen Down (reactions), Maintain Spacing | Lift |

**Missing continuations (not built):** every explained-only entry in the table above.

**Validation:** in Help Defender Reads:
- Selected a situation and watched it develop to the read.
- Isolated Backdoor and followed the link to Overplay / denial.
- Played Backdoor; Return to read restored the identical state (time, commentary, panel).
- Lift and Screen Down then played from the same read.
- The court size stayed fixed and the console was clean.

---

## 2026-12-13 — Coaching Details header affordance

Backup: `backups/2026-12-13-pre-coaching-details-affordance/`.

The shared Coaching Details header now looks clickable across every lesson that uses the shared header:
- A chevron that turns when the section opens.
- The description "Coaching points, teaching considerations and discussion questions."
- A hover highlight and a keyboard focus ring.

The content, the context-dependent behaviour and the expand/collapse behaviour are unchanged.

**Restyled (coach feedback):** the header is now a full-width gold (#DAA520) bar with dark text. The dark chevron sits right beside the heading.

---

## 2026-12-13 — Baseline Penetration first-read overlay corrected (coach feedback)

Backup: `backups/2026-12-13-pre-pathway-overlay-fix/`. The change is in the overlay only; no animations changed.

**Restored**
- 4: Drift and Slide up, using the authored Situation 3 paths.
- 5: Circle to Middle, using the authored `BL_CIRCLE` path to the front of the basket.

**Corrected**
- 3's 45 cut now runs straight from 3's spot into the block 5 vacates, behind X3.
- Dump-off now goes to 5's circle spot.
- The Drift pass is shown with the under-basket dribble that gives it its depth.

**Removed:** the Pass to a cutter line. From the dunker area that pass would run through the rim, so the commentary explains it instead.

**Not found:** the 23:59:29 archive is not on this machine. The authored animations and backups were used.

---

## 2026-12-13 — Final Baseline Penetration correction and stabilization

Backup: `backups/2026-12-13-pre-baseline-final/`. Only Baseline Penetration data changed; Help Defender Reads and the other lessons are untouched.

**Initial read (Primary defender beaten)**
- Drawn: Finish, Pitch-back, Drift pass with 4's Drift, Pass to a cutter with 3's 45 cut.
- Explained instead of drawn, each with its condition:
  - Dump-off: needs X5 to leave 5; the pass to the far block would run through the rim.
  - Maintain Dribble: X1 is trailing on the retreat path.
- Each drawn path that depends on a different condition says so in the commentary: Drift pass needs X4's help, Pass to a cutter needs X3 to lose sight of 3.

**Other situations reviewed against the same standard**
- Pitch-back added where its angle is clean (corner help, both wing-help situations), plus Finish in "lane open".
- Every unshown member of the family is now named in the commentary with its condition.

**Geometry:** all paths reuse approved geometry: the situation 3 drift and drift pass, the situation 4/5 45 cut and landing, the existing Finish and Maintain Dribble paths.

**Unchanged:** movement, timing, spacing, passes, defensive reactions, continuations, controls and commentary layout.

**Standards:** stability and instructional principles added to `BASKETBALL-CURRICULUM-STANDARD.md` §1 and `DEVELOPMENT-STANDARD.md`.

**Validation:** all six reads on court; the Finish demonstration plays uncluttered and Try another option restores the pathways; the commentary lists the explained considerations; the diff touches no Help Defender Reads data; no console errors.

---

## 2026-12-13 — Baseline Penetration pathway restoration

Backup: `backups/2026-12-13-pre-baseline-pathways/`. Help Defender Reads is unchanged.

**Pathways shown together at the read.** Each situation now carries the ball handler's considerations as authored `potential` entries, the same mechanism Help Defender Reads uses. They appear alongside the existing off-ball paths (Drift, Slide up, 45 cut, Maintain spacing) and the recognition oval.

| Situation | Pathways |
|---|---|
| Primary defender beaten | Finish, Pitch-back |
| Interior help commits | Dump-off, Pitch-back |
| Weak-side corner help | the dribble under the basket and the Drift pass behind the backboard |
| Weak-side wing help: lane open | Pass to cutter |
| Weak-side wing help: 5 in the middle | Dump-off |
| Penetration contained | Pitch-back, Maintain dribble |

**Geometry.** All of it is taken from each situation's own continuation, and passes run to the receiver's current spot. Passes that the situation's commentary calls unavailable are not drawn: the interior pass when X5 stays home, and the Finish when X5 walls or X1 cuts the drive off.

**Drawing.** `drawPotential` gains a pass kind (dotted) and a dribble kind (zigzag), in the existing potential blue. Choosing an option hides the pathways during its demonstration, as before. Try another option brings them back.

**Unchanged:** positions, movement, timing, passes, reactions, continuations, controls and commentary.

**Validation:** all six reads checked on court; Pitch-Back, Maintain Dribble and Try another option played; situation change worked; no console errors.

**Not drawn**
- Circle to Middle: 5 has already circled during the lead in both situations where it applies.
- Hold the corner: no path.
- Explained-only options such as Protect and Pivot.

---

## 2026-12-13 — Selective restoration and stabilization (experimentation suspended)

Backup of the version before this step: `backups/2026-12-13-pre-restoration/`.

`index.html` was rebuilt from `backups/2026-12-13-pre-exploration-prototype/`. A diff confirmed that the only changes since that backup were the exploration experiment and the commentary CSS. Three items were then re-applied, listed under Preserved.

**Restored**
- **Help Defender Reads, middle-drive read:** shows Lift, Screen Down, Backdoor and Maintain Spacing together. Backdoor uses the existing authored geometry (`R3_POT.backdoor`), the same path as the Overplay / denial look. It is a consideration only; Maintain Spacing stays the playable demonstration there.
- **Workspace:** the earlier controls and commentary are back. That means the below-court decision buttons, Try another option, Replay, Different Defensive Situation / Look / Reaction, and the original commentary in both lessons.

**Removed:** the exploration strip, the commentary decision rows, the authored ball-handler pathways and the demonstrated/explained colouring.

**Preserved**
- The commentary width and spacing.
- The baseline recognition oval: a drawing only, with no availability logic.
- All basketball content, lessons, IDs, visibility settings and saved data.

**Validation**
- **Help Defender Reads:** the read shows the four considerations. Maintain Spacing played; Different Defensive Reaction and Try another option worked. In Look 3, all five Backdoor reactions played, and Replay and Restart worked.
- **Baseline Penetration:** read, oval and controls.
- **Library:** shows 6 concepts.
- **Console:** no errors.

**Deferred:** an explained-consideration note for Backdoor in the middle-drive look. Its commentary does not yet mention Backdoor.

---

## 2026-12-13 — Instructional exploration prototype simplified (coach feedback)

Supersedes parts of the entry below. The backup is still `backups/2026-12-13-pre-exploration-prototype/`.

**Removed**
- The geometric availability and passing-clearance checks.
- The breadcrumb strip and the numbered situation selector.
- The Possibilities button and its panel.

**Above the court**
- **Return to read:** shown once an option is chosen. It goes back to the offensive read, paused, with every pathway restored.
- **Reaction numbers:** shown where an option has two or more authored reactions. Each opens paused, before the defense responds.
- **Replay** and **Explore situations** (Explore looks in Help Defender Reads). Explore situations restarts the possession, paused.
- **Restart** stays in the playback bar.

**Pathways at the read**
- All pathways show together. Demonstrated pathways are blue; explained considerations are grey.
- Baseline Penetration adds authored ball-handler paths for each situation. Passes that a situation's own commentary calls blocked are not drawn.
- When one pathway is selected, the others are hidden.

**Recognition oval:** broader and elongated along the baseline, block and dunker area.

**Baseline Penetration only**
- The decision moved into the commentary: Observe, the question, then Offensive considerations as rows. "Demonstration" rows play the authored continuation. "Explained" rows open their existing explanation and isolate their pathway.
- Understand moved to the selected-action context. The below-court decision panel is hidden.

**Validation:** dump-off and pitch-back flow, reaction 3, Return to read; Help Defender Reads pathways and Return to read; no console errors.

**Commentary layout (all lessons):** the commentary column was capped at 460px with the grid packed to the left, which left unused space beside it. On desktop it now fills the stage width beside the court, up to 640px for line length. Section padding and label and paragraph margins are tighter. Font sizes and the court are unchanged. Checked at 1440×900: Baseline Penetration and Help Defender Reads fit with no commentary scroll.

---

## 2026-12-13 — Instructional exploration prototype (Baseline Penetration, Help Defender Reads)

Backup: `backups/2026-12-13-pre-exploration-prototype/`. Exploratory, under coach review: this is not the final navigation design. Only OA-R001 and OA-R003 are affected (`XP_IDS`). Every other lesson, including Middle Penetration, keeps its existing button row. No IDs, actions, storage keys, data formats, animations or publication settings changed. No new scenarios, branches or coverages were added.

**Exploration strip above the court.** The strip replaces the button row below the court for these two lessons. It sits inside `#player`, so it stays with the court in presentation mode.
- **←** steps back to the preceding authored moment: outcome → defensive reaction (only where an option has two or more reactions) → offensive read → start of the possession. Every return is restored paused from the authored timeline (`compileCur` plus the time of that decision). Nothing is repositioned.
- **Breadcrumb:** situation or look ▾ › offensive option › defensive reaction.
  - The situation or look menu lists every authored situation or look by name. Choosing one restarts the possession, paused.
  - The option crumb returns to the offensive read.
  - Reactions appear as numbers. A reaction is named only after it has been revealed (`oc.revealAt`).
- **Replay:** plays again from the offensive read.
- **Restart:** stays the existing ↺ in the playback bar, paused.
- **The "react" moment:** the outcome start plus the smallest `revealAt` − 1, where the authored reactions still match. For example, Screen Down pauses after the screen is set, before the defense responds.

**Recognition region (OA-R001).**
- A translucent blue dashed oval, centred at [6.8, 4.1] with radii 6 × 3.6 ft. It covers the strong-side block, the dunker spot, the under-basket point and the baseline.
- It fades in as the drive gets deep and stays through the offensive read. It is not drawn during the continuations.
- The animations were not changed.

**Possibilities (at the offensive read).**
- **OA-R001:** the family of six relationships: Finish, Dump-off to 5, Pitch-back to 2, Weak-side drift pass, Pass to a cutter, Maintain dribble.
  - **Status sources:** the "demonstrated" status comes from the authored options and reactions. The "available" status comes from the live positions: the receiver's own defender, an occupied spot, defenders and teammates in the line, the rim area and the backboard.
  - **Court colours:** blue means demonstrated here; light blue means it appears in one of this situation's reactions; grey means possible but not demonstrated. Blocked lanes are not drawn.
  - **Line styles:** passes are dotted, movement is dashed, dribbles are zigzag.
  - **Isolating one relationship** shows its conditions, ▶ "Watch it here" for the authored demonstrations, and the other situations that demonstrate it. Opening one of those states that the defensive conditions change and the possession restarts.
- **OA-R003:** the look's own potential paths, with the same "Playable / Explained / Shown only" distinction. Isolating one draws only that path. Maintain Spacing has no arrow.

**Validation (browser).**
- **OA-R001:** the read and map for all six situations.
- **Dump-off use case:** found it unavailable in Situation 1, moved to Situation 2, it stayed isolated at the read, Watch it here, then stepped back to the reaction (paused, with no label), reaction 3, and back to the read.
- **OA-R003:** look menu, Look 3 potentials, isolated Backdoor, Watch it here, back to the reaction, reaction 2 played, back to the read. The Screen Down reaction moment paused after the screen, before the defense responds.
- **Other checks:** Restart is paused at 0:00; Middle Penetration is unchanged; no console errors.
- **Not checked:** themes, presentation mode, the narrow layout beyond one view, and the other approved lessons.

**Limitations.**
- **Thresholds:** the geometry checks use fixed thresholds: 1.7 ft lane, 2 ft rim, 5 ft for the receiver's defender, 4.5 ft for help at the rim.
- **Map replaces potentials:** with Possibilities on, the OA-R001 map replaces that situation's authored potentials (Drift / Slide up, 45 cut / Maintain spacing).
- **Cycling buttons:** "Different Defensive Situation / Reaction" no longer appear as cycling buttons in these two lessons. Their access moved to the menu and the numbers.
- **No pause on option choice:** choosing an option still plays its first reaction straight away. The strip does not add a pause.
- **Region colour:** on the wood colour the region reads blue-grey.

---

## 2026-12-13 — Baseline Penetration: depth, spacing and passing refinement

Backup: `backups/2026-12-13-pre-baseline-depth/`. The lesson ID, scene ID, six situations and nine continuations are kept. Publication visibility is unchanged.

**Penetration depth**
- `BL_DRV` now runs to the dunker area (point 9, [7.6, 3.5]) and under the basket (point 11, [2.8, 3]). The previous path stopped at about [12.6, 6], outside the lane.
- Beaten, Interior help, both Wing situations and Corner help reach the dunker area. Corner help continues under the basket.
- In Penetration contained, X1 cuts 1 off at the dunker spot (point 8). Early containment is described in commentary.
- X1 trails on the baseline side (`BL_TRAIL`), clear of the pitch-back.

**Dump-off and Circle to Middle**
- X5 walls 1 at the dunker spot. 5 circles to [-1.4, 10.4], above the rim and in 1's line of sight. A pass to the far block would run through the rim.
- Recovery spots were adjusted so X5 never crosses the lane mid-pass.
- Window closes now uses X3 tagging 5, so X5 stays in front of 1 and the pitch-back opens. 3 becomes 2's next read.

**Weak-side drift**
- 4 starts a step up from the deep corner, at [-21.6, 7.2].
- As 1 gets under the basket, 4 drifts down to [-21.8, 3]. The pass travels behind the backboard (y ≈ 3; the board is at y = 4) with about 3 ft or more of clearance from X4, X5 and 5.
- Without the drift, clearance is about 2.4 ft and the line grazes the end of the board.
- The demonstrated option is now Drift (action `drift`). Slide up stays as a potential path.

**Spacing.** 5 and X5, X1 and 1, and the label positions were separated to at least 2.8 ft.

**Commentary**
- Teach blocks for all six situations now cover depth, open versus accessible, and the coaching questions from the brief.
- Added "How deep did the drive get?" to the stage lines and the record's observe list.
- Added a Drift option to the record. The Pitch-Back and Weak-side pass conditions now depend on depth.
- The existing cues are unchanged.

**Docs.** Curriculum standard v1.4 (§2.1 row, §2.2 rule, §2.7 paragraph), project status. The backlog is unchanged; Scenario Navigation stays High and Next.

**Validated (browser)**
- One pass at 1440×900: all six situations open at Ready and reach their decision, and all nine continuations play to Complete.
- At 820×1000: decision and delivery frames for Corner help, Interior help (dump-off and window closes), Beaten, 45 Cut and Contained were inspected.
- Library still shows 6 concepts, and navigation shows Overview, Basketball IQ and Play Studio.
- No console errors.

**Not checked:** other viewports, themes, presentation mode, and Help recovers and Maintain Dribble frame by frame.

## 2026-12-13 — Publication readiness correction

**Rule change.** Visibility changed from "visible unless planned" to "visible only when explicitly approved". It is the same `coachReady()` function: it now returns true only for records with `coachVisible:true`.

**Approved.** `coachVisible:true` added to six records:
- `pg-01` Wing Entry & Cut Through, `pg-02` Dribble Handoff, `pg-03` High 5 Entry;
- `OA-R001` Baseline Penetration, `OA-R002` Middle Penetration, `OA-R003` Help Defender Reads.

**Now hidden as standalone entries (data unchanged)**
- All 13 published action definitions.
- Defensive Denial, Penetration Containment and Push/Pull.
- The composite `oa-1` "Initiate the Offense" (not in the approved list).

**Applied to**
- The Offensive Activation lesson list. A hidden current play falls back to Wing Entry. Play Studio still lists every play.
- Coaching Resources: empty groups are skipped, and the navigation entry is hidden while there are no approved resources. The route and renderer are kept.

**Embedded instruction:** unchanged. No scene, option, outcome or commentary was edited. Docs: design standard §11 (v1.8), project status.

**Validated (one browser pass, 1440×900 dark)**
- Main navigation: Overview, Basketball IQ, Play Studio.
- Overview explore cards: Activation and Reads only.
- Library: 6 concepts; category filters All, Activation, Reads; status filters All, Interactive, Reference. Searches for Screen Down, Push, Denial, Containment and Initiate return 0.
- `#rules/OA-F006` falls back to Baseline Penetration.
- Lesson navigation shows only the three Reads.
- The `#/resources` route still renders, now with no sections.
- Activation list: the three approved plays.
- Help Defender Reads still offers Maintain Spacing, Lift, Drift, Screen Down, Backdoor and 45. Baseline Penetration still includes Circle to Middle and Pitch-Back.
- Play Studio: 11 plays with edit, duplicate and export controls.
- No console errors after fixing a load-order error introduced and caught in this pass.

## 2026-12-13 — Coach-facing visibility and content cleanup

Backup: `backups/2026-12-13-pre-visibility-cleanup/`.

**Mechanism.** One shared rule, `coachReady(kind, record)`, uses existing status metadata. A record's own `coachVisible` overrides it. `catalog()` now returns visible items only, while `catalogAll()` keeps the full inventory. No identifiers, data formats or storage keys changed, and no content was deleted.

**Hidden from coaches**
- Principles OA-F001 to OA-F005 (name-only placeholders).
- Planned actions: Retreat Dribble, Change Direction, Pivot & Protect.
- The "Potential containment actions" resources group.
- The Planned status filter.
- Empty lesson-navigation groups, and their "Coming soon." rows.
- The "Coming later: interactive animation and player perspective" block on reference concepts.

**Applied consistently**
- Overview explore cards (categories with visible content only).
- Library cards, search, status and category filters, and counts.
- Lesson navigation and its Supporting header.
- Coaching Resources: actions, and Principles only when present.
- My Playbook: saved items that are temporarily hidden are kept in `ciq-bookmarks` but not listed, and the count reflects visible items.
- The old-bookmark migration still maps every item.
- A hidden lesson reached by hash, saved state or link falls back to the first visible interactive lesson (Baseline Penetration).

**Kept visible**
- 6 interactive lessons.
- Reference concepts Defensive Denial, Penetration Containment and Push/Pull.
- 13 action definitions.
- Play Studio (create, edit, export), presentation mode, and existing related links (all point to visible lessons or plays).

**Docs:** design standard §11 (v1.7), project status, this entry. The backlog is unchanged.

**Validated (one browser pass, 1440×900 dark)**
- Main navigation: Overview, Basketball IQ, Play Studio, Coaching Resources.
- Overview: no Planned chips.
- Library: 23 concepts; filters All, Interactive, Reference. Searches for "Floor spacing" and "retreat" return 0.
- Principles filter shows Push/Pull only.
- `#rules/OA-F001` falls back to Baseline Penetration.
- Lesson navigation has no empty groups or Coming soon rows.
- Push/Pull and Penetration Containment open without the future preview.
- Resources: two action groups (13 cards) and Principles.
- Play Studio controls are present.
- No new console errors.

**Not checked:** the hidden-bookmark path with real saved data (not created, to avoid touching user data), other viewports, themes and presentation mode.

---

## 2026-12-13 — Baseline Penetration (OA-R001): interactive lesson

Backup: `backups/2026-12-13-pre-baseline-penetration/`.

**New scene `rule-oa-r001`, linked from the OA-R001 record**
- **Alignment** (basket at the top): 1 right wing with the ball, 2 high right slot, 3 left wing, 4 left corner, 5 left low block. 1 drives baseline on a curve, and 2 fills the right wing behind every drive.
- **Six situations, nine continuations:**
  - Primary defender beaten: Finish.
  - Interior help commits: Dump-off and finish, Help recovers, Window closes (pitch-back).
  - Weak-side corner help: 4 slides up to the window, then pass and shot.
  - Weak-side wing help, lane open: 45 Cut and finish.
  - Weak-side wing help, 5 in the middle: Maintain Spacing, dump-off to 5.
  - Penetration contained: Pitch-Back, Maintain Dribble.
- **Spacing:** every shot ends with rebounding and floor-balance movement.
- **Commentary and Coaching Details:** each situation has a teach block covering observe, understand, explained-only considerations, coaching points, when to reconsider, cue and questions. Coaching Details follow the active situation.

**Library and rule record**
- New action **Circle to Middle** (`circleToMiddle`).
- The OA-R001 record was rewritten:
  - options with action keys;
  - responsibilities for all five players;
  - related links to Help Defender Reads and Middle Penetration, through the existing `animations` links.

**Shared code (small, backward-compatible)**
- A look can set its own `focus` and `perspective`, so the highlighted player and "You are Player N" follow the situation.
- `read.lookWord`, `read.lookNote` and `read.looksLabel` let a scene say "Situation" and "Different Defensive Situation". Help Defender Reads and Middle Penetration are unchanged.

**Docs**
- Backlog: Instructional Scenario Navigation & Discoverability (High, before coach beta).
- Project status updated.
- Curriculum standard v1.3: Circle to Middle; open is not accessible; complementary interior movement.

**Validated (one browser pass, 1440×900 dark):**
- Each situation opens Ready and plays to its decision. The potential paths in Corner help and both wing situations were checked.
- All nine continuations play to Complete.
- Passing lanes were inspected at delivery for the dump-offs, the corner pass and the 45 cut. The geometry was also checked numerically against every defender and 5.
- Behaviour:
  - Try another option returns to the decision.
  - Replay plays again.
  - Different Defensive Situation cycles back to situation 1, paused.
  - Different Defensive Reaction cycles the three interior-help outcomes.
- Help Defender Reads and Middle Penetration still load with their own wording and perspective. The related link opens Help Defender Reads.
- No new console errors.

**Not checked:** other viewports, themes, presentation mode, the library card or thumbnail for OA-R001, and other lessons.

---

## 2026-12-13 — Help Defender Reads: foundational basketball refinement

Backup: `backups/2026-12-13-pre-hdr-foundational-refinement/`.

**Representative situations.** Five situations replace the previous four looks. Each keeps the approved alignment and shows the developing action before the pause.
- **Sinking into help: middle drive.** Maintain Spacing replaces Lift as the demonstration. Two reactions:
  - Help commits: 3 stayed wide, so X3's closeout is long and 1 kicks it out.
  - Stunt and recover: there is no pass to force, so 1 uses 2's outlet.
- **Sinking into help: perimeter dribble (new).** 1 dribbles toward the right wing and 2 pushes to the corner. 3 lifts along the arc into the vacated top, and 1 reverses the ball through an open window. This replaces the previous primary Lift demonstration.
- **Overplay / denial.** Options are preserved. New Backdoor reaction, **Corner help**:
  - X4 commits to the cutter.
  - Trailing X3 sits in the skip lane to the corner, so 4 lifts into the wing 3 vacated.
  - 1 passes to 4, who shoots. 3 and 5 rebound, and 1 gets back for balance.
  - Playback pauses after X4 commits.
- **Lost visual awareness and Balanced position.** Animations are preserved; wording is refined.

**Engine.** New optional phase flag `pause`: `play()` stops after that phase, and Play continues. Only Corner help uses it.

**Commentary and library**
- Teach blocks were rewritten around observe, understand, considerations, coaching points, when to reconsider, cue and questions.
- Coaching Details now show "When to reconsider" and "Coaching cue". The comparison is retitled "Compare all defensive looks".
- Action library wording updated:
  - Lift: help position is not the reason by itself.
  - Backdoor: denial creates a potential opportunity; player capabilities affect the choice.
  - 45 cut: lost awareness is not a guaranteed lane.
- New cues:
  - "Don't give away an advantage you already have."
  - "Fill space with purpose."
  - "Your cut can get someone else open."
  - "See the numbers. Read the space."
  - "Screen to get someone open. Read to get yourself open."

**Docs**
- Curriculum standard v1.2: player capabilities and offensive threat (§1, §2.1); the arrival rule (§3); §7 status.
- Backlog, project status and this entry.

**Validated (one targeted browser pass, 1440×900 dark):**
- Situation 1: decision paths (Lift, Screen Down, hold). Both reactions play to Complete.
- Situation 2: decision paths, and Lift plays through the pass.
- Corner help: pauses after X4 commits; the pass lane is clear at delivery; plays to Complete.
- Situations 4 and 5: 45 cut and Screen Down play to Complete.
- Try another option returns to the decision, and Coaching Details follow the look.
- No new console errors.

**Not checked:** the other four Backdoor reactions and Screen Down reactions (unchanged), Overplay Lift and Maintain Spacing, other viewports, themes, presentation mode and other lessons.

---

## 2026-12-13 — Foundational curriculum completed (documentation only)

- **`BASKETBALL-CURRICULUM-STANDARD.md` v1.1:**
  - Full principles: Defensive Recognition (six dimensions, vocabulary, help positioning vs commitment), Passing Angles & Windows (angle, lane and window; passer and receiver roles), Swinging the Floor / Ball Reversal (changing the point of attack, advantage types, closeout reads).
  - Recurring themes (§3.1) and a coaching cue table (§5).
  - The 8-stage learning pathway replaces the 7-step proposal (§6).
  - Instructional animation standards and the future evaluation of defender orientation indicators (§8).
- **`PRODUCT-BACKLOG.md`:** foundational lessons, connected curriculum, proposed drill concepts and orientation indicators consolidated.
- **`PROJECT-STATUS.md`:** all nine foundational concepts approved. Next priority: the Help Defender Reads review.
- **No application code, animations or data changed.** No browser testing.

---

## 2026-12-13 — Basketball curriculum foundation (documentation only)

- **New `BASKETBALL-CURRICULUM-STANDARD.md`:**
  - Core teaching philosophy.
  - Foundational principles: Floor Spacing, Push/Pull with Maintain, Single/Double/Triple Gaps, Purposeful Movement, Timing.
  - Upcoming priorities: Defensive Recognition, Passing Angles & Windows, Ball Reversal.
  - Instructional layers (Principles, Reads, Actions, Representative Possessions).
  - Interactivity and coaching commentary standards.
  - Proposed coach learning pathway.
  - Help Defender Reads review items.
- **`PRODUCT-BACKLOG.md` consolidated:** curriculum priorities, pre-launch experience, Court Explorer, player simulator, drills, Play Studio, telestration.
- **`PROJECT-STATUS.md`:** curriculum and product direction updated.
- **Cross-references:** `README.md` and `DEVELOPMENT-STANDARD.md` now point to the curriculum standard.
- **No application code, animations or data changed.** No browser testing (documentation only).

---

## 2026-12-13 — Help Defender Reads: targeted corrections

- **Potential paths restored at the read**, separate from the animated options (`decision.potential`):
  - Sunken: Lift, Screen Down, Maintain Spacing.
  - Overplay: Lift, Screen Down, Backdoor, Maintain Spacing.
  - Lost awareness: Lift, Screen Down, 45 cut, Maintain Spacing.
  - Balanced: Lift, Screen Down, Maintain Spacing.
  - Maintain Spacing is a marker with no arrow. The paths show during the pause, clear when an action is demonstrated, and return with Try another option.
- **Coaching Details follows the active look.** "This defensive look" shows the look's name, playable demonstrations, explained-only options, coaching points and questions. "Compare all four defensive looks" is an optional, collapsed reference, using descriptive names. The previous always-open four-look section was removed.
- **Docs:**
  - New `PRODUCT-BACKLOG.md`.
  - PROJECT-STATUS next-initiative reference corrected (Baseline Penetration).
  - DEVELOPMENT-STANDARD validation rules updated.
- **Validated (one targeted check):**
  - Look 3 shows four paths at the read.
  - Only the selected cut animates, and the paths return at the decision.
  - Coaching Details switches with the look (Sunken → Overplay → Lost awareness), and the comparison holds 4 looks.
  - No new console errors.

---

## 2026-12-13 — Help Defender Reads: instructional refinement (awaiting basketball review)

**Backup:** `backups/2026-12-13-pre-help-defender-refinement/`.

- **Four representative defensive looks**, switched with "Different Defensive Look" (always available; each switch opens paused):
  1. **Sunken into help** (new): the read comes mid-drive as X3 sinks. Demonstrated: **Lift**, made with the penetration. X1 cuts the drive off, 1 passes 1 → 3, and X3 closes out late.
  2. **Overplay / denial**: the previously approved look, with its Lift, Screen Down (2 outcomes), Backdoor (4 outcomes) and Maintain Spacing options, unchanged.
  3. **Lost visual awareness**: the cut-off lead-in, with X3 turned to the drive. Demonstrated: **45 / Blind-side Cut**, reusing the authored 45-cut branch (X4 helps, kick-out to 4). X3 now stays above the kick-out line, and X4's help spot was moved off 3.
  4. **Balanced position**: X3 sees ball and man. Demonstrated: **Screen Down** (approved outcomes) and **Maintain Spacing** (pitch-back to 2).
- **Commentary per look:**
  - Blue defensive labels: look name and Observe. Gold offensive labels: Understand, the question and options.
  - A "Demonstrated" line names the playable options; an "Also consider · explained, not animated" list covers the rest.
  - The look name appears only once X3's positioning is visible.
- **Coaching Details:** a new "Defensive looks and coaching points" section per look (coaching points, coach-led questions), and an instructional note. The options now separate Backdoor (denial) from 45 / Blind-side cut (lost awareness).
- **Action library:** new `blindSideCut` action. Backdoor's description no longer covers lost awareness.
- **Removed** the four unoffered draft looks (Look 1–4) from the scene. The approved 45-cut and lift ideas were reused in the new looks.
- **Docs:** DEVELOPMENT-STANDARD §14 (instructional philosophy, selective interactivity, future drills, priorities).

**Validation (1440×900, dark):**
- All four looks played to Complete with each demonstrated option.
- Look switching stays paused.
- Overplay's options and Different Defensive Reaction still work.
- Coaching Details sections render.
- Spacing reviewed visually on the Sunken lift, the blind-side cut and the Balanced screen.
- No console errors from this change.

**Not tested:** other viewports and themes, presentation mode, other lessons.

**For basketball review:**
- X3 sink, turn and balanced positions.
- Lift timing with the drive.
- Look 3's kick-out angle from the nail to the corner.
- Whether Sunken and Lost awareness each need a second playable option.

---

## 2026-12-13 — Development efficiency requirements (documentation only)

- **`DEVELOPMENT-STANDARD.md` §11:** new "Validation scope and efficiency" rules:
  - Validation is proportional to the scope and risk of the update.
  - Routine layout changes are tested at no more than two desktop viewports, in the default theme.
  - Affected animations are checked for movement, spacing, timing and instructional accuracy.
  - There are no automatic sweeps across every viewport, theme, lesson or mode.
  - Full regression testing is for milestones or explicit requests.
  - Existing implementations are reused.
  - Each update is one pass, then a stop for review.
- **Substantial development** no longer requires the full regression list on every change.
- **No application changes and no browser tests.**

---

## 2026-12-13 — Teaching workspace usability refinement (awaiting review)

**Correction (same day):** Offensive Activation was aligned to the approved Help Defender Reads layout. The commentary column now fills the remaining width (`minmax(320px,1fr)`, left-aligned, no centred outer margins), and the decision-panel reserve dropped from 176 px to 96 px. When a decision opens, the stage scrolls the options into view. The canvas is now 552 → 644 px at 1440×900 and 401 → 493 px at 1366×768 (lessons: 658 / 526). This was a targeted visual check only, with no full regression run.

**Correction 2 (same day):** a lesson that opens on a decision (Initiate the Offense) now opens at the top with the court in full view. The decision scrolls into view only when playback reaches it. Checked at 1440×900 and 1366×768.

**Backup:** `backups/2026-12-13-pre-workspace-usability/` (`index.html` and `docs/`, with a checksum manifest).

**Offensive Activation workspace (desktop, 861 px and wider)**
- **Court column fits the court.** The column is sized from the court's own proportions (52 × 45.4 ft drawing), instead of stretching to the free width and letterboxing the court on wood. `size()` measures the stage at full width, then steps the canvas down until the stage, decision panel included, fits the window height. The minimum is 330 px. The court geometry, colours, coordinates and drawing are unchanged.
- **Commentary takes the recovered width.** The grid is `auto minmax(320px,560px)`, centred. The commentary card now starts level with the top of the court; it started 182 px lower before.
- **Lesson navigation collapses during a lesson.** It closes on entering Activation and on choosing a lesson. A compact "Show lessons" control opens it. Opening or closing it does not change playback, the decision state or the reads trail (checked in the browser at a live decision).
- **No duplicated title.** The stage title is hidden, because the commentary card already shows it.
- **Defense toggle and movement key** sit as one line under the commentary (`placeCourtOptions()`), so they no longer take height from the court column. On phones, tablets and every other route, Play Studio included, they stay in their original places below the player.
- **Decision panel** grows to fit its options (minimum 176 px, which the fit reserves). The step note is hidden while a decision is open, the options sit side by side, and `revealDecision()` scrolls the stage so the options are fully visible.
- **The phase label** (`#phLbl`) is hidden, because the commentary highlights the current step.
- **Narrow court column** (under 430 px wide): a container query compacts the top buttons and the playback bar so each stays on one line.

**Basketball IQ lessons**
- **Coaching Details is never clipped.** `size()` reserves the closed Coaching Details summary below the court, and the summary is compacted (44 px target, smaller top margin). Opened, it scrolls inside the lesson panel.

**Middle Penetration contextual questions** (commentary and decision prompt)
- Beaten (no help): "How can I use my advantage?"
- X5 commits (interior help): "How can I capitalize on the help?"
- X3 helps (perimeter help): "Where has the advantage shifted?"
- Contained (cut off): "How can I maintain or recreate an advantage?"
- The commentary shows the current reaction's prompt at the decision.

**Before and after** (court markings, 50 × 42 ft, measured in the browser; Activation at High 5 Entry idle, lesson at Help Defender Reads)

| Viewport | Activation court before → after | Side wood beside the court | Defense visible | Lesson court before → after | Coaching Details visible |
|---|---|---|---|---|---|
| 1920×1080 | 729×612 → 729×612 | 108 → 15 px | no → yes | 889×747 → 830×698 | no → yes |
| 1440×900 | 531×446 → 531×446 | 163 → 11 px | no → yes | 690×580 → 632×531 | no → yes |
| 1440×768 | 385×324 → 385×324 | 236 → 8 px | no → yes | 563×473 → 506×425 | no → yes |
| 1366×768 | 385×324 → 385×324 | 202 → 8 px | no → yes | 563×473 → 506×425 | no → yes |
| 1280×720 | 333×279 → 317×266 | 189 → 6 px | no → yes | 511×429 → 453×380 | no → yes |
| 1024×768 | 385×324 → 385×324 | 45 → 8 px | no → yes | 563×473 → 506×425 | no → yes |
| 768×1024 | 677×569 → 677×569 | unchanged | yes → yes | 706×593 → 706×593 | natural scroll |
| 390×844 | 342×288 (unchanged) | unchanged | yes → yes | 342×288 (unchanged) | natural scroll |

**Validation (real browser, `index.html` served from 127.0.0.1)**
- **All eight viewports:** Initiate the Offense, Dribble Handoff and High 5 Entry played through every decision to Complete. Each decision's options were fully in view. Defense was visible and 44 px tall, and the Defense control was still visible at the end. Lesson controls, Coaching Details (open, last item scrolled into view, closed), the IF banner and the decision options were checked for Help Defender Reads and Middle Penetration. No horizontal overflow anywhere. No autoplay: every lesson opened at Ready.
- **Middle Penetration:** Different Defensive Reaction cycled all four reactions. Each showed its own IF, question and options.
- **Navigation:** opened and closed at a live Dribble Handoff decision. The status, time and reads trail were identical before and after. Choosing a lesson collapses it again.
- **Play Studio (1440×900):** Defense and the key are below the player as before. The stage width is automatic, the grid is unchanged (860 / 380 px) and the canvas is 858×482, as before.
- **Presentation (lesson):** court 658 → 822 px wide, decision reached with 4 options, back to 658 on exit.
- **Themes:** dark, light and hybrid looked at in Activation and lessons. Hybrid was used for the 1366×768 sweep.
- **Console:** no errors.
- **Screenshots:** `archive/review-screenshots/2026-12-13-workspace-usability/` (8 images, before and after).
- **Test data:** browser storage was snapshotted and restored. The theme is back to dark.

**Not tested:** real browser full screen in Activation (a script cannot enter full screen without a real click), real touch devices, screen readers.

**Limitations**
- **1280×720:** the Activation court is 16 px narrower than before (317 versus 333), because the playback bar and decision panel are now kept on screen; before, they were below the window.
- **Lesson courts are about 57 px narrower** at desktop sizes, because the closed Coaching Details summary is now reserved on screen.
- **Initiate the Offense** opens on a decision, so the stage scrolls to show the options; the commentary starts lower there.
- **Touch targets:** Defense and Coaching Details are 44 px. The Activation playback buttons are still 36–40 px.

---

## 2026-12-13 — Instructional refinement & Offensive Advantage Framework (awaiting basketball review)

**Backup:** `backups/2026-12-13-pre-advantage-refinement/` (`index.html` and `docs/`, with a checksum manifest).

**Help Defender Reads — Backdoor, X5 helps** (Look 5 → Backdoor)
- **Preserved:** the alignment, 1's drive cut off at the nail, 2's lift to the pitch-back spot, the `BD_CUT` path and X5's help.
- **Different Defensive Reaction now cycles four reactions:**
  1. Lane open (unchanged).
  2. Interior help (Outcome A).
  3. Help recovers (Outcome B, new).
  4. Both denied (Outcome C).
- **3/X5 overlap:** X5's help spot (`BD_X5`) moved from (-3.6, 9) to (-2.2, 8.8). X5 is now in front of the cut, 3.05 ft from 3 at the closest sampled point (it was 1.98 ft).

**Outcome A — Interior help: 5 receives and finishes**
- **Interior pass (1.2 s):** 1 → 5. 5 steps to (3.4, 6.2); X5 is still out of position at (-0.8, 8.8).
- **Shot (1.5 s):** 5 goes up. 3 steps to weak-side rebounding position at (-5.4, 4.8), on the far side of the rim and inside X3 at (-7.8, 8.4), out of 5's finishing lane. X5 contests late from (1.2, 8). 1 drops back to (1.4, 25.6) for balance, with X1 following. 4 holds the corner and 2 holds the pitch-back spot.
- **No continuity rotation** during the finish.
- **Commentary** says it is a good look, not a guaranteed basket, and that 3's job changes once the shot goes up.
- **Cue:** "You don't need to receive the basketball to create an advantage."

**Outcome B — Help recovers: 5 receives but cannot finish (new)**
- **Interior pass (1.3 s):** X5 recovers in front of the rim at (1.2, 5.2) and X4 sinks into the lane at (-4.4, 11.6). A "Recovers" label marks X5.
- **Clear (1.3 s):** 5 protects the ball, stepping out to (4.6, 7.8). 4 lifts from the corner to the wing at (-20.4, 16.4), into the space X4 left. 3 starts 0.35 s later along the baseline.
- **Fill (1.2 s):** 3 fills the corner.
- **Timing:** sampled positions show 4 leaving the corner (more than 4 ft away) 1.1 s before 3 arrives.
- **No pass or shot is forced.**
- **The outcome IF** ("IF the help recovers to 5…") appears only after the recovery phase (`revealAt:2`).
- **Cue:** "Your responsibility changes as the advantage develops."

**Outcome C — Both denied**
- **Kept:** X5 takes the cut, X2 rotates to 5, and 1 → 2 (the pitch-back X2 left open).
- **Changed:** 3 no longer reverses to the wing; 3 clears the interior along the baseline to the corner. 4 lifts higher than in B, to the wing 3 vacated at (-18.8, 20.2), as the reversal spot. 1 relocates to the top. X4 is placed explicitly at (-16.4, 16.4) so it does not cross X3.
- **Difference from B:** the ball is on the opposite wing, so 4 fills the reversal spot rather than a low outlet. 4 leaves the corner 1.2 s before 3 arrives.

**Terminology:** 1 → 5 is called an interior pass throughout; pitch-back means only the perimeter outlet.

**Commentary hint:** now counts reactions ("four ways") instead of capping at three.

**Middle Penetration:** the decision question is now "How can I use my advantage?" (stage `decide.q` and all four reactions' prompts). Nothing else changed.

**Instructional header:**
- Removed the classification and descriptive sentence (`#lbDesc`, its CSS, and the now-unused `firstSentence`).
- The breadcrumb, title, Lessons, bookmark and Present controls remain.
- Lesson data (`type`, `objective`) is unchanged.

**Docs**
- **Development Standard:** §12 continuity rules (capitalize first; responsibilities change on the shot; no forced identical movement); interior pass vs pitch-back terminology; new §13 Offensive Advantage Framework.
- **Design Standard:** 1.5, §10.8 Instructional header.

**Validation**
- **Real browser, localhost:**
  - Played and paused Outcome A at the end of the cut, during the interior pass and during the shot.
  - Played Outcome B at the recovery and at the end; confirmed its IF stays hidden until the recovery.
  - Played Outcome C to completion.
  - Different Defensive Reaction cycles all four reactions and wraps, each loading paused at 0:02. Replay repeats the selected reaction. Try Another Option returns to the four-option decision.
  - Middle Penetration shows the new question in all four reactions, which load at Ready; all three no-help responses complete.
  - Header checked at 1440 px (Dark, Light), 1024 px and 375 px (Hybrid) with no overflow.
  - Library thumbnails 29/29; no console errors.
  - localStorage was snapshotted and restored.
- **Automated frame sampling** (2.5% steps, temporary debug copy, deleted):
  - In every new or changed phase, offense–defense is at least 2.33 ft (5–X5 as X5 recovers), offense–offense at least 8.5 ft, and defense–defense at least 3.6 ft.
  - `__pbCheck` is clean for rule-oa-r002, rule-oa-r003, oa-1 and pg-01/02/03.
  - The last X5 adjustment in A, (0.6, 8.6) → (-0.8, 8.8), was checked by playback, not re-sampled.
- **Not tested:** screen readers; touch playback of the new reactions.

**Limitations**
- **Backdoor sell step:** 3 passes about 1.25 ft from X3 at the plant. This comes from the preserved cut and the shared cut-off phase, and was left unchanged.
- **"Contained" reaction:** it also asks "How can I use my advantage?".

**Screenshots:** `archive/review-screenshots/2026-12-13-advantage-refinement/` (9 images).

## 2026-12-13 — Basketball instructional refinement (awaiting basketball review)

**Backup:** `backups/2026-12-13-pre-instructional-refinement/` (`index.html` and `docs/`, with a checksum manifest).

**Help Defender Reads — Backdoor, "IF X5 helps on my backdoor cut…"**
- **Unchanged:**
  - The alignment and the drive cut off at the nail.
  - 2's pitch-back spot.
  - 3's backdoor cut (`BD_CUT`).
  - X5's help.
  - The 1 → 5 drop-off and 5's finish.
- **Drop-off phase** (1.2 s → 1.3 s): 4 lifts out of the corner to the wing, from (-20.9, 4.4) through (-21.6, 8.6) and (-21.4, 12.8) to (-20.4, 16.4). 3 starts 0.35 s later, continuing along the baseline to (-12.6, 4.2). X3 trails to (-12.6, 10.4).
- **Finish phase** (1.1 s → 1.3 s): 3 fills the corner at (-21, 4.3). X3 ends at (-16.4, 7.4), between 3 and the basket. X4 follows 4 automatically.
- **Previously** 3 reversed back to the wing at (-19.5, 18).
- **Commentary:** "X5 leaves 5 to take away your cut, so the passing window to 5 opens and 1 drops it off. You continue through to the corner as 4 lifts into the space you left, keeping the spacing and giving 1 another outlet."
- **Cue:** "Your cut can create an advantage for a teammate even when you don't receive the ball."
- **No extra passes added.** 4's lift is a potential outlet only.

**Alternative defensive reactions**
- "Different Defensive Reaction" replaces:
  - "See another outcome" (Help Defender Reads' automatic outcomes).
  - "See another defensive reaction" (Middle Penetration's reactions).
- The button tooltip reads: "Explore how the same offensive action creates different opportunities when the defense reacts differently." The commentary hint was updated to match.
- Try Another Option and Replay are unchanged. Loading a reaction still pauses.

**Middle Penetration — no help**

| | Original | Revised |
|---|---|---|
| Lead-in | One 2.4 s drive | 1.2 s attack (X1 in front) + 1.0 s turning the corner (X1 trailing on the hip) |
| Decision frame: 1 | (1.6, 13.6), deep in the lane, about 8 ft from the rim | (2.2, 16.4), just inside the free-throw line |
| Decision frame: X1 | (0.4, 17.4), behind | (4.8, 18.2), a step behind on the hip |
| Help shown | Fixed positions, no change visible | X5 sags toward the drive during the attack, then returns to 5 as 5 slides along the baseline. X3 and X4 stay home |
| Phase note before the decision | "1 beats X1 middle. Nobody helps. …" | "1 attacks the middle. X1 stays in front…", then "1 turns the corner and gets a step on X1…" |
| Court label | "Beaten" on X1 | None (the Outlet label is kept, as in every reaction) |
| Decision IF | "IF I beat my defender and no help comes…" | "IF I get past my defender…" (the outcome IF is unchanged) |
| Responses | Finish, Pitch-Back, Maintain Dribble | Unchanged. Finish drive 1.0 s → 1.3 s from the new spot. Maintain Dribble split into a hold (X1 catches up) and a back-out, so X1 no longer passes through 1 |

**Reasoning**
- The old frame paused with 1 already deep in the lane. Together with the note and label, it answered the read: the finish was already under way and "no help" had been announced.
- The new frame comes after the key defensive information is visible: X1 is beaten and the help is not coming. It comes before the drive commits to the rim.
- Finish, Pitch-Back and Maintain Dribble all remain legitimate to consider. The outcomes still explain the trade-offs.
- The other three reactions are unchanged.

**45 Cut — "See the numbers"**
- **The `cut45` action:**
  - The cue "See the numbers. If you can see the back of your defender's jersey, they have turned toward the ball: a possible 45-cut opportunity." is listed first.
  - Five checks were added to Consider, framed as "a cue to read, not an automatic cut".
- **Baseline Penetration's 45-cut option:** gains the cue and a "realistic passing opportunity" condition.
- **No interactive 45-cut lesson** was created. The cue is recorded as a requirement in the Development Standard (§12).

**Development Standard:** new §12, Instructional principles. Terminology was updated in §3 and §6, and in the Design Standard §8.

**Validation**
- **In a real browser (localhost):**
  - Played the Backdoor reaction; stepped and paused it frame by frame; screenshots taken.
  - Different Defensive Reaction cycles Lane open → Interior help → Both denied → Lane open, loading paused at the decision (0:02).
  - Try Another Option returns to the four-option decision. The Play guard still holds. Replay works.
  - Middle Penetration "no help": paused mid-attack and at the decision frame. All three responses complete with their authored outcomes.
  - The other three reactions load paused ("Ready 0:00") with their original options.
  - The 45-cut cue appears in Coaching Resources and on Baseline Penetration.
  - Regression: library thumbnails 29/29; Dribble Handoff activation completes; lesson court 718 px and presentation 822 px; no console errors.
- **Automated frame sampling** (engine positions every 5% of each phase, run on a temporary debug copy, not shipped):
  - X5-help reaction: no teammates closer than 10.7 ft during the rotation. 3 and 4 never closer than 12 ft, so the corner is empty before 3 arrives. 1–2 pitch-back spacing is unchanged at 17.9 ft.
  - Middle Penetration "no help": offense–defense minimum 2.04 ft (the original drive was 1.77 ft; the first revised draft was 0.73 ft and was corrected).
  - `__pbCheck` is clean for rule-oa-r002, rule-oa-r003, oa-1, pg-01, pg-02 and pg-03.
- **Not tested:** mobile and tablet playback of the changed sequences (layout code untouched); screen readers.

**Screenshots:** `archive/review-screenshots/2026-12-13-instructional-refinement/` (6 images).

## 2026-12-13 — Consolidation and authoritative baseline

**Project**
- Took a full recovery backup with checksums: `backups/2026-12-13-pre-consolidation/`.
- Verified statically that V4 contains every element ID, function, scene ID and rule ID from the original app and from V1–V3. Each version added code, apart from small listed shell and sizing substitutions in V1 and V2.
- **V4 adopted as `index.html`.** The original app, V1, V2 and V4 were archived with their filenames unchanged, except that the original `index.html` became `archive/applications/index-original.html`.
- New folder structure (`docs/`, `reference/`, `archive/`, `backups/`).
- Documentation:
  - Standards consolidated: Development Standard plus workflow (§11), Design Standard v1.4, Architecture v2.0.
  - New `CHANGELOG.md` and `PROJECT-STATUS.md`.

**Application (`index.html`)**
- **Concept pages:**
  - Internal record ID chips and "Status: …" text removed.
  - The details show type plus one Interactive / Reference / Planned chip, using the library's rule (`ruleAvail`, now shared with the catalog).
  - The planned text now reads "Planned concept. The full definition is coming soon."
- **Present:** the button and the P shortcut appear only for lessons with a court.
- **Notifications:** the "Choose an offensive option to continue" toast is cleared on leaving the lesson. The unresolved-decision guard is unchanged.
- **Home page:** the browser-storage footnote was removed. The Play Studio storage notice remains.

**Validated in a real browser, served from localhost:** see `PROJECT-STATUS.md`.

**Limitations:** activation playback buttons are under 44 px on touch layouts. This was already the case in V4 and was not changed.

## Integrated V4 — Coach experience simplification
*From `archive/reports/COACH-EXPERIENCE-SIMPLIFICATION-REPORT.md`.*
- **Compact Offensive Activation navigation:**
  - Single heading; "Interactive Lesson" and "Individual Actions" groups.
  - 36 px rows with play icons; Hide / Show toggle.
  - No search, filters, metadata or storage notice.
- Reads navigation search removed; main-navigation storage footer removed.
- Home order: Explore the offense above Featured.
- Edit, Duplicate, Delete, Export and share, and Open in Play Studio hidden outside Play Studio.
- The activation description moved about 280 px higher on desktop. Court sizes are identical to V3.

## Integrated V3 — Coach-first product experience
*From `archive/reports/PRODUCT-REFINEMENT-REPORT.md`.*
- **Dashboard:** "Read the game. / Create the advantage." hero, Learn / Create / Teach, Featured Basketball IQ, Explore the offense. No counts or activity.
- **Visual library:** concept cards with tactical thumbnails drawn from scene data, plus a category court where no honest scene exists.
- **Commentary typography** and the "Your decision" identity.
- **Play at an unresolved decision** no longer restarts the lesson.
- **Navigation:** reduced to Overview, Basketball IQ, Play Studio and Coaching Resources. My Playbook, My Team, player view and bookmarks hidden, with their data kept.

## Integrated V2 — Teaching workspace refinement
*From `archive/reports/TEACHING-WORKSPACE-REFINEMENT-REPORT.md`.*
- **Immersive lesson workspace:** 52 px lesson header, Lessons drawer, presentation mode with a side dock.
- **Larger court:** 1440×900 went from 648 to 717 px; 1024×768 from 387 to 585 px.
- Removed the "In this workspace" counts from the Overview.

## Integrated V1 — Court IQ integration
*From `archive/reports/COURT-IQ-INTEGRATION-REPORT.md`.*
- **Court IQ shell around the existing engine:** routes, dark / light / hybrid themes, Bebas Neue / Manrope / JetBrains Mono, global navigation.
- **New areas:** Basketball IQ library, My Playbook with bookmarks, Play Studio route, Coaching Resources, player view.
- Built on the project's newer `index.html`. That version already included Middle Penetration (four defensive reactions), the ball-handler actions, and fixes for switching lessons and court alignment.

## Original application (before Court IQ)
Preserved as `archive/applications/index-original.html`. Recovery copies from its development are in `archive/applications/index-checkpoints/`.

The app was titled "Basketball playbook". It contained:
- The Offensive Activation play library and player.
- The Offensive Reads knowledge library (`OA_RULES`).
- Interactive reads Help Defender Reads (the master prototype) and Middle Penetration.
- The play editor, with local and shared-playbook storage, and video / GIF / play-code export.

Its build rules are described in `docs/DEVELOPMENT-STANDARD.md`.
