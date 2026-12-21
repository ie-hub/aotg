# Phase 3B.1: Shared Movement Architecture, Assessment and Recommendation

Status: **direction approved by the coach (2026-12-20)**, with refinements: Option 2; sync the Lab from AOTG before Movement mode; the high ball screen as the pilot; no general tolerance. The workflow decisions are now in `DEVELOPMENT-STANDARD.md` §4. The pilot (§6) was approved by the coach on 2026-12-21 and integrated into AOTG the same day (§7); the integrated movement geometry was then approved, with one refinement (§8), approved by the coach on 2026-12-21.

Reviewed for this assessment:
- `CLAUDE.md`;
- `DEVELOPMENT-STANDARD.md` §4, §11 and §15;
- `BASKETBALL-CURRICULUM-STANDARD.md` §8–§11 and §14;
- `PRODUCT-BACKLOG.md` (the registry migration phases, the 7th West section and the GDE);
- the court registry `AOTG_COURT`;
- the positioning engine `AOTGPositioning`;
- the standalone Positioning Lab (read only);
- the movement, path, drawing and animation code in `index.html`.

---

## 1. What exists today

### Positions and defense: in good shape

- **The court registry** (`AOTG_COURT`, between BEGIN/END markers) holds named spots, sides, offsets and alignment templates. Its block has no page or drawing code; it only names a few scenarios for reference.
- **The positioning engine** (`AOTGPositioning` 1.1.0) is self-contained and versioned. It is developed in the Lab and copied into AOTG whole. This workflow works, and it is the model for everything below.

### Movement: the gap

Movement has no equivalent of the registry or the engine.

| What | Where it lives now | Problem |
|---|---|---|
| Path smoothing | `sample()`: a smooth curve through every waypoint | It can overshoot and bulge between waypoints. That is why authors add extra waypoints to hold a path down, the opposite of the "few meaningful waypoints" principle. |
| Sharp cuts | `sharp:true`, which uses `densify()` (straight segments) | All or nothing. A path cannot be a plant followed by a smooth curve, which is the shape the coach keeps asking for. |
| Animation | `compile()` / `stateAt()`: each phase has one duration, each move has one `delay` and the same ease | No speed profile, so there is no visible acceleration out of a plant. Timing is relative to a phase, not to an event such as "screen set" or "1 turns the corner". |
| Static diagrams | `drawPotential()` and `drawPotBall()` | Paths are drawn separately from the animation, from separately authored `preview` paths. Potential dribbles draw straight segments and take no label. |
| Screens | `t:'screen'` with an authored `back` | The orientation is correctly separate from the approach (Curriculum §10), but every screen spot is a hand-placed coordinate. Only the 7th West diagrams measure a screen's spot from the defender: the ball screen, and the flare screen in the off-ball comparison. |
| Mirroring | none shared | It is reimplemented locally: the 7th West `M=p=>[-p[0],p[1]]`, `nbBallScreenGeom(side)`, the V2 canvas mirror and the registry's L/R. |
| Off-ball destinations | authored by hand per play | They are meant to be relational (§4, Dynamic Offensive Positioning), but there is no helper. |

**The one working example of the target design** is `nbBallScreenGeom`, built for the 7th West ball screens. It is one geometry that:
- starts from registry positions;
- places the screen relative to the engine's X1 and the attack direction, facing X1, independent of the approach;
- uses one setup step and a single curve off the screen;
- mirrors to either side;
- feeds both a static diagram (Creating Advantages With Ball Screens) and an animation (High Ball Screen).

It proved the approach works: the static diagram and the animation can no longer disagree. It is still local code, not a reusable library.

### The Positioning Lab

The Lab is one offline file, 23 KB. It holds:
- the engine block, identical to AOTG's;
- its own copy of AOTG's court drawing;
- two hard-coded alignments;
- dragging, help settings and Copy coordinates.

Its interface comment already plans later "steps" for ball movement, timing, screens and handoffs. Three findings matter here:
- **Old alignments:** the Lab's five-out is the old `FIVE_OUT` (top at 27.5), which the registry lists in `AOTG_COURT.legacy`. The Lab does not test against the registry's refined spots.
- **Drawing drift:** its court drawing is a copy, so what the Lab shows can drift from what coaches see.
- **No movement:** it has no movement, timing or animation.

### Movement and screening issues from 7th West

These are recorded in `PRODUCT-BACKLOG.md`:
- direct or slightly concave approaches;
- screen spot and angle relative to the defender;
- convincing V-cuts, plants and changes of direction;
- tight paths off screens;
- flares with variable destinations (the flare-screen exception);
- backdoor support;
- screener relocation;
- offense–defense coordination;
- static diagrams that match animations.

Almost all of them trace back to the gaps above: no mixed sharp-and-smooth path, no relative destinations, no shared geometry between diagrams and animations, and no environment to test movement on its own.

## 2. Options for the Lab

| Option | For | Against |
|---|---|---|
| **1. Lab stays positioning-only; movement is built and tested inside AOTG** | Smallest change | Movement experiments would happen in the published app or in ad-hoc copies, against the rule that AOTG carries no development harness (§4). Positioning and movement are tested apart, but movement depends on defender positions. |
| **2. Lab becomes a modular Basketball Lab (Positioning, Movement, Actions, later Dynamics)** | One development environment. Each mode uses the same engine, registry and movement modules as AOTG. Movement can be tested against live engine defense. This is where the GDE would grow, without authorizing it now. | The Lab file grows, so it needs clear mode boundaries. The approved Positioning mode must stay unchanged. |
| **3. Lab stays separate; a second lightweight movement tester** | Each tool stays small | Two development files would each carry copies of the engine, registry and drawing, with twice the copies to keep identical and twice the drift. Movement still needs positioning, so the tester would end up rebuilding the Lab. |

**Recommendation: Option 2, built in steps.**
- Positioning becomes the first mode, unchanged. Movement is added as a second mode in the pilot.
- Actions and Dynamics stay as planned names only until a brief authorizes them.
- The file stays outside the repository and is never published, as now. Renaming it to "Basketball Lab" can wait until the Movement mode is approved.

## 3. Recommended architecture

Use the pattern that already works: self-contained, versioned modules with identical text in the Lab and in `index.html`. Each is changed only in the Lab and integrated whole after coach approval.

```
AOTG_COURT        registry (exists)       named spots, sides, templates
AOTGPositioning   engine (exists, 1.1.0)  defender placement
AOTGMovement      NEW, pure geometry      movement definitions -> resolved paths + timing
  (no page, drawing or global state; court, positions and defenders are passed in)
        |
        +-- toPhases()   -> compile() moves (animations, practice activities)
        +-- toPreview()  -> drawPotential() items (static diagrams)
        +-- (later) the GDE reads the same definitions and resolver
```

The registry block would also be copied whole into the Lab, the same way the engine is. The Lab then tests real named positions, and its legacy alignments retire.

### How the brief's requirements map onto it

- **Named starting positions and relative destinations.**
  - A movement definition starts from registry names (`'block','R'`), never raw coordinates.
  - A destination is either a named spot, or relative to something: a defender ("3 ft from X1, in its path"), the ball ("the drive's depth"), a teammate or space.
  - The resolver turns these into coordinates from the current positions and the engine's defense.
  - The reason for each relative rule is stored with the definition, as §4 already requires for hand-authored paths.
- **Direct and slightly concave paths.** One primitive: a direct leg with a bounded bow (for example, at most 1–1.5 ft off the straight line, curving one way only). It cannot weave or overshoot by construction.
- **Purposeful curvature, setup steps and plants.**
  - Waypoints carry a role: `setup`, `plant`, `via` (pass through) or `end`.
  - A `plant` is a sharp corner, and the legs on either side curve smoothly. This mix is what `sharp:true` cannot do.
  - The smoothing switches to a curve that cannot overshoot or loop. Today's `sample()` stays for every existing play; nothing old changes.
- **Movement timing.**
  - Each leg has a start that is either a time in its phase or an event ("screen set", "turns the corner").
  - Each leg has a speed profile: steady, or accelerate after a plant.
  - The output still fits `compile()`, so every animation keeps working.
  - Events also make simultaneous off-ball movement (§4) explicit: "start as the screen is set", not after it.
- **Screen orientation independent of approach.** A screen leg has an approach (a direct leg) and a separate placement-and-orientation rule:
  - relative to the defender's position and recovery route and the user's intended direction;
  - otherwise an authored angle, as Curriculum §10 allows until the GDE.
  - The 7th West ball screen is the reference case.
- **Mirroring.**
  - One `mirror(definition)` at the definition level: L/R names swap, x and direction vectors negate, the handedness note flips.
  - It is resolved before drawing, so diagrams, animations and practice activities all mirror the same way.
  - It retires the four local mirrors as each consumer migrates.
- **Shared geometry between diagrams and animations.**
  - One resolved movement produces both outputs.
  - A static diagram is the animation's frame at a named moment, plus the potential paths from that moment.
  - No separate "preview" path is authored.
- **Visual validation and coach approval.** The Lab's Movement mode shows:
  - the resolved paths, with waypoint roles marked;
  - the engine's defense;
  - the screen bar and orientation;
  - a scrubber and the key frames;
  - a mirror toggle;
  - numeric checks: closest distance between the user and the screener, separation, how far a path strays from the straight line, changes of curve direction, overshoot.

  The checks support the coach's review; they do not replace it. Coach approval is recorded as a module version in the changelog, then integrated by replacing the whole block. After integration, validation is repeated in AOTG's own drawing on the local preview, before anything is committed for publishing.
- **Preventing duplicate movement logic.**
  - Approved movements live in one named library, for example `AOTGMovement.defs['ball-screen.high']`, and consumers refer to them by id.
  - Local path code that still exists is listed in a legacy list, like `AOTG_COURT.legacy`, and migrates only through the phased plan.
  - The §15 checklist gains one line: "Is there a movement definition for this already?"

## 4. Recommended smallest pilot (Phase 3B.1)

**Scope: one action, the high ball-screen initiation.** It is the best pilot because:
- it is already approved;
- its geometry is already isolated (`nbBallScreenGeom`);
- it has two live consumers (the Creating Advantages diagrams and the High Ball Screen animation);
- it exercises almost every requirement: a named start, a relative screen spot, orientation independent of approach, a slightly concave approach, a setup step and a curve, live-point timing, mirroring, and one geometry for a diagram and an animation.

**Steps (each after approval of the one before):**
1. **In the Lab only:**
   - copy the registry block;
   - write `AOTGMovement` 0.1.0 with just three primitives (direct leg with bow, setup or plant then curve, and screen placement and orientation from a defender), plus `mirror`, `toPhases` and `toPreview`;
   - add a Movement mode with this one action, both sides, and the numeric checks;
   - leave Positioning mode untouched.
2. **Equivalence check:** the module's output for this action should match today's approved geometry within a small tolerance. Any difference is shown to the coach as a proposed improvement, not slipped in.
3. **Coach review in the Lab.**
4. **Integration** (separate brief):
   - copy the approved block into `index.html`;
   - `nbBallScreenGeom` becomes a thin call to it;
   - check both 7th West consumers by screenshot against the approved images.
5. **Record** the decisions in the standards and the remaining migrations in the roadmap.

**Out of the pilot:**
- other lessons and drills;
- `sample()` and `compile()` themselves;
- defensive movement;
- ball-screen coverage;
- the GDE.

**Decisions for the coach:**
- **Lab direction:** approve Option 2 (a modular Basketball Lab) or choose another.
- **Pilot action:** approve the high ball screen as the pilot action.
- **Changes from the approved geometry:** if the module would change the approved geometry at all, should any difference be held for review (recommended), or may a small tolerance be accepted?

## 5. Risks and notes

- **Two drawing implementations.** The Lab's court drawing is a copy. The pilot uses the Lab for geometry and numbers, and AOTG's real drawing for final visual approval. Making drawing a shared module is possible later, but it is large and not needed for the pilot.
- **Smoothing change.** The new smoothing applies only to movement definitions. Existing plays keep today's curves, so nothing approved changes as a side effect.
- **Stale roadmap note.** In `PRODUCT-BACKLOG.md`, the "Ball screen: reuses the approved Pistol ball screen…" bullet under Creating Advantages describes the first version. The later accuracy pass replaced it. Tidy it up when the roadmap is next edited.

## 6. Pilot result (2026-12-20; approved by the coach 2026-12-21)

Built in the standalone Basketball Lab only (`~/Desktop/Basketball Lab/`). Nothing is integrated into AOTG.

### Sync

- The Lab no longer keeps its own court numbers, positions or positioning logic. `sync.py` copies them word for word from AOTG's `index.html`: the court constants, helpers, `AOTG_POS`, the court registry and the man defense.
- Each copied block carries the AOTG commit and a sha256 per excerpt. The sync checks that the positioning engine is identical in both files, and stops if it is not.
- Positioning mode works as before, but its alignments now come from the registry templates. The old five-out (top at 27.5) and the old four-out are gone.
- The original Positioning Lab is backed up in `backup/`. The old `~/Desktop/Positioning Lab.html` is superseded.

### Movement module

`AOTGMovement` 0.1.0, with the definitions library `AOTG_MOVES`, in BEGIN/END blocks. It provides:
- direct and bowed paths;
- routes with plants and rounded turns;
- screen spot and orientation measured from the defender;
- semantic sides, so mirroring is exact;
- event timing (`screen-set`, `live`) with `ease` and `accelerate` profiles;
- `toPreview` for static diagrams, plus `at` and `toPhases` for animations, all reading the same points;
- checks.

The definition `ball-screen.high` keeps its reusable rules (params) separate from its 7th West specifics (scenario: registry names, the attack spot right of the nail, the setup offset).

### Movement mode

Movement mode shows the high ball-screen initiation, native and mirrored, as a static diagram or as playback. The proposed version and the approved version can be shown separately or overlaid, with waypoints marked: plant, turn, and the live point. Below the court are a checks table and a list of every difference from the approved version.

### Results (native side; the mirrored side gives the same numbers)

| | Approved | Proposed |
|---|---|---|
| Alignment, X1, screen spot (3.00 ft from X1), screen square to X1 | — | identical |
| 5's approach: bow / weaving / overshoot | 1.00 ft / slight reverse bends under 1° at each end / 0 | 1.00 ft / none / 0 |
| Screen orientation vs 5's arrival direction | 134° (independent) | 137° (independent) |
| 1's setup step | 1.36 ft | identical |
| 1 off the screen, closest to 5 (registry 2.4–2.8 ft) | 2.51 ft | 2.50 ft |
| 1's drive after the plant: weaving / overshoot | a slight S-bend through the turn (2.6°, then 1.5°) / 0 | none / 0 |
| Screen set / 1 first within 4 ft of the screen | 1.60 s / 1.97 s | 1.60 s / 1.94 s |
| 1's speed at the live point | slows to a stop (ease in and out) | 1.5 × average (accelerating) |
| Mirrored vs exact mirror | 0 | 0 |
| Animated positions off the static path | 0.01 ft | 0.00 |

### Approved changes (coach 2026-12-21)

These differences go beyond rounding; the coach approved all three:
- **5's approach:** one even curve with the same 1 ft bow. It sits up to 0.63 ft from the approved line, which bulges nearer the block.
- **1's drive:** the same route, rounded inside its turns. It sits up to 0.26 ft from the approved path, and the live point moves by 0.24 ft.
- **Timing:** 1 accelerates out of the turn instead of easing to a stop at the live point.

Drawn through AOTG's own renderer in a scratch copy (never committed), the proposed main diagram looks almost identical to the approved one.

### Approval status

**Coach-approved on 2026-12-20, as drawn:**
- the alignment;
- the screen 3 ft from X1, in its path, with its orientation from X1;
- 5's direct, slightly concave approach;
- 1's setup step and tight use off the top shoulder;
- the turn and attack right of the nail;
- High Ball Screen's timing and live point.

**Coach-approved on 2026-12-21, with the pilot:**
- the curve rule (one even bow, rounded turns, plants);
- the accelerating drive;
- the rule values in `ball-screen.high` 0.1.0 (lift 0.6, bow 1 ft, clearance 2.5 ft, turn 5.6 / 0.5 ft, live at 35%, the setup offset).

### Not covered

- The man defense does not react in the pilot.
- `toPhases` timing in AOTG would need a speed-profile option in `compile()`.
- The roll, the outcomes and the other actions are later work.

## 7. Integration into AOTG (2026-12-21; integrated playback for coach review)

### What changed

- **Module:** `AOTGMovement` 0.1.0 and `AOTG_MOVES` (with `ball-screen.high` 0.1.0) copied whole from the Lab into `index.html`, after the court registry. `sync.py` now checks that they are identical in both files, and stops if not. AOTG's instance is `AOTG_MV`, built on the registry's spots and basket and the man defense (`defense()`).
- **Thin reference:** `nbBallScreenGeom(side)` is now a thin reference to `ball-screen.high`. It returns the resolved start, X1, screen spot and orientation, the static paths (`screen5`, `drive`) and the module's phases (`toPhases`). The locally authored initiation geometry is gone.
- **Consumers:** Creating Advantages With Ball Screens draws the static paths (`sharp:true`). High Ball Screen plays the same phases in 4-on-4 and 5-on-5, native or mirrored. The descriptions and the live phase are unchanged.
- **Speed profiles in `compile()` and `stateAt()`:** backward-compatible. A move may carry `profile`; without one, the existing ease applies exactly as before.

### Validation, done locally

**Lab vs AOTG geometry.** The Lab's comparison, now synced from the integrated AOTG, is identical on every count: starting positions, screen spot, approach path, setup and drive paths, and live point. Every check gives the same value in both.

**High Ball Screen playback.** The results were the same for 4-on-4 and 5-on-5, native and mirrored:

| Check | Result |
|---|---|
| Animated positions vs the static paths | identical (largest gap 0) |
| 5 reaches the screen spot | exactly, at 1.6 s |
| 1 first comes within 4 ft of the screen | 1.94 s, after the screen is set |
| 1's speed in the drive phase | about 6 ft/s out of the plant, 12 ft/s midway, 18 ft/s at the live point |
| Players shown | 1, 2, 4, 5 in 4-on-4; all five in 5-on-5 |

**Other actions unchanged.** Positions for Zoom, Pistol, High Entry and Snap, sampled through their whole playback, are identical before and after.

**Diagrams.** The roll, pop and weak-side and strong-side help outcomes are pixel-identical before and after. The main diagram changed only along the approved paths.

**No duplicates.** No high ball-screen initiation path is authored anywhere else: `nbBallScreenGeom` and `hbsPlay` read the module.

### For coach review

**The integrated playback timing:** 1 accelerates out of the turn into the live point. In AOTG's own playback, 1 now reaches about 18 ft/s (roughly 12 mph) at the live point, three times the starting speed.

### Remaining dependencies

- **Roll and outcome defense:** the roll and the outcome example defense are still scenario data (`NB_BS`), drawn from the module's screen spot. Roll and pop generation is later work.
- **Defense model:** the man defense comes from `defense()`, not the positioning engine (roadmap finding).
- **Other movement:** other actions, lessons and practice animations keep their own movement until their migration phases (roadmap inventory).
- **Potential dribbles** still take no labels.

## 8. `ball-screen.high` 0.2.0: live play at the attack target (approved by the coach 2026-12-21)

The coach approved the integrated geometry and asked for 1's scripted drive in High Ball Screen to reach the attack destination shown in Creating Advantages With Ball Screens. Changed in the Lab's shared definition, then integrated by copying the block; there is no local override. The module code stays 0.1.0.

| Parameter | 0.1.0 | 0.2.0 |
|---|---|---|
| `live.share` (from the corner turn to the target) | 0.35 | 1 |
| `timing.drive.dur` | 1.2 s | 1.8 s |
| Live point (native) | (-3.66, 24.26) | (1.8, 20.2), the end of the static path |
| Scripted drive length | 14.6 ft | 21.4 ft |
| Speed out of the plant / midway / at the live point | 6.1 / 12.2 / 18.3 ft/s | 6.0 / 11.9 / 17.8 ft/s |
| 1 first within 4 ft of the screen (set at 1.6 s) | 1.94 s | 1.97 s |
| Start of live play | 2.8 s | 3.4 s |

**Unchanged:** starting positions, setup step, screen spot and angle, clearance (2.50 ft) and both paths, identical in the Lab's comparison, native and mirrored.

**Validated in AOTG:** 4-on-4 and 5-on-5, native and mirrored, end exactly where the static path ends, with no gap between the animated and static paths. All 13 static diagrams, including the four outcomes, draw identically before and after (drawing commands and pixels). Zoom, Pistol (three-player and 4-on-4), High Entry and Snap positions are identical throughout playback.

**Copy:** the live note now reads "as 1 attacks the middle" (was "as 1 turns the corner"), since live play no longer starts at the turn. Approved.

**Note:** 1 arrives at speed and is then held at the live point, because nothing after it is scripted.

## 9. Phase 3B.2: Screen Down pilot (2026-12-21; Basketball Lab only, not integrated)

**First version not approved.** `screen-down` 0.1.0 (module 0.2.0) drew the straight cut as the tightest collision-free route around a screen set toward the inside. The coach did not approve it: it put clearance and short distance ahead of basketball movement, and 4 bent in toward 3 and back out.

**Second version: straight cut not approved** (see §10 for the proposed replacement). `screen-down` 0.2.0 with module `AOTGMovement` 0.3.0. AOTG still runs module 0.1.0 and its own drills. `ball-screen.high` resolves exactly as before.

### How the movement is built, in basketball order

1. **V-cut.** 4 steps in at X4, toward the basket, until about 4 ft away, then plants. A deeper X4 needs a longer step (3 to 5.5 ft).
2. **Screen.** 3 ft from X4 (contact), on X4's way out to the wing 3 just left. Turned halfway between square to X4 and back to the ball (Help Defender Reads' approved rule). Direct approach with a 1 ft bow. The angle is a result; 25-30° is only a reference.
3. **Plant and burst.** 3 is set at 1.4 s, as 4 plants. After 0.2 s on the plant foot, 4 accelerates.
4. **Run at the shoulder.** One straight line from the plant past 3's outside shoulder (2.5 ft center to center). Same path and timing for both reads.
5. **The read, at the shoulder.** Straight: 4 keeps going, drifting 12° away from X4, out to shooting range (23.3 ft from the rim, as in the drill). Curl: 4 turns over 3's back into the lane, to the approved catch.
6. **Relocation.** 3 holds until 4 is past and 3.5 ft away. Straight: to the corner. Curl: to the wing.

Clearance from 3 and X4 and the turn at the plant are checks reported with the result. They never move the path.

### Module additions, and why

| Addition | Reason |
|---|---|
| `down-screen` recipe with `read` | one setup and screen, with reads that part at the shoulder |
| `facing()` | 0.1.0 screens were always square to the defender |
| `gather` profile, `speed`, `after`, `carry` | burst from the plant, keep that speed off the shoulder, slow onto the catch |
| `marks` (mid-leg events) | the screener leaves on the cutter, not on a clock |
| `start`, `defense`, `valid` | other situations, with checks reported |
| `part` in `toPhases` | a movement that crosses a phase boundary keeps its speed |

Removed: 0.2.0's `clearAround()` route solver and `burst` profile.

### Results

| Situation | Screen | From the approved screen | Angle | V-cut: step / turn | 4 to 3 | 4 to X4 | Straight cut ends |
|---|---|---|---|---|---|---|---|
| Ball at the nail (like for like with the drills) | (-13.29, 9.88) | 0.21 ft | 11.7° | 5.55 ft / 92° | 2.50 ft | 3.97 ft | (-18.66, 19.20) |
| Ball on the wing (7th West start) | (-14.53, 9.67) | 1.43 ft | 18.1° | 4.60 ft / 96° | 2.50 ft | 3.51 ft | (-19.96, 17.27) |
| End of 7th West's drive | (-15.94, 9.15) | 2.93 ft | 20.6° | 3.00 ft / 94° | 2.50 ft | 3.18 ft | (-20.78, 15.79) |

The like-for-like screen and catch land within 0.25 ft of the approved Screen Down drill without being aimed at them. No weaving. Static, playback, phase and mirrored paths agree (0.00 ft); both reads are identical up to the shoulder (0.00 ft).

### Differences from the approved drills

1. One screen angle for both reads (drills: 13° and 27° at the same spot).
2. 4 passes 3 at 2.5 ft on the straight cut (drill: 5 ft).
3. The V-cut follows X4 (drill: always 4.2 ft, with a small extra step at the plant).
4. The curl is one continuous movement (drill: stops partway).
5. 3 relocates as 4 clears (drills: after the catch). Straight cut: to the corner (drill: a short step inside, open to the ball). Curl: to the registry wing (drill: about 2 ft lower).

### Limits and dependencies

- The angles came out at 12-21°, flatter than the provisional 25-30° reference. The coach should judge whether that is right.
- Defenders do not react.
- The checks flag two Help Defender Reads situations. X4 denying above 4 (dribble toward 3): 4 passes 2.3 ft from X4, and the look calls for a backdoor. X4 fully committed to the lane (-9, 7.8): the turn at the plant is only 70° and the cut ends high. The definition does not choose another action.
- Integration needs `part` support in `compile()`/`stateAt()`, and a check in AOTG's own renderer.

## 10. Screen Down: straight cut with the curve reversed (approved by the coach 2026-12-21; integrated, §11)

`screen-down` 0.3.0 with module `AOTGMovement` 0.4.0. The coach did not approve 0.2.0's straight cut, and noted that its shape after the plant, mirrored, would be much closer. The Lab showed the earlier and proposed cuts side by side; "current" below is the 0.2.0 cut. Starting spots, V-cut, plant, the curl and `ball-screen.high` are unchanged.

### Proposed

- **Path first.** After the plant, 4 makes one movement: a single even bow (0.8 ft) around 3 to the wing space 3 just left (the approved drill's catch). No separate straight run, turn or 12° drift.
- **The curve.** Current: 0.82 ft in toward 3. Proposed: 0.80 ft around 3 (ball on the wing).
- **The screen meets the path.** With the current screen, 4 either passes wide of 3 or finishes farther inside, near X3. So 3 stays 3 ft from X4 and slides around X4 to where the path comes off shoulder to shoulder (2.5 ft). The path is never moved for the screen.

| Situation | Screen: current | Screen: proposed | Moves | Angle | Turn at the plant | 4 to 3 / X4 | Catch: current | Catch: proposed |
|---|---|---|---|---|---|---|---|---|
| Ball at the nail | (-13.29, 9.88) | (-14.29, 8.72) | 1.53 ft | 11.7° → 3.8° | 92° → 111° | 2.50 / 4.55 ft | (-18.66, 19.20) | (-18.60, 19.40) |
| Ball on the wing | (-14.53, 9.67) | (-15.15, 9.22) | 0.77 ft | 18.1° → 10.6° | 96° → 107° | 2.50 / 3.83 ft | (-19.96, 17.27) | (-18.60, 19.40) |
| End of the drive | (-15.94, 9.15) | (-16.27, 9.01) | 0.36 ft | 20.6° → 17.2° | 94° → 101° | 2.50 / 3.34 ft | (-20.78, 15.79) | (-18.60, 19.40) |

Validated: no weaving; static, playback, phase and mirrored paths agree (0.00 ft); the curl, the current straight cut and `ball-screen.high` resolve exactly as before, both sides.

### Approval and status

- The straight cut is approved as shown, screen spot included. In `screen-down` 0.4.0 it is the definition's `straight` read, with the same geometry. The earlier cut is removed (kept in the Lab's backups).
- The principle is in Development Standard §4.
- The curl was approved as shown the same day, with its own screen. Both were then integrated (§11).

### Open: the curl's screen

The curl is unchanged, so its screen is 0.4 to 1.5 ft from the approved straight cut's. 3 cannot know which way 4 will go, so both reads should share one screen. `curl-matched` (module 0.5.0, `screenFrom`) shows the same curl off the approved screen, beside the current one, for the coach to decide:

| Situation | Screen moves | Angle | Turn at the plant | Matched curl: 4 to 3 / X4 |
|---|---|---|---|---|
| Ball at the nail | 1.53 ft | 11.7° → 3.8° | 92° → 109° | 2.50 / 4.51 ft |
| Ball on the wing | 0.77 ft | 18.1° → 10.6° | 96° → 105° | 2.50 / 3.78 ft |
| End of the drive | 0.36 ft | 20.6° → 17.2° | 94° → 99° | 2.50 / 3.29 ft |

The catch in the lane and 3's relocation are the same. No weaving; static, playback, phase and mirrored paths agree (0.00 ft).

The 25-30° angle stays a provisional reference. The approved straight cut's screen is flatter (4 to 17°).

### Limits

The checks flag the same two Help Defender Reads situations as §9: X4 denying above 4 (4 passes 2.0 ft from X4), and X4 fully committed to the lane, where 3 at contact distance cannot reach the path (4.1 ft).

## 11. Screen Down integration (2026-12-21; for coach review)

`screen-down` 1.0.0 on module `AOTGMovement` 0.6.0, copied whole from the Lab. The approved straight cut and curl resolve exactly as approved in §10, and `ball-screen.high` is unchanged.

### What changed

- **Definition.** Two reads only, `straight` and `curl`. The rejected straight cuts and their parameters are gone. `curl-matched` is a comparison on the Lab page, not in the library.
- **Named situations.** `scenario.situations['middle-penetration']` holds the ball at the nail and X4's spot from Help Defender Reads. Consumers ask for it with `resolve(..., {situation})`; `sync.py` stops if it no longer matches its source.
- **`toPhases` windows.** A drill names the events or durations its phases follow. This is needed because `compile()` holds every phase to at least 0.5 s, and some movement events are closer together.
- **`compile()` and `stateAt()`.** `part: [a, b]` plays only that share of the speed profile, so speed carries across a phase boundary. `until` ends a move inside its phase. A move without them plays as before.
- **Screen Down and Curl drills** (`MPS_PLAY`, `MPC_PLAY`, through `sdDrill`). 3 and 4 come from the definition: starts, screen, cut, relocation and timing. The drill keeps 1's drive, the passers, the passes, the shots and the notes. The same data draws the cards on the 7th Grade West page, the Drill Library, and Help Defender Reads.
- **7th Grade West comparison diagram** (`nbOffBallDraw`, screen). It borrowed the drills' paths, so it now resolves the same definition. It draws one screen, the straight cut's, with both approved paths.
- **Flare drills.** They reused the Screen Down drill's drive, screen and opening. Those are now their own (`MPF_BASE`), unchanged, until the flare pilot.

### Differences a coach will see in the drills

| | Before | Now |
|---|---|---|
| Straight cut: 3 after the screen | opens to (11.2, 8.4) | relocates to the right corner (21.5, 3) |
| Straight cut: screen angle | 13° | 3.8° |
| Curl: screen angle | 27° | 11.7° |
| Pass on the straight cut | after 4 reaches the wing | the same, at 3.30 s |
| Pass on the curl | during the last part of the curl | the same: leaves when 4 clears 3 (2.78 s), caught in the lane at 3.66 s |

### Validation

- 43 compiled timelines, compared before and after: only the Screen Down and Curl drills changed. The four high ball-screen versions (4 and 5, both sides) are identical.
- Rendered courts: of the 17 on the 7th Grade West page, only the two drills and the screen comparison changed. Both flare drills in the Drill Library are identical.
- Playback against the module: 0.00 ft (straight cut), 0.001 ft (curl). Mirrored playback: 0.00 ft. Playback stays on the static path.
- Contact: 3 is 3.0 ft from X4 and does not move while screening; 4 passes 3 at 2.5 ft, the closest any two players come. 3 is set at 1.40 s and 4 leaves the plant at 1.61 s.
- Relocation: 3 leaves only after 4 clears, and arrives at 3.32 s (straight cut) and 4.07 s (curl).
- The page shows no errors and does not scroll sideways at phone width.

### One screen for both reads: for coach approval

3 cannot know which way 4 will go, so one screen should serve both reads. Neither approved path was changed to get there.

| Situation | Screens apart | Approved straight cut off the curl's screen: 4 to 3 | Approved curl off the straight cut's screen: 4 to 3 | Curl re-shaped for the straight cut's screen: path moves |
|---|---|---|---|---|
| Ball at the nail | 1.53 ft | 3.82 ft, not tight | 1.40 ft, through 3 | up to 1.20 ft |
| Ball on the wing | 0.77 ft | 3.22 ft, not tight | 1.81 ft, through 3 | up to 0.72 ft |
| End of the drive | 0.36 ft | 2.85 ft | 2.15 ft | up to 0.36 ft |

Neither path works off the other's screen. **Recommended:** the straight cut's screen for both, with the curl re-shaped around it (in the Lab as `screen-down` 1.1.0, §12). It keeps the approved straight cut, the 2.5 ft contact, the plant and the catch in the lane. Until it is approved, each drill uses its own approved screen, and in the comparison diagram the curl passes about 1.8 ft from the one screen drawn.

### Other questions for the coach (both resolved 2026-12-21, §12)

- **The passer for 3's corner shot.** The passers are preserved, so in the Screen Down drill the pass to 3 now runs along the baseline, under the basket. Recommended: the right top slot (9, 31.5), as in the Curl drill.
- **Copy.** Existing notes and drill records are unchanged. "Small V-cut" now describes a 5.5 ft step, and "The screener opens to the ball" describes a move to the corner.

### Other Screen Down and Curl implementations, not migrated (retained inventory)

| Where | Code | Why later |
|---|---|---|
| Help Defender Reads, authored screen | `LAB_SD_SCREEN`, `LAB_SD_BACK`, `LAB_SD_CUT`, `LAB_SD_OVER`, `labSdSet` | branching reads and defensive responses |
| Help Defender Reads, calculated screen | `v2SdGeo`, `V2_SD_CATCH`, `v2Play` | the screen follows the defense live |
| Help Defender Reads, potential paths | `R3_POT.screen` | drawn with the reads above |
| Screen Down action lesson | `XA[5]`, `SD_SET`, `SD_BACK`, `OA_REF.sdL` | defensive outcomes |
| Offensive Activation | `OA_REF.sdL`, `OA_REF.sdR` and their phases | linked, multi-action sequences |
| Zoom, Snap and the other pin-downs | `ZOOM`, `SNAP` | screen angled for a handoff; coach-supplied recording |
| Principles scenario | the `OA_REF.sdL` phase | part of a longer sequence |
| Plays: flex and the other set plays | `BUILTIN` | complete plays |
| Foundations 05 frame | `FDN_05` | static teaching frame |
| Flare drills and comparison | `MPF_BASE`, `MPF_PLAY`, `MPW_PLAY` | the Flare pilot, in the Lab for coach review (§14) |

## 12. Screen Down final refinements (2026-12-21; screen geometry approved the same day and integrated, §13)

### In AOTG now

- **Passer.** In the Screen Down drill the screener's passer is at the right top slot (9, 31.5), one constant shared with the Curl (`SD_PASSER`). The pass to the corner is 31 ft and stays 3.9 ft from 4 on the wing. It no longer crosses under the basket. The shot order and every phase length are unchanged.
- **Teaching language.** The coach's cutter and screener cues replace the old ones in both drills. Notes and drill records match the animations. The objectives state the purpose: movement, timing, screening, spacing and shooting, not completing repetitions. The Curl no longer says to angle the screen for the curl, because the screener does not know which cut is coming.
- **Unchanged.** The movement module (0.6.0) and `screen-down` (1.0.0), so no screen or path moved. The flare drills keep their baseline passer and wording until Phase 3B.3.

### In the Lab, for approval: one screen (`screen-down` 1.1.0)

The curl takes the straight cut's screen: same spot, orientation, V-cut and plant. The two reads part at 3's shoulder. The curl keeps 2.5 ft of contact and its catch in the lane; its path moves up to 1.20 ft (nail), 0.72 ft (wing) and 0.36 ft (end of the drive). The straight cut is unchanged. When this is approved, the 7th Grade West comparison diagram will show both cuts off the one screen it draws; today its curl passes 1.8 ft from that screen.

### In the Lab, for approval: the screen's angle (module 0.7.0)

`params.screen.angle`, or the resolve option `screenAngle`, turns the screener in place. The spot, the approach and both cuts do not move. `lean` reports the direction: + toward the ball, - away. §9 to §11 gave angles without a direction. **Correction:** at the nail, the approved straight cut's screen leans 3.8° *away* from the ball; the drill before 3B.2 leaned 13° toward it.

"Adds" is the extra distance X4 travels to the wing catch around each end of 3.

| Situation | Angle toward the ball | Turned from square to X4 | X4 trails: adds | X4 goes under: adds |
|---|---|---|---|---|
| Ball at the nail | -3.8° (rule today) | 60° | 2.00 ft | 0.01 ft |
| | 15° | 79° | 1.52 ft | 0.03 ft |
| | 25° | 89° | 1.25 ft | 0.16 ft |
| | 30° | 94° | 1.12 ft | 0.27 ft |
| Ball on the wing | 10.6° (rule today) | 53° | 1.14 ft | 0.15 ft |
| | 15° / 25° / 30° | 58° / 68° / 73° | 1.05 / 0.85 / 0.74 ft | 0.12 / 0.05 / 0.02 ft |
| End of the drive | 17.2° (rule today) | 44° | 0.85 ft | 0.36 ft |
| | 15° / 25° / 30° | 42° / 52° / 57° | 0.89 / 0.72 / 0.63 ft | 0.37 / 0.29 / 0.24 ft |

- More angle makes trailing easier in every situation. It makes going under slightly harder only with the ball at the nail.
- At the nail, 25° and 30° turn 3 side-on to X4, with the inside shoulder running into X4.
- **Recommended: about 15°.** The back leans to the ball in every situation, and trailing stays difficult. It costs X4 0.5 ft less on the trail at the nail than today's rule.
- **The spot matters more than the angle.** The approved tight path puts 3 on the sideline side of X4, so going under adds almost nothing. The 1.0.0 curl's spot was more balanced (about 0.5 ft each way), but there the straight cut passes 3.8 ft from 3 at the nail, not tight. If the under route needs to be harder, the choice is between the spot and the tightness of the approved cut.
- **Limits.** This is geometry only: X4 does not react, 3 and X4 are given fixed widths (2 ft from 3's center to clear), and contact and technique are not modeled.

The Lab keeps the comparison: preset angles, a slider, and the side-by-side close-ups. It works for any definition whose recipe takes `screenAngle`.

### Validation

- 43 compiled timelines: in the Screen Down drill only the passer and the ball's pass changed; the Curl changed only in its notes. All others, the High Ball Screen included, are identical.
- Rendered courts on the 7th Grade West page and in the Drill Library: only the Screen Down drill changed.
- Lab: mirrored geometry is exact at every angle and situation; static, playback and phase paths agree (0.00 ft); the High Ball Screen page still reports all six checks identical.

### For later migration

The inventory in §11 stays as it is. Finish the core library first. Zoom, Snap and other connected actions need screen angles, handoff locations, relative destinations, timing and the movement that follows considered together, not a path swap. Help Defender Reads is among the last, for its branching reads and defensive relationships.

## 13. Phase 3B.2 closed (2026-12-21)

The coach approved the shared screen at about 15° toward the ball. `screen-down` 1.1.0 and module 0.7.0 are in AOTG, copied whole from the Lab.

### What changed in AOTG

- **One screen, two cuts.** Both reads use the straight cut's screen: same spot, orientation, V-cut and plant. The straight cut's path and timing are exactly as approved.
- **The curl** comes off that screen: 2.5 ft from 3, the same catch in the lane. The pass leaves at 2.60 s and arrives at 3.67 s (before: 2.78 s and 3.66 s).
- **7th Grade West comparison diagram.** Both cuts now come off the one screen it draws, each 2.5 ft from 3.
- **Corner-shot passer** (Screen Down only): the registry's right wide slot (14, 31.2). The Curl's passer stays at the right top slot, for the shot from the wing.

### 15° is for this implementation

`params.screen.angle: 15` belongs to `screen-down`. It is not a rule for other screens. How well a screen works depends on its placement, its orientation, the defender's position, the cutter's movement and the timing, together. A defender who goes under may also leave the cutter an open perimeter shot, so an easy under route is not always a fault in the screen.

How defenders get around screens is left to the Dynamic Offensive and Defensive Engine (Phase 5). The Lab keeps its angle comparison: the approved angle, the earlier rule, 25°, 30° and a slider.

### Validation

- 43 compiled timelines: only the two drills changed. In Screen Down, players 1 to 4 do not move differently; only the passer and the screen's angle changed. In the Curl, only 3 and 4 changed.
- Playback matches the module, native and mirrored (0.00 ft). The High Ball Screen and the flare drills are identical.
- Rendered on the 7th Grade West page and in the Drill Library.

### Open: the wide-slot pass

From the wide slot the pass is 29.2 ft, 1.9 ft shorter than from the top slot. But it passes 1.4 ft from 4, who is still on the wing after shooting, so the ball crosses the player's marker. This is an exception to the passer rule in Development Standard §4, kept because the coach chose the spot. From the top slot it stays 3.9 ft from 4.

The migration inventory in §11 is unchanged. Phase 3B.3: §14.

## 14. Phase 3B.3 pilot: flare screens (2026-12-21; in the Lab, for coach review, not approved)

Lab only: module 0.8.0, `screen-down` 1.2.0 (a `flare` read), `flare.corner-wing` 0.1.0. AOTG keeps module 0.7.0, and its two flare activities are unchanged.

### Screen Down–Flare

- Uses the approved screen, V-cut and plant ("one screen serves every read"). The approved activity (2026-12-18) turns the screen about 20° toward the sideline instead. The coach decides.
- 4 comes up level with 3, 2.5 ft away, as if to use the screen, plants, and fades away from the ball. X4 has gone under.
- The catch is relational: as far down the arc as the pass still clears 3 by 5.3 ft, the approved activity's clearance. That is (20.3, 12.5) on the right, 1.3 ft from the approved catch.

### Corner-to-Wing Flare

- The screen is 3 ft from X3, on X3's way out to the catch. X3's spot is the positioning engine's for the ball at the nail. The activity's screen is 4.3 ft from that spot.
- 3 steps at X3, plants, and makes one gentle bend around 4 (2.5 ft).
- The catch is the first spot down the arc where the pass clears 4 by 3 ft: (20.4, 11.8), at the low wing. The activity ends lower, near the corner (21.1, 7.2).

### Five-player context (Lab page only, not definitions)

- 1 drives from the right high wing to the nail (7th Grade West's drive). 2 fills behind as the drive starts; 5 slides to the baseline as the drive reaches the elbow. Their timing is new.
- 1 passes on a cue: the ball can meet the cutter, and no other defender is within 2 ft of its flight. In the Corner-to-Wing Flare that depends on 4 leaving the screen: until then X4 stands in the passing lane.

### Checks

- The approved movements resolve identically, and the Lab's other pages render the same as before.
- Mirrored and animated versions match the resolved movement (0.00 ft). Playback was viewed as image strips.
- The screened defender's route is illustrative. On it, X4 is 3.7 ft and X3 5.2 ft from the catch when the ball arrives.

### Open for the coach

1. Screen Down–Flare: the shared screen, or the activity's screen turned toward the sideline.
2. Corner-to-Wing Flare: low wing, or further down toward the corner.
3. The screener afterward: open to the ball (as in the activities) or lift to the perimeter. The Lab shows both.

Not built: the second destination in the 7th Grade West comparison (the high wing).
