# Ceres 1.35 RC 1 · Android build 75

**Testing release.** The signed APK passed the upgrade and editing checks below. The emulator missed the scrolling target, and the typing results vary by workload. Keep stable approval open.

[Android roadmap](https://assassinsher.github.io/ceres-site/roadmap/) · [APK and checksum](https://github.com/assassinsher/ceres-site/releases/tag/v1.35.0-rc.1)

## What to try

Open a long note containing a table. Tap a cell, replace its text and close the editor. Check the formatting, use Undo and return to the full page. The editor loads the table alone. Outside the table, plain paragraphs skip unnecessary formatting work. Large previews have tighter size limits.

## Checks completed

- The Android identity and signing certificate match the previous release. The signed candidate updated build 69 on an Android 15 emulator. A note remained intact. New text survived rotation, backgrounding, a forced stop after saving and a cold restart.
- 843 automated tests passed, including simulated low storage and retry, rapid switches between identically named workspaces, idle Focus ticks, and Undo in a 7,000-line note. 172 UI checks passed with 141 sample views per theme. The release description was then corrected and 18 related tests rerun. Static analysis passed. The final signed APK was reinstalled, its on-device hash matched and it opened successfully.
- An internal release-mode test before the final table edit isolation and About wording changes used generated data in a temporary directory. Each document completed ten open, scroll, edit, Undo and close cycles. It checked the resulting text after Undo and compared the saved document on reopening at the end of each series.

## Emulator measurements

One reported run per build and power setting on an Android 15 x86-64 emulator. Compare builds within a row type and power setting. Host load varied, including concurrent builds during Battery Saver runs. These measurements cannot establish phone performance or the effect of power settings.

Search used 5,000 generated notes, a blank note, 500 tasks and multiple workspaces. Times are in milliseconds. The first query is followed by 40 different warm queries. The p95 value is the 95th percentile.

| Build | Battery Saver | First search | Warm search p95 |
| --- | --- | ---: | ---: |
| 69 | Off | 532.6 | 88.3 |
| 75 | Off | 323.1 | 61.5 |
| 69 | On | 484.8 | 57.2 |
| 75 | On | 547.6 | 68.1 |

Both documents contained over 100,000 words and a formatted table. Prose had no headings or images. Illustrated added 100 headings and 20 generated 1800 × 1500 images. It ran second with the first document still in the library, scrolling 15,500 logical pixels each way instead of 6,000. This comparison cannot isolate photo cost.

| Build | Saver | Document | First open ms | Warm open p95 ms | Typing p95 ms | Frames within 16.7 ms | Peak MiB | Idle MiB, first → last |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 69 | Off | Prose | 104.2 | 136.0 | 48.5 | 22/957 | 252 | 212 → 225 |
| 69 | Off | Illustrated | 76.4 | 101.0 | 50.9 | 5/766 | 318 | 235 → 249 |
| 75 | Off | Prose | 79.9 | 77.5 | 54.3 | 20/925 | 260 | 233 → 234 |
| 75 | Off | Illustrated | 74.8 | 75.5 | 43.8 | 9/868 | 337 | 240 → 249 |
| 69 | On | Prose | 80.0 | 88.3 | 67.4 | 19/907 | 253 | 236 → 241 |
| 69 | On | Illustrated | 85.7 | 117.4 | 59.4 | 5/738 | 349 | 235 → 249 |
| 75 | On | Prose | 87.3 | 94.0 | 65.2 | 8/787 | 254 | 233 → 232 |
| 75 | On | Illustrated | 65.0 | 79.4 | 51.6 | 4/810 | 330 | 242 → 250 |

## Reading the results

- With Saver off, warm search and reopening improved. Plain typing went from 48.5 to 54.3 ms. The illustrated workload went from 50.9 to 43.8 ms. Its sampled peak rose from 318 to 337 MiB and both builds ended at 249 MiB. The smaller preview budget does not guarantee lower process memory.
- With Saver on, warm search went from 57.2 to 68.1 ms and prose reopening from 88.3 to 94.0 ms. Investigate both on physical devices under controlled conditions.
- Input and open timings end at Flutter frame submission, before physical display. Search checks for an attached result. Typing uses eight simulated edits per cycle. Open measures the first submitted frame, excluding subsequent image completion. Frame counts use Flutter total span around scrolling. Delayed batches can include earlier frames or omit late ones. They are diagnostic only.
- Memory is process RSS sampled about every 75 ms and after a 600 ms pause. The image cache requested 20 resized image loads on the first illustrated pass and none on repeated passes. This counts loader calls, not decoder events. The test saw two library revisions per editing cycle. A short idle check with a stored timer deadline and a blank view saw zero revisions. A separate widget test checked the active Focus timer. Physical disk writes still need measurement.

## Before stable

Repeat on two ARM64 phones including a slower model. Measure actual input to display, startup to editable text, search to visible results, frame pacing, thumbnail latency, memory, writes and power. Use identical scroll paths and headings when isolating image cost, real photos, and Battery Saver on and off. Target 95% of frames within 16.7 ms, p95 typing within 50 ms and p95 warm search below 150 ms. Check interrupted saves, cross-device restore, TalkBack, hardware keyboard navigation, widgets and reminder timing. Earlier testing found that inexact timer alerts could arrive late with Battery Saver enabled.
