# Court IQ development standard

> **Authoritative application:** `index.html` at the project root. Every change is made in that file. Earlier applications are in `archive/applications/` for reference only. Do not develop in them, and do not create new standalone versions (see §11).

Basketball content (philosophy, principles, reads, actions, commentary, interactivity and learning progression) is governed by `BASKETBALL-CURRICULUM-STANDARD.md`. This document covers how that content is built.

This document describes how the approved master prototype, **Help Defender Reads** (`OA-R003`), is built inside `index.html`. Use it as the pattern for every new offensive decision-making experience. Reuse the existing pieces. Do not build a new framework.

> The IF establishes the situation. The defense provides the context. The player evaluates the opportunities. The animation demonstrates the consequences. The commentary reinforces transferable offensive principles.

---

**Stability and instructional principles (approved 2026-12-13)**
- Previously approved basketball mechanics and instructional behaviors must not be removed or reinterpreted as a side effect of software improvements.
- Approved basketball mechanics are requirements, not starting points for reinterpretation. Authored demonstrations and approved pathway geometry are the authoritative references.
- Potential instructional considerations are independent of playable demonstrations. A defensive situation is the context for evaluating them; it does not automatically remove a less favorable consideration. Where a consideration cannot be drawn accurately in the current alignment, explain it and its condition instead.
- Interactivity serves the basketball lesson; the lesson is not designed to serve interactivity.
- We are building a connected basketball curriculum, not trying to fit the entire game into one lesson.
- Experimental software completeness is negotiable. Basketball accuracy and instructional quality are not.
- Approved lessons stay stable unless a specific basketball, instructional or functional issue requires correction.
- Validation is proportional to the scope and risk of the change. Before a change, name the established behaviors it must protect; after it, check them (`docs/REGRESSION-CHECKS.md`).

Basketball detail: `BASKETBALL-CURRICULUM-STANDARD.md` §1.

**Development categories and baseline (2026-12-13)**
- **A. Curriculum development (primary):** new concepts, lessons and authored demonstrations. Approved lessons are kept unless a correction is identified.
- **B. Maintenance and corrections:** narrowly scoped fixes to identified basketball, instructional or functional problems, with no unrelated improvements.
- **C. Experimental development:** unapproved interactions and interface ideas go on a local Git branch (`experiment/<name>`) or in a temporary experimental lesson, never in an approved lesson. They merge into `main` only after coach approval. Failed experiments are discarded or archived.
- **Version control:** local Git, with one exception: the `live` branch is published to the public `ie-hub/aotg` repository for GitHub Pages (coach decision, recorded 2026-12-18). Never push other branches or tags. `main` holds the stable baseline, and each completed change is its own commit. Recovery backups in `backups/` stay on disk and are not committed.

## 1. Where things live

| Layer | Location in `index.html` | What it holds |
|---|---|---|
| Knowledge library | `<script id="rules-library">` → `window.OA_RULES` | `categories`, `types`, `actions` (reusable), `rules` (reads and principles) |
| Animated scene | main script → `BUILTIN.push({id:'rule-oa-r003', … scene:true})` | Alignment, phases, decision point, options, outcomes |
| Shared outcomes | main script, just above the scene (`SD_OUTCOMES`, `BD_OUTCOMES`) | Alternative defensive reactions for one action |
| Rendering | `renderRules`, `selectRule`, `renderCommentary`, `renderRuleWhat`, `renderDecision`, `size` | Navigation, banner, commentary, controls, court sizing |
| Product shell | Same main script, after `/* Court IQ product shell */`, then the V2, V3 and V4 sections | Routes, themes, home page, library, thumbnails, lesson bar, presentation, compact navigation. See `PRODUCT-ARCHITECTURE.md` |

A read record links to its scene with `scene:'<play id>'`. The scene links back through `hidden:true, scene:true`. That keeps it out of the playbook list, and the Offensive Reads page "borrows" the player with `enterScene` and `leaveScene`.

---

## 2. Four levels of offensive actions

Keep these four levels separate. Never imply that every action fits every situation.

1. **General offensive actions:** `OA_RULES.actions`. One definition per action, reused everywhere:
   ```js
   lift:{name, purpose, effective, alsoUseful:[…], consider:[…], cues:[…], spacing:[…]}
   ```
   - `effective` describes *favorable* conditions, not exclusive requirements.
   - Off-ball actions: `lift`, `screenDown`, `backdoor`, `maintainSpacing`, `drift`, `cut45`.
   - Ball-handler actions: `finish`, `interiorPass`, `kickOut`, `pitchBack`, `maintainDribble`.
   - Potential actions (`potential:true`) are defined but not animated yet: `retreatDribble`, `changeDirection`, `pivotProtect` (for the Penetration Containment lesson).
   - Use **Maintain Spacing**, never "Stay".
2. **Potential actions for an IF:** the read's `options:[{name, action, who, when:[…], avoid:[…]}]`.
   - `action` points at the general definition.
   - Legitimate options stay here even if no animation shows them (for example Drift in `OA-R003`).
3. **Actions available in an authored situation:** the scene's decision options (`decision.options`, `showOptions:true`).
4. **Actions demonstrated through animation:** the scene options that have `phases`, `oc`, or an outcome `decision`.
   - Coaching Details marks these with "▶ Shown in the animation". The marker is derived automatically from the scene.

---

## 3. Building a new read: checklist

| Element | Where | Notes |
|---|---|---|
| **Initial IF** | `scene.read.stages.start.if` | First person: "IF my teammate penetrates…" |
| **Offensive and defensive alignment** | `scene.start` (offense), first phase `defs` (defense overrides) | Coordinates in feet on the NFHS court: basket `[0,5.25]`, arc 19.75 ft, half court y = 42. |
| **Player perspective** | `scene.focus` and `scene.read.perspective {player, role}` | Only the focus player is drawn in blue, on the court and in pass graphics. Describe the role, not the jersey number, in the library. |
| **Offensive trigger** | Lead-in `phases` (for example 1's drive) | Teammates move *with* the trigger (Push/Pull), not after it. |
| **Teammate responsibilities** | Concurrent `moves` in the same phase; `oc.teammates` text | For example, 2's lift runs 0.2 s into 1's drive (`delay:.2`). |
| **Decision point** | `decision:{who, prompt, showOptions:true, options:[…]}`; `read.stages.decide.if` | The animation pauses here automatically. Use neutral prompts only. |
| **Available actions** | Each option: `{label, action, preview, watch, phases, oc}` | `preview` draws the path at the decision point (`kind: move/cut/screen/hold`). `watch` is the neutral cue shown after selection. |
| **Defensive reactions** | `defs` in the continuation phases, plus `vis` (`help`, `lane`, `notes`) | The passing windows on the court must match the actual defender positions. |
| **Alternative outcomes** | `decision:{auto:true, options:[outcome…]}` on the option, as in `SD_OUTCOMES` and `BD_OUTCOMES` | The first outcome plays by default. "Different Defensive Reaction" steps through the rest, and the timeline hides these auto decisions. |
| **Outcome commentary** | `oc:{if, revealAt?, result, pass, cue?, why, defense, ballRead, teammates}` | `if` is first person and becomes the banner IF. `revealAt` is the number of continuation phases that must finish before the defensive reaction is visible on the court (default 1; Screen Down uses 2, because X4 reacts in the second phase). `pass` is like `'1 → 2 → 4'` and drives the circle graphic: omit it when no pass happens. `cue` overrides the action's default cue. |
| **Contextual commentary** | `read.stages` (`start`, `observe`, `decide`) plus `oc` and the action definition | Rendered by `renderCommentary`; see section 5. |

---

### Scenes with several defensive reactions

Middle Penetration (`rule-oa-r002`, perspective Player 1) shows the pattern for a read where the *defense* varies:

- Each defensive reaction is one entry in the scene's `decision.options` (the scene's "looks"). Set `showLooks:true` and `read.looksLabel:'Different Defensive Reaction'`. `defaultLook` picks the reaction that opens first (Help Defender Reads uses `defaultLook:4` with `showLooks` off).
- The reaction plays out *before* the decision point, so the player observes it before choosing. Each reaction's decision carries its own `if` (for example "IF X5 commits to stopping me…"), which the banner shows at the decision point.
- Each reaction offers only the 2–3 responses that are meaningful there, including at least one that keeps possession without using the advantage. Responses are listed in one fixed order (finish, interior pass, kick-out, pitch-back, maintain dribble), so the best answer is not always first.
- Reaction-specific response buttons stay hidden until the decision point, so they do not hint at the reaction.
- "Different Defensive Reaction" is enabled once a response has been chosen and loads the next reaction paused at the start. Try another option and Replay keep the current reaction.
- Reuse lead-ins rather than copying them: `R3_CUTOFF` (the cut-off drive with 2's Push/Pull lift) is shared by Help Defender Reads and Middle Penetration's Contained reaction.
- An outcome can point at another scene's options instead of duplicating them: `oc.next` lists Player 3's options and links to Help Defender Reads.

## 4. Movement and spacing standards

- **Perimeter relocations** (lifts, fills, drifts): use `perim(from,to)` or `bez(…)` along the arc, never through the three-point area.
- **Initiation and dribble entries (recorded 2026-12-20, coach):**
  - Offensive initiation provides sufficient depth above the arc (the registry's top, slot and their high variations are the references).
  - A lateral dribble entry keeps that depth while it creates separation and an effective passing angle; it does not sink toward the arc as it moves sideways.
- **Interior cuts** need a purpose. Use explicit waypoints, and add `sharp:true` for plant-and-go cuts.
- **Screens:**
  - The screener's move is `t:'screen'`, stationary and legal.
  - The user goes later: in a following phase, or with a `delay`.
  - The screener re-spaces after the screen.
  - Screening approach, orientation and angle: `BASKETBALL-CURRICULUM-STANDARD.md` §10.
- **Off-ball defensive positions:** author them from the Dynamic Defensive Positioning Standard (`BASKETBALL-CURRICULUM-STANDARD.md` §14). Phase 1 helper (2026-12-18): `defPlace({ball,man,basket?,help?,depth?,penetration?,allowPaint?,override?})` returns `{p,kind,help,depth,passes,notes}`; `defPos(...)` returns just `[x,y]`; `defTeam(off,holder,opts)` places five and keeps defenders 3.4 ft apart. These come from the versioned engine module `AOTGPositioning(court)`, between the "AOTG POSITIONING ENGINE — BEGIN/END" markers. AOTG uses its instance `AOTG_POS`, whose `VERSION`, `HELP`, `DEPTH`, `POST` and other values carry the defaults. Calibrate in the standalone Positioning Lab (a development file outside the repo; see the engine workflow below), never in AOTG. Auto help gives a post player's defender a tight default (`DEF_POST`: 15%, 1.2 ft). Treat the result as a starting point: review it, and override where the scenario needs it. Place each defender by help distance along the ball-to-assignment line plus help depth beneath it; the percentages are adjustable defaults. Re-evaluate as the ball moves, and do not collapse defenders before penetration.
- **Basketball Lab and module workflow (engine 2026-12-18; Basketball Lab and movement 2026-12-20, coach-approved Phase 3B.1 direction).** Development happens in the standalone **Basketball Lab** (`~/Desktop/Basketball Lab/Basketball Lab.html`, formerly the Positioning Lab). It is one offline file kept outside the repository and never published. AOTG carries no development lab, harness or experimental route.
  - **Modes:** Positioning (the engine), and Movement (pilot). Actions and Dynamics are future modes, not built.
  - **Sync, one direction (AOTG to Lab).** `sync.py` copies AOTG's approved definitions into the Lab's AOTG SYNC block word for word: the court constants, shared helpers, `AOTG_POS`, the court registry and the man defense (`defense()`). The Lab keeps no court coordinates, positions or positioning logic of its own; its Positioning mode reads its alignments from the registry templates. Each block records the AOTG commit and a sha256 of each excerpt. Run it whenever AOTG's registry or defense changes, and before any Lab review.
  - **Baseline.** `sync.py` also rebuilds the AOTG BASELINE block by running AOTG's own code with node. It is reference data for comparing a proposed movement with the approved one, never a definition.
  - **Modules, the other direction (Lab to AOTG).** The positioning engine (`AOTGPositioning`) and the movement module (`AOTGMovement`, with its definitions library `AOTG_MOVES`) are self-contained BEGIN/END blocks with a `VERSION`: no DOM, no drawing and no globals, with the court and lookups passed in. They are changed in the Lab only, validated there, and integrated into AOTG only after coach approval and a brief, by copying the whole block unchanged. Record the version in the changelog. `sync.py` refuses to run if the engine differs between the Lab and AOTG. The movement module may be ahead in the Lab while a pilot is in development, only with a higher module or definition version; `sync.py` reports it, and stops on any difference without a version change.
  - **Comparison.** A proposal is shown beside the approved baseline. Every difference is listed; none is accepted by a general tolerance. Rounding that changes nothing visible or relational needs no separate approval. Any change to positions, screen placement or orientation, visible paths, timing, separation or relationships goes to the coach.
  - **Validation in AOTG's renderer.** The Lab's court drawing is a copy (drawing only). Before integration, a proposal is also drawn through AOTG's own renderer in a local scratch copy that is never committed.
  - Experimental functionality is not wired into lessons or animations until a brief approves it.
- **Movement definitions (Phase 3B.1; `AOTGMovement` 0.1.0 approved by the coach and integrated into AOTG 2026-12-21).** The module and `AOTG_MOVES` are in `index.html` (BEGIN/END blocks after the court registry), word for word identical to the Lab; AOTG's instance is `AOTG_MV`. **Speed profiles in animations:** a phase move may carry `profile` (`'accelerate'`, `'steady'` or `'ease'`); `compile()` keeps it and `stateAt()` follows it. A move without `profile` keeps the usual ease exactly. With a profile, a move may also carry `part: [a, b]` (this phase plays only that share of the profile, so speed carries across a phase boundary) and `until` (the share of the phase at which the move ends). `toPhases(res, {windows})` writes both; never write them by hand. Paths from the module are passed with `sharp:true`, so `compile()` and `drawPotential()` keep them point for point. First consumer: the high ball-screen initiation (`nbBallScreenGeom` is a thin reference to `ball-screen.high`, now 0.2.0: live play begins at the attack target). Second: `screen-down` 1.1.0 (module 0.7.0, 2026-12-21), for the Screen Down and Curl drills (`sdDrill`) and the 7th Grade West screen comparison; a drill supplies its drive, passers, passes, shots and notes, and never the screener's or cutter's paths. A situation that several consumers share is named in the definition (`scenario.situations`) and requested with `resolve(..., {situation})`. A definition can be revised on its own: raise its `version`; the module's version changes only when the module code does. Reusable movement lives in one library, `AOTG_MOVES`, and consumers refer to a definition by id instead of re-authoring paths.
  - A definition separates its **params** (the reusable, relational rules of the action, such as distance from the defender, screen clearance or the turn, each with its basketball reason) from its **scenario** (what is fixed for this use: registry names for the alignment and any scenario-specific offsets, marked as such).
  - Sides are semantic ("away from the basket", "the screen's top shoulder"), so one mirror (the registry side swap plus negated scenario offsets) mirrors every rule.
  - Path rules:
    - `direct(a,b,bow)`: one gentle bow that cannot weave or overshoot;
    - `route(points,plants)`: plants are sharp, deliberate changes of direction, and every other turn is rounded inside its corner;
    - screens: the spot and orientation come from the defender, never from the approach.
  - Timing: each leg starts at a time or an event (such as "screen-set") and has a speed profile (`ease`, `accelerate`).
  - Static diagrams (`toPreview`) and animations (`at`, `toPhases`) read the same resolved points.
  - **Principles for movement off a screen (recorded 2026-12-21, from the coach's review of the first Screen Down pilot; for every future screening action):**
    - Build the path from the basketball actions, in order: set up the defender, plant, accelerate, use the screen, exit into space. Never from the shortest collision-free route.
    - Clearance is a check after the movement is built. A failed check means the basketball needs another look (screen spot, plant or read), not a detour in the path.
    - The setup is purposeful: the cutter moves at the defender, then plants with a distinct change of direction and accelerates.
    - From the plant to the screener's shoulder is one direct or slightly concave movement, shoulder to shoulder. No extra bends, weaving or artificial waypoints.
    - Reads off the same screen share the setup, screen, approach and timing. They part where the cutter reads the screen.
    - The exit carries the cutter's momentum into available space.
    - **A cut into open space is one movement that bends around the screener (approved by the coach 2026-12-21, from Screen Down's straight cut).** From the plant to the catch, use a single even, slight bow: the cutter pushes out of the plant, curves around the screener and finishes back toward the ball. Never run in close to the screener and then bend away.
    - **The path comes first and the screen meets it.** Keep the screener at contact distance from the defender, and place the screen where the cutter's path comes off shoulder to shoulder. Do not move the path to fit the screen.
    - Judge screen spot, orientation, plant, approach, contact and exit together. Do not force an angle or a waypoint that hurts the execution.
    - The screener is stationary before the cutter arrives, holds until the cutter clears, then relocates.
    - **One screen serves every read (coach 2026-12-21).** The cutter's read decides the exit. The screener does not anticipate which cut will come, so the spot, orientation and setup are the same for all of them.
    - **The angle has a purpose (coach 2026-12-21).** It should make either side of the screen harder for the defender. Weigh the defender, the ball, the cutter's approach, the space to score in and the defender's recovery routes. The back generally faces the ball, but not so literally that the screen loses its effect. Angles of 15, 25 and 30 degrees are comparison references, not requirements. Screen Down uses about 15 degrees toward the ball (approved 2026-12-21); that is its own setting, not a universal rule.
    - **A screen's effectiveness comes from everything together (coach 2026-12-21):** placement, orientation, the defender's position, the cutter's movement and timing. A defender going under may also open a perimeter shot, so do not judge a screen by one route alone. How defenders navigate screens is evaluated further in the Dynamic Offensive and Defensive Engine phase.
    - **Orientation is set independently of the approach.** Always state an angle with its direction, toward or away from the ball. Compare alternatives in the Basketball Lab before proposing one.
  - **Teaching language for screening actions (coach 2026-12-21):**
    - Cutter: Set up your defender, plant and accelerate off the screen.
    - Screener: Once the cutter clears, quickly relocate into available space and be ready to receive the ball.
    - Shooting activities develop purposeful movement, timing, screening, spacing and shooting. They are not about completing repetitions. The words must match the animation.
    - Place each passer where the pass is one a player would really make: never through the basket or another player.
  - Existing local movement code stays as it is until its migration phase (`PRODUCT-BACKLOG.md`, local movement definitions).
- **Off-ball offensive destinations are relational (Dynamic Offensive Positioning Standard, recorded 2026-12-18; engine not built).** A lift, drift, fill or flare is an adjustment relative to the developing possession, not a move to a fixed court coordinate. Choose and justify each destination from:
  - the ball handler's location and movement;
  - teammate positioning and movement;
  - defensive positioning and responsibilities;
  - the available attacking space;
  - passing angles and receiving windows;
  - player capabilities;
  - the timing of the developing advantage.
  Record the reasoning in a comment beside the authored path. Reference case: Zoom, where 1 lifts to the drive's depth behind 2's penetration. A future engine would calculate these destinations; until then they are authored by hand.
- **Court positioning registry (Phase 1, recorded and approved by the coach 2026-12-18).** `AOTG_COURT` is the single source of truth for court geometry, named positions and variations, alignment templates, the movement standards above, defensive principles (through the positioning engine) and references to shared scenarios.
  - New work takes spots from it: `AOTG_COURT.pos('wing','L')`, or `AOTG_COURT.align('five-out',{5:['corner','R',[-1,1.5]]})` for an intentional offset or a custom alignment. Record the reason for an offset in a comment.
  - Existing plays and legacy constants keep their authored coordinates until their phase of the migration (Product Backlog) reviews their dependencies. Do not replace them globally.
  - Position names and spots change only with coach approval.
  - Offensive Activation takes its spots from `OA_REF` (built from the registry, Phase 3A): the five-out, the High Entry/Snap alignment, the shared weak-side down screens (spot and authored orientation) and the handoff meeting spots. Change them there, not in a play.
  - Foundations takes its spots from `FPOS` (built from the registry). When an offensive spot moves, re-place the defenders relationally: an on-ball defender keeps the same offset toward the basket; an off-ball defender keeps the same help share and depth relative to assignment and ball. Never move the offense and leave the defense behind.
- **Defenders react to every action.** Do not manufacture outcomes with inactive defenders. A defender within about 3.6 ft of the passer never blocks a pass.
- **No overlaps or teleports.** Players and defenders keep at least 2 ft apart, apart from screens and handoffs.
- **Not every outcome needs a pass, shot or basket.** "The possession continues" is a valid ending.
- **Automated check (supplemental):** `window.__pbCheck('<play id>')` in the browser console walks every branch and checks spacing and arc paths. It should return `[]`, but passing it does **not** establish basketball accuracy.
- **Manual basketball review (required):** watch every option and outcome in the browser and check:
  - Defensive positioning and reactions.
  - Actual passing windows: no passes through defenders.
  - Screen placement, legality and timing.
  - Offensive and defensive player separation.
  - Realistic movement and ball handling.
  - Concurrent teammate responsibilities.
  - Accuracy of the commentary and IF banner relative to the animation.
- **Natural movement paths (coach 2026-12-20).** These govern future shared movement utilities and GDE readiness:
  - Direct does not mean perfectly straight. Direct or slightly concave paths are right when they represent natural, purposeful basketball movement.
  - Curvature should improve the approach angle, body positioning, separation or momentum.
  - Screen approach direction and screening orientation are independent.
  - Changes of direction must have a basketball purpose.
  - Setup steps, V-cuts, plants and acceleration should be intentional and visually distinguishable.
  - Judge screen usage relative to the screener's body, the screening angle and the defender's recovery path.
  - Dribbling and off-ball movement use their own visual notation.
  - Automatic path smoothing must not introduce unrealistic movement, unnecessary deviations or overshooting.
  - Prefer fewer, meaningful waypoints to many artificial control points.
  - Static diagrams and animations should ultimately derive from the same approved movement geometry.
- **Static diagram state convention (coach 2026-12-20).** Use this whenever a static diagram shows a teaching moment after movement:
  - dashed or faded empty circle: the player's or defender's original position;
  - solid marker: the current position at the teaching moment;
  - blue movement indicators: offensive movement;
  - rust movement indicators: defensive movement;
  - dotted lines: potential passing windows.

  First used on 7th West's Creating Advantages With Ball Screens (`nbGhost`, `nbMoveLine`). Review existing diagrams for adoption during their scheduled development phases; do not change them globally.
- **Example defensive responses (coach 2026-12-20).** Where the man engine cannot represent a response (ball-screen coverage, tags, help on the roller), a teaching diagram may use explicitly identified, credible example defender positions, labelled as examples in the code. They are not a coverage standard. Never move a defender out of a passing lane just to open it.
- **Simultaneous off-ball movement (coach 2026-12-20).** Off-ball actions (screen down, flare, backdoor, lifts) run at the same time as on-ball actions such as a ball screen, not after them.

---

## 5. Contextual commentary and banner

`renderCommentary` picks one of five stages.

| Stage | When | IF banner (`.riftext`) | Right column |
|---|---|---|---|
| start | Paused at T = 0 | `stages.start.if` | Observation cue, "Press play…" |
| observe | Trigger playing | `stages.start.if` | Minimal watch lines |
| decide | Paused at the decision point | `stages.decide.if` | "What are my options?" plus a neutral prompt; four paths on the court |
| action | Option chosen, playing | `stages.decide.if`, then `oc.if` once `oc.revealAt` continuation phases have played and the reaction is visible. Never assume it is the first phase: set `revealAt` when it happens later. | Action name plus `watch` |
| outcome | Continuation complete | `oc.if` | Action name, purpose, **When it's effective**, **In this example** (IF, pass circles, one line), cue |

Never show favorable conditions or the outcome before the player chooses and watches.

---

## 6. Playback and decision state

- **State:** `choices = [look, option, outcome]`, plus `T` (timeline position) and `playing`.
  - `flatten()` turns the state into one timeline.
  - An `auto` decision defaults its choice to 0, so it never pauses.
- **No autoplay.** Opening a read, opening a linked animation (`openRuleAnim`, "See it in the playbook"), Try another option, Different Defensive Reaction, reset and fullscreen all load paused at their starting point. Only Play, choosing an option and Replay start motion.
- **Controls:**

  | Control | What it does |
  |---|---|
  | Try another option | `goToDecision(1)`: restores the exact decision point. |
  | Different Defensive Reaction (auto outcomes) | Keeps `choices[1]`, steps `choices[2]`, rewinds to the decision point, stays paused. |
  | Replay | Restarts the current outcome from the decision point. |

- **Layout changes never touch state.** Sidebar collapse (`setNav`), category collapse and resizing only call `size()`, which changes canvas dimensions.
- **Court size** is set by `size()` from the available height and about 69% of the workspace width, and does not depend on the stage. The court stays the same size during playback and commentary changes.

---

## 7. Collective offensive decision-making

- Offensive reads are not necessarily mutually exclusive. Multiple players can recognize and respond to different opportunities simultaneously.
- The highlighted player represents the current learning perspective, not the only player responsible for making offensive decisions.
- Teammates must continue to read the ball, their defenders, available space and each other's movements. Author concurrent teammate moves in the same phases (as 2's lift runs with 1's drive, and 1 clears while 3 re-spaces).
- Selecting an offensive action must not unnecessarily suspend other players' offensive responsibilities. Every continuation should show what the other four players are doing, even when that is holding a purposeful spot.

## 8. Reusable basketball situations

- A single authored situation can demonstrate several principles and reads. Help Defender Reads (`rule-oa-r003`) shows help defense, denial, penetration containment, Push/Pull, screening and spacing.
- Before authoring a new scene, check whether an existing one already shows the situation. Link to it from the read or principle with `animations:[{play, path:[…], label}]`, or `path:[]` for the whole scene, rather than duplicating a nearly identical animation.
- Push/Pull (`OA-F006`) already does this: it links to the Help Defender Reads scene instead of having its own.
- Do not add extra navigation or player-perspective switching to expose a reused scene; the existing links are enough for now.

## 9. Reusable principles

- Principles (`type:'fundamental'`, category `foundation`) such as **Push/Pull** (`OA-F006`) carry `cues` and a coaching `note`. Link them to scenes through `animations:[{play, path:[], label}]`.
- Push/Pull is a spacing principle, not an unconditional movement requirement. Hold the spot when you are already in the window.

---

## 10. Do / don't

- **Do:**
  - Reuse action definitions.
  - Author outcomes intentionally.
  - Keep the IF in first person.
  - Show only the focus player in blue.
  - Review every outcome manually in the browser; treat the automated check as supplemental.
- **Don't:**
  - Add scenario menus, randomness, clickable court paths, scoring or autonomous simulation.
  - Expand every action into multiple outcomes by default.

---

## 11. Project workflow

These procedures govern every future change. The project `CLAUDE.md` points here and is loaded at the start of every Claude Code session.

**Before implementing (governance, recorded 2026-12-20)**
- Review the governing standards that apply (the table in `CLAUDE.md` lists them).
- Identify the existing shared data and utilities involved: the court registry, alignment templates, scenario constants, movement helpers and the positioning engine (§4, §15).
- Determine the affected dependencies: every consumer of a shared definition you will touch.
- Name the approved basketball behavior the change must preserve (`docs/REGRESSION-CHECKS.md`).
- If the request conflicts with an established standard, say so before implementing. Do not silently override the standard, and do not add a local workaround.

**Every change**
- Modify `index.html` directly. Do not create another complete application file (no V5, no "-new" copies).
- Edit the code where the behaviour lives. Prefer changing an existing function over adding another wrapper layer (see `PRODUCT-ARCHITECTURE.md`, Technical debt).
- Run targeted validation in a real browser, served from `http://127.0.0.1` (opening the file directly can give a `data:` URL with no storage). Record what was actually executed, separately from what was inspected or left untested.
- Add a dated entry to `docs/CHANGELOG.md`. Update `docs/PROJECT-STATUS.md` when status, limitations or validation change.
- Do not test with real coach data. Snapshot localStorage before a test and restore it afterwards. Never call `localStorage.clear()` in a browser profile that holds real data.

**Substantial development** (new curriculum, engine changes, Play Studio work, layout changes)
- First create a dated recovery backup in `backups/YYYY-MM-DD-<purpose>/`, containing at least `index.html` and `docs/`, plus a checksum manifest.
- Implement in `index.html`. Validate the functionality the change affects, as set out in **Validation scope and efficiency** below. Run the full regression list in `PROJECT-STATUS.md` only when that section calls for it.
- Document known limitations and regressions in the changelog.

**Validation scope and efficiency**
- **Proportional.** Validation matches the actual change. A small, contained change gets a small, focused check.
- **No fixed matrix.** Fixed viewport and theme testing is not mandatory for routine updates. Test another size or theme only when the change targets it or a problem calls for it.
- **Screenshots** do not have to be delivered unless requested or needed to show an issue. When a change affects court diagrams or animation, rendering them and looking at the result is still required (see Basketball validation below).
- **Commentary and documentation changes** do not need browser testing by default.
- **Animation and decision changes** need targeted verification of the affected behaviour.
- **Basketball animations.** When an update affects an animation, validate that animation for movement, spacing, timing and instructional accuracy.
- **No automatic sweeps.** Do not automatically test every viewport, theme, lesson or presentation mode.
- **Comprehensive regression testing** is for major milestones and release preparation, or when explicitly requested.
- **Never trade quality for speed.** Do not sacrifice basketball accuracy or instructional quality to move faster. Cut unnecessary software work, redundant validation and premature features instead.
- **Reuse.** Reuse existing implementations wherever practical, rather than building new layout systems, components or wrappers.
- **One pass.** Complete one implementation pass, perform targeted validation, report limitations and anything untested, then stop for review.

**Basketball validation (recorded 2026-12-20)**
- Validate the affected basketball behavior, not merely the absence of code errors.
- Inspect the rendered diagrams and the animation playback the change affects.
- Check positioning, spacing, timing, movement paths, screening angles and defensive relationships.
- When shared data changed, check consistency across all of its affected consumers (a before/after comparison of the scene data is a good way to prove what changed and what did not).
- Name intentional exceptions and anything left unverified. Never claim visual validation when only source code was read.

**Completion report**
For each development task, confirm concisely:
- the governing standards consulted;
- the shared definitions reused or updated;
- intentional exceptions;
- the validation performed, and what was not verified;
- any remaining issues.

**Documentation maintenance**
- When an approved basketball or design decision changes an established standard, update that standard's document in the same task.
- Keep deferred work in `PRODUCT-BACKLOG.md`.
- Keep `CLAUDE.md` short: it references these documents and never duplicates them.

**Approved milestones**
- When appropriate, keep a dated snapshot in `backups/YYYY-MM-DD-milestone-<name>/`. Snapshots are for recovery only and are never developed further.

**Never**
- Introduce new features or redesign approved areas without approval.
- Clear or migrate stored data without approval.
- Change storage keys or formats without approval.

---

## 12. Instructional principles

**The framework.** Every lesson follows IF → Observe → Decide → Execute → Understand → Reassess → Continue.
- The IF sets the situation.
- The learner observes the defense.
- The learner decides.
- The animation executes the choice.
- The commentary explains why.
- The learner reassesses the new picture, and the offense continues.

**Teach recognition**
- Use practical visual and situational cues that a player can recognise live, for example *See the numbers* for a 45 cut.
- Cues support decisions. They are not rigid rules: each cue is paired with what else to check before acting.

**Preserve offensive continuity**
- An action does not end when its first opportunity is gone. All five players keep reading the defense, keep spacing, and create the next opportunity.
- Capitalize before continuing. If an action has already created a quality scoring opportunity, show the offense using it. Do not add a rotation just to keep players moving.
- When a cutter does not receive the ball and the opportunity is gone, author where the cutter goes next and how teammates fill behind. For example, in the Backdoor reaction "IF the help recovers to 5…", 4 lifts out of the weak-side corner before 3 continues through into it.
- Once a shot goes up, responsibilities change to rebounding and balance. For example, in "IF X5 helps on my backdoor cut…", 3 takes weak-side rebounding position out of 5's finishing lane, 4 holds the corner and 1 drops back.
- Movement depends on the defensive situation. Do not force the same offensive movement onto different reactions.
- Never send two players to the same spot. The player leaving a spot must be clear before the arriving player gets there.

**Decision timing**
- Pause after enough defensive information is visible for an informed decision. Pause before the offensive solution is executed, labelled or explained.
- Recognising the defense is part of the read: do not pause before the key defensive event has happened. For example, Middle Penetration "no help" pauses once 1 has a step on X1 and the help is visibly staying home, not before X1 is beaten.
- The decision-frame IF describes what the learner can see ("IF I get past my defender…"). The outcome IF may then name the full read ("IF I beat my defender and no help comes…").
- Phase notes and court labels shown before the decision must not give the answer (no "Nobody helps", no "Beaten" label at the decision frame).

**Alternative defensive reactions: terminology**

| Control | Use when |
|---|---|
| Different Defensive Reaction | The same offensive action meets a different authored defensive response. Covers Help Defender Reads' automatic outcomes and Middle Penetration's reactions. Loads paused. The commentary hint counts the reactions (two to five). |
| Try Another Option | Returns to the offensive decision to choose a different action. |
| Replay | Repeats the current authored sequence. |

**Recorded requirement: future interactive 45-cut lesson**
- The lesson must teach *See the numbers*: when the weak-side player can see the back of their defender's jersey because the defender has turned toward the ball, a 45 cut may be available.
- The decision must also let the learner check:
  - whether the defender has lost sight of them;
  - whether the cutting lane is open;
  - whether interior help already occupies the destination;
  - whether the cut would interfere with the ball handler or a teammate;
  - whether a realistic pass exists.
- Seeing the numbers is a recognition cue, never an automatic instruction to cut.
- At least one authored reaction must show the cue present but the cut wrong, for example because help occupies the destination.

**Terminology: passes around penetration**
- **Interior pass** or **drop-off pass:** from the ball handler to a big or cutter inside, such as 1 → 5 when X5 helps.
- **Pitch-back:** reserved for the perimeter outlet behind the penetration, such as 1 → 2.

---

## 13. Offensive Advantage Framework

Creating advantages is the foundational basketball language of Court IQ, matching the headline *Read the game. Create the advantage.*

| Objective | Meaning |
|---|---|
| **Create** the advantage | Force the defense to react through purposeful actions, spacing, movement, timing or individual skill. |
| **Recognize** the advantage | Observe the defense and identify where an advantage exists or is developing. |
| **Capitalize** on the advantage | Use it to create a quality scoring opportunity for yourself or a teammate. |
| **Maintain** the advantage | Keep the defense at a disadvantage through timely decisions, spacing, movement and passing. |
| **Recreate** the advantage | When the defense recovers, start another purposeful action to create a new advantage. |

**How to apply it**
- These are interconnected objectives, not mandatory sequential steps.
- An advantage can be created without receiving the ball.
- An action does not automatically require another movement or rotation if a quality scoring opportunity already exists.
- Once a shot goes up, offensive responsibilities move to rebounding and transition defense.

**Types of advantage** (teaching categories for future curriculum; they overlap and are not rigid classifications)
- Positional
- Numerical
- Spatial
- Matchup
- Timing
- Momentum

**Relationship to the existing curriculum** (the library categories and architecture are unchanged)

| Category | Role in the framework |
|---|---|
| Offensive Activation | Initiates actions that create advantages. |
| Offensive Reads | Recognize where advantages exist or are developing. |
| Offensive Actions | Create, capitalize on or maintain advantages. |
| Offensive Principles | Explain what makes advantages possible. |
| Offensive Continuity | Maintains or recreates advantages as the defense adjusts. |

**Two foundational frameworks**
- **How players think:** IF → Observe → Decide → Execute → Understand → Reassess → Continue. It teaches decision-making.
- **What the offense is trying to accomplish:** Create → Recognize → Capitalize → Maintain → Recreate. It teaches the purpose behind those decisions.

**Adoption**
- Use advantage-based language naturally in new instructional content. For example, the Middle Penetration decision asks "How can I use my advantage?", and its choices are offensive actions.
- Do not rewrite existing curriculum wholesale.
- Do not add categories, interface components or lessons for the framework without a brief.

---

## 14. Instructional philosophy and product direction

*Summary only. The authoritative versions are `BASKETBALL-CURRICULUM-STANDARD.md` (§1, §4–6) and `PRODUCT-BACKLOG.md`.*

**See It → Understand It → Teach It → Reinforce It → Apply It.** This complements the Offensive Advantage Framework (Create → Recognize → Capitalize → Maintain → Recreate).

**Selective interactivity.** Interactivity should serve the basketball lesson; the lesson should not be designed to serve interactivity.
- Demonstrate an action when the teaching point is straightforward.
- Explore defensive reactions when positioning changes the opportunities.
- Explore offensive decisions when several meaningful actions lead to different outcomes.
- Do not build every combination. Playable options are demonstrations; other options are explained in commentary and labelled "explained, not animated". Never show a control that does nothing.
- Commentary teaches for the practice floor: Observe, Understand, Offensive options, Coaching points. Coach-led questions go in Coaching Details; they are not quizzes.
- Blue labels for defensive positioning and reactions; gold for offensive instruction and decisions.
- Pattern: Help Defender Reads (four defensive looks, `teach` blocks on each look, `looksAnytime`).

**Connected practice drills.** Drills are linked to Basketball IQ concepts, actions, reads and principles. They reinforce recognition, decision-making and execution through progressive activities and live defense. A drill may serve several concepts, and a concept may have several drills. Possible content: objective, setup, execution, defensive constraints, coaching points, common mistakes, progressions. The Drill Library and Practice Planner were built on 2026-12-15 (`PRODUCT-ARCHITECTURE.md` §8). Further curated drills are developed alongside their lessons, and each needs coach approval.

**Priorities.** Grow basketball content faster than software. After initial Practice Analytics, about 70% of effort goes to curriculum, curated drills and connected teaching resources. Improve authoring efficiency without sacrificing basketball accuracy. Play Studio expansion is Phase 6. The roadmap and product principles are in `PRODUCT-BACKLOG.md`.

---

## 15. Single source of truth and Game Dynamics Engine (GDE) readiness (recorded 2026-12-20)

**Single source of truth.** Before creating or changing any basketball demonstration:
- Identify the reusable positions (`AOTG_COURT`, `FPOS`), alignments (`AOTG_COURT.templates`), scenarios (`AOTG_COURT.scenarios`, the Help Defender Reads `R3`/`LBX` data, the Zoom, Pistol, High Entry and Snap records) and movement utilities (`perim`, `bez`, `sharp:true`, the positioning engine) that already exist.
- Reuse them. Do not recreate existing basketball data as local copies, and do not introduce a position definition that conflicts with the registry.
- When basketball context needs an intentional exception (a custom alignment, an offset spot, a deliberately poor example), keep it, and comment it with the reason beside the data.
- When a shared definition changes, identify and review its affected consumers. Legacy constants that still diverge from the registry are listed in `AOTG_COURT.legacy`, and they migrate only through the phased plan in `PRODUCT-BACKLOG.md`.

**GDE readiness.** All basketball development keeps these reusable and explicit in the data, not buried in drawing code:
- court geometry, named positions and alignment templates;
- offensive and defensive player relationships, and defensive positioning states;
- movement paths and timing dependencies;
- screening and passing relationships;
- decision points;
- scenario and animation data.

**Future GDE requirement: contextual screening angles (recorded 2026-12-20).** The engine must generate a screen's angle and orientation from the situation (the defender's position and likely recovery routes, the user's intended direction, the ball's location), not from fixed values. Until then, angles are authored by hand to `BASKETBALL-CURRICULUM-STANDARD.md` §10.

Keep basketball logic and visualization separate where practical: positions, paths and relationships live in data and helpers; renderers only draw them. Coach-approved scenarios (Help Defender Reads, the Penetration lessons, the Foundations frames, the 7th West actions) stay available as future GDE reference and validation cases. Do not alter them to suit an engine.

**Not authorized.** Do not build or integrate the GDE until it is explicitly authorized. One exception (coach 2026-12-21): the experimental Action Engine prototype, in the private Lab only (`PRODUCT-ARCHITECTURE.md`, last section). It takes positions from the registry and paths from the Movement Engine, and it never writes to `AOTG_MOVES`. The positioning engine (`AOTGPositioning`) and the court registry are its groundwork. Engine and movement-module work follows the Basketball Lab workflow in §4. The GDE is on the roadmap in `PRODUCT-BACKLOG.md`.
