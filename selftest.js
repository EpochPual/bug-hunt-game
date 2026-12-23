// Self-test for Bug Hunt. Run: node selftest.js
// Extracts the pure scoring logic from index.html and verifies it,
// then syntax-checks the whole inline script. No dependencies.
const fs = require("fs");
const vm = require("vm");
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script); // throws on syntax error
console.log("syntax: OK");

const pure = script.match(/\/\/ __PURE_START__([\s\S]*?)\/\/ __PURE_END__/)[1];
const ctx = {};
vm.createContext(ctx);
vm.runInContext(pure + "\nthis.api={SEVERITY,comboMultiplier,bugScore,gradeFor,levelConfig};", ctx);
const { SEVERITY, comboMultiplier, bugScore, gradeFor, levelConfig } = ctx.api;

let pass = 0, fail = 0;
const eq = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  console.log((ok ? "PASS" : "FAIL") + " " + name + " = " + JSON.stringify(got));
  ok ? pass++ : fail++;
};
eq("combo x1 at 0", comboMultiplier(0), 1);
eq("combo x2 at 3", comboMultiplier(3), 2);
eq("combo caps x5", comboMultiplier(99), 5);
eq("P0 at combo0", bugScore(0, 0), 300);
eq("P3 at combo6 (x3)", bugScore(3, 6), 180);
eq("P1 at combo3 (x2)", bugScore(1, 3), 400);
eq("grade S", gradeFor(4500, 0.9).grade, "S");
eq("grade S blocked by accuracy", gradeFor(4500, 0.5).grade, "A");
eq("grade B", gradeFor(1600, 0.7).grade, "B");
eq("grade D", gradeFor(100, 0.2).grade, "D");
eq("level1", levelConfig(1), { cols: 5, rows: 4, bugs: 3, subtlety: 0.4 });
eq("level9 capped", levelConfig(9).cols, 7);
eq("level9 bugs capped", levelConfig(9).bugs, 8);
eq("severity points ordered", SEVERITY.map(s => s.points), [300, 200, 120, 60]);
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
