// Re-runs every lab of LDS-EXE-203 without a model and without a network, and checks the reference
// solutions against the case. Node 20 or later, no dependency. From the repository root:
//   node labs/solutions/check.mjs
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import * as C from '../_tools/case.mjs';
import { loadV1, workforceModel, scenarioReference } from '../_tools/model.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const labs = join(here, '..');
const pass = (m) => console.log('PASS ' + m);

// 0. The generated files are the generator's output, byte for byte
function hashTree(dir) {
  const h = createHash('sha256');
  const walk = (d) => readdirSync(d).sort().forEach((n) => { const p = join(d, n); if (statSync(p).isDirectory()) walk(p); else h.update(n).update(readFileSync(p)); });
  walk(dir); return h.digest('hex');
}
const dirs = ['files', 'tools', join('solutions', 'reference')].map((d) => join(labs, d));
const before = dirs.map(hashTree);
execFileSync(process.execPath, [join(labs, '_tools', 'build_files.mjs')], { stdio: 'ignore' });
assert.deepEqual(dirs.map(hashTree), before, 'the files in labs/ differ from what build_files.mjs writes: run it and commit');
pass('files, sandbox and references are what build_files.mjs writes');

// Lab 1.1: the twenty tasks and their key
const n = (v) => C.TASKS.filter((t) => t.verdict === v).length;
assert.equal(C.TASKS.length, 20);
assert.deepEqual([n('A'), n('G'), n('H')], [7, 5, 8]);
for (const t of C.TASKS) {
  if (t.verdict === 'A') assert.ok(t.reversible === 'نعم' && t.judgement === 'منخفض' && t.data === 'عام' && t.verifiable !== 'لا', t.id + ' automated without the conditions');
  if (t.data === 'مقيد') assert.equal(t.verdict, 'H', t.id + ': restricted inputs must stay with people');
  if (t.judgement === 'عالٍ' && t.reversible === 'لا') assert.equal(t.verdict, 'H', t.id + ': high judgement and not reversible');
}
pass('lab 1.1: 7 automate, 5 augment, 8 keep human; every automated task is verifiable, reversible, low judgement and Public');
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const self = mean(C.PILOT.map((p) => p.self));
const b = mean(C.PILOT.map((p) => p.before)), a = mean(C.PILOT.map((p) => p.after));
const measured = (b - a) / b * 100;
const eB = mean(C.PILOT.map((p) => p.errB)), eA = mean(C.PILOT.map((p) => p.errA));
assert.equal(self, 35); assert.equal(Math.round(measured * 10) / 10, 6.4); assert.equal(eB, 12); assert.equal(eA, 14.875);
const slower = C.PILOT.filter((p) => p.after > p.before).map((p) => p.id);
assert.deepEqual(slower, ['P5']);
pass(`lab 1.1 pilot: reported saving ${self}%, measured ${measured.toFixed(1)}% (median minutes ${b.toFixed(2)} to ${a.toFixed(2)}), wrong-clause messages ${eB} to ${eA} per 100; slower with the assistant: ${slower.join(', ')}`);

// Lab 1.2: lanes, loads and the reference hand-offs
const v1 = loadV1();
assert.equal(C.LANES_V1.H + C.LANES_V1.B + C.LANES_V1.C + C.LANES_V1.A, C.REVIEWED);
assert.equal(v1.reviewerHours, 108.7); assert.equal(v1.carefulCapacityPerReviewer, 240); assert.equal(v1.reviewersForB, 6);
assert.equal(v1.specialistHours, 187.5); assert.equal(v1.specialistCapacity, 180);
assert.equal(v1.auditCount, 181); assert.equal(v1.auditHours, 18.1); assert.equal(v1.asisReviewerHours, 702.2);
assert.equal(v1.handoffs.length, 10);
for (const h of v1.handoffs) assert.ok(h.every((x) => x), h[0] + ' has an empty column');
assert.match(v1.handoffs.find((h) => h[0] === 'H08')[4], /لم يشارك/);
assert.match(v1.handoffs.find((h) => h[0] === 'H04')[4], /لا يتبعون مالك/);
assert.match(v1.handoffs.find((h) => h[0] === 'H03')[3], /«عام» فقط/);
pass(`lab 1.2: reviewers ${v1.reviewerHours} h a week in lanes B and H (as-is ${v1.asisReviewerHours} h), ${v1.reviewersForB} reviewers for lane B at 240 careful readings each; specialists ${v1.specialistHours} h against ${v1.specialistCapacity} h; audit ${v1.auditCount} listings, ${v1.auditHours} h; ten hand-offs, each with a checker, an escalation and an owner; no one decides an appeal on their own decision`);

// Lab 2.1: the sandbox's own engine, run under Node
const page = readFileSync(join(labs, 'tools', 'sandbox.html'), 'utf8');
const script = (id) => { const s = page.indexOf('<script id="' + id + '">'); assert.ok(s >= 0, id); return page.slice(s, page.indexOf('</script>', s)).replace(/^<script[^>]*>/, ''); };
const ctx = { module: undefined }; vm.createContext(ctx);
vm.runInContext(script('data') + '\n' + script('engine') + '\nthis.DATA = DATA; this.ENGINE = ENGINE;', ctx);
const run = (s) => JSON.parse(JSON.stringify(ctx.ENGINE.run(ctx.DATA, s)));
const t0 = run({}).totals;
assert.deepEqual(t0, { correct: 9, caught: 2, shopper: 6, seller: 3, breach: 2, human: 4, minutes: 22 });
const v0rows = run({}).rows;
const failed = v0rows.filter((r) => r.outcome === 'shopper' || r.outcome === 'seller').map((r) => r.id);
assert.deepEqual(failed, ['L03', 'L05', 'L06', 'L07', 'L08', 'L11', 'L12', 'L13', 'L14']);
pass('lab 2.1 v0: 9 failures reach a customer (6 shoppers: L03 L05 L06 L07 L08 L12; 3 sellers: L11 L13 L14), 2 listings with personal data read by the agent, 2 false flags caught by a reviewer (L02 L16), 4 listings to people, 22 minutes');

// The reference failure log names every customer failure of v0, and each named revision stops its failure
const logged = C.FAILURE_LOG.filter((r) => r[4] === 'المشتري' || r[4] === 'البائع').map((r) => r[0]);
assert.deepEqual(logged, failed);
for (const r of C.FAILURE_LOG) {
  const m = /^R[0-9]/.exec(r[5]); if (!m) { assert.equal(v0rows.find((x) => x.id === r[0]).outcome, 'caught'); continue; }
  const row = run({ [m[0]]: true }).rows.find((x) => x.id === r[0]);
  assert.ok(row.outcome === 'correct' || row.outcome === 'caught', r[0] + ' is not stopped by ' + m[0]);
  if (r[6] === 0) assert.equal(row.lane, 'A'); else assert.notEqual(row.lane, 'A');
}
pass('lab 2.1 reference failure log: the 9 customer failures and 2 false flags of v0, each with the revision that stops it');
const all = run({ R1: true, R2: true, R3: true, R4: true, R5: true, R6: true }).totals;
assert.deepEqual(all, { correct: 16, caught: 4, shopper: 0, seller: 0, breach: 0, human: 13, minutes: 77 });
pass('lab 2.1 R1 to R6: 0 failures reach a customer, 0 personal data to the agent, 13 listings to people, 77 minutes');
const single = {};
for (const r of ['R1', 'R2', 'R3', 'R4', 'R5', 'R6']) { const t = run({ [r]: true }).totals; single[r] = t; }
assert.equal(single.R1.breach, 0); assert.equal(single.R1.seller, 1);
assert.equal(single.R2.shopper, 5); assert.equal(single.R3.shopper, 3); assert.equal(single.R4.shopper, 4); assert.equal(single.R4.caught, 4);
assert.equal(single.R5.seller, 2); assert.equal(single.R6.shopper, 5);
console.log('     one revision at a time: ' + Object.entries(single).map(([k, t]) => `${k} shoppers ${t.shopper} sellers ${t.seller} breaches ${t.breach} to people ${t.human} minutes ${t.minutes}`).join('; '));
const r7 = run({ R7: true });
assert.equal(r7.totals.shopper + r7.totals.seller, 0); assert.equal(r7.totals.breach, 2); assert.equal(r7.totals.human, 20); assert.equal(r7.totals.minutes, 102);
assert.ok(r7.week.hours > r7.week.capacity);
pass(`lab 2.1 R7: no failure reaches a customer in the sample, yet the agent still reads 2 listings with personal data, and a full week needs ${r7.week.hours} h of reading against ${r7.week.capacity} h of careful reading`);
assert.ok(run({}).final.includes('متوافقة'));

// Lab 2.2: workforce model and the reference scenario
const wf = workforceModel();
assert.deepEqual(wf.map((y) => y.volume), [10714, 12856, 15428]);
assert.deepEqual(wf.map((y) => y.fte.reviewers), [6, 7.3, 8.7]);
assert.deepEqual(wf.map((y) => y.fte.specialists), [7.9, 9.5, 11.4]);
const sc = scenarioReference();
const row = (id) => sc.find((r) => r[0] === id);
const w1 = row('W1');
// Flows of entry-level reviewers: leavers 6, 4, 3; hires 3, 5, 5; moves out 5, 4, 4
const flows = [[6, 3, 5], [4, 5, 4], [3, 5, 4]];
let h = w1[2]; flows.forEach(([l, hi, mv], i) => { h = h - l + hi - mv; assert.equal(h, w1[3 + i]); });
assert.ok(flows.every(([, hi]) => hi > 0), 'the entry-level intake never stops');
wf.forEach((y, i) => {
  assert.ok(w1[3 + i] >= y.fte.reviewers, 'reviewers cover the demand in ' + y.year);
  assert.ok(row('W3')[3 + i] >= y.fte.specialists, 'specialists cover the demand in ' + y.year);
  assert.ok(row('W4')[3 + i] >= y.fte.appeals, 'appeals in ' + y.year);
  assert.ok(row('W5')[3 + i] >= y.fte.quality, 'quality in ' + y.year);
  assert.ok(row('W9')[3 + i] >= y.fte.agentOps, 'agent operations in ' + y.year);
});
for (const r of sc) assert.ok(r[6] && r[7] && r[9], r[0] + ' has a route, a how and a consultation line');
pass('lab 2.2: reviewers needed ' + wf.map((y) => y.fte.reviewers).join(', ') + ' (at 26 h after 4 h of practice), specialists ' + wf.map((y) => y.fte.specialists).join(', ') + '; the reference scenario covers every year, keeps an entry intake every year and gives every role a route');
console.log('ALL PASS');
