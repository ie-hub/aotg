# Art of the Game: project instructions

Standing requirements for every change in this repository, in every session. They point to the authoritative documents and do not repeat them. If this file and a document disagree, the document wins; fix this file.

The whole application is `index.html`. Change it directly; never create another application file.

## Consult before changing anything

Read the parts that apply to the change before implementing it.

| Topic | Authoritative source |
|---|---|
| Basketball positioning registry (named positions, variations, offsets) | `AOTG_COURT` in `index.html` (between the "AOTG COURT REGISTRY" markers); `docs/DEVELOPMENT-STANDARD.md` §4, Court positioning registry |
| Shared court geometry and alignment templates | `AOTG_COURT.geometry`, `.templates`, `.align()`; Foundations spots `FPOS`; known divergences `AOTG_COURT.legacy` |
| Movement standards | `docs/DEVELOPMENT-STANDARD.md` §4; `docs/BASKETBALL-CURRICULUM-STANDARD.md` §8 (animation), §10 (screening) |
| Defensive positioning standards | `docs/BASKETBALL-CURRICULUM-STANDARD.md` §11, §14; the positioning engine `AOTGPositioning` (BEGIN/END markers), changed only through the Basketball Lab workflow in `docs/DEVELOPMENT-STANDARD.md` §4 |
| Basketball acceptance | `docs/BASKETBALL-CURRICULUM-STANDARD.md` §9 |
| Shared scenario and animation data | `docs/DEVELOPMENT-STANDARD.md` §1, §8, §15; `AOTG_COURT.scenarios` and the scenario constants it names |
| Design and interface | `docs/PRODUCT-DESIGN-STANDARD.md` (§12 editorial, §13 visual identity) |
| Architecture, storage, hidden features | `docs/PRODUCT-ARCHITECTURE.md` |
| Roadmap and deferred work | `docs/PRODUCT-BACKLOG.md` (including the court registry migration phases) |
| Game Dynamics Engine (GDE) requirements | `docs/DEVELOPMENT-STANDARD.md` §15 |
| Workflow, validation and reporting | `docs/DEVELOPMENT-STANDARD.md` §11; `docs/REGRESSION-CHECKS.md` |
| Current state | `docs/PROJECT-STATUS.md`, `docs/CHANGELOG.md` |

## Standing rules (detail in `docs/DEVELOPMENT-STANDARD.md` §11 and §15)

- **One source of truth.** Reuse existing positions, alignments, scenarios and movement utilities. Never recreate basketball data or add a conflicting definition. Comment any intentional exception with its basketball reason. When a shared definition changes, find and review every consumer.
- **Before implementing:** review the governing standards, find the shared data and utilities involved, list the affected dependencies, and keep previously approved basketball behavior. If a request conflicts with an established standard, say so. Do not silently override the standard or add a local workaround.
- **GDE readiness.** Keep basketball logic separate from drawing where practical, and keep coach-approved scenarios usable as reference cases. Do not build or integrate the GDE until it is explicitly authorized.
- **Validate basketball behavior, not just code.** Look at the rendered diagrams and playback when they are affected. Check positioning, spacing, timing, paths, screening angles, defensive relationships and consistency across consumers. Never claim visual validation from reading source.
- **Report at completion:** the standards consulted, the shared definitions reused or updated, intentional exceptions, the validation performed (and what was not verified), and any remaining issues.
- **Keep the docs current.** When an approved decision changes a standard, update that document in the same task. Keep deferred work in the roadmap. Add a dated entry to `docs/CHANGELOG.md` for every change.

## Project constraints

- Never call `localStorage.clear()`. Do not change the storage keys (`bb-plays`, `ciq-bookmarks`, `ciq-prefs`), data formats or identifiers.
- Do not remove or reinterpret approved basketball mechanics or instructional behavior as a side effect of software changes. Changing approved instructional copy, or adding curated drills, needs coach approval.
- Publishing: GitHub Pages serves the `live` branch. Commits use the repository's own git identity; never change it. Do not push other branches or tags, and do not commit credentials, personal data or recovery archives.
- The standalone Basketball Lab (formerly the Positioning Lab; `~/Desktop/Basketball Lab/`) is kept outside the repository and is never published. It syncs AOTG's approved definitions with its own `sync.py`.
