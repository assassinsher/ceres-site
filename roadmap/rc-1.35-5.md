# Ceres 1.35 RC 5 · Android phone check

[Release files](https://github.com/assassinsher/ceres-site/releases/tag/v1.35.0-rc.5) · [Roadmap](https://assassinsher.github.io/ceres-site/roadmap/)

RC 5 is the last planned candidate. The next milestone is 1.35 stable. One Android 16 ARM64 phone ran a release-mode test build in a separate app with generated data. Battery Saver was off and the cap was 120 Hz in nine checks. Android reported 120 Hz in 127 of 139 display samples and 60 Hz in the rest.

## Long notes

Each document contained more than 100,000 words and a formatted table. The illustrated one also had headings and 20 generated 1800 × 1500 images. Each went through ten open, scroll, edit, undo, save and close cycles. A final disk comparison verified the text in each. There were ten saved revisions per document and no idle revisions in the sampled interval.

| Measure | RC 4 | RC 5 |
| --- | ---: | ---: |
| First prose open | 102.4 ms | 100.1 ms |
| First illustrated open | 90.9 ms | 80.5 ms |
| Repeated illustrated opens, p95 | 114.8 ms | 116.4 ms |
| Prose typing, p95 | 12.5 ms | 12.8 ms |
| Illustrated typing, p95 | 14.8 ms | 13.6 ms |
| Peak sampled process memory, illustrated | 447 MiB | 383 MiB |
| Peak sampled process memory, prose | 338 MiB | 351 MiB |
| Illustrated memory after first and tenth cycle | 347 → 348 MiB | 316 → 318 MiB |
| Image loader starts, first cycle + rest | 20 + 0 | 3 + 0 |

The app reserves space while inline photos load. During rapid scrolling, Android can defer work on images passing through the viewport. Three loader starts do not demonstrate that every photo was fully viewed. The first open is a single measurement. Typing is timed from simulated input to Flutter frame submission. Test a real keyboard and pause on each original camera photo before stable.

## Scrolling

Each cycle scrolled forward for 950 ms and back for 850 ms, covering 6,000 logical pixels each way for prose and 15,500 for the illustrated note. All scroll frame IDs had timing records. Flutter total time runs from vsync through raster completion. Build and raster can overlap across frames, so this differs from presentation cadence.

| Document | Scroll frames | Both stages individually ≤8.33 ms | Total ≤8.33 ms | Total ≤16.67 ms | Total p95 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Prose · RC 4 | 2,178 | 99.72% | 63.09% | 100% | 10.36 ms |
| Prose · RC 5 | 2,180 | 99.54% | 64.08% | 99.95% | 10.27 ms |
| Illustrated · RC 4 | 2,178 | 99.54% | 76.54% | 99.77% | 9.89 ms |
| Illustrated · RC 5 | 2,177 | 99.49% | 73.27% | 99.77% | 10.12 ms |

Android presentation timestamps were deduplicated and split into bursts at gaps over 65 ms. The forward and return bursts matched the Flutter sample counts. Prose averaged 119.6 fps and illustrated scrolling 119.2 fps, compared with 119.3 and 119.4 on RC 4. The longest observed intervals were 16.7 and 24.9 ms. The illustrated frame latency tail still needs work.

## Search

Four process starts each ran 24 queries using fresh workers, caches and indexes. The workspace was already open, with 5,000 generated notes, a blank page and 500 tasks. Timings exclude app launch and disk reads. The first result can appear while indexing continues. Completion includes removal of the search indicator. The table shows medians in milliseconds for the first matched run per version.

| Query | First · RC 4 | First · RC 5 | Complete · RC 4 | Complete · RC 5 |
| --- | ---: | ---: | ---: | ---: |
| First note | 17.6 | 15.7 | 127.1 | 133.9 |
| Notes filter | 15.1 | 15.8 | 121.3 | 134.8 |
| Last note | 132.0 | 142.1 | 132.0 | 142.1 |
| No match | 124.9 | 146.6 | 124.9 | 146.6 |
| All 24 trials | 77.8 | 77.4 | 126.5 | 135.5 |

Across 96 trials per version, median time to the first result or empty state fell from 78.9 to 70.7 ms. Its p95 rose from 148.8 to 156.5 ms. Median completion rose from 131.0 to 133.0 ms and p95 rose from 157.1 to 172.3 ms. The first query of each RC 5 run completed in 176.4, 172.3, 187.1 and 155.7 ms. In the separate 40-query warm run, p95 was 34.7 ms versus 34.8 ms. Investigate late and missing matches before promotion.

## Upgrade and remaining checks

On an Android 15 emulator, the signed production APK updated RC 4 in place. An existing note and a new edit survived a forced stop and cold restart. The Home timer started, paused and reset. The personal phone used only the isolated test app. Remaining checks include a slower second phone, Battery Saver, real photo loads, TalkBack, keyboard input and cross-device restore.
