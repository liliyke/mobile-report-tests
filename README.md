# Checking mobile evidence reports

**Isaac Ojeh** · Version 0.1 · Twelve fictional cases and nine deliberately faulty reports

“I saw the crash.” The third message reveals that the speaker saw a video.
Should a report contain that reply? In A it belongs, in B it falls after
the cutoff, and in C the link is uncertain. The same words require three
different handling decisions under the exercise rule.

## Start here

For a blind exercise, use cases.csv and protocol.md first. Freeze your
decisions before viewing the answer key, software, sample or recorded run.

1. Extract the files into one directory. Open rerun.html locally in a
   browser and select **Run all checks**. Everything runs offline.
2. Inspect the report and separate review IDs for A, B and C.
   Save your own JSON and PDF outside this directory.
3. Expect 12 of 12 cases to match, 9 of 9 inserted faults to be caught
   and the saved sample to agree. Removing M03 from a copy of A should
   give 11 of 12 and the flag "report IDs". This extra check repeats the
   first kind of inserted fault. It adds no new fault category.
4. For a replay, open demo.html. The 21 stored events consist of 12
   decisions and nine changes. Playback timing is for reading only.
   The separate **Run checks offline** button computes a new result.

## Command line

With a current Node.js version, no package installation is needed.

```text
node --version
node check.js
node check.js sample.json
```

The first check runs the embedded fixtures. The second checks the saved
answers against the same key. Both should report 12 passed and 9 detected,
with exit code 0. To check an actual discrepancy, copy sample.json to
changed.json, remove the entire M03 object from A.report, fix the adjacent
comma and run `node check.js changed.json`. Expect 11 passed, 9 detected,
a report IDs issue for A and exit code 1. The controls always run on the
built-in cases. A malformed JSON file may cause a parsing error instead.

## Files and limits

- protocol.md gives the exercise rule and how to compare reports.
- cases.csv contains 48 input rows. key.csv gives the expected handling
  for each. They document the fixed fixtures embedded in check.js.
  Changing the CSV alone does not change the software.
- sample.json is a candidate output. run.json preserves the original
  recorded events from a JavaScript run in ChatGPT.
- worksheet.tsv checks 12 individual messages across A, B and C only.
  Paste into A1 of a new sheet with tab separators and English formulas
  using comma arguments. Preserve order. Column G is computed, H is the
  fixed key and I14 counts matches. Change D2 from 140200 to 140100.
  Expect 11. Restore it, then enter A in F10 and F12. Expect 10.
  Clear just those two cells to restore 12.
- The HTML pages embed the reference implementation for offline use.
  metadata.json and CHANGELOG.md describe the version.

No real device was examined. These checks assess agreement with a fixed
rule. They establish no examiner consensus, legal authority, commercial
tool accuracy, adoption or time savings. Use fictional data only.

## Authorship and AI assistance

A–C adapt an existing four-message fictional exercise. ChatGPT assisted
with the additional cases, fixed date, code, reference answers, recording,
browser pages and documentation. The expected answers and implementation
were developed within the same project. A personal rerun is a separate
record. See protocol.md for guidance on documenting further tests.

## Citation and reuse

Isaac Ojeh. *Checking mobile evidence reports: fictional tests of message
selection, time limits and privacy*. Version 0.1. [Project repository](https://github.com/liliyke/mobile-report-tests).
Use [CITATION.cff](CITATION.cff) for a machine-readable citation.
Include the version or commit you used so a reader can repeat your check.

- Software and spreadsheet formulas use the [MIT License](LICENSE).
- Synthetic data, recorded results and documentation use
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  The [license guide](LICENSE-DATA.md) covers embedded examples and
  explains how to credit adaptations.
