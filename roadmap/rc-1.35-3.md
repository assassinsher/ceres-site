# Ceres 1.35 RC 3 · Physical Android comparison

One ARM64 phone running Android 16. Battery Saver off. Adaptive refresh, mainly 120 Hz during the recorded scrolls. No system settings were changed. Internal release-mode test builds used generated data in a temporary directory, separate from the normal Ceres installation. RC 3 had a subsequent code style cleanup for braces and the constructor shorthand. The public APK was tested separately on the emulator.

[Download and checksums](https://github.com/assassinsher/ceres-site/releases/tag/v1.35.0-rc.3) · [Roadmap](https://assassinsher.github.io/ceres-site/roadmap/)

Android reported Battery Saver off and a 120 Hz cap in all nine checks per run. The Ceres surface reported a 120 Hz period in 124 of 130 samples for RC 2 and 117 of 122 for RC 3. The remaining samples were at 60 Hz. These are display refresh samples, not delivered frame rates.

## Search and editing

5,000 generated notes, a blank note, 500 tasks and multiple workspaces. One first query and 40 subsequent queries, some of which may overlap startup. Both manuscripts contained over 100,000 words, a formatted table and ten open, scroll, edit, Undo and close cycles. The illustrated variant also had headings and 20 synthetic 1800 × 1500 images. Both builds passed the edit, Undo and end-of-series disk comparisons. The p95 value is the 95th percentile.

| Metric | RC 2 · 76 | RC 3 · 77 |
| --- | ---: | ---: |
| First matching note | 295.2 ms | 18.2 ms |
| Next 40 searches p95 | 38.6 ms | 30.9 ms |
| Prose · First open | 111.2 ms | 107.2 ms |
| Prose · Warm open p95 | 127 ms | 116.9 ms |
| Prose · Typing p95 | 18.6 ms | 13.3 ms |
| Prose · Frames within 16.7 ms | 99.5% | 99.1% |
| Prose · Sampled process peak | 343 MiB | 338 MiB |
| Prose · Idle process RSS, first → last | 317 → 310 MiB | 316 → 304 MiB |
| Prose · Image loader calls, first + repeats | 0 + 0 | 0 + 0 |
| Prose · Library revisions across ten cycles | 10 | 10 |
| Illustrated · First open | 102.6 ms | 82.8 ms |
| Illustrated · Warm open p95 | 123.5 ms | 118.8 ms |
| Illustrated · Typing p95 | 15.5 ms | 13.4 ms |
| Illustrated · Frames within 16.7 ms | 99.4% | 99.2% |
| Illustrated · Sampled process peak | 432 MiB | 422 MiB |
| Illustrated · Idle process RSS, first → last | 354 → 341 MiB | 351 → 353 MiB |
| Illustrated · Image loader calls, first + repeats | 15 + 0 | 15 + 0 |
| Illustrated · Library revisions across ten cycles | 10 | 10 |

The first query matched a note near the beginning of the workspace. RC 3 can show up to six exact matches while the index starts. This bounded preview searches in order through at most 64 notes and 32,768 title and body characters, stopping before tables in Records or file attachments. Filters and later matches wait for the index. Search preparation took 121.5 ms in RC 3, measured from opening the cache. RC 2 had no separate measurement for that stage.

Timing ends at Flutter frame submission for typing, search and page opening. Physical input to display and thumbnail readiness were not measured. The scroll figures use Flutter total span from batched timing callbacks around the scrolls. These samples can include neighboring frames. A 16.7 ms budget corresponds to 60 Hz, not the stricter 8.3 ms at 120 Hz. The illustrated case retained the prose document and used a different scroll distance. Compare each row across builds. Loader calls and revisions are proxies for image decodes and disk writes. The idle check with a timer deadline and a blank view recorded zero revisions on both builds.

The illustrated typing p95 improved by 2.1 ms. The illustrated case used 10 MiB less peak process memory, though its last idle sample was 2 MiB above its first. Scroll shares within 16.7 ms were down by 0.4 and 0.2 percentage points for prose and illustrated notes respectively. Repeat before drawing conclusions about small differences.

## Remaining checks

Repeat on a second, slower phone. Repeat under controlled 60 Hz and Battery Saver conditions, with matched text and scroll paths, real photos and cross-device restore in isolated workspaces. These numbers come from one run per build and do not certify stable release readiness.
