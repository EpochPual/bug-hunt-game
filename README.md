# Bug Hunt — Ship It or Skip It?

**Category 3 · Event Mini Game** — Cloud9 x JetBrains: Sky's The Limit Hackathon 2026

Release day. One build. Zero mercy.

You are the QA tester. The build ships in 60 seconds — unless you find the
bugs first. Every scene hides glitches a real game QA tester would file:
floating props with no collision, upside-down assets, inverted colours,
scrambled glitch textures, ghost models with missing textures, stretched
meshes and tilted spawns. Click the anomalies before the timer runs out.

## Play it

Open `index.html` in any modern browser. That's it — zero dependencies,
no build step, no Wi-Fi required. Mouse or touch.

## How it plays

- **60 seconds** per run — sized for a booth queue.
- **Click an anomaly** to file the bug. Severity pays: P0 Blocker 300,
  P1 Major 200, P2 Minor 120, P3 Cosmetic 60.
- **Wrong click: −3 seconds** and your combo resets. Indiscriminate
  clicking is exactly how bugs slip into production.
- **Combo multiplier** rises every 3 chained finds, up to ×5.
- **Clear a level** for +5 seconds. The grid grows (5×4 → 7×4), bug count
  rises (3 → 8), and mutations get subtler.
- **Hint** costs 50 points and points at one remaining bug.
- **End screen** grades your shift S/A/B/C/D from score + accuracy, with a
  verdict every QA lead has said out loud: *Ship it* — or *Do NOT ship*.
- **Local leaderboard** (top 5) stored in `localStorage`, so a booth screen
  can run the daily high-score table completely offline.
- **Clean reset** between players: one click, fresh scene, no state leaks.

## Why this game, for this booth

The designer spent two years as a game QA engineer testing live titles —
functional, compatibility and performance passes, closed-beta and weak-network
testing. Bug Hunt turns that job into a 60-second fan game: the "spot the
anomaly" loop is literally visual regression testing, the severity ladder is
how real bugs get triaged, and the miss penalty teaches the core QA instinct —
*look carefully before you file*. It needs no tutorial, resets instantly for
the next fan in line, and the leaderboard gives the queue something to chase.

All artwork is original inline SVG drawn in code. No Riot Games content,
names or assets are used.

## Tech

- Single-file HTML/CSS/JS (`index.html`), zero dependencies.
- Entities are generated SVG shapes; bugs are procedural mutations
  (transform / filter / clip-path) applied to a random subset each level.
- Pure scoring logic (`comboMultiplier`, `bugScore`, `gradeFor`,
  `levelConfig`) is isolated between markers and unit-tested:
  `node selftest.js` → 14 checks, all passing.
- WebAudio bleeps synthesized in code (mutable), no audio files.
- Keyboard-focusable tiles, ARIA labels, responsive down to phone widths.

## JetBrains tooling

Built and reviewed in **WebStorm 2026.3.2**. On 2026-12-23 Junie
(JetBrains AI Ultimate) reviewed `index.html` in the IDE and filed five
real bugs (2×P1, 3×P2 — restart race, post-deadline scoring, transition
clicks, combo HUD mismatch, silent save failure); all five were verified
and fixed, self-tests still 14/14. Full story in `AI_SHOWCASE.md`,
screenshots in `evidence/`, IDE config in `.idea/`.

## Files

| File | Purpose |
|---|---|
| `index.html` | The game (open and play) |
| `selftest.js` | Scoring-logic unit tests (`node selftest.js`) |
| `AI_SHOWCASE.md` | Bonus prize: AI-powered workflow story (draft) |
| `DEMO_SCRIPT.md` | <3-minute demo video storyboard + narration |
| `DEVPOST_COPY.md` | Submission page text draft |
| `LICENSE` | MIT |

## License

MIT — see `LICENSE`.
