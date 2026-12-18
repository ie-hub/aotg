# Court IQ regression checks

Run these after every change. Scale the manual part to the risk of the change.

## 1. Source check: protected basketball data
```bash
python3 tools/check_source.py
```
- **What it does:** fingerprints every capitalised `const` data block in `index.html` and every lesson record. That covers positions, paths, timing, phases, reactions, pathways, styling and publication data. It lists anything changed, added or removed against `tools/protected-baseline.json`.
- **When you change basketball data with coach authorization:** review the list, then re-baseline with `python3 tools/check_source.py --update` and commit.
- **Limit:** a clean result means nothing changed. It does not prove basketball accuracy or visual correctness.

## 2. Behaviour check: browser
1. Serve the folder: `python3 -m http.server 8767 --bind 127.0.0.1`.
2. Open `http://127.0.0.1:8767/index.html`.
3. Paste `tools/regression-check.js` into the console.

It drives the existing controls in Help Defender Reads and Baseline Penetration and checks:
- The library shows six lessons, and unfinished concepts stay hidden.
- Pathways stay hidden while the possession develops, appear at the read and stay visible during discussion.
- Play at an unresolved read does not bypass it.
- An option plays its continuation, and the unselected pathways disappear.
- Try another option restores the exact paused read (time, commentary, pathways).
- Replay works, and the other situations or looks are reachable.
- Coaching Details expands, and Restart and presentation are present.

Pathways are detected by their blue pixels, so this checks when they show, not whether their geometry is right. It never touches saved data.

## 3. Manual acceptance (visual and basketball)
- **Help Defender Reads, middle-drive read:** Lift, Screen Down, Backdoor and Maintain Spacing are drawn together.
- **Baseline Penetration, first read:**
  - Finish, Pitch-back, Drift pass with the under-basket dribble, and Dump-off to the circle spot.
  - 4's Drift and Slide up.
  - 5's Circle to Middle in front of the basket.
  - 3's 45 cut into the block 5 vacates.
  - The recognition oval.
- Movement, spacing and timing look unchanged against the previous version. Compare side by side with the latest backup when data changed.
- Gold Coaching Details bar; presentation mode opens with the decision and commentary.
