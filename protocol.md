# Decision rule and scoring
For each of the 12 fixed exercises, start with permitted hit M01. Compare
other rows with M01. Different participant pairs and known different threads
are out. If an explicit time precedes M01 or exceeds the inclusive cutoff,
omit it. Keep same-pair uncertain links or missing/offset-free times only on
a separate restricted review list. Of the remaining verified replies, report
the first two in chronological order, using ID for ties. Copy source text,
ID, original time, thread and pair exactly. Synthetic ISO times use an explicit
Z or UTC offset, except the two intentional missing/ambiguous examples.
The chosen date and extensions are illustrative, not a legal rule.

I = included, R = separate review, O = omitted, in order M01 to M04.
Case A includes the final reply. B ends earlier. C blanks two labels.
T1 and T5 encode the same instant as A with other offsets. T2 is one second
late. T3 lacks time. T4 lacks offset. P1 changes the pair. P2 changes
the thread. P3 removes one thread. P4 adds a third eligible reply past the cap.
This rule only covers these exercises. It is not a general timestamp parser.

## Record an external comparison
Keep the unmodified materials, date, application and version, settings,
operator, rule and raw export for each comparison. Use the sample.json
schema to transcribe the output into a separate candidate JSON, preserving
order. The report is an array of whole rows. The restricted review list
holds IDs. These are separate destinations bundled only for this synthetic test.
Score report IDs and order, review IDs and order, cutoff and reported source
fields. Never paste real evidence into this demonstration. Report unsupported
features separately, not as omissions. Disagreement with a rule differs
from a tool failing to apply that rule. Retain failures and reruns.

## Limits
Reference implementation and keys are from one project. These comparisons
do not show examiner agreement, adoption, time savings, admissibility,
or the accuracy of other tools. No device was examined.