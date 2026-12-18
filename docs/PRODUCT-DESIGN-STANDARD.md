# Court IQ | Product Design Standard
Version 2.12 — authoritative product design standard for `index.html`. It covers the approved visual identity, the teaching workspace (§8), the coach-first dashboard and library (§9), the three interface types with their allowed controls (§10), and the instructional experience and editorial quality required of all new work (§12). User ownership and portability, a product-wide principle, is §14. The approved visual identity is §13; it replaces older color, corner and card guidance on every screen. Where §8–§11 name gold or olive for an interface element, read it through the roles in §13.7. Section titles name the refinement that introduced each pattern, for history only.

## 1. Identity and hierarchy
**Design identity (approved 2026-12-16).** Art of the Game combines premium sports editorial design, modern instructional textbook presentation, interactive basketball film-room experiences and professional coaching workspace functionality. One distinctive, cohesive visual language runs across the platform; each product area still serves its own purpose. The quality requirements that follow from this are in §12.

The product is Art of the Game; Court IQ was its working name, not a cleared trademark, and remains in older text. Teach players how to read the game, not just run plays. The five product pillars are Foundations, Basketball IQ, Drill Library, Practice Planner and Play Studio (`PRODUCT-BACKLOG.md`). Learn, Create, Teach is an earlier workflow grouping, not the pillars; this changes no approved interface. Use Basketball IQ as the curriculum umbrella; preserve Offensive Activation, Reads, Actions, Principles and Continuity as categories. The approved design prototype (`reference/court-iq-design-v2.html`) is the original visual reference. The current application (`index.html`) and its screenshots in `reference/screenshots/` show the approved state; the application and the Development Standard govern actual behavior. Never substitute illustrative V2 court frames for real animations.

## 2. Design tokens
*Shared tokens for every screen (v2.4). They replace the earlier olive and gold palette. How to use them is in §13.7.*

| Token | Dark | Light and hybrid content |
|---|---|---|
| Background, panel | #111111 | #F5F3EE |
| Raised surface | #222222 | #FCFBF8 |
| Border | #34332F | #D8D6D0 |
| Ink | #F5F3EE | #111111 |
| Muted text | #AAA79F | #5B5953 |
| Accent (vermilion) | #F26849 | #C53D25 |
| Primary button / its text | #F5F3EE / #111111 | #111111 / #F5F3EE |
| Error | #FF8A7A | #B42318 |
| Success | #7FD69A | #1E7A3E |
| Focus ring | #5EA6FF | #2563EB |
| Decision state (instructional) | #DAA520 | #DAA520, text #73540C |

Dark is default; light and hybrid are selectable and persisted. Hybrid uses dark navigation and light content. Avoid faint metadata. Use semantic tokens rather than scattered hex values. Check actual contrast in every theme: WCAG AA 4.5:1 normal text, 3:1 large text and meaningful UI boundaries. Do not rely on color alone. Preserve court palette across themes: hardwood #E3C9A0, cream offense, blue focus #326CA6, brick red defenders #93432F, orange ball. Court geometry and marker semantics are owned by the basketball standard.

## 3. Typography and components
Bebas Neue for brand and major display headings; Manrope for UI and prose; JetBrains Mono for timing and short technical metadata. Use reliable system fallbacks. Verify font loading and redistribution rights before launch. Proposed implementation scale: dashboard display 40–72px responsive; page title 30–36px; section title 18–22px; body 14–16px; labels 11–12px; avoid 9px instructional text. Use sentence case for instructions. Use 4/8px spacing rhythm, 2px corners on controls and surfaces, subtle borders and restrained shadows. Avoid gradients in teaching areas, excessive cards, badges, decorative graphics and competing CTAs. The primary action is solid ink or paper, secondary controls are outlined (§13.7). Hover, focus, pressed, disabled, loading, empty and error states must be distinct. Icons need accessible names when unlabeled. Use at least 24px targets with adequate spacing, preferably 44px on touch devices.

## 4. Shell and navigation
Primary navigation, in order: Philosophy, Overview, Foundations, Basketball IQ, Drill Library, Practice Planner, Play Studio; then, below a divider, Development with the Instructional Lab. Coaching Resources appears under Teach only when it has content. Sidebar appearance is §13.5. My Playbook, My Team and the player view are deferred and hidden (see `PRODUCT-ARCHITECTURE.md`). Only expose working features as working; future areas are omitted rather than shown as previews. Header approximately 66px on product pages and 52px inside an interactive lesson (46px in presentation), see §8; sidebar 218–240px expanded, approximately 65px collapsed. Independent sidebar scroll; visible active destination; accessible collapse control; no duplicate global and lesson sidebars consuming court space. Use contextual lesson navigation within Basketball IQ, collapsible or drawer-based. Preserve search and category access. Theme and collapse changes must not reset playback or selections. Mobile navigation becomes an accessible drawer or compact navigation; no page-wide horizontal overflow. Keyboard focus returns to trigger when drawer closes.

## 5. Screen contracts
- Overview: clear Learn/Create/Teach routes, real available content, no invented usage statistics or progress. Continue learning only when actual history exists.
- Basketball IQ: searchable and filterable real knowledge library. Stable IDs, clear status (interactive, reference, planned), meaningful empty state. Preserve all source content. Reference entries open their own text and linked scenes, not a generic Middle Penetration demo.
- Teaching workspace: court first, roughly 68–72% of remaining desktop workspace; commentary 28–32%. Actual court scales to available height and width, not just its container. Stable layout across stages. IF banner, perspective, playback and decisions visible together on typical desktop. Commentary follows basketball standard: no spoilers, actual outcome only. Keep all authored decision labels readable. No autoplay. Preserve fullscreen, replay, alternate outcome and exact decision restore. Mobile stacks court, controls, decisions and commentary in logical order. No clickable preview paths or new simulation.
- My Playbook: distinguish saved learning concepts from authored plays. Use existing custom play data and stable concept IDs; open, remove, edit or export only where supported. Do not silently delete existing browser data.
- Play Studio: integrate actual editor, timeline, preview, save and export. Preserve all controls and their behavior. Use contextual tool groups, clear selected tool, cancel and save states; no fake editing buttons.
- Coaching Resources: render real reusable action and principle definitions and linked animations. No duplicate knowledge database.
- Player experience: simplified local presentation/learning view with same engine, no admin controls; not a separate authenticated player account. Preserve ability to return to coach view.
- Landing: separate public-facing preview; communicate real capabilities only. No live purchase or account claims until infrastructure exists.

## 6. Responsive and accessibility acceptance
Test 1440x900, 1280x720, 1024x768, 768x1024 and 390x844, plus fullscreen. Check keyboard-only operation, visible focus, semantic headings, labeled inputs, screen-reader control names, status announcements at meaningful stage changes, zoom to 200%, reduced-motion preference (disable decorative transitions; retain user-controlled instructional motion). Court animation needs accessible textual situation and outcome. Avoid continuous live announcements during animation. Check dark/light/hybrid, long labels, independent scroll, no clipped controls. These are acceptance requirements, not a claim of current compliance.

## 7. Governance
Basketball Development Standard governs content, movement, state and teaching. This document governs product UI. If a visual change conflicts with basketball behavior, preserve behavior and report the conflict. V2 is reference, not production code. Changes to approved visual identity, navigation or learning semantics require review. Update standards only for intentional reusable decisions; keep a changelog. No school-specific logos, names or sample student data in the commercial interface.

## 8. Teaching workspace patterns (Integrated V2)
These patterns apply when an interactive lesson is open. They are layout and presentation rules only; lesson content, movement, timing and decisions remain governed by the Basketball Development Standard.

**8.1 Immersive entry and exit**
- Entering a lesson compacts the global navigation to the icon rail (labels available as tooltips and accessible names). The user may expand it; doing so never resets playback or the current decision.
- Leaving a lesson for a product page restores the global navigation exactly as it was before the lesson, regardless of toggles made during the lesson.
- The permanent lesson sidebar is replaced by a **Lessons** drawer opened from the lesson header. It overlays the workspace, takes focus to its search field, closes on Escape, scrim click or lesson selection, and returns focus to its trigger. Two expanded sidebars are never shown during instruction.
- **← Basketball IQ** is the return control. Returning restores the library's category, status filter, search query and scroll position.

**8.2 Hierarchy (desktop)**
1. Compact product header carrying the lesson header: return control · category breadcrumb (JetBrains Mono) · lesson title (Bebas Neue) · Lessons · Save (bookmark) · Present · theme · Player view. The descriptor and breadcrumb are the first elements to drop as width shrinks; icon buttons keep accessible names.
2. Situation heading: the contextual IF statement, prominent and full width. The perspective chip is not repeated on desktop because the commentary states the perspective.
3. Court (left) and commentary (right). Commentary is height-matched to the court and scrolls internally.
4. Playback directly beneath the court; decisions directly beneath playback; outcome controls (Try another option, Replay, Different Defensive Reaction) beneath decisions.
5. Coaching details stay below, collapsed.

**8.3 Court sizing**
- The rendered canvas is sized from available height and width while keeping the existing court proportions; the commentary column takes the remainder with a 240px minimum and 460px maximum. Measure the canvas, not its container.
- On short desktop viewports (≤820px high) the IF heading, decision row and outcome row use tighter spacing before the court is allowed to shrink.
- Decision buttons size to their labels and wrap only when they do not fit; labels are never truncated.

**8.4 Commentary**
- Each stage is labelled (Observe / Decide, then the action hierarchy). Before playback and at the decision point, **Your perspective** (player and role from the lesson data) appears beneath the situation text.
- After selection keep the established order: Offensive Action → When It's Effective → In This Example → Coaching Cue. No scoring, preferred-answer styling or correctness indicators. All legitimate options share one button style.

**8.5 Presentation experience**
- Entered from the lesson header (or the court's full-screen button, or the P key). Hides navigation, lesson tools and coaching details; requests browser fullscreen where permitted and falls back to an in-page presentation layout.
- Decisions, outcome controls and commentary dock in one column beside the court so the court gains the vertical space they used. Commentary can be hidden; decisions and playback cannot.
- Entering or leaving preserves the lesson, playback position, selected branch and instructional state, and never starts playback. Exit with the header button, Escape, or by leaving browser fullscreen.

**8.6 Player experience**
- Same workspace and engine with navigation, lesson drawer, bookmark, coaching details and editing removed. Keeps the IF heading, court, playback, decisions, concise commentary and Present. Return via ← Coach view.

**8.7 Responsive**
- ≤860px: lesson header wraps under the product header; order is lesson header → IF → court → playback → decisions → outcome controls → commentary → coaching details. The Lessons drawer opens from the left edge. Opening a lesson starts at the top of the page.
- Touch targets in the lesson workspace are at least 44×44px on touch layouts. At ≤480px the playback status pill takes its own short line so all playback controls keep full-size targets.
- No horizontal page scroll at any tested size.

**8.8 Visual language**
- The court renderer and palette are identical in all three themes. The decision state keeps its own gold (§13.7); blue remains the active player and potential-action colour; actual movement stays solid and potential movement dashed.

## 9. Coach-first dashboard, library and workspace refinements (Integrated V3)
**9.1 Priorities**
- Court IQ is coach-first. The primary navigation is Overview, Basketball IQ, Play Studio and Coaching Resources.
- Player experiences, team administration and saved-concept features are hidden from the primary experience. Their code and stored data are retained.
- No inventory counts, development statistics, recently saved items, bookmark collections, progress or activity appear anywhere in the coach experience.

**9.2 Dashboard** (order revised in §10.4)
1. **Editorial hero.** Eyebrow, then the headline "READ THE GAME. / CREATE THE ADVANTAGE." in Bebas Neue (second line in gold), then one supporting sentence. No buttons in the hero; its height is set by the type.
2. **Three workflow cards: Learn, Create, Teach.** Each has an icon, number, Bebas title, one-line purpose and a single action. Learn is the primary (gold) action.
   - Learn → Basketball IQ.
   - Create → Play Studio.
   - Teach → Basketball IQ filtered to Interactive, with a note that Present is inside each lesson. Do not create a separate teaching destination.
3. **Featured Basketball IQ.** Only interactive lessons that exist (currently Middle Penetration and Help Defender Reads). The cards are horizontal on wide screens, with the thumbnail beside the text.
4. **Explore the offense.** One card per category (Activation, Reads, Actions, Principles, Continuity), each with a short description, an availability chip (Interactive / Reference / Planned, from the best content available) and Explore →. Each card opens Basketball IQ on that category with search and status cleared.

**9.3 Concept cards**
- Order: thumbnail, category (full name, mono eyebrow), title, description (clamped to 3 lines), availability chip plus optional context chip, then one action.
- The action label depends on the content:
  - Interactive: Open lesson (gold).
  - Activation without decisions: Watch.
  - Reference: View concept.
  - Action: View definition.
  - Planned: View outline.
- Planned thumbnails are dimmed. No bookmark control on cards.

**Basketball IQ library layout (approved 2026-12-16; replaces the card treatment above on that page).** Each lesson is a quiet card: a 1px neutral border and 2px corners around the thumbnail and its text, modest padding around the text, a surface slightly raised from the page, and no shadow. Inside: the thumbnail, then category, title, full description, and a last line with the format at left and Explore → at right. Thumbnails share one size, and the last line aligns across each row. Vermilion marks only the active filter and Explore.

**9.4 Thumbnails**
- **Tactical style:**
  - The graphite instructional court (§13.9).
  - Cream markers numbered in near-black.
  - The perspective or decision player in the active blue. Their movement is a heavier, brighter cream line; other movement is thin cream.
  - Orange dot for the ball.
- Thumbnails show only what the associated scene actually does before its first decision. They never use the animated hardwood palette.
- Where no honest scene exists, use the category court only, with no players and no movement.
- All thumbnails come from one renderer that reuses the engine's court geometry. Do not hand-draw per-lesson images.

**9.5 Commentary typography**
- **Section labels:** JetBrains Mono, 11px, uppercase, letter-spaced, muted gold.
- **Offensive action title:** Bebas Neue, 34px.
- **Body:** Manrope, 15px, line-height 1.55.
- **IF statement in In This Example:** 16px heavy, with a 2px gold rule on its left.
- **Coaching cue:** bold.
- **Sections:** separated by 1px neutral dividers with 12px vertical rhythm.
- The order is unchanged: Offensive Action, When It's Effective, In This Example, Coaching Cue. The numbered pass row appears only when the authored outcome has a pass.

**9.6 Decision controls**
- The decision panel is tinted and topped with a 2px gold line, so it reads as distinct from the playback bar.
- A mono "YOUR DECISION" label sits beside the options on desktop and adds no height. It sits above them at ≤480px and in presentation mode.
- All options share one style, with bold labels that wrap rather than truncate. Presentation uses larger buttons (52px).

**9.7 Play at an unresolved decision**
- Play and Space never restart the lesson at an unresolved decision.
- The Play button shows `aria-disabled="true"`, is dimmed, and its accessible name and tooltip read "Choose an offensive option to continue".
- Pressing it announces that message, highlights the decision panel (a static outline under reduced motion), and moves focus to the first option.
- Restart remains a separate control. Every other playback behaviour is unchanged.

## 10. Interface types and their controls (Coach Experience Simplification)
Every screen belongs to one of three interface types. Each one shows only the controls that serve its purpose. A control from another type does not appear: not as a disabled button, not in an overflow menu, not as an empty container.

| Interface | Purpose | Where | Shows | Never shows |
|---|---|---|---|---|
| **Content discovery** | Find content | Overview, Basketball IQ library, Coaching Resources | Visual cards, thumbnails, descriptions, search, category and status filters, availability | Playback, editing, export |
| **Instructional** | Explore and teach a concept | Interactive lessons, Offensive Activation, reference concept pages, presentation mode | Lesson title, IF statement, court, playback, decisions, commentary, alternative outcomes, coaching details, Present, compact contextual navigation | Edit, Duplicate & Edit, Delete, Export & Share, video/GIF/play-code, Save, Bookmark, Favorite, Open in Play Studio, storage messaging, search, filters |
| **Play creation** | Build and manage plays | Play Studio only | The editor, New play, Edit, Duplicate, Delete, export (video, GIF, play code), the play list with its search and filters | Discovery cards |

**10.1 Contextual lesson navigation (instructional)**
- A single heading for the section. No repeated category heading inside the list.
- Compact text rows, 34–40px tall (44px on touch layouts). Labels wrap; they are never truncated.
- Groups have short mono headings, for example "Interactive Lesson" and "Individual Actions" in Offensive Activation, and the IF situations in Offensive Reads.
- Action numbers are kept (01, 02, 03). Lesson names drop the category prefix the heading already gives ("Initiate the Offense").
- Interactive content has a small blue play icon with an accessible name ("Interactive lesson"), not a repeated text label.
- No descriptions, phase counts, branching metadata, search or filters in the list.
- Planned content is shown as "Coming soon." and is not selectable.
- Selected row: subtle tinted background with a 3px gold left rule, plus `aria-current="page"`.
- The navigation can be hidden (a toggle on desktop panels, a drawer in lessons) and scrolls on its own when longer than the space available.

**10.2 Instructional detail panels**
The panel beside or below the court contains only the title, short context line, description and steps. Creation and export controls stay in Play Studio. The code behind them is shared, not removed.

**10.3 Storage messaging**
Storage notices appear only where something is saved: Play Studio. They do not appear on the home page, in navigation, or in any instructional surface.

**10.4 Home page order**
1. Product introduction (hero).
2. Learn, Create, Teach.
3. Explore the offense (category discovery).
4. Featured Basketball IQ.

There is no Continue, Resume, recently viewed, recently saved, favourites, progress or activity section, and no footer disclaimer. Do not fill space with new features.

**10.5 Concept pages and availability**
- Coaches never see internal record IDs (such as OA-R003) or development status text (such as "Status: Placeholder"). IDs may still be searched in the library.
- A concept page's details show the concept type and one availability chip, using the same three states and the same chip style as the library: **Interactive**, **Reference**, **Planned**. The rule is shared code (`ruleAvail`).
- Planned concepts say so plainly: "Planned concept. The full definition is coming soon." The "Coming later" panel may describe the planned interactive experience. Nothing planned is presented as working.

**10.6 Presentation availability**
Present, and its P shortcut, appear only for lessons with a court (an authored scene). Reference and planned pages without a court show no presentation control.

**10.7 Notifications**
Lesson-specific notifications, such as "Choose an offensive option to continue", are cleared when the coach leaves the lesson, whether to another lesson or another page. Other notifications keep their normal timeout.

**10.8 Instructional header**
*The header identifies the lesson. The instructional workspace teaches it.*
- The lesson header carries only: the return control, the category breadcrumb, the lesson title, and the existing Lessons, bookmark and Present controls.
- It does not show the lesson classification (for example "Teammate Read") or a descriptive sentence. That data stays in the lesson definitions and appears where it helps, such as library cards and the lesson content. Do not duplicate it elsewhere to compensate.
- The same rule applies in every theme and at every width; existing breakpoints still hide the breadcrumb and button labels on narrow screens.

**10.9 Teaching workspace usability (Offensive Activation and lessons)**
*The court and the commentary share the screen. Nothing the coach needs is pushed off it.*
- **Court-proportioned column.** On desktop (861 px and wider) the Activation court column is sized from the court's proportions and the window height, not from the free width. The court is never letterboxed on wide wood margins and is never smaller than 330 px. Measure courts by their markings (50 × 42 ft), not by the canvas.
- **Commentary takes the remaining width** (320–560 px) and starts level with the court. Do not repeat the lesson title above the court.
- **Contextual navigation is collapsed during a lesson**, with one compact "Show lessons" control. Opening or closing it never changes playback, decision state or the reads trail. Do not add a permanent sidebar.
- **Court display options** (movement key and Defense) sit as one line under the commentary on desktop Activation, and below the player everywhere else.
- **Decision panel.** It grows to fit its options and is scrolled into view; the step note is hidden while a decision is open. The fit reserves its minimum height.
- **Lessons reserve the closed Coaching Details summary** below the court on desktop. Opened, it scrolls inside the lesson panel.
- **No horizontal scrolling.** Phones and tablets keep natural page scrolling. Toggles and disclosure summaries are at least 44 px tall.
- Play Studio keeps its own layout.

**10.10 Contextual decision questions**
When a lesson has several defensive reactions, the decision question names what that reaction offers (for example Middle Penetration: "How can I use my advantage?", "How can I capitalize on the help?", "Where has the advantage shifted?", "How can I maintain or recreate an advantage?"). The commentary shows the same question as the decision prompt.

## 11. Coach-facing content visibility

**Build comprehensively behind the scenes. Present intentionally to the coach.** Content is shown when it has been explicitly approved for publication, not merely because it is not marked as planned.

**Three levels of readiness.** Each is a separate decision.
- **Defined:** the content exists in the data or the docs. Examples: an action definition, a reference concept, a placeholder principle.
- **Developed:** the instruction is built. A developed asset may be used inside another lesson without being published on its own. For example, Screen Down, Backdoor, Lift, Drift, 45 Cut, Circle to Middle, Maintain Spacing and Pitch-Back are all played and explained within the interactive reads.
- **Approved for coach-facing publication:** the asset is shown as a standalone entry. A completed reference lesson may be approved without an animation.

**Rules**
- **Embedded instruction is never filtered.** Standalone visibility never decides whether an option, defensive reaction, continuation, potential path or commentary appears inside a developed lesson. Hide an unavailable link, not the basketball instruction.
- **Hidden content keeps working.** It stays in the data unchanged: definitions, identifiers, scenes and relationships.
- **No empty containers.** Never show empty categories, groups, sections or filters, placeholder sections, "Coming soon" labels, the Planned filter, or future-feature previews. Do not replace hidden content with placeholders.
- **Everything follows visibility.** Counts, search, filters, sidebars, related links and navigation entry points reflect published content only. Coaching Resources, for example, is hidden from navigation while it has no approved resources; its route is kept.
- **Saved state falls back.** A saved reference to hidden content falls back to a visible lesson, and the saved data is kept.

**Mechanism**
- **One shared rule:** `coachReady(kind, record)` returns true only when the record carries `coachVisible:true`.
- **To publish:** finish the asset, get it approved, then add `coachVisible:true` to its record.
- **Studio exception:** Play Studio still lists every play for editing.
- **This is a product visibility rule, not access control.** There is no coach-facing developer toggle.

## 12. Instructional experience and editorial quality (approved 2026-12-16)
Instructional experience and visual refinement are continuous quality requirements for everything we build, not a separate phase. Basketball curriculum remains the primary development priority (`PRODUCT-BACKLOG.md`). This section sets the intent; §2–§11 hold the detailed patterns, and approved patterns there stay in force.

**12.1 Flagship benchmarks**

| Area | Benchmark for |
|---|---|
| **Foundations** | Editorial and instructional presentation |
| **Basketball IQ** | Interactive instructional UX. Approved reference: Help Defender Reads |

Both receive exceptional attention to typography, information hierarchy, composition, readability, court visualization and ease of use. Other areas take their visual language from these two and keep the layout their own purpose needs.

**12.2 The three-layer instructional experience**
Protect and refine this structure:
1. **Initiating the Action.**
2. **Reading the Defense.**
3. **Exploring the Offensive Options.**

- Defensive reactions and later decisions stay contextual to the selected offensive action.
- In Help Defender Reads, the approved parts "Explore the Offensive Options" and "Explore the Selected Action" both belong to layer 3. Its four numbered headings are unchanged.
- Layers are for orientation. They are not gates or steps to complete.

**Prioritize:**
- Immediate orientation: the coach can tell at once what started the action and what to read.
- Visible choices, which remain visible after one is selected.
- Meaningful progression and direct comparison.
- Predictable playback.
- Uninterrupted court visibility.

**Do not introduce** unnecessary steps, hidden instructional content or interaction complexity. Visible choices do not reveal outcomes: instructional pauses stay, and commentary still avoids spoilers.

**12.3 Instructional copy**
**Reduce visual density, not intellectual depth.**
- Preserve approved basketball copy, teaching details, explanations and coaching cues. When a page feels dense, change its presentation before its words; changing approved copy needs coach approval.
- Make content approachable and easy to reference with thoughtful typography, headings, spacing, annotated diagrams, comparisons, captions and selective emphasis.
- Avoid excessive cards, containers, labels and decorative elements.
- **Number only what is numbered.** Do not place decorative numerals ("06") above nonsequential concepts; they suggest a fixed, ordered set. Carry the hierarchy with typography, spacing and one restrained accent, such as the short gold rule in Foundations.
- Keep numbers where they do work: chapters, lessons and navigation, figure references, discussion questions a group refers to, and steps that really are in order. Approved numbered headings in Help Defender Reads stay. The matching curriculum principle is "Structure without limitations" (`BASKETBALL-CURRICULUM-STANDARD.md` §1).

**12.4 Continuous refinement**
- Develop basketball content and its instructional experience together.
- Improve reusable presentation patterns and interaction standards as new lessons are developed, and record lasting decisions in this document.
- Keep the Art of the Game identity across light, dark and hybrid themes.
- Make desktop, tablet and mobile work well in the way each product area needs; they do not have to be identical.
- Do not start a platform-wide redesign or a separate UI/UX phase. Refinement comes with the lesson or feature being worked on.
- Preserve all approved basketball mechanics, instructional behavior and authored geometry (§7).

**12.5 Questions for each new lesson or screen**
1. Is it clear at once where to look and what to do?
2. Is every choice visible, and is the court in view while it matters?
3. Is the basketball teaching complete, and easy to find again?
4. Can anything decorative, boxed or repeated be removed?
5. Does it belong to the same product as Foundations and Basketball IQ, in every theme and at the sizes coaches will use?

## 13. Visual identity (established direction, 2026-12-16)
**Maturity:** this is the established visual direction. It requires continued refinement and is not a finalized platform-wide design. Spacing, alignment and proportions in particular are still being refined.

**Inspiration:** contemporary basketball culture and independent sports publications; Swiss editorial and typographic design; architectural publications and instructional illustration. Avoid generic SaaS, productivity dashboard and creative software aesthetics.

**13.1 Palette**

| Role | Dark | Light |
|---|---|---|
| Background | Ink #111111 | Editorial Paper #F5F3EE |
| Raised | Graphite #222222 | #FCFBF8 |
| Border | #34332F | Stone #D8D6D0 |
| Primary text | #F5F3EE | #111111 |
| Secondary text | #AAA79F | #5B5953 |
| Vermilion accent | #F26849 | #C53D25 |

Brand vermilion is #E65336; the two accents are its readable versions. Hybrid is dark navigation with light content. §2 contrast requirements apply.

**13.2 Use**
- Ink, paper, typography and composition carry the identity. Vermilion marks one or two things on a screen: the current location, or the single most important question. It is not a general color for text, buttons or borders.
- Vermilion never appears on a court or as a player, movement or decision color. Functional basketball colors and their meanings are unchanged.
- Bebas Neue, Manrope and selective JetBrains Mono. Strong size contrast between display type and text.
- Thin borders, square or nearly square corners, purposeful whitespace and few containers. Use a ruled list before a row of cards.
- Conceptual headings are unnumbered (§12.3). Figures may be numbered.
- Presentation may be rearranged; instructional depth, approved copy and diagrams may not be reduced.

**13.3 One visual language, suited to purpose**

| Area | Character |
|---|---|
| Philosophy | Opening editorial of the publication |
| Home | Independent basketball publication |
| Foundations | Contemporary illustrated instructional publication |
| Basketball IQ | Interactive basketball film room |
| Drill Library | Curated coaching resource collection |
| Practice Planner | Practical professional coaching workspace; needs its own design exploration |
| Practice Analytics | Developmental review |
| Play Studio | Basketball drawing and creation workspace |

**13.4 Status.** Approved references: Philosophy, Home and Foundations / Floor Spacing. The palette, header and shared controls apply to every screen (§13.7, approved 2026-12-16). Page composition is still extended one screen at a time, each with its own brief and review: Foundations, Basketball IQ, Drill Library, Practice Planner and Practice Analytics. Static instructional diagrams use the graphite court (§13.9).

**13.5 Sidebar (approved 2026-12-16).** Typography leads: Manrope labels, never truncated when expanded. Outline icons support it, all 18px with a 1.5 stroke, muted unless active; no filled icons, basketball imagery or added icon library. The current page has a thin vermilion marker, vermilion text and heavier type, never a filled background. No rounding or item containers; one thin divider separates Development. Collapsed, keep the icons, the marker and tooltips.

**13.6 Proportion and space (approved 2026-12-16).** Our own editorial identity: bold but proportionate, sophisticated but practical, intentional with space.
- **Intentional space, not empty space.** Space separates or emphasizes something. If it does neither, close it.
- **Bold typography, not oversized typography.** A headline leads the page without pushing the content off the first screen. Reference: page headlines about 12–13.5% of the content width.
- **Content determines composition.** Do not add a column, divider or repeated heading to fill a layout. Keep a tagline and its text together; on Philosophy they span the full content width beneath the hero.
- **Editorial identity without sacrificing practical usability.** In a ruled list, the heading, description and link share one center line, and rows are only as tall as they need to be.
- **Closing statements** take a vertical vermilion rule, 6px, to the left of the text.
- **Basketball illustrations** reuse approved authored positions and paths, read from the lesson. They are still and carry no new copy. As background art they use muted versions of the functional colors, so each role stays recognizable; teaching diagrams keep the full colors. Behind a headline, one fade covers lines, players, ball and paths together, so the art never competes with the type. Reference: the Baseline Penetration recognition state on Philosophy.

**13.7 Shared interface styling (approved 2026-12-16).** Choose a color by the role of the element, never by swapping one color for another.

| Element | Treatment |
|---|---|
| Primary button (New, Edit, Save, Play, Print) | Solid black on light, solid paper on dark. Hover softens the fill. |
| Secondary button | Transparent with a neutral outline. Hover strengthens the outline. |
| Disabled | Same shape, faded, no hover. |
| Active page, selected tab, filter or row | Vermilion text with a vermilion underline, edge or marker. No colored fill. |
| Featured exploration link ("Explore →") | Vermilion text. |
| Ordinary text link | Ink, underlined. |
| Headings, card titles, times | Ink. |
| Section labels, counts, metadata, badges | Muted. |
| Checkbox | Square, 18px, filled ink with a check when on. |
| Inputs and dropdowns | Neutral outline, 2px corners. Hover strengthens the outline. |
| Expandable bars (Coaching Details) | Raised neutral surface with an outline. |
| Bars and tables of data | Ink and gray shades. |
| Focus ring | Blue on every standard control. |
| Error, success, destructive | Red and green tokens, unchanged. Never vermilion. |

- Corners are 2px. Circles stay only where the shape means something, such as a player or a step marker.
- Vermilion never fills a primary button. If a view has more than a few vermilion elements, some have the wrong role.

**Instructional colors are not interface colors.** Courts, players, ball, paths, defenders, space highlights and their legend keys belong to the basketball visualization. So does the decision state: the "Your decision" status, the option outlines, the decision panel line and the deciding player's badge use `--decide` gold for offense and navy for defense. Vermilion is not used there because it reads as a defender beside brick red X markers. In the Lab, navy marks the defensive read, brick the defensive reaction and blue the selected offensive action.

**13.8 Foundations reading style (approved 2026-12-16).** Applied to Floor Spacing and Perception & Awareness. A lesson opts in with the class `fEd`; the other lessons keep their current style until their own review. It replaces the earlier one-off Floor Spacing composition.

| Level | Treatment |
|---|---|
| Lesson title | Bebas Neue, up to 96px |
| Opening statement, primary coaching question | Bebas Neue, up to 38px, vermilion rule at left |
| Section heading | Bebas Neue, up to 42px, thin line above the section |
| Key teaching statement | Manrope bold 23px, vermilion rule at left |
| Subheading | Manrope bold 20px |
| Explanation | Manrope 17.5px, about 80 characters wide |
| Caption | Bold 17px title, 15.5px text; picture key 14.5px, muted |

- **One column of reading.** Use two or three columns only when the content is compared side by side (with and without the ball, two diagrams) or is a real sequence (before, during, after). Short phrases may share a line.
- **Terms and explanations** sit in rows, with the term down the left edge.
- **Diagrams** follow the text they explain, at full lesson width.
- **No figure numbers** when the text never refers to them. Discussion questions are prompts, not steps, so they carry no numbers.
- **Links to other content** are vermilion text links in rows, not solid buttons.
- **Perception & Awareness only (approved 2026-12-16):** text uses the full lesson width, comparisons are stacked rows with the court left and commentary right, and the lesson ends with Previous, Foundations and Next links instead of closing sections.

**Foundations lesson navigation (approved 2026-12-16).** The lesson list sits beside the global sidebar with a 20px gutter, never centered in the leftover space. Chapters are headings without numbers, here and on the contents page. Recovered width goes to diagrams and layout; lines of text do not get longer.

**Foundations hierarchy (approved 2026-12-16).** The homepage and the lesson sidebar are built from one list, `FDN_PARTS`: part, chapter, lesson. The homepage reads as a textbook table of contents: a 760px column, large part headings with a short description, vermilion chapter labels, and lessons in one sequence between thin dividers, without cards. Only parts open and close there; in the sidebar, chapters do. Sidebar levels: section bold at the edge, chapter muted 12px in, lesson regular 24px in with a thin guide line. Section headings sit on a faint neutral band (5px corners), stronger for the current section; the current chapter is dark and semibold with a stronger guide; the current lesson is vermilion on a faint vermilion tint. Every lesson opens directly. Approved lessons that are not developed yet stay in the list with id 0 and are never displayed.

**13.9 Static instructional court: graphite (approved 2026-12-16).** The standard treatment for a still basketball diagram that teaches. Every Foundations diagram uses it, and so do the Basketball IQ thumbnails.

| Element | Treatment |
|---|---|
| Surface | Flat neutral graphite #252525. No wood grain, texture or gradient. |
| Court markings | Warm gray #999894, thin |
| Offense, ball | Existing cream circles with dark numbers; existing orange ball |
| Defense | Existing brick red with white labels; notes about defenders in light brick #E59A80 |
| Active player | Existing blue |
| Movement | Solid or wavy cream; possible movement dashed light blue #8CBBEA |
| Highlighted space | Translucent muted blue, dashed blue outline #7F9FBC |
| What a player knows (Perception & Awareness) | Blue glow for registered information, solid light blue ring #A9C6E0 for the player compared. Possible responses use the dashed light blue path with a short label. No legend |
| Corners | 2px |

- The court looks the same in every theme. A legend swatch matches its highlight.
- It changes color only. Geometry, positions, paths and labels come from the shared drawing code. New static diagrams use the same code and inherit this treatment.
- It does not apply to animated courts (light hardwood, or maple in §13.10) or the Philosophy illustration. Those keep their own treatments.

**13.10 Film-room lesson workspace (approved 2026-12-16).** The benchmark for interactive lessons, applied to Dribble Handoff. Another lesson adopts it only with its own brief, by joining the `FILM` list in `index.html`. Until then, other lessons keep their current court, gold decision state and 2px corners. In an adopting lesson, this section replaces the gold in §13.7 and the court share in §5.

| Element | Treatment |
|---|---|
| Layout | About 55% court, 45% commentary on desktop. Playback directly beneath the court. |
| Title | No decorative number |
| Court | Maple #E5D8C3, wood texture at about 9%, white markings, equal margins on all sides |
| Players, ball, paths | Unchanged |
| Playback bar | Graphite #252525 in every theme; off-white icons and text, muted gray secondary text |
| Timeline | Thin and neutral; vermilion progress and decision markers |
| Offensive options | Vermilion when active |
| Defensive reactions | Blue |
| Corners | 5px. The court and playback bar meet without a gap, so only the outer corners are rounded. |

Help Defender Reads adopts this layout through its own scoped styles, not the `FILM` list (approved 2026-12-16). Its editorial redesign (approved 2026-12-16) replaces the graphite scenario area with text controls, uses the Dribble Handoff page structure, and organizes the commentary as Recognize, Respond and Reassess, with a Return to Read control. Version 2 (approved 2026-12-16) presents the lesson as a full page built on the Overview panels, with the cream Editorial Canvas court and built-in playback. Use that design in another lesson only with its own brief.

**13.11 Drill Library: category index (approved 2026-12-16).** Applies to the library page only.
- **Category list** on the left: compact, with drill counts that follow the search and filters. It stays in view and can be collapsed. On narrow screens it starts closed above the drills.
- **Categories** are ruled sections, not boxed cards. Group names sit left of their drills, or above them when space is tight.
- **Drills** are single rows that open in place, one at a time. Editing, moving, printing and adding to a practice use dialogs.
- **Vermilion** marks the current category and the open drill. Corners are 5px.

**13.12 Practice Planner (approved 2026-12-16).** Applies to the planner only.
- **Activity rows:** start time and duration each have a fixed column, also while editing. Then activity name, category, coaching notes, drills and teaching resources, in that order. Drills sit beside the activity on wide screens and below it on narrow ones.
- **Categories** are named in words on each activity.
- **Coaching emphasis** leads the open practice, with a vermilion rule at left.
- **Primary buttons** are graphite #252525 on light and hybrid. On dark they are #3D3D3A with a #77746C outline, so they stand out from the background. Other pages keep §13.7.
- **Space:** practices use the full page width. Corners are 5px.

**13.13 Practice Analytics (approved 2026-12-16).** Applies to the Analytics tab only.
- **Time allocation bars:** graphite #252525 on a light track; #7A7872 on dark.
- **Weekly view:** graduated vermilion, where a stronger shade is a larger share of that week. This is the one approved use of vermilion as a data scale; the exact minutes always show in the cell.
- **Records:** name at left, bar, then the number aligned right, with thin dividers.
- **Space:** full page width. Time allocation and the weekly view sit side by side on wide screens when there are five weeks or fewer.
- **Storage guidance** is small text at the foot of the tab.

## 14. User ownership and portability (product-wide principle, 2026-12-16)
**Art of the Game should be easy to adopt, easy to use and easy to leave.** Coaches should remain customers because of the value we provide, not because their content is locked into our platform.

**14.1 Principles**
- Users retain ownership of their original uploaded and independently created content.
- User content can be exported in practical, widely supported formats, individually and in bulk.
- Access to original uploaded footage is preserved, not just processed versions.
- Avoid unnecessary dependence on proprietary formats.
- Subscription cancellation is straightforward.
- Users get a clear opportunity to retrieve their content before an account is deleted.
- Data retention, storage and deletion policies are communicated clearly.
- Portability is considered when designing future features and data architecture.

**14.2 Two kinds of content**

| Kind | Examples | Position |
|---|---|---|
| User-owned | Uploaded footage; drills, practice plans, notes, reflections and plays a coach creates | Belongs to the user. The principles above apply in full. |
| Licensed | Art of the Game lessons, demonstrations, diagrams, curated drills and other instructional materials | Made available under license. Ownership and export rights do not transfer to the user. |

Some content mixes the two, such as a coach's customized copy of a curated drill, or a practice plan that includes one. How that content is owned and exported is undecided and needs a decision before commercial launch.

**14.3 Status.** This sets direction for future work. It describes neither current capability nor legal terms, and changes no current feature or data structure. The related capabilities are in the roadmap (`PRODUCT-BACKLOG.md`, "User ownership and portability").

## Changelog
- 2.12 — User ownership and portability (§14).
- 2.11 — Practice Analytics refinement (§13.13).
- 2.10 — Practice Planner refinement (§13.12).
- 2.9 — Drill Library category index (§13.11).
- 2.8 — Film-room lesson workspace, benchmark Dribble Handoff (§13.10).
- 2.7 — Basketball IQ library: quiet cards and graphite thumbnails (§9.3, §9.4, §13.9).
- 2.6 — Graphite established as the static instructional court (§13.9).
- 2.5 — Foundations reading style (§13.8).
- 2.4 — Shared interface styling: one palette on every screen, control roles (§13.7), instructional colors separated from interface colors (§2, §3, §13.4).
- 2.3 — Proportion and space principles added (§13.6), from the Our Philosophy and Overview refinement (approved 2026-12-16). These two pages are the reference for proportion and spacing.
- 2.2 — §13 recorded as an established direction requiring continued refinement, not a finalized platform-wide design. Our Philosophy added (approved 2026-12-16).
- 2.1 — Sidebar navigation approved (§13.5); navigation order updated (§4).
- 2.0 — Visual identity approved (§13), with Home and Floor Spacing as references. §2 applies to screens not yet converted.
- 1.10 — No decorative numerals above nonsequential concepts (§12.3).
- 1.9 — Design identity (§1) and instructional experience and editorial quality as continuous requirements (§12).
- 1.8 — §11 revised: visible only when explicitly approved (defined / developed / approved).
- 1.7 — Coach-facing content visibility (§11).
- 1.6 — Teaching workspace usability (§10.9) and contextual decision questions (§10.10).
- 1.5 — Instructional header simplified to breadcrumb and title (§10.8, §8 item 1).
- 1.4 — Consolidation: authoritative for `index.html`; current navigation; storage notices limited to Play Studio; concept-page availability (§10.5), presentation availability (§10.6) and notification scope (§10.7).
- 1.3 — Interface types and allowed controls; compact contextual navigation; instructional detail panels without creation or export controls; storage messaging limited to the Overview; home page order (§10).
- 1.2 — Coach-first dashboard, concept cards, tactical thumbnails, commentary typography, decision identity and the Play-at-decision rule (§9).
- 1.1 — Teaching workspace patterns (§8) added from the Court IQ Integrated V2 refinement; lesson header height noted in §4.
- 1.0 — Approved V2 direction.

## Instructional decisions stay in view

Whenever an animation pauses for an offensive decision, the coach immediately sees the question and the available responses, without having to search for what to do next.

- The panel scrolls the whole decision card into view once, on entering the decision. It does not keep adjusting during playback.
- Persistent controls never cover the decision.
- If the space is too small, the decision stays reachable by scrolling.
