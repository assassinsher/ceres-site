const releases = {
 "Upcoming": [
  {
   "v": "1.35.0",
   "icon": "shield",
   "title": "Verify Android for the stable release",
   "desc": "Test spoken TalkBack feedback on a phone, repeat typing and search on a slower device, and verify the system file picker before release.",
   "body": [
    "Search. Compare cold indexing over repeated starts on both phones. First matches showed up sooner in build 79, but p95 completion rose from 157 to 172 ms. Check distant hits and empty results first. Keep p95 warm search below 150 ms.",
    "Photos and typing. Repeat with original camera photos, a slower ARM64 phone and Battery Saver enabled. Check that images retain the reading position as they appear. Measure real keyboard input, scroll stalls and memory after ten cycles. Compare to build 69.",
    "Performance targets. Keep 95% of frames within 16.7 ms at 60 Hz and p95 key-to-visible-text within 50 ms. At 120 Hz report presentation gaps and end-to-end frame time separately. Use 100,000 words, 20 photos, a formatted table and a running timer.",
    "Accessibility. Walk every tab, menu, popup, file picker and editor with TalkBack and a hardware keyboard. Check return focus, selected states, Android text at 200% with the app capped at 150%, landscape, reduced motion, dark mode and high contrast.",
    "Reliability. Check the signed update from build 82, older workspaces and cross-device restore with disposable data. Test delayed reminders, widgets, forced stops, date changes, low storage and offline transfers.",
    "Integrity. Test interrupted saves, low storage, same-name workspaces, deleted sources, stale results, screen rotation and restoration on a second device. A faster build that loses work fails.",
    "Release. Keep code signing and Android identity unchanged. Publish the APK, checksum, third-party notices and verified limitations. Keep remaining ideas in the backlog until the core workflows pass."
   ],
   "ready": "No unresolved data loss, unrecoverable save failures, blocked core interactions or repeatable crashes. Publish the two phone reports, measured budgets and any exceptions. A version number alone does not determine stability."
  },
  {
   "v": "1.35.x",
   "icon": "search",
   "title": "Keep your place in long notes",
   "desc": "Open a photo-heavy chapter without losing your line, then find a passage even just after reopening Ceres.",
   "body": [
    "Save image dimensions locally so the editor reserves the right amount of space before a photo loads.",
    "Reuse the search index for unchanged notes. Refresh only edited pages and remove deleted results immediately.",
    "Offer a temporary “Jump back” action after following a search result or backlink. Return to the original paragraph and cursor."
   ],
   "ready": "Measure 100,000 words and 20 photos on both phones. Keep the visible paragraph in place and return warm results in under 150 ms for 95% of searches.",
   "proposed": true
  },
  {
   "v": "1.36",
   "icon": "shield",
   "title": "Choose what stays private",
   "desc": "Hide note and journal previews when switching apps or sharing a phone.",
   "body": [
    "Offer a device credential or biometric lock with a clear fallback and a choice of lock delay.",
    "Let widgets show counts alone. Hide the workspace preview in Android Recents when privacy mode is on.",
    "Keep lock settings independent of backup encryption. Explain what is visible outside the app."
   ],
   "ready": "Verify that widgets, search shortcuts and the app switcher respect the setting after a restart.",
   "proposed": true
  },
  {
   "v": "1.37",
   "icon": "edit",
   "title": "Recover a paragraph and repair links",
   "desc": "Bring back one section of a note without losing the rest of today’s edits.",
   "body": [
    "Keep a limited local history with a visible storage budget. Compare two versions and restore a selected passage as a new revision.",
    "In Links and backlinks, list missing destinations. Preview a replacement and reconnect the link only after confirmation."
   ],
   "ready": "Preserve later edits and images. Make a repair reversible and never guess between pages with the same title.",
   "proposed": true
  },
  {
   "v": "1.38",
   "icon": "calendar",
   "title": "Capture an idea from Android",
   "desc": "Save a thought or update a habit without opening another Home panel.",
   "body": [
    "Offer a Quick Settings tile, launcher shortcuts and an optional habit widget.",
    "Add a Share to Ceres preview for selected text. Choose a workspace and append to an existing note or make a task."
   ],
   "ready": "Cancel without saving. Preserve the destination across rotation and prevent duplicate entries after retrying.",
   "proposed": true
  },
  {
   "v": "1.39",
   "icon": "archive",
   "title": "Check a backup before restoring",
   "desc": "See which notes, photos and attachments a backup contains before changing any workspace.",
   "body": [
    "Run an offline integrity check and flag missing files. Show counts and estimated storage needs.",
    "Offer a restore into a separate workspace for comparison. Evaluate encrypted exports and scheduled copies after testing manual restore and permissions."
   ],
   "ready": "A damaged archive leaves the active workspace untouched. Test a complete round trip on another device.",
   "proposed": true
  },
  {
   "v": "1.40",
   "icon": "grid",
   "title": "Evaluate Windows support",
   "desc": "Revisit desktop work after Android is dependable.",
   "body": [
    "Prototype keyboard navigation, a resizable folder tree and side-by-side reading using shared Flutter components.",
    "Test moving a workspace between Android and Windows without a cloud account."
   ],
   "ready": "Verify that links, photos, timestamps and formatting survive transfer before committing to a desktop release.",
   "proposed": true
  },
  {
   "v": "Scope",
   "icon": "grid",
   "title": "Keep the four tabs simple",
   "desc": "Keep useful specialist tools available without adding more panels to Home.",
   "body": [
    "Keep secondary. Keep Records editable, CSV import and export, Markdown source, commands and advanced formatting under their existing menus. Keep mood, energy, timestamps and statistics optional. Reduce repeated creation actions and lengthy empty states.",
    "Defer. Task dependencies, Gantt charts, separate boards, extra priority levels, database builders, AI summaries, accounts, competitive streaks, social features and extra tabs. Protect empty workspaces, offline operation and free, open-source dependencies."
   ]
  }
 ],
 "Finished": [
  {
   "v": "1.35.0 RC 5",
   "icon": "check",
   "title": "Save moments, mark passages and plan tomorrow",
   "desc": "Build 82 keeps five recent notes, adds passage bookmarks and lets you choose Small, Default or Larger text.",
   "body": [
    "Interface size. Choose Small, Default or Larger in Settings. These apply 90%, 100% or 110% to Android text sizing, with a 150% ceiling. Editor text has the same three choices. Controls retain their touch targets.",
    "Notes. Pages, Recent and Favorites have independent counts and collapse controls. Recent keeps five distinct visits. Favorites starts closed. The formatting row settles on complete tools beside fixed Undo and Redo. In long notes, bookmark a selection and return to it from Outline.",
    "Journal. Save moment stays above the keyboard. Closing a draft asks before discarding it. A compact date replaces the week while writing in tight spaces. Find On this day in Settings and Week in words under Review for completed tasks, Focus time and habit progress.",
    "Home and Tasks. Plan tomorrow after finishing the day’s due tasks. Choose unfinished tasks or add one for tomorrow. Undo a move above the action row. Create the first habit from Home. Change task status in one place.",
    "Focus and search. Start and pause without shifting the dial or play button. Reduced motion skips the transition. Search keeps the content type beside results, with dates and attachments in Filters. Short windows keep the type selector in Filters when tabs cannot fit."
   ],
   "build": "Ceres 1.35.0 RC 5 (Build 82)",
   "tag": "v1.35.0-rc.5-build82",
   "ready": "294 distinct scripted checks passed across the Android 16 phone runs, including reruns after correcting test display sizes and asset loading. The signed APK upgraded build 79 on an Android 15 emulator and kept a note after restart. With TalkBack enabled there, keyboard navigation reached each task action and returned focus after closing Note info. Spoken feedback and physical TalkBack still need verification.",
   "code": 82
  },
  {
   "v": "1.35.0 RC 5",
   "icon": "check",
   "title": "Load photos as you scroll and see Focus progress",
   "desc": "Build 79 keeps note actions within reach, puts size next to word count and adds a quiet progress line to the Home timer.",
   "body": [
    "Motion. Tab icons respond locally. The calendar opens and closes with shorter transitions. Play and pause change in place. Reduced motion skips these transitions.",
    "Notes. Long pages without tables or folds skip an extra indexing pass. Photos reserve space until the first frame arrives. In a scripted run on one phone the first illustrated open took 80.5 ms, down from 90.9 ms. Peak sampled memory fell from 447 to 383 MiB.",
    "Phone checks. Scripted scrolling averaged 119.6 fps for prose and 119.2 fps with illustrations. Illustrated typing p95 improved from 14.8 to 13.6 ms. Slow cold search results took longer over 96 trials. See the phone report in the release for the limits of these tests."
   ],
   "build": "Ceres 1.35.0 RC 5 (Build 79)",
   "tag": "v1.35.0-rc.5",
   "ready": "851 automated tests and 172 UI checks passed. The signed RC 4 upgrade and saved edit survived a cold restart on Android 15. Physical checks used an isolated Android 16 test app.",
   "code": 79
  },
  {
    "v": "1.35 RC 4",
    "icon": "check",
    "title": "Search inside Notes sooner and check 120 Hz scrolling",
    "desc": "Notes can show matches before indexing finishes. Long pages do less work when headings and standalone photos scroll into view.",
    "body": [
      "Search. In the matched 24-query runs, a first match in the Notes filter took 15.1 ms instead of 131.4 ms at the median. An early match in All took 17.6 ms instead of 12.9 ms. Distant matches still wait for indexing.",
      "Scrolling. On one Android 16 phone with Battery Saver off, scripted scrolling averaged about 119 fps. Both rendering stages individually finished within 8.33 ms on over 99% of frames. Total latency met that stricter budget on 63% of prose frames and 77% of illustrated frames.",
      "Validation. RC 4 completed 96 cold-index searches over four process starts. Illustrated typing p95 rose from 13.0 to 14.8 ms. The first illustrated open took 90.9 ms versus 79.0 ms. Repeat these checks with real photos."
    ],
    "build": "1.35.0 RC 4 · Build 78",
    "tag": "v1.35.0-rc.4",
    "ready": "849 automated tests and 172 UI checks passed. An RC 3 upgrade preserved a note through a cold restart. A second phone, cross-device restore and physical input latency remain open."
  },
  {
    "v": "1.35 RC 3",
    "icon": "check",
    "title": "Show early matches and lighten long edits",
    "desc": "Search can show matching pages while the full index opens. Typing in a passage reuses the text on either side of the cursor.",
    "body": [
      "Notes. Edits in a passage no longer rebuild the whole manuscript on every keystroke. Saving, search and export see the latest text. The autosave deadline stays the same.",
      "Search. In large workspaces the first few matching notes can appear while the rest load. Filters, files and matches later in the workspace still depend on the complete index.",
      "On one Android 16 phone with Battery Saver off and adaptive refresh up to 120 Hz, the first matching note appeared in 18.2 ms, down from 295.2 ms. Index preparation took 121.5 ms. Illustrated typing p95 fell from 15.5 to 13.4 ms and plain typing from 18.6 to 13.3 ms. These timings end at Flutter frame submission."
    ],
    "build": "1.35.0 RC 3 · Build 77",
    "tag": "v1.35.0-rc.3",
    "ready": "847 automated tests and 172 UI checks passed. The signed RC 2 upgrade preserved an existing note on Android 15. Repeat cold runs, a slower device and physical input-to-display timing remain open."
  },
  {
    "v": "1.35 RC 2",
    "icon": "check",
    "title": "Keep long notes responsive while typing",
    "desc": "Editing a passage skips nearby tables and photos. Scrolling past a section no longer saves every temporary stop.",
    "body": [
      "Notes. Tap a paragraph to work in a smaller passage. Tap a table to edit cells, or choose Write in chapter for more context. Full page takes you back to the manuscript.",
      "Saving. Only the reading position waits for scrolling to settle. Text edits retain the same autosave deadline, and leaving the app still flushes changes.",
      "One Android 16 ARM64 phone with Xiaomi Battery Saver enabled and a 120 Hz cap. Plain-text p95 fell from 36 to 17 ms. Across ten illustrated edits, saved revisions fell from 20 to 10 and sampled peak memory fell from 471 to 425 MiB. Photo-heavy typing rose from 18.2 to 20.5 ms."
    ],
    "build": "1.35.0 RC 2 · Build 76",
    "tag": "v1.35.0-rc.2",
    "ready": "845 automated tests and 172 UI checks passed. The device comparison used generated content. Results measure Flutter frame submission. Physical display latency, a slower second device and cross-device restore remain open."
  },
  {
    "v": "1.35 RC 1",
    "icon": "check",
    "title": "Edit tables in long notes without opening the whole page",
    "desc": "Build 75 keeps table editing local, preserves formatted cells and scales down large previews. Available for testing.",
    "body": [
      "Notes. Tap a table cell to edit the table in place. Use Undo to revert the change or Full page to return to the manuscript. Bold, italic, underline and strikethrough remain visible.",
      "Performance. Plain paragraphs skip extra formatting work. The editor reuses unchanged tables, limits preview dimensions and budgets less memory for pages with many images.",
      "Testing. The signed update from build 69 preserved a note through rotation, backgrounding and a cold restart on Android 15. Tests also cover low-storage retry, switching between same-name workspaces and idle timer writes."
    ],
    "build": "1.35.0 RC 1 · Build 75",
    "tag": "v1.35.0-rc.1",
    "ready": "843 automated tests and 172 UI checks passed. Emulator scrolling fell short and typing results were mixed. Physical phone tests remain open. This candidate is for testing."
  },
  {
    "v": "1.34",
    "icon": "check",
    "title": "Fit Focus and Habits to real routines",
    "desc": "Save a timer you use often, log a measured habit in one tap and review your week privately.",
    "body": [
      "Habits. In Daily target, set Quick add to 250 ml, 10 pages or 15 minutes. Leave it blank for the original 5 minutes or 1 unit. Edit total and Undo remain available.",
      "Focus. Choose Quick start, Standard or Deep work under the idle clock. Create up to 12 named durations per workspace. Reset a paused round before changing the preset.",
      "Shared sessions. Enable Link to Focus on a minutes habit. Select a task and use Link habit. One finished round adds minutes to the eligible habit on the finish date and records a single session.",
      "Weekly review. Expand Week in words in Journal tools for completed sessions, habit totals and open tasks due that week. The recap stays local and leaves the journal entry untouched."
    ],
    "build": "1.34.0 beta 1 · Build 74",
    "tag": "v1.34.0-beta.1",
    "ready": "839 automated tests and 170 UI checks passed. Upgrading from 1.33 on the Android 15 emulator preserved a paused timer and an existing note. The Android timer notification arrived about 45 seconds late with Battery Saver enabled and inexact alarms. No task or habit name appeared. Physical device and photo-heavy checks remain for 1.35 RC."
  },
  {
    "v": "1.33",
    "icon": "edit",
    "title": "Return to the exact passage",
    "desc": "Follow a task back to the words you selected in a note or journal entry.",
    "body": [
      "Linked tasks. Select text and choose Create task. Change the title freely. In full task details, open the linked source to highlight the passage. If the words have changed, choose from likely matches when available. Back returns to the task.",
      "Outline. See your current line and tap the bookmark icon to name a position. Use a bookmark to return after adding paragraphs. Last edit stays separate.",
      "Templates. In Journal tools, save selected writing or the whole entry as a template. Preview before appending. In Notes, open Insert and choose Templates. Each workspace keeps its own collection.",
      "Editor. Open Note actions, View, Note settings and Customize toolbar. Select up to six tools in order. Reset returns to the default. Undo and Redo stay fixed.",
      "Design. Buttons, fields, menus and small labels now follow the same shape and type rules in light and dark mode."
    ],
    "build": "1.33.0 beta 1 · Build 73",
    "tag": "v1.33.0-beta.1",
    "ready": "829 automated tests and 168 UI checks passed. On the Android 15 emulator, an upgrade from 1.32 retained a note and task. A named bookmark survived a cold restart. Physical phone and image performance checks remain pending."
  },
  {
    "v": "1.32",
    "icon": "calendar",
    "title": "Make Today easier to scan",
    "desc": "Pick up your last page, scan three tasks and decide which deadlines to move.",
    "body": [
      "Home. Continue opens your last nonblank page. Expand Recent notes to see up to four more. The three-task preview balances overdue, due today and starred tasks. Pick a date in the seven-day strip to see that day on its own.",
      "Tasks. The vertical board keeps its group order. Empty status groups have a short heading with an add button. Drag a card to see drop targets or use Move. The filter now says Starred.",
      "Weekly review. Open Unfinished tasks for the displayed week. Select the tasks you want to reschedule, preview reminders and apply the new date. Undo restores the previous dates. Repeating tasks keep their schedule.",
      "Journal. Turn on On this day in Journal tools to revisit entries and moments from the same date in previous years. Each workspace starts with this option off."
    ],
    "build": "1.32.0 beta 1 · Build 72",
    "tag": "v1.32.0-beta.1",
    "ready": "821 automated tests and 166 UI checks passed. The Android 15 emulator retained notes and a dated task when updating from 1.31. A deadline changed in Weekly review stayed on the new date after restart. Physical phone and image performance testing remains pending."
  },
  {
    "v": "1.31",
    "icon": "search",
    "title": "Photos in tasks, search and quick capture",
    "desc": "Open the photo you just shared and find it later without remembering its title.",
    "body": [
      "Tasks. Tap Open after a photo capture to see it in full details. Attach from the camera or gallery. Photo options lets you replace, save a copy or remove. Choose one occurrence or include future repeats.",
      "Search. Has photo works across tasks, journal moments, note images and covers. See the owner and date, save the filter and mark it as a favorite. With attachments still includes all note files.",
      "Capture. The Home pencil counts pending drafts. Choose a draft or switch between New note, Task, Moment and Append above the keyboard."
    ],
    "build": "1.31.0 beta 1 · Build 71",
    "tag": "v1.31.0-beta.1",
    "ready": "816 Flutter tests and 166 screen checks passed. On Android 15, a shared photo draft survived an upgrade from build 70. Tests covered saved searches, repeat changes, duplicate independence, workspace isolation and restoring photos from a ZIP. Physical phone and image performance checks remain last."
  },
  {
    "v": "1.30.1",
    "icon": "archive",
    "title": "Larger backups and scheduled copies",
    "desc": "Save up to 128 MiB and choose whether Android makes daily or weekly copies.",
    "body": [
      "Back up. Review unfinished drafts and warnings at 80% of a limit. Ceres prepares the ZIP on disk, checks the saved bytes and keeps earlier copies. Use a private local folder that supports renaming.",
      "Restore. Check a ZIP before opening it in a separate workspace. Files are restored one at a time with progress and cancellation. Backups from 1.28 still open. Each attachment can be up to 25 MiB.",
      "Schedule. In Settings → Backups & files, expand Scheduled copies. It starts off for each workspace. Choose Daily or Weekly and a folder. Android controls timing. Check the last success or a problem here. Copies are unencrypted. Only you remove older ones."
    ],
    "build": "1.30.1 beta 1 · Build 70",
    "tag": "v1.30.1-beta.1",
    "ready": "808 Flutter tests and 166 screen checks passed. Android 15 emulator checks covered a 100 MiB round trip and daily and weekly copies. Tests also covered a 1.28 backup, interrupted writes, missing files and simulated full storage. Physical phone and image performance checks remain last before stable release."
  },
  {
    "v": "1.30",
    "icon": "calendar",
    "title": "Draft review and a quieter Home",
    "desc": "Choose a draft to finish before exporting, or jump straight to the largest files.",
    "body": [
      "Beta 3. Review unfinished captures and moment edits by type and date. Only saved work goes into the ZIP. With several captures waiting, choose one from Home and leave the rest for later.",
      "Backups. Jump to the largest files from the size preview. Watch attachment progress and cancel before choosing a destination. Ceres adds files one at a time and checks the ZIP without retaining every unpacked attachment.",
      "Home shows up to three task previews across overdue, due today and starred groups. Selecting another day changes the task list while habits stay on today. Recent notes and the larger Focus timer keep their own space.",
      "Journal removes routine save messages. Unsaved edits still show a warning. Clear a search without losing the selected date. Linked tasks now say Open journal entry.",
      "Task cards indicate photos. Tap the thumbnail in quick view to see the full photo. Notes avoids repeating pinned pages in Recent, and filtered searches can widen to the whole workspace.",
      "Quick capture stays on Home. Commands moved to Settings → Help. Valid backup previews show advice at 80% of the size or file count limits."
    ],
    "build": "1.30.0 beta 3 · Build 69",
    "tag": "v1.30.0-beta.3",
    "ready": "800 Flutter tests and 166 screen checks passed. An unfinished draft survived an in-place upgrade from build 68 on the Android 15 emulator. Physical phone and photo performance checks are scheduled last, before the stable release decision."
  },
  {
    "v": "1.29",
    "icon": "shield",
    "title": "Recover moments and check backups",
    "desc": "Restore deleted photos and text, keep shared captions and reopen large searches faster.",
    "body": [
      "Journal tools → Recently Deleted lets you restore a moment to its original day or delete it forever. Deleted moments and drafts stay on this device and are excluded from backup ZIPs.",
      "Backups & files compares a ZIP with your latest export and up to ten previous exports. Checking a different ZIP leaves the latest verification date unchanged.",
      "If a photo fails to attach, Quick capture keeps the caption. Search reuses unchanged entries. Typing avoids repeated reminder calculations, and Undo and Redo limit memory use.",
      "This release includes the fixes planned for 1.28 beta 3."
    ],
    "build": "1.29.0 beta 1 · Build 66",
    "tag": "v1.29.0-beta.1",
    "ready": "Upgraded offline from build 65 on an Android 15 emulator. 788 Flutter tests, 68 UI scenarios and six header checks passed. Physical phone and TalkBack checks remain open."
  },
  {
    "v": "1.28",
    "icon": "shield",
    "title": "Tables, task photos and larger text",
    "desc": "Write across several lines in a table cell. Share a photo straight to a task and see more of the board in landscape.",
    "body": [
      "Cells keep the surrounding emphasis and links when you edit. Use Previous and Next to move between cells. A line break stays inside the cell when exported to Markdown.",
      "Photo tasks no longer create an extra note. Open full details to see the image. Back up the workspace to keep task photos. Existing links to notes stay intact."
    ],
    "build": "1.28.0 beta 2 · Build 65",
    "tag": "v1.28.0-beta.2",
    "ready": "Tested on the Android 15 emulator. Physical phone checks are still open."
  },
  {
    "v": "1.27",
    "icon": "shield",
    "title": "Backups, transfers and storage",
    "desc": "See when you last exported a backup and when you last checked a ZIP.",
    "body": [
      "Open Backups & files to verify a ZIP without restoring it. Inspect attachments and the items that use them in Storage."
    ],
    "bundled": true,
    "build": "Included in 1.28.0 beta 2"
  },
  {
    "v": "1.26",
    "icon": "calendar",
    "title": "Focus and Android sharing",
    "desc": "Tap the clock to edit durations or share text and photos into Quick capture.",
    "body": [
      "Choose a note, a task, a moment or an existing page before saving. Resume a saved draft after closing Ceres."
    ],
    "bundled": true,
    "build": "Included in 1.28.0 beta 2"
  },
  {
    "v": "1.25",
    "icon": "calendar",
    "title": "Vertical tasks and flexible habits",
    "desc": "Select several tasks without checking them off. Track amounts in your own units.",
    "body": [
      "Use Status or Due date. Move, reschedule or complete selected tasks together. Set up habits from the Home layout controls."
    ],
    "bundled": true,
    "build": "Included in 1.28.0 beta 2"
  },
  {
    "v": "1.24",
    "icon": "calendar",
    "title": "Home and Journal",
    "desc": "Review recent notes and browse earlier moments by day.",
    "body": [
      "Open the agenda when the full week is too narrow. Journal keeps writing, browsing and review tools together."
    ],
    "bundled": true,
    "build": "Included in 1.28.0 beta 2"
  },
  {
    "v": "1.23",
    "icon": "edit",
    "title": "Your Notes layout",
    "desc": "Keep collapsible sections or choose tabs per workspace.",
    "body": [
      "Pin folders, sort pages and jump between chapters in Find. Long searches run in the background and stop when the query changes."
    ],
    "bundled": true,
    "build": "Included in 1.28.0 beta 2"
  },
  {
    "v": "1.22",
    "icon": "edit",
    "title": "Table editing and note actions",
    "desc": "Edit a grid without writing Markdown delimiters.",
    "body": [
      "Add rows and columns, change widths and preview templates. Undo and Redo stay within reach while the other tools scroll."
    ],
    "bundled": true,
    "build": "Included in 1.28.0 beta 2"
  },
  {
    "v": "1.21",
    "icon": "edit",
    "title": "Navigation and search",
    "desc": "Switch workspaces from any tab. Search within one section or across the workspace.",
    "body": [
      "Search respects the active section and keeps filters reachable at large text sizes. Settings separates workspace options from device preferences."
    ],
    "bundled": true,
    "build": "Included in 1.28.0 beta 2"
  },
  {
    "v": "1.20.3",
    "icon": "edit",
    "title": "Editing and capture fixes",
    "desc": "Find matches in folded text and review replacements before applying them.",
    "body": [
      "Long task titles scroll with the form. Quick capture keeps the writing field in reach above the keyboard."
    ],
    "bundled": true,
    "build": "Included in 1.28.0 beta 2"
  },
  {
   "v": "1.20.2",
   "icon": "edit",
   "title": "Long notes, photos and accessibility",
   "desc": "Edit a passage in a long note, keep more photos on a page and turn on High contrast in Settings → Appearance.",
   "body": [
    "Tap a paragraph to edit a smaller section of a large manuscript. Full page takes you back to the whole note. Open Outline to work on a chapter instead. Undo keeps the last 100 edits without storing a complete pair of text copies at each step.",
    "Ceres sizes image previews to fit the page and trims its cache when Android reports low memory. The originals stay intact. In Tasks, screen readers can distinguish opening a card from changing its checkbox. Settings keeps expanded headings in view at large text sizes."
   ],
   "build": "1.20.2 beta 1 · Build 55",
   "ready": "Checked on the Android 15 emulator. Physical phone testing is next."
  },
  {
   "v": "1.20",
   "title": "Flexible habits and Focus goals",
   "icon": "calendar",
   "desc": "Check in from Home, compare the week or open a habit’s month. Track partial amounts and optionally count Focus minutes.",
   "body": [
    "Open the daily sheet from Habits on Home. Count only scheduled habits in today’s total. Keep flexible goals under Any day this week. Show all habits together by week and a selected habit by month. Correct past dates and keep Skip, Undo, optional reminders, pause, resume, archive and restore."
   ],
   "build": "Included in 1.20.2 beta 1",
   "bundled": true
  },
  {
   "v": "1.19",
   "title": "Settings, workspaces and storage",
   "icon": "archive",
   "desc": "Find settings by name, switch between recent workspaces and see exactly what a deletion would remove.",
   "body": [
    "Open Settings from the workspace menu on any tab. Separate workspace preferences from device settings and show current values. Preview Light, Dark or System, change the first weekday inline and expand Focus durations, automatic breaks, sound and notifications independently."
   ],
   "build": "Included in 1.20.2 beta 1",
   "bundled": true
  },
  {
   "v": "1.18",
   "title": "Journal, photo moments and Weekly review",
   "icon": "calendar",
   "desc": "Keep writing and a timestamped timeline on the same day. Fold either independently and browse moments across dates.",
   "body": [
    "Put the entry chevron beside the date itself. Give Moments its own count and chevron. A separate Calendar button expands the week into a month in place. Filter by All, Journal or Moments. Select a day to return to the week and reveal the matching content."
   ],
   "build": "Included in 1.20.2 beta 1",
   "bundled": true
  },
  {
   "v": "1.17",
   "title": "Vertical tasks and task details",
   "icon": "check",
   "desc": "Expand a checklist on the board, edit a card in a sheet or take the next step into Focus.",
   "body": [
    "Stack In progress, To do and Done vertically. Start with Done folded. Add inline and tap progress to reveal steps. Keep filters separate from grouping. Use Status by default or group by Due date, including overdue and undated tasks."
   ],
   "build": "Included in 1.20.2 beta 1",
   "bundled": true
  },
  {
   "v": "1.16",
   "title": "Quick capture and append",
   "icon": "list",
   "desc": "Write once, then choose a new note, task, journal moment or an existing note without losing the draft.",
   "body": [
    "Open the same composer from the Home pencil, Android widget or Share. Default to New note, use the first line as its title and show the folder. Let the writer switch to Task and choose a status, or switch to Moment and confirm the date and time."
   ],
   "build": "Included in 1.20.2 beta 1",
   "bundled": true
  },
  {
   "v": "1.15",
   "title": "Search and saved views",
   "icon": "search",
   "desc": "Start with recent items, saved searches and tags. Narrow a search and return to the same highlighted passage.",
   "body": [
    "Search the current workspace from Home, or start in the current section. Show the last three opened items, saved searches and tags in collapsible groups. Offer All, Notes, Tasks and Journal. Show highlighted snippets and paths for duplicate titles."
   ],
   "build": "Included in 1.20.2 beta 1",
   "bundled": true
  },
  {
   "v": "1.14",
   "title": "Notes, pages and the writing canvas",
   "icon": "edit",
   "desc": "Start on a blank page. Organize a library, fold sections or work on a single chapter of a long manuscript.",
   "body": [
    "Use collapsible Favorites, Recent and Pages. Switch between the nested folder tree, recent notes and an open folder. Tap a folder name to enter it or its arrow to fold it. Drag a page into a folder or use Move. Create pages in the open folder and offer New folder in the menu."
   ],
   "build": "Included in 1.20.2 beta 1",
   "bundled": true
  },
  {
   "v": "1.13",
   "icon": "grid",
   "title": "Home, Focus and the four tabs",
   "desc": "Tap the date on Home to compare days. Open Focus without interrupting a running timer.",
   "body": [
    "Tasks and habits come first, followed by the timer, a Journal excerpt and up to five recent notes. Saved layouts, compact mode and hidden sections still apply. New workspaces have one action to get started.",
    "Pick a day in the week to see its tasks, habits and entry. Back to today returns to the current day. A check-in for yesterday stays on yesterday. Future habits are read-only.",
    "Start, pause or reset on Home. Tap the clock for the full dial, choose a task or habit and adjust breaks. Check the session history after a round. Habit check-ins stay manual.",
    "Search and the workspace menu are in the header of every tab. Open Settings from the workspace menu. Switch tabs without losing the Journal date, task draft, filter or place in a list."
   ],
   "ready": "535 Flutter tests, two native Kotlin checks and static analysis passed. The offline Android 15 emulator upgrade from 1.12 kept the test notes. The timer kept running across all four tabs. Physical phone testing follows 1.20.",
   "build": "1.13 beta 1 · Build 46"
  },
  {
   "v": "1.12",
   "icon": "edit",
   "title": "Editing and scrolling",
   "desc": "Switch list styles without stacking markers. Swipe through tools while Undo and Redo stay put.",
   "body": [
    "Tap in the note body to see one row of tools above the keyboard. Swipe to reach heading styles, quotes, code and clear formatting. Close the keyboard to hide the row. Hardware shortcuts and text selection still work.",
    "Change a checklist to bullets or numbers and back. Enter continues the list. Press Enter on an empty item to end it. Tapping a checkbox changes just that row.",
    "Long notes reuse unchanged paragraphs, images and checkboxes. Expanding a folder updates that branch. Dragging a task checks visible cards instead of scanning collapsed groups.",
    "On the development machine, the 95th percentile for editing and rebuilding styled text fell from 4.43 ms to 1.94 ms in a 10,000-word note with 20 image placeholders. This excludes keyboard and screen latency."
   ],
   "ready": "512 Flutter tests, two native Kotlin checks and static analysis passed. Clean installation and offline upgrades from 1.5 and 1.11 passed on Android 15 emulators. A two-note backup with 20 media files passed verification and restored into a separate workspace. Physical phone testing is planned after 1.20.",
   "build": "1.12 beta 1 · Build 45"
  },
  {
   "v": "1.11",
   "icon": "archive",
   "title": "Backup & storage",
   "desc": "See the backup size, find large files and open their notes before saving.",
   "body": [
    "Open Settings → Local files → Back up workspace to see the estimated size before compression. The total includes workspace data, checksums, covers and attachments, including files in Recently Deleted. Shared files count once.",
    "Tap a large file to open its note. If several notes use it, choose one from the list. Ceres flags broken image links, missing files and items over the limit. You decide what to remove.",
    "The limits are 50 MiB total, 10 MiB of workspace data, 25 MiB per attachment and 5,000 entries including two internal records. Cancelling or failing to save leaves your files and previous backup date intact."
   ],
   "ready": "484 Flutter tests, two Kotlin checks and static analysis passed. After an offline upgrade from 1.10 on the Android 15 emulator, the preview showed 21 files. Opening a file led to its note. The saved ZIP passed integrity checks for the workspace and all 21 files. Physical phone testing remains open.",
   "build": "1.11 beta 1 · Build 44"
  },
  {
   "v": "1.10",
   "icon": "calendar",
   "title": "Journal & habits",
   "desc": "Choose Monday or Sunday for Journal, habit history and Weekly review in each workspace.",
   "body": [
    "Open Settings → Week starts on and choose Monday or Sunday for this workspace. Monday stays the default. Journal, habit history and Weekly review use the same first day.",
    "A Sunday-first week that includes Thursday, January 1, 2026 runs from December 28 to January 3. Changing the setting regroups the week without moving journal entries, changing habit schedules or rescheduling reminders.",
    "Habit history now stops at today when you advance to the current week. Switching to Month keeps you in the current month, even when the week crosses into the next one."
   ],
   "ready": "473 Flutter tests, two Kotlin checks and static analysis passed. An offline Android 15 emulator upgrade from 1.9 kept a journal entry on the same day. After a cold restart, Journal and Weekly review both started on Sunday. Physical phone testing remains open.",
   "build": "1.10 beta 1 · Build 43"
  },
  {
   "v": "1.9",
   "icon": "check",
   "title": "Tasks & Focus",
   "desc": "Move one occurrence, preview its reminder and find starred tasks faster in Focus.",
   "body": [
    "Open a task and tap its date. Choose Today, Tomorrow or Pick a date. If the task has a reminder, check the new time before you apply the change. Undo restores the previous date and reminder while the card is open.",
    "Moving a repeating card changes only that occurrence. Future cards keep their original weekday or day of the month. If you move a card past another scheduled date, Ceres skips the dates the move covers. Clearing the date silences this occurrence while keeping reminders for future ones.",
    "In Focus, tap Choose a task or the current task name. Starred open tasks appear first. Choosing one keeps the timer running or paused and leaves the board order alone."
   ],
   "ready": "464 Flutter tests, two Kotlin checks and static analysis passed. An offline Android 15 emulator upgrade from 1.8 kept a weekly task. Undo, a cold restart and selecting a starred task in Focus passed. Physical phone and reminder delivery checks remain open.",
   "build": "1.9 beta 1 · Build 42"
  },
  {
   "v": "1.8",
   "icon": "search",
   "title": "Filtered search",
   "desc": "Find notes in a folder or limit results to tasks or journal entries. Save the filters with the search.",
   "body": [
    "Open Search on Home or Notes, then tap the filter icon. Choose Notes, Tasks or Journal. For notes, select a folder and turn on Include subfolders to search its entire tree.",
    "Tap the bookmark to save the query and filters together. You can keep separate searches for the same words in different folders. If a saved folder is deleted, Ceres asks you to choose another folder before searching.",
    "Open a matching passage and go back to the filtered list at the same scroll position. Ceres now waits until a saved search comes into view to look up its folder path."
   ],
   "ready": "454 Flutter tests, two native Kotlin test programs and static analysis passed. The Android 15 emulator kept a saved search through an offline upgrade from 1.7. Physical phone testing remains open.",
   "build": "1.8 beta 1 · Build 41"
  },
  {
   "v": "1.7",
   "icon": "edit",
   "title": "Editing & accessibility",
   "desc": "More room to write in landscape, fewer toolbar updates and keyboard shortcuts for editing.",
   "body": [
    "In landscape, the toolbar makes room for the caret above the keyboard. Note actions and suggestions move into the same row when space is tight. You can swipe across the row on narrow screens.",
    "Use Ctrl+B, Ctrl+I and Ctrl+U for bold, italic and underline. Type / or [[ and use the arrow keys to choose a visible suggestion. Press Enter to insert or Escape to close. Editor sheets respect reduced motion and inline images use their description or filename.",
    "In a 10,000-word test note with 20 images, the formatting buttons rebuilt on 12 of 12 ordinary edits before the change and on none afterward. The images were reused in both runs. Test timings vary by host and do not measure Android display latency.",
    "Still to check on a physical 60 Hz ARM64 phone: 95% of keystrokes visible within 50 ms, repeat search within 150 ms, scrolling under load and a full spoken TalkBack review."
   ],
   "ready": "447 Flutter tests, two native Kotlin test programs and static analysis passed. Android 15 emulator checks covered the 1.6.1 upgrade and visible TalkBack focus across the four tabs. A long note stayed searchable after an offline restart.",
   "build": "1.7 beta 1 · Build 40"
  },
  {
   "v": "1.6.1",
   "icon": "shield",
   "title": "Reminders and Quick capture",
   "desc": "Rescheduled reminders respect their new time. Quick capture follows your latest tap.",
   "body": [
    "When Android delays an alert, moving the reminder to a later time now cancels the old alert. Completing a task or clearing its reminder also stops a delayed alert from appearing after Ceres saves the change.",
    "If you tap a reminder and a widget while Quick capture is open, finish your draft first. Ceres then opens the last destination you chose.",
    "Upgrades from 1.5 and 1.6 kept saved notes and pinned Quick capture on Android 15 emulators. Today and Focus hid details when switching to a private workspace. A 12 MiB attachment test verified the restored files and kept widget details off.",
    "Still to check on physical phones: ARM64 upgrades, a second launcher, lock screen and battery saver behavior, and a large backup transferred to another phone."
   ],
   "ready": "441 Flutter tests, both Kotlin test programs and static analysis passed.",
   "build": "1.6.1 beta 1 · Build 39"
  },
  {
   "v": "1.6",
   "icon": "grid",
   "title": "Android home screen widgets",
   "desc": "Quick capture, Today and Focus widgets. Widget details are private by default.",
   "body": [
    "Add a widget. Touch and hold a blank spot on the Android home screen, then choose Widgets → Ceres. Quick capture opens a draft in the selected workspace. Today opens Home. Focus opens the timer directly, even from nested Settings. If an editor or dialog needs attention, Ceres waits until you finish.",
    "Choose what to show. Settings → Widgets starts with details off for each workspace. Enable details to see counts of unfinished tasks due today or earlier and scheduled habits still to do. Focus shows the duration or the session end and elapsed time. Anyone looking at the home screen can see enabled details. Note contents, task titles and habit names stay off the widgets.",
    "Performance. The app skips unchanged widget updates and avoids refreshing the launcher on ordinary keystrokes. Android draws elapsed time without waking Flutter every second. Sleep and battery restrictions can delay a deadline or midnight refresh.",
    "Verified on Android 15 emulator. Upgraded from 1.5 offline with a pinned Quick capture widget and kept the existing notes. Tested saving a capture, opening Today and Focus, changing widget privacy and returning from the lock screen. Retested the nested Settings fix and stored notes on the final signed APK. Static analysis found no issues. All 437 Flutter tests passed.",
    "Still to verify. Try a physical ARM64 phone with a secure lock, a second launcher, TalkBack, larger text and battery saver. Check refresh timing after midnight and a time zone change. Measure typing, memory and scrolling before making device performance claims."
   ],
   "ready": "437 Flutter tests passed. Android 15 emulator upgrade from 1.5 passed.",
   "build": "1.6 beta 1 · Build 38"
  },
  {
   "v": "1.5",
   "icon": "archive",
   "title": "Workspace backups",
   "desc": "Per-workspace backup dates, file checks, restore as a copy and optional reminders.",
   "body": [
    "Settings → Local files shows the workspace name and last successful backup date and time. The date changes after Android saves the ZIP. Cancelling, failed writes, document exports and checks leave it unchanged. If saving the date fails after the ZIP is written, Ceres reports that separately.",
    "Check backup validates the workspace and media against the ZIP’s checksums without installing files. This catches corruption. It cannot establish who made the file. Restore backup previews counts and opens a separate copy with timers paused and alerts off. The copy starts with no local backup date or reminder.",
    "Backup reminder is off by default. Choose 7, 14 or 30 days to see a reminder on Today. The reminder appears immediately if the workspace has never been backed up. Saving stays manual.",
    "Android 15 emulator, airplane mode. Build 37 opened empty beside 1.4. The old ZIP was rejected and both earlier notes stayed in 1.4. Cancelling the system picker left the date blank. A saved note and the successful backup date survived a force-stop. Checking the ZIP found one note. Restoring opened a new workspace with that note, and enabling the weekly reminder showed Backup due. Reinstalling 1.5 kept the restored workspace, note and reminder. Static analysis was clean and all 433 Flutter tests passed.",
    "Next check on ARM64 phones. Try a large backup with images under storage pressure. Compare peak memory and time to check versus restore. Verification now skips local file collision checks and keeps attachment bytes off the UI thread. Today also stops looking for more task previews once each group has enough rows."
   ],
   "ready": "433 Flutter tests passed. Backup, restore and restart passed on the emulator.",
   "build": "1.5 beta 1 · Build 37"
  }
 ]
};
