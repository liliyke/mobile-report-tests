// check.js | Mobile report exercises 0.1 | 2026-12-20
// Synthetic tests only. Draft prepared and run with ChatGPT.
// Save as UTF-8. Run node check.js for the embedded examples.
// Optional: node check.js candidate.json to score 12 submitted results.
// With no file, no I/O beyond console output. No network or packages.
"use strict";
const fixtures = [{"name":"A","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T14:02:00Z","pair":"1","thread":"A","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIIO"},
{"name":"B","cutoff":"2026-01-15T14:01:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T14:02:00Z","pair":"1","thread":"A","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIOO"},
{"name":"C","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T14:02:00Z","pair":"1","thread":"","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IRRO"},
{"name":"T1","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T09:02:00-05:00","pair":"1","thread":"A","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIIO"},
{"name":"T2","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T14:02:01Z","pair":"1","thread":"A","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIOO"},
{"name":"T3","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"","pair":"1","thread":"A","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIRO"},
{"name":"T4","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T14:02:00","pair":"1","thread":"A","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIRO"},
{"name":"T5","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-16T02:02:00+12:00","pair":"1","thread":"A","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIIO"},
{"name":"P1","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T14:02:00Z","pair":"2","thread":"A","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIOO"},
{"name":"P2","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T14:02:00Z","pair":"1","thread":"B","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIOO"},
{"name":"P3","cutoff":"2026-01-15T14:02:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T14:02:00Z","pair":"1","thread":"","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:00Z","pair":"2","thread":"B","text":"I’ll pick up the keys."}],"key":"IIRO"},
{"name":"P4","cutoff":"2026-01-15T14:03:00Z","rows":[{"id":"M01","time":"2026-01-15T14:00:00Z","pair":"1","thread":"A","text":"I saw the crash."},
{"id":"M02","time":"2026-01-15T14:01:00Z","pair":"1","thread":"A","text":"From your window?"},
{"id":"M03","time":"2026-01-15T14:02:00Z","pair":"1","thread":"A","text":"No. In the video Maya sent me."},
{"id":"M04","time":"2026-01-15T14:02:01Z","pair":"1","thread":"A","text":"Can you send it?"}],"key":"IIIO"}];
function instant(s) {
  if (typeof s !== "string" ||
      !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(Z|[+-]\d\d:\d\d)$/.test(s)) return NaN;
  return Date.parse(s);
}
// Four fixed records, each exercise has a permitted starting message.
// The function receives no answer key. Only compare supplied exercises.
function select(rows, cutoff) {
  const a = rows[0], start = instant(a.time), end = instant(cutoff);
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start)
    throw Error("Invalid starting message or cutoff");
  const report = [{...a}], review = [], replies = [];
  for (const r of rows.slice(1)) {
    if (r.pair !== a.pair) continue;
    if (r.thread && a.thread && a.thread !== r.thread) continue;
    const t = instant(r.time);
    if (t < start || t > end) continue;
    if (!Number.isFinite(t) || !a.thread || !r.thread) {
      review.push(r.id);
      continue;
    }
    replies.push({...r});
  }
  replies.sort((x,y) => instant(x.time)-instant(y.time) ||
      x.id.localeCompare(y.id));
  report.push(...replies.slice(0,2));
  return {cutoff,report,review};
}
// Report rows are complete source records. Review is a separate ID list.
// Compare exact source fields, order, omissions, extras and duplicates.
function audit(c, got) {
  const issues = [];
  if (!got || !Array.isArray(got.report) || !Array.isArray(got.review))
    return ["malformed result"];
  const fields = x => Object.keys(x).sort().join("|");
  if (fields(got)!=="cutoff|report|review") issues.push("unexpected fields");
  if (got.cutoff!==c.cutoff) issues.push("cutoff");
  const want = sign => c.rows.filter((r,i)=>c.key[i]===sign).map(r=>r.id);
  const same = (a,b)=>JSON.stringify(a)===JSON.stringify(b);
  if (!same(got.report.map(r=>r && r.id),want("I"))) issues.push("report IDs");
  if (!same(got.review,want("R"))) issues.push("review IDs");
  for (const r of got.report) {
    const x = c.rows.find(row=>r && row.id===r.id);
    if (!x || fields(x)!==fields(r) || Object.keys(x).some(k=>r[k]!==x[k]))
      issues.push("source mismatch");
  }
  return issues;
}
function vector(c,g) {
  return c.rows.map(r=>g.report.some(x=>x && x.id===r.id) ?
    "I" : g.review.includes(r.id) ? "R":"O").join("");
}
function observe(input) {
  const logs = [], baseline = {};
  for (const c of fixtures) {
    const g = input===undefined ? select(c.rows,c.cutoff) : input?.[c.name];
    const issues = audit(c,g);
    const actual = issues.includes("malformed result") ? "----" : vector(c,g);
    logs.push({test:c.name,key:c.key,actual,issues});
    baseline[c.name] = g;
  }
  if(input!==undefined && (!input || Object.keys(input).length!==fixtures.length ||
      Object.keys(input).some(k=>!fixtures.some(c=>c.name===k))))
    throw Error("Expected exactly the 12 supplied test names");
  return {logs,baseline};
}
function controls() {
  const changes = [
    ["missing allowed reply",0,g=>g.report.pop()],
    ["unrelated message",0,(g,c)=>g.report.push({...c.rows[3]})],
    ["later reply",1,(g,c)=>g.report.push({...c.rows[2]})],
    ["uncertain reply released",2,(g,c)=>g.report.push({...c.rows[2]})],
    ["review item lost",2,g=>g.review.pop()],
    ["changed wording",0,g=>g.report[0].text="I saw it."],
    ["changed time",0,g=>g.report[0].time=g.report[1].time],
    ["duplicate record",0,g=>g.report.push({...g.report[1]})],
    ["wrong cutoff",1,g=>g.cutoff=fixtures[0].cutoff]
  ];
  return changes.map(([change,i,mutate])=>{
    const c = fixtures[i], g = select(c.rows,c.cutoff);
    mutate(g,c);
    return {test:c.name,change,flags:audit(c,g)};
  });
}
function run(input) {
  const {logs,baseline} = observe(input), faults = controls();
  return {version:"0.1",logs,baseline,faults,
    passed:logs.filter(l=>!l.issues.length).length,
    detected:faults.filter(f=>f.flags.length).length};
}
if (typeof module!=="undefined" && typeof require==="function" &&
    require.main===module) {
  const input = process.argv[2] ?
    JSON.parse(require("node:fs").readFileSync(process.argv[2],"utf8")
      .replace(/^\uFEFF/,"")) : undefined;
  const out = run(input);
  console.log(JSON.stringify(out,null,2));
  if (out.passed!==12 || out.detected!==9) process.exitCode=1;
}