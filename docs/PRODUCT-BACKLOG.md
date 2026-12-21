# Art of the Game | Product roadmap and backlog

The first section governs product direction, and is the only place the roadmap is kept. Everything after it is backlog: items, not instructions. Each item and each roadmap phase needs its own brief before work starts. Basketball content follows `BASKETBALL-CURRICULUM-STANDARD.md`; the concept inventory, coverage and gaps are in `BASKETBALL-CURRICULUM-MAP.md`. Initial commercial development is coach-first.

## Strategic direction and roadmap (approved 2026-12-16)

### Positioning
Art of the Game is a basketball education, teaching and development platform supported by coaching software.
- **Primary value:** helping coaches understand basketball, become better teachers, and develop players who recognize situations and make independent decisions.
- **How we compete:** on basketball understanding and connected developmental value, not feature count.
- **Feature overlap** with basketball.dev, Hoops Geek, Elite Hoops, CoachCanvas, FastDraw and other coaching products is expected. Interactive branching, animation and practice planning are enabling capabilities, not differentiators on their own.

### Product pillars
| Pillar | Role |
|---|---|
| Foundations | Understand |
| Basketball IQ | Explore |
| Drill Library | Reinforce |
| Practice Planner | Apply and Reflect |
| Play Studio | Create (temporarily out of the active product, 2026-12-17) |

Foundations and Basketball IQ are the primary differentiation. The active product focuses on Foundations, Basketball IQ, Drill Library and Practice Planner. Play Studio is temporarily removed from the active experience (navigation and Overview); its code, route and saved plays are kept for future development.

### Governing product principles
- Basketball understanding comes first.
- Compete on value, not feature count.
- Teach transferable concepts.
- Connect the instructional experience.
- Recognize before prescribing.
- Earn the interactivity.
- Protect previously approved basketball mechanics and instructional behavior.
- Grow basketball content faster than software.
- Standardize the experience, not the basketball.
- Easy to adopt, easy to use and easy to leave. Users own their original content and can take it with them (Design Standard §14).

**Evaluating a proposed feature.** Judge it by its contribution to basketball understanding, teaching effectiveness, connected curriculum, recurring coaching value and commercial competitiveness.

### Roadmap
**Phase 1 — Complete the Coaching Foundation** (current)
- Complete initial Practice Analytics. (Built and approved 2026-12-16.)
- Maintain and refine the Drill Library, Practice Planner and printing, based on actual use.
- Avoid unnecessary feature expansion.

**Phase 2 — Flagship Basketball Curriculum**
- Expand offensive foundations, activation, reads and individual actions.
- Prioritize offensive continuity and transferable decision-making.
- Develop a complementary defensive understanding curriculum, beginning with the approved Defensive Foundations concepts, one at a time.
- Restructure Foundations around a ground-up teaching progression, preserving approved content.
- Teach the relationships between space, defense, personnel, timing and advantages.
- *Backlog:* Curriculum priorities; Next; For basketball review.

**Phase 3 — Connected Player Development**
- Develop curated drills alongside their instructional lessons.
- Establish developmental progressions, from recognition through live application.
- Connect foundations, lessons, demonstrations, drills and sample practice plans.
- Develop a Player Development & Fundamentals curriculum that connects individual technique to understanding, decisions and drills.
- Eventually support discovering curriculum through basketball concepts and common coaching problems.
- *Backlog:* Player Development & Fundamentals; Connected Drill Library; connected practice drills; connected concept navigation; coach learning pathway.

**Phase 4 — Team Basketball**
- Expand man-to-man offense and defense, zone offense and defense, press, press break, transition and special situations.
- Develop a curated Play Library that illustrates basketball principles within structured plays.
- Prioritize understanding systems over memorizing predetermined movements.

**Phase 5 — Commercial Readiness** (may progress alongside curriculum development)
- Hosted product, accounts, cloud persistence, reliability, responsive usability, sharing, onboarding and subscriptions.
- User ownership and portability: exports, straightforward cancellation, and content retrieval before account deletion.
- Begin coach beta testing once a meaningful connected curriculum is available.
- *Backlog:* User ownership and portability; Pre-launch instructional experience, including the items marked "before coach beta".

**Phase 6 — Product Extensions**
- Play Studio with coach-created plays, actions, animations and decisions, exportable by the coach who made them.
- Player-facing basketball learning and decision-making.
- Additional collaboration capabilities, based on demonstrated demand.
- *Backlog:* Play Studio; player simulator.

**Not prioritized:** statistics, rotations, roster management and generic team administration, unless future evidence establishes meaningful product value.

**Future consideration: consolidate Purposeful Movement and Push / Pull (coach decision 2026-12-18). Not implemented.**
- Purposeful Movement is temporarily out of the active Foundations curriculum. It is gone from the Foundations home page, sidebar, learning sequences, cross-lesson links and Noblesville 7th West. Its address opens Foundations. All its content, diagrams and code are kept (`FDN_05`, `fdnDoc5`). Restore it by removing `5` from `FDN_OFF` and adding it back to `FDN_PARTS`.
- Proposal: fold Purposeful Movement and Push / Pull into one broader **Purposeful Movement** foundation, with Push, Pull and Maintain as concepts within it.
- Keep the emphasis on intentional movement, on maintaining useful positions, and on creating opportunities for teammates without receiving the basketball.
- Objective: reduce curriculum redundancy without losing instructional value. Push / Pull is not renamed, expanded or changed until this is briefed.

**Approved for future development, deferred: Open Motion and collective offensive decision-making (coach decision 2026-12-18).** Phase 2. Governing detail is in `BASKETBALL-CURRICULUM-STANDARD.md` §13.7. Nothing is built yet: no new pages, navigation, Foundations, lessons or animations until this is briefed. Current development priorities are unchanged.
- **New Foundation: Open Motion Principles.** A culminating offensive Foundation that connects spacing, awareness, gap recognition, timing, defensive recognition and off-ball movement. Core concepts: recognize the initiating action, anticipate the defensive response, complement teammate movement, and stay connected as the possession develops. It connects existing Foundations rather than repeating their content.
- **New Basketball IQ category: Motion.** Lesson opportunities:
  - playing off penetration;
  - off ball screens;
  - off perimeter dribble movement;
  - off ball reversal;
  - off cuts and away screens;
  - maintaining and recreating advantages.
- These lessons show how the same off-ball action can emerge from different initiating actions, depending on spacing, defensive positioning, teammate movement and available opportunities. Reuse and connect existing lessons and animations wherever appropriate.
- **Curriculum relationships:**
  - Foundations: understand the governing principles.
  - Motion: recognize and respond to developing offensive actions.
  - Offensive Activation: initiate actions that create advantages.
  - Movement & Execution: develop mechanics, coordination and timing.
  - Take It to the Court: reinforce understanding through purposeful practice and live decision-making.

**Temporarily deferred, not abandoned: practice tools (coach decision 2026-12-18).**
- Drill Library, Practice Planner and Practice Analytics are hidden from the user-facing navigation.
- The Overview's Develop with Purpose panel is removed: its practice plan preview, analytics graphic, commentary and links.
- Drill and practice links are removed from lessons ("Explore drill →", "Add to practice", the Backdoor lesson's Drills link) and from Noblesville 7th West.
- Visibility only:
  - Code, routes (`#/drills`, `#/planner`), drills, saved practices and analytics data are unchanged.
  - Drill animations inside lessons and on Noblesville 7th West stay.
- **Restore:** set `PRACTICE_ON=true` in `index.html`. The navigation, the panel and the links return together.
- **When reintroduced,** the Develop with Purpose panel must be significantly more compact than before. Its implementation (`ovPanels` Teach panel, `ovStats`, `ovSheet`) is kept for that.

**Deferred is not deleted.** Every earlier backlog item stays below. Items without a phase (Court Explorer, Film Study & Scouting, telestration, orientation indicators) stay under Future until they are evaluated.

### Development priorities
- After initial Practice Analytics, aim for about 70% of development effort on basketball curriculum, curated drills and connected teaching resources.
- Make content authoring more efficient without sacrificing basketball accuracy.
- Keep the three instructional formats (below). Use interactivity only where it meaningfully improves instruction.
- Develop content and its instructional experience together. Visual and UX refinement is continuous (`PRODUCT-DESIGN-STANDARD.md` §12), not a separate phase or a platform-wide redesign.

## Current
- **Basketball review of Baseline Penetration** (six situations, nine continuations) and of the Help Defender Reads refinement (five situations and Corner help), against curriculum standard §2, §7 and §8.

## Committed product direction: Connected Drill Library & Practice Planner (approved 2026-12-14)
**Status:** committed core component of Art of the Game, not an optional idea. Built 2026-12-15: Drill Library (pending review), Practice Planner with history (approved) and three print formats (approved). Maintain and refine from actual use (Phase 1); curated drills and lesson connections grow in Phase 3. Architecture notes: `PRODUCT-ARCHITECTURE.md` §8.

**Roadmap placement:** see the roadmap above. It replaces the six-step order recorded here on 2026-12-14.

**Instructional purpose.** Extend the coaching philosophy into a complete development cycle: See It → Understand It → Teach It → Reinforce It → Apply It → Reflect. It connects Foundations, Basketball IQ, instructional demonstrations, drills and practice planning. The aim is to help coaches turn basketball understanding into purposeful player and team development, not to provide scheduling software.

**Connected Drill Library**
- Drills and basketball concepts are linked many-to-many. One drill may reinforce several foundational principles, offensive reads, defensive reads and instructional actions.
- A developed drill supports:
  - instructional objectives;
  - setup and organization;
  - execution;
  - defensive constraints, where they apply;
  - coaching cues;
  - common mistakes;
  - progressions and regressions;
  - related basketball concepts;
  - visual or animated demonstrations, where appropriate.
- Coaches can find relevant drills from inside instructional lessons and add them to a practice plan.
- Proposed drill concepts are recorded under Future. They are not finalized drills.

**Practice Planner**
- Plans:
  - create, edit, save and duplicate them;
  - set a practice-level instructional emphasis;
  - print them in a print-friendly layout.
- Activities:
  - add drills straight from the Drill Library;
  - create and save custom drills;
  - add unrestricted custom activities;
  - reorder, modify and remove activities easily;
  - add coaching notes to each activity.
- Times and durations are calculated automatically.
- History:
  - historical practice records;
  - search and filtering of previous practices;
  - optional post-practice reflections.
- Data persists reliably.
- **Copy on use:** a coach can modify a drill inside their own plan without changing the library drill.
- **History is preserved:** a saved plan keeps its own drill content, durations, coaching notes and instructional emphasis. Later Drill Library changes must not silently rewrite historical records.

**Coaching philosophy**
- Coaches don't have to adopt our curriculum, drills, offensive philosophy or instructional sequence to use the Planner.
- Entirely custom practices are fully supported. Our instructional resources are offered where they help.
- The Planner supports coaching creativity rather than restricting it.

**Rosterly**
- Rosterly, our separate team-management product, is on hold.
- Its existing Practice Plans and Drill Library (in the original Rosterly `comms.html`) should be evaluated for reuse and adaptation rather than recreated unnecessarily.
- Before implementation, review its code, dependencies, data structures and reusable interface components. Adapt what's reused to the Art of the Game design language and the connected curriculum.
- Do not import unrelated Rosterly team-management functionality.
- The Planner must work independently of Rosterly.
- The location of `comms.html` is to be confirmed: it is not in this project folder.

## Committed product direction: three instructional formats (approved 2026-12-14)
Guiding principle: **Teach once. Reinforce in context. Use everywhere.**

- **Explain & Compare:** editorial instruction with comparative court illustrations (the Foundations).
- **Explain & Demonstrate:** editorial instruction with a focused, playable demonstration. First reference: Defensive Denial (OA-R004), Lab Experiment 03.
- **Explore & Decide:** interactive experiences with multiple decisions, defensive reactions and continuations (Help Defender Reads, Baseline Penetration).

These are instructional formats, not separate software systems.

**Future coaching connections (not built):**
- The Explain & Demonstrate format will support the Drill Library and Practice Planner.
- While preparing practice, coaches will review the relevant concept, its visual demonstrations and its talking points.
- One authoritative demonstration serves every context: lesson, drill, practice plan. It is referenced, never copied, so animation data is not duplicated.

## For basketball review (recorded, not scheduled)
- **Deferred: remaining Instructional Lab defensive starting positions** (recorded 2026-12-13). Perimeter dribble, Overplay / denial, Lost visual awareness and Balanced position are paused. Sinking into Help: Middle Drive is the coach-approved reference (tag `lab-approved-middle-drive`) for future Lab development.
- **X3 movement in Help Defender Reads:** coach concern recorded on 2026-12-13. Not changed during the restoration.
- **Switching vs. recovery across the other X3 starting positions** (outstanding basketball review, recorded 2026-12-13). Switching means the defenders exchange offensive assignments. Recovery means each defender returns to their original assignment after temporary help or disruption. The animation must show the reaction that is selected. Only the middle-drive Screen Down was corrected in the Lab. The other positions still pair "Defense recovers" with the authored switch animation and need review. Do not expand a correction to them without a brief.
- **Player body-orientation indicators** (possible future enhancement, not to be implemented yet): subtle indicators of screening angle, defensive positioning and footwork. Screen orientation is already authored as data (`back`) in the middle-drive Lab demos; it is not drawn yet.

### Help defense concepts (approved 2026-12-16, not scheduled)

- **X4 commits to deeper penetration:** X3 prepares to rotate to 4, and X4 recovers to 3 when appropriate.
- **Contextual X-out rotations** and collective defensive recovery.
- **Hybrid defensive engine:** automatic routine positioning adjustments combined with authored defensive decisions and instructional control.

- **HDR V2 screen down, future defensive response: X4 Goes Under** (coach brief 2026-12-17, not built). X4 goes under 3's screen instead of trailing, which opens a potential flare for 4. Retained for a later brief, with the curl and flare branches.

## Court positioning registry: phased migration (approved 2026-12-18)

The single source of truth is `AOTG_COURT` (see Development Standard §4). Inconsistencies are fixed by migrating one area at a time, not by correcting coordinates piecemeal across the site. Legacy constants are not replaced globally until their dependencies have been reviewed. Intentional offsets and custom alignments stay available where the basketball situation calls for them.

1. **Phase 1, done and approved 2026-12-18:** the registry, and the three Court Positioning & Terminology diagrams in Floor Spacing.
2. **Phase 2, Foundations: done 2026-12-20, awaiting coach review.** Foundations reads `FPOS` from the registry; defenders re-placed relationally; Help Defender Reads frames referenced, not copied. Originally: review each Foundations figure's spots against the registry. Move the ones that should match and record the intentional offsets.
3. **Phase 3, Offensive Activation and Basketball IQ** (carried from Phase 2: the Help Defender Reads R3 alignment, whose left corner at -20.9, 4.4 is only 1.1 ft beyond the arc, and NAIL; these also feed Foundations frames, which will follow automatically) (high wide slot: applied 2026-12-20 to Offensive Activation High Entry and Snap; the 7th West High Entry card follows in Phase 4): review the R3 alignment, NAIL (0, 19.6 against the registry nail at 0, 19) and the lesson starting spots.
   - **Phase 3A, Offensive Activation (pilot started 2026-12-20):** Wing Entry & Cut Through (`pg-01`) migrated and approved by the coach 2026-12-20. It reads the five-out template and registry destinations; its old NBA-court coordinates and courtMap conversion are retired. Dribble Handoff (`pg-02`) migrated and approved 2026-12-20. High Entry (`pg-03`) and Snap (`SNAP_SRC`, with its 4-on-4 Live and 3-on-0 drill consumers) migrated and approved 2026-12-20 (including the reworded phase notes), using the high slot toward high wide slot entry. **Phase 3A is complete.** The combined entry (`oa-1`) now starts from the registry five-out; `OA_START` and the Entry 02 spot constants are retired. All Offensive Activation spots come from `OA_REF`. Still to review in Phase 4: the 7th West High Entry practice card (`TOP_ENTRY`), which has its own alignment.
   - **Screen angle follow-up (Phase 3C):** the Help Defender Reads down screen (`LAB_SD_BACK`) is authored at 35 degrees to the baseline; the coach's provisional reference is 25–30 degrees. Review it when Help Defender Reads migrates.
   - **Phase 3C, Help Defender Reads interactive lessons (dependency recorded 2026-12-20):** Foundations still holds explicit copies of Help Defender Reads values, kept deliberately until the lessons themselves migrate: `FDN4_CD`, `FDN6_D`, `FDN4_C[1]` (3.5, 20), Timing's `t6early` 2 at (18.6, 20.6) (the `R3_PULL` end) and `t6late` 1 at (0.8, 18.8) (the drive end), and the simplified drive path points in those frames. Consolidate them onto the shared R3 data when the interactive lessons are migrated, then re-check the Foundations 04 and 06 frames.
4. **Phase 4, Drill Library and Team Development:** Zoom, Pistol, High Entry, Snap, the Movement & Execution drills and the drill records.
5. **Phase 5, dynamic positioning engine** (groundwork for the Game Dynamics Engine below): let the engine read its court geometry and named spots from the registry, through the Basketball Lab workflow.

## Noblesville 7th West: Team Development pilot (2026-12-20, coach review)

- **Done for review:**
  - the new opening principles (Space the Floor, Move the Ball, Move with Purpose);
  - the Playing Without the Ball section: four principles, the primary coaching question and one comparison drawn from the approved Help Defender Reads read;
  - Take It to the Court reframed as developing and applying the principles;
  - Help Defender Reads moved after it under Coaching Resources.
- **Phase 4, retained:** the larger Team Development architecture improvements (connecting the page's principles, lessons and practice activities more deeply; no new Motion category until a brief).
- **Four-diagram comparison (refined 2026-12-20, then again for defensive responsibilities):** Stationary offense, Screen down, Potential backdoor, Corner-to-wing flare. The concepts and presentation are approved; the basketball representation is still under coach review.
  - **Colour language:** blue for offensive movement and opportunities; rust dashed arrows for defensive potential movement and responsibilities. The rust arrows use the shared `drawDefPot`, the same style as the Foundations `dpot` arrows.
  - **Defense (updated 2026-12-20):** the four diagrams share `NB_OFFBALL_START`: 1 at the registry right high wing, 2 at the registry right low wing, and 3, 4 and 5 at the Help Defender Reads alignment (R3), with no offsets. The defense is the positioning engine with the ball at 1. They no longer read the Help Defender Reads frame, and no defender is moved to suit an action.
  - **Intentional exception, the flare screen:** the screen is placed on X3's recovery line to 3, about 3.4 ft from X3, with the bar across that path. This is authored in `nbOffBallDraw`, as the coach asked for it now. The **Corner-to-Wing Flare drill (`MPW_PLAY`) has the same problem**: its screen sits far from a defender in help. It is unchanged, and it should be reviewed with the shared screen and flare work.
  - **Internal notes:** the source line ("same alignment… not yet coach-approved") was removed from the page. Technical references live here and in the code comments.
- **Simplified 2026-12-20 (coach brief):** the courts show actions only. There is no defensive commentary or defender arrows on them; the coach's captions explain the defensive load.
  - **Screen down:** now uses the approved Screen Down and Curl drills (mirrored), not Help Defender Reads' screen down. That means Screen Down's screen and angle, the V-cut and plant, and two alternative reads: the perimeter cut (to its catch on the way up the wing) and the curl.
  - **Backdoor & lift:** separate paths. The lift stops about 5 ft short of 3's start so the two paths never meet.
  - **Flare:** two alternative destinations, the low wing and the high wing.
  - **Known limits of static frames:** the screener (3 in Screen down, 4 in the flare) is still drawn at its starting spot, so cuts into the vacated space are shortened, and the high-wing flare is short. Showing the screener at the screen, with a ghost of its starting spot, needs a shared frame-state option.
- **Unresolved movement and screening work (future shared development, GDE-compatible; not to be fixed locally on this page):**
  - direct, purposeful approaches to screening locations;
  - screen locations and angles relative to actual defender positioning and anticipated movement;
  - convincing V-cuts, plants and changes of direction;
  - tight paths coming off screens;
  - flare paths that create meaningful separation and allow variable destinations (the diagram shows one representative destination, the low wing);
  - backdoor cuts supported by credible defensive positioning and awareness;
  - appropriate screener relocation and subsequent lifts;
  - coordination of offensive movement and defensive reactions;
  - consistency between static teaching diagrams and animations.
  When these are resolved in the shared movement utilities and scenario data, the comparison follows automatically (except the flare exception above, which should then be retired).
- **Creating Advantages With Ball Screens (added 2026-12-20, coach review):** one primary diagram (Initiate the advantage) and four outcomes (Pick & roll, Pick & pop, Weak-side help, Strong-side help), followed by "The action away from the ball continues." The red takeaway now sits beneath both subsections.
  - **Alignment:** from the registry. 1 is midway between the left high wing and the left wide slot; 2 left corner, 3 right wing, 4 right corner, 5 right block. The team's right-hand orientation is not explained on the page.
  - **Defense:** all five defenders come from the positioning engine (`defense()`, man) at each frame; none is authored. Rust arrows show potential help, tag or recovery only.
  - **Ball screen (superseded by the accuracy pass below):** first version reused the approved Pistol ball screen (`PISTOL`), mirrored to the left and anchored to X1 and the screen: the screen spot about 3.2 ft from X1 on its middle side, Pistol's screen angle, 1's tight path over the screen, 5's roll and the corner lift. The drive attacks the registry nail; the pop goes to the registry wide slot.
  - **No shared mirroring utility exists** apart from the registry's sides and the V2 canvas mirror. The mirror here is the same x-negation used for the flare. A shared play-mirroring function is roadmap work.
  - **Known limits (shared development, GDE):** the engine has no ball-screen coverage (drop, hedge, switch, ICE). In Pick & pop, X5 is placed in a man position on the popper, so the pop window looks contested. That is shown honestly, not opened.
- **Ball-screen accuracy pass (2026-12-20, coach review):**
  - **Primary diagram:** the screen is set about 3 ft from X1, facing X1, on the side 1 attacks (right of the middle, with the nail as the reference). 5 comes straight from the block, and 1 takes one setup step and comes off shoulder to shoulder with no loop.
  - **Outcomes:** these are teaching moments with explicitly authored example defense (`NB_BS`): X1 trails, X5 steps up to contain, X4 helps on the roller, and X2 tags. They use the new original/current marker convention.
  - **Replaced:** Pistol mirroring is no longer used for this action.
  - **Not yet shared:** the convention helpers (`nbGhost`, `nbMoveLine`) are local to 7th West. Promote them to shared drawing when another diagram adopts the convention.
- **High Ball Screen (added 2026-12-20, 7th West only):**
  - not yet in the Drill Library or practice plans; a library record (Explore drill, Add to practice) needs coach approval;
  - offense only, like the other actions;
  - the mirrored version (`hbsPlay(n,'R')`) exists but is not shown;
  - the other actions have no 5-on-5 animations, per the coach.
- **Phase 3B.1 (2026-12-20):** direction approved by the coach. The pilot (movement module 0.1.0, `ball-screen.high` 0.1.0) was approved on 2026-12-21: `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §6. **Integrated into AOTG 2026-12-21** (`PHASE-3B-MOVEMENT-ARCHITECTURE.md` §7). `nbBallScreenGeom` is a thin reference to `ball-screen.high`; `compile()` supports speed profiles. The coach approved the integrated movement geometry (2026-12-21) and asked for the scripted drive to run to the attack target: `ball-screen.high` 0.2.0 (§8), approved 2026-12-21.
- **Local movement definitions (inventory for phased migration to `AOTG_MOVES`, recorded 2026-12-20).** Each stays as authored until its phase:
  - **7th West ball screens:** the initiation is migrated (2026-12-21, `ball-screen.high`). Still local: the roll and the outcome example defense (`NB_BS`).
  - **7th West off-ball comparison** (`nbOffBallDraw`): `NB_OFFBALL_DRIVE`, `R3_POT.backdoor` and the lift, and the local flare screen. The screen down is migrated (2026-12-21, `screen-down`).
  - **Help Defender Reads:** `R3_DRV`, `LAB_SD_SCREEN`, `LAB_SD_BACK`, `LAB_SD_CUT`, `LAB_SD_OVER`, `R3_POT` and the per-scene phases (Phase 3C).
  - **Practice animations:** `ZOOM`, `PISTOL`, `TOP_ENTRY` (High Entry), the Snap plays, `MPF_PLAY`, `MPW_PLAY` (with `MPF_BASE`), the five standalone actions (`A5_*`) and the Offensive Activation plays (`BUILTIN`). Phase 4.
  - **Foundations frames** (`FDN*`) and the Penetration lessons. Phase 2 and Phase 3.
  - **Shared helpers that the module would replace or wrap:** `sample()` (curve through points; can bulge and reverse slightly), `sharp:true` with `densify()`, `perim()`, `bez()` and `resetMoves()`.
  - **Local mirrors:** `M=p=>[-p[0],p[1]]` in `nbOffBallDraw`, `nbBallScreenGeom(side)`, `hbsPlay(n,side)` and the V2 canvas mirror.
  - **Finding:** AOTG's diagrams take their man defense from `defense()`, an older model, not from the positioning engine. Some comments (for example in `nbBallScreenGeom`) call it the positioning engine. Reconcile this when the engine phase (Phase 5) connects the two.
- **Movement development sequence (coach 2026-12-21).** These phase numbers belong to the Movement Engine; the product roadmap and the court registry migration above keep their own.
  1. Phase 3B.1, High Ball Screen: complete.
  2. Phase 3B.2, Screen Down and Curl: complete (2026-12-21).
  3. Phase 3B.3, Flare Screens: Screen Down–Flare and Corner-to-Wing Flare. Authorized 2026-12-21; both are in the Basketball Lab for coach review, not integrated (`PHASE-3B-MOVEMENT-ARCHITECTURE.md` §14).
  4. Phase 3B.4, Backdoor and cutting.
  5. Phase 3B.5, Lift, drift and relocation.
  6. Phase 3B.6, Ball Screen Roll and Pop.
  7. Phase 3B.7, broader migration to the shared Movement Engine.
  8. Phase 4, Connected Actions.
  9. Phase 5, Dynamic Offensive and Defensive Engine. Includes further evaluation of how defenders navigate screens (trail, over, under) and the advantage each response opens, such as a perimeter shot when a defender goes under.
- **Screen Down and Curl still to migrate (retained; do not migrate before the core library is complete; code names in `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §11):**
  - Help Defender Reads scenes: authored and calculated screens, potential paths and branching defensive responses. Among the last.
  - The Screen Down action lesson.
  - Offensive Activation.
  - Zoom, Snap and other pin-down actions: consider screen angles, handoff locations, relative destinations, timing and the movement that follows together, not as a path swap.
  - Set plays.
  - The Principles scenario.
  - The Foundations 05 frame.
- **Movement module follow-ups (after the pilot):**
  - potential dribbles need labels;
  - the roll and pop legs;
  - defensive movement;
  - the off-ball recipes (flare, backdoor, lift). Screen down: straight cut and curl approved and **integrated 2026-12-21** (`screen-down` 1.0.0, `PHASE-3B-MOVEMENT-ARCHITECTURE.md` §11). Passer and teaching language refined 2026-12-21. One screen for both reads at about 15° toward the ball approved and integrated 2026-12-21 (`screen-down` 1.1.0, §13). Open: the Screen Down drill's wide-slot pass runs close to the cutter. Next: Phase 3B.3, when authorized;
  - migrate the other Screen Down and Curl implementations (table in §11), the branching Help Defender Reads scenes last;
  - the Lab's Actions and Dynamics modes, when authorized.
- **Shared movement utility work (from the 2026-12-20 path pass):**
  - a path builder that takes few meaningful waypoints, supports a sharp setup or plant followed by a smooth curve, and never overshoots;
  - potential dribbles (`drawPotBall`) that take labels and smooth curves, which they currently do not;
  - one movement geometry feeding both static diagrams and animations.

  The shared interpolation and rendering were not changed.
- **Ball-screen requirements for shared movement development and GDE readiness:**
  - ball-screen coverages and how each changes the screener's and the helpers' responsibilities;
  - screen placement and angle relative to the on-ball defender and the intended attack;
  - roll paths and timing (including slip and short roll), and pop destinations relative to the handler, teammates and space;
  - lift timing of the strong-side corner as penetration develops;
  - weak-side tag and rotation reads, without scripted rotations;
  - **simultaneous weak-side movement:** off-ball actions (screen down, flare, backdoor, lifts) run at the same time as the ball screen, not after it;
  - static diagrams consistent with animations.
- **Phase 3C dependency:** the comparison draws Help Defender Reads' shared screen down (`LAB_SD_SCREEN`, `LAB_SD_BACK`, currently 35 degrees) and 4's cut (`LAB_SD_CUT`). It follows automatically when Phase 3C reviews that screen angle.

## Game Dynamics Engine (GDE): future direction (recorded 2026-12-20, not authorized)

- A future engine that reasons about court geometry, positions, player relationships, movement, timing, screening, passing, defensive states and decision points. Requirements and readiness rules: Development Standard §15.
- **Authorized exception (coach 2026-12-21):** the experimental Action Engine prototype below, in the private Lab only. It does not authorize the rest.
- **Not to be built or integrated until it is explicitly authorized.** Until then, development keeps the data reusable, and coach-approved scenarios stay intact as reference and validation cases.

## Action Engine: Continuous Motion prototype (2026-12-21, experimental, for coach review)

A temporary branch from the roadmap, in the private Basketball Lab only. Design: `PRODUCT-ARCHITECTURE.md`, last section. The phased plan is unchanged.

- **Built:** passes (through cut, screen away, relocate), kick-outs, reversals, perimeter dribble, dribble at a teammate (handoff, backdoor), middle penetration, high and wing ball screens (roll, pop), screen down (straight, curl), screen away, basket cut, spacing moves, 5 following the ball.
- **Not built:** designed return pass, flare (3B.3), High Entry, Snap, Zoom, post entry, baseline penetration, slip and re-screen, defense, reads and shots.
- **Extended runs (60 sequences, 3 minutes each):** 58 different openings; players 1 to 4 each start 22 to 25% of ball actions, 5 starts 6%; no unplanned contact; no perimeter move through the three-point area; two or more off-ball players in the lane 0.2% of the time.
- **Known problems, for the coach's review:**
  - Most movement is provisional or adapted: about 1% of actions are exactly an approved definition with its own players and spot.
  - Pace: slowed at the coach's request (0.1.1). A ball action now starts about every 2.5 s (was 1.6 s).
  - A handler can wait up to 4.8 s when every outlet is still moving (3 s before the slower pace).
  - From the approved start nobody is one pass away on the wing, so a wing entry comes after a short dribble or a fill.
  - 5 is the only screener for the ball and never posts up for a pass.
  - With no defense, cuts and backdoors are chosen from spacing, not from how a defender plays. The screens use the module's assumed defender position.
- **Coach review 2026-12-21: not approved.** Movement paths, spacing, action selection and overall execution are fundamentally inaccurate. Development is paused; the prototype is kept in the Lab as a reference.
- **Assessment:** 55% of moves were invented paths, 43% stretched an approved shape to a new use, 2% were as approved. Destinations came from a spacing score, off-ball movement was chosen separately from the ball, and approved five-player material (Thru, Away, Dribble Handoff, Middle Penetration) was not used. Full text: the Lab folder.
- **Plan, directionally approved 2026-12-21 (development paused; Phase 3B.3 resumed):** (A) four situations, one at a time, with a job for all five players: High Ball Screen, middle penetration, wing pass, dribble toward a teammate; (B) further responses for each; (C) two connected actions; (D) longer sequences from approved connections only. All start from the approved High Ball Screen alignment. Lab only.
- **Principles for the future engine (coach 2026-12-21):**
  - Five-player situations are for initial testing, not rigid scripts. Players eventually have contextual options within coordinated team movement.
  - Approved connections are a temporary development constraint, not the final architecture.
  - The Positioning Engine must eventually resolve relational destinations from the ball, teammates' movement, available space and the developing action.
  - An action must not need exact predetermined coordinates to be eligible.
  - Off-ball movement is triggered by the relevant basketball cue, not by the completion of another player's action. A lift responds to the developing penetration and passing window, not always to the screener's roll.
  - Spacing and collision checks validate movement; they are not its objective.
- **Coach's answers for when it resumes:** on the wing entry, 1 may dribble toward the high slot or top for an appropriate passing relationship with 3 (no fixed distance); 5 keeps the approved start and responds from the same-side block; the perimeter dribble is first 1 across the top toward 3; the Middle Penetration lesson is a reference, not an approved definition.

## Hidden pages (recorded 2026-12-20)

- **Approach and Overview** are temporarily hidden from the public site with `PAGE_OFF` in `index.html`. All content and code are kept. Restore either by removing it from the set (and resetting `HOME_ROUTE` if Approach becomes the landing page again).

## Foundations section tones (pilot 2026-12-20)

- **Floor Spacing pilot** with reusable `.fTone-sand`, `.fTone-char` and `.fTone-verm` section treatments, awaiting visual review. After approval, apply them to the other Foundations, keeping charcoal and vermilion selective.

## Next
- **Initial Practice Analytics** (Phase 1): built and approved 2026-12-16. Time follows each activity's one primary category; secondary tags never add minutes.
- **Curriculum (Phase 2; the main effort after analytics, and after coach approval of the baseline):**
  1. Offensive Advantage Framework.
  2. Floor Spacing.
  3. Gap Creation & Recognition.
  4. The remaining approved foundational concepts.
- **Instructional Scenario Navigation & Discoverability** (High, before coach beta). See Pre-launch. Any new interaction is built as a Category C experiment on a branch.
- The next lesson is chosen after review: for example Penetration Containment, the dedicated Screen Down lesson, or a foundational lesson.
- **Baseline Penetration refinement, benchmarked on Help Defender Reads** (recorded 2026-12-18; not scheduled, not rebuilt). Bring Baseline Penetration up to Help Defender Reads' standard in:
  - visual hierarchy and court presentation;
  - progressive defensive reads;
  - offensive response options;
  - animation controls and branching interactions;
  - concise instructional commentary;
  - recognition before execution.
  Keep what is distinct about baseline penetration: the drift, the pitch-back, interior movement, and weak-side defensive rotations. It is off the Noblesville 7th West page until then. The lesson itself stays in Basketball IQ, unchanged. Return it to 7th West (its `NB7W.read` entry is kept in a comment) once the experience is developed.

## Curriculum priorities
Domains, classification and approved concepts: curriculum standard §13. Coverage, gaps and overlaps: `BASKETBALL-CURRICULUM-MAP.md`.
- **Foundational instructional lessons (before launch):** turn the approved principles (curriculum standard §1–2) into lessons, including single, double and triple gaps.
  - Formats: visual explanations, comparative demonstrations, animated examples, interactive defensive reactions, meaningful offensive decisions, connected representative possessions.
  - Not every principle needs to be a branching lesson.
- **Connected curriculum:** link principles to the reads, actions and possessions they govern. Reuse existing assets where basketball accuracy allows.
- **Reads beyond penetration:** the same reads arising from perimeter dribbling, ball reversal and other movement.
- **Dedicated Screen Down lesson** with coverage comparisons, reusing existing possessions:
  - X4 is caught on the screen and 4 gains separation.
  - Both defenders commit to 4, so the screener (3) becomes the threat: opening to the corner or cutting to the basket.
  - The defense switches, and both players reassess.
- **Swinging the Floor / Ball Reversal demonstrations.**
- **Future curriculum: offensive actions and communication** (approved for exploration 2026-12-13; no animations, placeholder lessons, navigation or interfaces until a brief).
  - **Principle:** the call initiates the action; the read determines the response. These are connected offensive concepts, not isolated predetermined plays. For example: Away → ball screen → read the defense → pick-and-roll, slip, reject, re-screen or twist → reassess.
  - **Initiating coordinated offense:**
    - **Away:** start a coordinated action after a pass away from the original ball handler. Approved representative possession:
      - 1, in the slot with the ball, passes to 2 in the opposite slot and calls "Away".
      - 5 moves over to set a ball screen for 2.
      - 2 and 5 run a pick-and-roll.
      - All five offensive players read the defense and respond.
    - **Through:** how cutting through the interior changes spacing, occupies defensive attention and starts the next action.
    - **Follow:** following a pass into another coordinated action.
    - **Chase:** following a pass into a possible handoff.
    - **Get:** starting a pass-and-handoff sequence.
  - **Creating advantages:**
    - **Flare:** create perimeter separation with an off-ball screen.
    - **Slip:** recognize defensive anticipation or commitment and cut before completing the screen.
  - **Reading and adapting:**
    - **Re-screen:** recognize when changing the screening angle or setting another screen may create or recreate an advantage.
    - **Reject:** recognize a chance to attack away from the intended ball screen.
    - **Twist:** change the direction of a ball screen as the defense develops.
  - **Status:** the Away possession is established. The other descriptions are preliminary directions, not final basketball definitions. Terminology, mechanics, representative possessions and continuations need coach review before implementation.
  - **Each concept should address:**
    - Purpose and favorable conditions.
    - Player positioning and purposeful pathways.
    - Screening location, angle and body orientation.
    - Communication and timing.
    - Defensive recognition and reactions.
    - Primary and secondary advantages.
    - All five players' responsibilities.
    - What comes next and offensive continuity.
    - When to reconsider or abandon the action.
- **Remaining** Offensive Reads, Actions, Principles and Continuity. Continuity is a priority within Phase 2.
- **Defensive understanding curriculum** (Phase 2, added 2026-12-16): complements the offensive curriculum. Domain scope and seven Defensive Foundations concepts approved 2026-12-16 (curriculum standard §13.5). Each concept needs its own brief for basketball content.
- **Foundations restructuring** (Phase 2, added 2026-12-16): a ground-up progression including defense. The homepage and the lesson sidebar were restructured and approved 2026-12-16. Understanding Defense now shows its first lesson, Defensive Objective (approved 2026-12-16).
- **Refinements retained** (added 2026-12-16): offensive threat, purposeful dribbling, pressure management, offensive readiness and rebounding; Perception & Awareness from both perspectives; personnel recognition on defense.
- **Player Development & Fundamentals** (Phase 3, added 2026-12-16): a future curriculum initiative. No content, navigation or functionality until a brief.
  - **Purpose:** connect individual technique to basketball understanding, decision-making, teaching points and practical drill application. Technique is taught with when and why it is used, not as isolated skill work.
  - **Potential teaching concepts** (not a fixed or complete list):
    - triple threat and offensive readiness;
    - footwork, balance, pivoting and playing off two feet;
    - ball protection;
    - finishing techniques;
    - passing fundamentals;
    - defensive fundamentals;
    - rebounding technique.
  - Terminology, technique and teaching points need coach review before implementation.
- **Team basketball and curated Play Library** (Phase 4, added 2026-12-16): man-to-man, zone, press, press break, transition and special situations, taught as systems to understand. Transition and Situational Basketball are separate curriculum domains (curriculum standard §13.4); their place in Phase 4 is unchanged.

## Pre-launch instructional experience
- **Instructional Scenario Navigation & Discoverability.** Priority: High, before coach beta.
  - **Problem:** sequential controls (Try another option, Different Defensive Reaction, Different Defensive Look, Replay) hide how much content a lesson holds.
  - **Coaches should see:**
    - how many defensive situations exist, and which one is active;
    - which offensive options have playable demonstrations;
    - how many reactions an action has;
    - what is still unexplored in this session;
    - how to revisit a specific scenario directly.
  - **Evaluate:**
    - one hierarchy: Defensive Situation / Look → Offensive Option → Defensive Reaction, kept separate from playback controls;
    - position and total indicators, and descriptive names;
    - direct and collapsible scenario selection, with a compact presentation-mode treatment;
    - optional session-only explored markers;
    - clear marking of explained versus playable options.
  - **Principles:**
    - Discoverability without spoilers: keep instructional pauses and never reveal outcomes early.
    - No permanent progress tracking.
    - A coach should never have to discover content by repeatedly clicking Next.
  - **Scope:** design it across several developed lessons (Help Defender Reads, Middle Penetration, Baseline Penetration), not around one. Not implemented yet.
- **Recommended coach learning pathway** (curriculum standard §6), alongside direct concept access.
- **Connected concept navigation**, and related demonstrations that keep the original lesson context.
- **Locker-room interactive film:**
  - Meaningful pauses.
  - Coach-led discussion before alternative responses are revealed.
  - Clear decision visibility.
- **Release-preparation regression pass:** comprehensive, at that milestone only.

## User ownership and portability (product-wide, added 2026-12-16)
Principles: `PRODUCT-DESIGN-STANDARD.md` §14. No implementation or architecture changes until a brief. Every future feature brief that stores user content should say how that content is exported.
- **Commercial infrastructure** (Phase 5):
  - Individual and bulk export of user content in practical, widely supported formats.
  - Straightforward subscription cancellation.
  - A clear opportunity to retrieve content before account deletion.
  - Clear retention, storage and deletion policies.
  - A clear distinction between user-owned content and licensed Art of the Game materials, including a decision on content that mixes the two.
- **Film Study & Scouting** (future, no phase):
  - Original uploaded footage stays accessible and downloadable, not just processed versions.
  - Export of the coach's own clips, notes and scouting work.
- **Play Studio** (Phase 6):
  - Export of coach-created plays, individually and in bulk, in formats usable outside Art of the Game.

## Future
- **Film Study & Scouting:** scope and phase need a brief. Ownership and portability requirements are recorded above.
- **Court Explorer:** a coach-controlled teaching tool, not an automated simulator.
  - Pause an authored possession.
  - Reposition players and defenders, and change the ball location.
  - Draw temporary movement paths.
  - Discuss spacing, gaps, defensive positioning and passing windows.
  - Reset to the original possession.
- **Connected practice drills:** now a committed direction (see "Committed product direction" above). The ideas below are kept as starting material.
  - Proposed concepts (not finalized drills): ball reversal recognition, closeout reads, gap creation and preservation, penetrate-pitch-reverse, advantage-based continuity, live defensive recognition.
  - Possible progressions: controlled spacing exercises, guided defensive reads, live advantage-based situations.
  - Practice reinforces recognition and application, not set movement or mandatory pass counts.
- **Dynamic offensive positioning engine** (technical roadmap, recorded 2026-12-18; not scheduled): calculate off-ball offensive destinations relative to the ball handler, teammates, defense, space, passing windows, player capabilities and timing (`DEVELOPMENT-STANDARD.md` §4). Initial reference case: Zoom, 1's lift behind 2's drive. Not implemented; destinations stay hand-authored.
- **Reusable defensive positioning model** (technical roadmap, recorded 2026-12-18). **Phase 1 built 2026-12-18:** static placement helper (`defPlace`/`defPos`/`defTeam`) as the versioned engine module `AOTGPositioning` (engine 1.1.0). No diagram or animation uses it yet. **Development workflow (2026-12-18):** future engine development, including the dynamic offensive and defensive engine, happens in the standalone **Positioning Lab.html** (offline, outside the repo, not published). Only validated and approved engine versions are then integrated into AOTG, by replacing the engine block unchanged (`DEVELOPMENT-STANDARD.md` §4). The coach-facing product has no lab, harness or development route. The lab is structured for later phases: ball movement, defensive movement and recovery timing, screens and handoffs, defensive states and rotations, relational offensive positioning, and coordinated responses. None of these is built. Next phases, each needing a brief: penetration-aware help levels, use as authoring defaults in new diagrams, then dynamic per-phase re-evaluation. Original note: a reusable helper that places off-ball defenders from the Dynamic Defensive Positioning Standard (curriculum standard §14). It would use help distance along the ball-to-assignment line and help depth beneath it, with per-scenario overrides, and re-evaluate as the ball moves. Nothing is implemented yet: no positioning engine, no interface controls, and existing animations are not rebuilt.
- **Defender orientation indicators:** evaluate restrained facing treatments where clarity needs them (curriculum standard §8).
- **Play Studio** (Phase 6; temporarily out of the active product since 2026-12-17): a coach-controlled workspace to create, animate, customize, save and organize personal plays, actions and sets, eventually including custom interactive teaching possessions. The existing editor is kept unchanged and is not shown in navigation or on the Overview until it returns. Instructional actions such as the Dribble Handoff stay in Basketball IQ.
- **Telestration.**
- **Player simulator** (Phase 6): a separate, longer-term direction for player-facing recognition and decision training. Not required for the coach-focused launch.

- **Zoom: opposite side and choice (future extension).** 3 and 4 run the same pin-down on the other side, and 5 chooses either side for the handoff (from the coach's Zoom recording). Not built yet.

- **Screen Away and Screen Away & Slip as one interactive lesson** (coach, 2026-12-18): eventually, the defensive response decides whether the screener holds the screen or slips. For now the two are built and refined separately.

- **Refine the Recreate pictures (Swinging the Floor & Ball Reversal)** — "C · The drive is cut off" and "D · Recreate" were hidden on 2026-12-18 for refinement. They are kept as `figsHold` in the Maintain or Recreate an Advantage section; rename to `figs` to restore them once refined.

- **Basketball IQ: future placement of lessons hidden on 2026-12-18.** Kept internally (`LAB_OFF` in index.html, with where each one's links go meanwhile); not shown in the catalog or lesson menu.
  - *Defensive Denial*: redundant with Help Defender Reads and Backdoor Cut. No new placement planned. Links go to Help Defender Reads.
  - *Baseline Drive — Pitch Back* and *Baseline Drift — Extra Pass*: execution and timing drills, for the Drill Library. Links go to Help Defender Reads: Baseline.
  - *DHO — Penetration & Continuity*: for the future Drill Library and Motion curriculum. Links go to Help Defender Reads.
  - *Pass — Screen Away & Slip*: to become a variation within Pass — Screen Away rather than a standalone lesson. Links go to Pass — Screen Away.
