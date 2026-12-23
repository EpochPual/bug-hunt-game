# AI-Powered Workflow Story — Bug Hunt

*Bonus prize entry. JetBrains session completed 2026-12-23 in WebStorm
2026.3.2 with Junie (JetBrains AI Ultimate license). Screenshots in
`evidence/`.*

## The problem AI had to solve with me

I spent two years as a game QA engineer. I knew the game I wanted — turn
visual regression testing into a 60-second booth game — but a hackathon entry
also needs to be *finished*: balanced scoring, a complete loop, tests, docs,
and a demo. AI compressed the build so my time went into game feel and QA
judgement instead of boilerplate.

## How the build actually went

1. **Rules first.** I had AI read the official rules and submission specifics
   end-to-end and extract the constraints that shape the design: booth-ready,
   under 3 minutes a session, mouse-only, clean reset, local leaderboard as
   the "next level" feature, original assets only. Every design choice traces
   back to a line in the brief.
2. **Design from domain knowledge.** The severity ladder (P0–P3), the
   miss penalty, and the bug taxonomy (floating props, missing textures,
   stretched assets, tilted spawns) come from real QA work. AI turned that
   list into eight procedural mutations — transform/filter/clip-path recipes
   applied to generated SVG entities — so every level is a fresh scene with
   no art pipeline.
3. **Scoring as tested pure functions.** Combo multiplier, bug score, grade
   thresholds and level scaling live between markers in the single file and
   are extracted and unit-tested by `selftest.js` (14 checks). When balance
   felt wrong, we changed numbers and re-ran tests instead of guessing.
4. **Simulated playthrough.** Before any browser test, the game loop was
   exercised headlessly: start → find bug → miss penalty → level clear →
   end screen. That caught state bugs (timer, combo reset, overlay flow)
   the same way I'd catch them in a test pass at work.
5. **Junie code review in WebStorm (2026-12-23).** With the project open
   in WebStorm 2026.3.2, Junie was asked to review `index.html` for real
   QA-style bugs — scoring, combo, timer, leaderboard escaping, reset
   leaks — without changing files. In 18 seconds it filed five findings:
   two P1 (a pending level-build callback could corrupt a restarted game;
   clicks could score after time expired) and three P2 (cleared board
   stayed clickable during the transition; HUD combo multiplier led the
   awarded multiplier by one hit; failed leaderboard saves were reported
   as successful). It also correctly cleared leaderboard name escaping.
   Every finding was verified against the code and fixed the same day:
   generation-token guard on the level transition, transition input lock,
   deadline check on click, combo scored at the displayed multiplier, and
   save failures now surface instead of swallowing. `selftest.js` still
   passes 14/14. Session screenshots: `evidence/junie-review-findings.jpg`,
   `evidence/webstorm-junie-setup.jpg`.

## What AI was bad at (and a QA tester caught)

- First-pass mutations were either invisible or clownishly obvious; the
  subtlety curve needed human calibration against "would a fan spot this
  in 3 seconds?"
- Generated copy drifted into generic hype. The final voice — short,
  dry, release-day gallows humour — is the designer's.
- AI happily writes plausible-looking scoring; only the unit tests and the
  simulated playthrough proved the numbers behave.

## Result

A complete, playable, zero-dependency booth game with tested scoring,
offline leaderboard and a full submission package — built in days, not weeks,
with the human doing the judging and AI doing the typing.
