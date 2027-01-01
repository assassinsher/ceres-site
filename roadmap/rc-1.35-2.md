# Ceres 1.35 RC 2 · Physical Android comparison

One ARM64 phone running Android 16. Xiaomi Battery Saver was on with a 120 Hz cap at all nine power checks per run. The Android global low-power flag alone did not reflect the manufacturer setting. The Ceres window reported both 60 Hz and 120 Hz, predominantly 120 Hz. The tests did not change system settings. Internal release-mode test builds used generated data in a temporary directory, separate from the normal Ceres installation. Build 75 used the RC 1 benchmark snapshot before the final table editor isolation and About wording changes. Build 76 used the same workload with the RC 2 source. The public APK uses the regular Ceres startup and was checked separately on the emulator.

[Download and checksums](https://github.com/assassinsher/ceres-site/releases/tag/v1.35.0-rc.2) · [Roadmap](https://assassinsher.github.io/ceres-site/roadmap/)

## Search and editing

5,000 generated notes, a blank note, 500 tasks and multiple workspaces. One first query and 40 warm queries. Both manuscripts contained over 100,000 words, a formatted table and ten open, scroll, edit, Undo and close cycles. The illustrated variant also had headings and 20 synthetic 1800 × 1500 images. Both builds passed the edit, Undo and end-of-series disk comparisons. The p95 value is the 95th percentile.

| Metric | RC 1 · Build 75 | RC 2 · Build 76 |
| --- | ---: | ---: |
| First search | 183.2 ms | 264.6 ms |
| Warm search p95 | 35.9 ms | 31.3 ms |
| Prose · First open | 109.7 ms | 100.3 ms |
| Prose · Warm open p95 | 122.3 ms | 117.2 ms |
| Prose · Typing p95 | 36 ms | 17 ms |
| Prose · Frames within 16.7 ms | 98.7% | 99.5% |
| Prose · Sampled process peak | 355 MiB | 337 MiB |
| Prose · Idle process RSS, first → last | 314 → 319 MiB | 318 → 303 MiB |
| Prose · Image loader calls, first + repeats | 0 + 0 | 0 + 0 |
| Prose · Library revisions across ten cycles | 16 | 10 |
| Illustrated · First open | 88.2 ms | 98.3 ms |
| Illustrated · Warm open p95 | 120.3 ms | 116.1 ms |
| Illustrated · Typing p95 | 18.2 ms | 20.5 ms |
| Illustrated · Frames within 16.7 ms | 98.1% | 99.2% |
| Illustrated · Sampled process peak | 471 MiB | 425 MiB |
| Illustrated · Idle process RSS, first → last | 385 → 370 MiB | 351 → 346 MiB |
| Illustrated · Image loader calls, first + repeats | 20 + 0 | 15 + 0 |
| Illustrated · Library revisions across ten cycles | 20 | 10 |

Timing ends at Flutter frame submission for typing, search and page opening. Physical input to display and thumbnail readiness were not measured. The scroll figures use Flutter total span from batched timing callbacks around the scrolls. These samples can include neighboring frames. A 16.7 ms budget corresponds to 60 Hz, not the stricter 8.3 ms at 120 Hz. The illustrated case retained the prose document and used a different scroll distance. Compare each row across builds. Loader calls and revisions are proxies for image decodes and disk writes. The idle check with a timer deadline and a blank view recorded zero revisions on both builds.

## What changed

The editor now keeps unrelated tables and photos outside the active passage in long notes. The reader waits 180 ms for scrolling to settle before recording a position. The original 300 ms typing pause, one-second deadline for continuous edits and lifecycle flushes are unchanged.

- Plain-text p95 fell from 36.0 to 17.0 ms. Illustrated p95 rose from 18.2 to 20.5 ms. The first search and the first illustrated open were slower in this run. Compare repeated cold starts before drawing conclusions.
- Across ten illustrated editing windows we counted 10 revisions instead of 20. This measures the revision delta from the first keystroke through the save and close, including any pending reading-position writes. It does not count physical storage operations or photo file rewrites.
- Peak illustrated RSS fell from 471 to 425 MiB. Only 15 of 20 synthetic images were requested during the measured scroll and edit path in RC 2, versus all 20 before. Unseen photos are no longer pulled into the editor. This is not a full-gallery decode benchmark.
- Flutter reported 1,991 of 2,002 prose frames and 1,988 of 2,005 illustrated frames within the 16.7 ms budget on RC 2. A separate window sample confirmed 120 Hz operation, not a sustained 120 frames per second.

## Remaining checks

Repeat on a second, slower phone. Repeat RC 2 with Battery Saver off and at controlled refresh rates, with matched text and scroll paths, real photos and cross-device restore in isolated workspaces. These numbers come from one run per build and do not certify stable release readiness.
