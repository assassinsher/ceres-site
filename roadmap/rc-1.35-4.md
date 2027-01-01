# Ceres 1.35 RC 4 · Cold search and 120 Hz scrolling

[Download and checksums](https://github.com/assassinsher/ceres-site/releases/tag/v1.35.0-rc.4) · [Roadmap](https://assassinsher.github.io/ceres-site/roadmap/)

## Cold search

Each build ran six rounds of four queries in rotating order, each with a new search cache, worker and index. The app process and workspace stayed open. Each workspace had 5,000 generated pages, a blank note and 500 tasks. Times below are medians in milliseconds from submitting the query to the Flutter frame containing the expected result. The last two columns also require that the “Searching…” label has disappeared.

| Query | First · RC 3 | First · RC 4 | Complete · RC 3 | Complete · RC 4 |
| --- | ---: | ---: | ---: | ---: |
| First note | 12.9 | 17.6 | 135.7 | 127.1 |
| Notes filter | 131.4 | 15.1 | 131.4 | 121.3 |
| Last note | 138.9 | 132.0 | 138.9 | 132.0 |
| No match | 128.5 | 124.9 | 128.5 | 124.9 |
| All 24 trials | 128.4 | 77.8 | 132.8 | 126.5 |

RC 4 also completed three additional 24-query runs after process restarts. One incomplete log (23 results) was excluded and rerun. Across 96 RC 4 searches the median time to first match or empty state was 78.9 ms, with p95 of 148.8 ms. Median completion was 131.0 ms and p95 was 157.1 ms. The first query in each process took 203.2, 174.4, 214.8 and 155.7 ms to complete. These measurements exclude Android launch and reading the workspace from disk.

The earliest unfiltered match was slower in this comparison. Notes now shows the same ordered preview as All. Complex filters, files and later matches still wait for the full search. In a separate series, p95 for the next 40 searches changed from 35.3 to 34.8 ms.

## Scrolling at 120 Hz

One Android 16 ARM64 phone reported Battery Saver off and a 120 Hz cap in all nine checks per main run. Android reported a 120 Hz refresh period in 127 of 142 RC 3 samples and 124 of 130 RC 4 samples. The remaining samples were at 60 Hz.

Each manuscript exceeded 100,000 words, with a formatted table. The illustrated manuscript also included headings and 20 generated 1800 × 1500 images. Each ran ten forward and return scrolls followed by simulated typing, undo, save and close. Distances were 6,000 and 15,500 logical pixels respectively. Compare the same document across versions.

| Scroll | Frames | Total ≤8.33 ms | Both stages individually ≤8.33 ms | Total ≤16.67 ms | Build p95 ms | Raster p95 ms | Total p95 ms |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Prose · RC 3 | 2179 | 64.20% | 99.36% | 99.91% | 3.80 | 4.93 | 10.32 |
| Prose · RC 4 | 2178 | 63.09% | 99.72% | 100.00% | 3.67 | 4.98 | 10.36 |
| Illustrated · RC 3 | 2178 | 73.19% | 99.45% | 99.77% | 4.54 | 4.19 | 10.05 |
| Illustrated · RC 4 | 2178 | 76.54% | 99.54% | 99.77% | 4.28 | 4.25 | 9.89 |

Every scroll frame ID had a Flutter timing record. Total spans begin at vsync and end at raster completion. UI and raster work can overlap on consecutive frames. The total column measures latency. It does not count missed refreshes.

Android presentation timestamps give a second view. Deduplicate timestamps, exclude pending or empty records, split at gaps over 65 ms, then isolate the forward and return runs in the final 20 scroll-and-edit cycles. The interval counts matched the Flutter sample counts. Estimated presentation cadence was 119.4 → 119.3 fps for prose and 119.4 → 119.4 fps for illustrated notes. RC 4 p95 intervals were 8.42 and 8.43 ms. The longest intervals were 17.0 and 25.1 ms. These are scripted scrolls on one phone.

## Editing and release checks

| Metric | RC 3 | RC 4 |
| --- | ---: | ---: |
| Prose typing p95 | 12.7 ms | 12.5 ms |
| Illustrated typing p95 | 13.0 ms | 14.8 ms |
| First illustrated open | 79.0 ms | 90.9 ms |
| Peak sampled illustrated RSS | 455 MiB | 447 MiB |
| Illustrated image loader calls, first + repeats | 15 + 0 | 20 + 0 |

More photos loaded on the first pass. Photo opening and typing were slower in this run. No extra loader calls appeared across the next nine cycles. Each manuscript had ten saved revisions and passed the end-of-series disk comparison. Idle revisions stayed at zero. Timing for typing and search ends at Flutter frame submission. The physical comparison used isolated release-mode probes with temporary data. The public APK passed an RC 3 upgrade on an Android 15 emulator, including a saved edit after forced stop.

Keep 1.35 in testing. Next checks include real photographs, repeated runs on a slower phone, hardware keyboard and TalkBack, cross-device restore, and investigating slower photo opening and frames over 8.33 ms.
