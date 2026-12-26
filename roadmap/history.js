releases.Legacy = [
  {
   "v": "1.4",
   "icon": "edit",
   "title": "Find your place in Notes",
   "desc": "Searchable Outline, Last edit and linked note shortcuts",
   "body": [
    "Open Outline by tapping Notes or the folder path at the top of a note. Note actions → Outline still works. A filter appears for six or more headings. It ignores capitalization, respects heading levels and keeps duplicate titles as separate destinations. Tapping a heading opens that section without opening the keyboard.",
    "Last edit appears after a body change in 1.4. Choose it to return to the changed paragraph after reading elsewhere. Back to top resets the reading position and keeps the edit marker. Each note stores both locations locally and in full backups. Ordinary note exports omit them. If a paragraph repeats or disappears, recovery can be approximate.",
    "Linked notes. In formatted editing, put the caret inside a link and tap Open linked note. Android Back returns to the original editor. The chain icon in Outline opens the links and backlinks list. Ceres builds rows on demand, reuses unchanged offsets on equal-length edits and looks up formatting at the caret without copying text.",
    "Android 15 in airplane mode. The signed upgrade preserved the 1.3 test notes. Filtering a 13-heading outline, editing, going back to the top, force-closing the app and choosing Last edit returned to the changed paragraph. A linked note opened from the toolbar and Back returned to the original page. A fresh profile opened an empty Personal workspace.",
    "Regression checks. All 423 Flutter tests passed. Static analysis was clean. Tests cover 130 sections, Markdown offsets, keyboard resizing, checklist edits away from the cursor and navigation through 100 backlinks. Measure typing, image memory and navigation on a lower-end ARM64 phone before a stable release."
   ],
   "build": "1.4"
  },
  {
   "v": "1.3",
   "icon": "calendar",
   "title": "Weekly review",
   "desc": "Weekly review, habit reminders and monthly history, including the 1.2.x fixes",
   "body": [
    "1.2.x included in build 35. A quick second tap on the same Home check-in no longer clears it. Undo still works immediately. In Journal tools → Habit history, switch between Week and Month, pick a habit and tap a scheduled day to make a correction. Done and Skipped stay separate.",
    "1.3 review. Open Journal tools → Weekly review to browse Monday through Sunday. The summary counts completed tasks, Focus sessions and time, habit marks, entries and mood check-ins in the active workspace. Browsing leaves the draft alone. Append prompts writes to the original journal date shown on the button row.",
    "Optional reminders. Choose Settings → Habits → a habit → Edit habit → Add reminder. Allow Android notifications. Done or Skip cancels that date. Ceres uses one Android alarm for the next deadline and refreshes 28 days of local habit times on launch, resume, save or a day change while open. Reopen Ceres after extended inactivity. Android can delay delivery.",
    "Android 15 in airplane mode. Upgrading over 1.2 preserved the existing note and skipped habit. After closing Ceres, the emulator received a generic Habit reminder about 28 seconds after the selected minute. Tapping opened the right habit. Checking it off updated the review and survived a restart. Test battery saver, clock changes and locked screens on ARM64 hardware before calling this stable.",
    "Regression checks. Flutter analysis passed and all 416 tests passed. Coverage includes leap day, 320 dp width at double text size, duplicate taps, reminder routing, restored backups and week navigation. The save worker produced one reminder schedule for 30 rapid edits with 100 habits. The Kotlin alarm tests passed."
   ],
   "build": "1.3"
  },
  {
   "v": "1.2",
   "icon": "check",
   "title": "Habits on Home",
   "desc": "Habit schedules, check-ins, compact view and Focus controls on Home",
   "body": [
    "Try it. Choose Settings beside Today → Habits → New habit. Choose every day or specific weekdays. Check in with one tap on Home. Tap the name to skip a day, edit the schedule, pause or archive. Journal tools → Habit history shows the week of the selected entry. Tap a previous scheduled day to correct its record.",
    "Android 15 in airplane mode. The signed build upgraded over 1.1 beta 1 and retained a test note in Notes. A new check-in survived a cold restart. Compact view opened the check-in sheet and a skip showed separately in Journal history. Reset returned a running timer to 25:00. Tapping the bar opened full Focus. A clean Android guest profile started with an empty Personal workspace. These checks used an x86_64 emulator.",
    "Automated checks. All 402 tests passed and Flutter analysis reported no issues. Tests covered 320 dp at 200% text, schedule edits, date changes, backup and export, and correcting an earlier week. Rapid taps open one Focus screen. Reset preserves a session that finished before the next tick. The countdown repaints separately and schedule lookup reuses up to 64 calendar dates. Physical ARM64 timing and battery use remain unmeasured."
   ],
   "build": "1.2"
  },
  {
   "v": "1.1",
   "icon": "grid",
   "title": "Home customization",
   "desc": "Customizable Home and faster searches, including 1.0.x fixes for the clock, image memory and Focus",
   "body": [
    "1.0.x fixes included in this beta. The idle clock no longer polls every second. A running countdown updates just the dial instead of rebuilding the task selector. Android catches up after the app becomes visible in split screen and suppresses outdated completion sounds. Image decodes follow the displayed size with caps on both axes. Original files stay intact.",
    "1.1 controls. Open Settings beside Today → Home layout. Drag or tap a handle to reorder, select which sections appear and choose Compact view or Hide empty sections. Done saves per workspace. Tap the timer to open Focus or use Play and Pause independently. The selected task appears beneath the timer. History links to the shared settings for alerts.",
    "What we measured. In Flutter tests on Windows the repeated-prefix search case fell from about 3.3 seconds to 54 ms for matching and highlighting a 50,001-character query in 100,001 characters. The 512-tag fixture initially built 48 chips. The small-image test decoded 512 × 256 pixels, down from 1200 × 600. The idle test dropped from 30 clock checks to zero over 30 seconds. These checks measure specific workloads. Battery life, peak RAM and frame times on real Android hardware are unverified.",
    "Android verification. Tested in airplane mode on an Android 15 x86_64 emulator. Upgraded from the signed RC 2 with a populated workspace, changed section order, enabled compact mode and hid empty sections, then checked the saved layout on cold launch. Linked a task to Focus and completed one short test session while backgrounded. Checked dark and light views. The final rebuild updated the About copy. Retested the upgrade, version display, offline capture after restart, restoring the sample ZIP, Compact view and the highlighted passage in the long note. Physical-device results remain open."
   ],
   "build": "1.1"
  },
  {
   "v": "1.0 RC",
   "icon": "shield",
   "title": "Restore & reminders",
   "desc": "Reminder routing, date handling, restored images, image labels and numbered workspace copies",
   "body": [
    "Upgrade and restore passed on an Android 15 x86_64 emulator in airplane mode. Installed the signed builds over 0.26.0, first RC 1 and then RC 2, without uninstalling. RC 1 exposed a bug in illustrated notes. The file survived but the editor showed Markdown for an image with a custom label. RC 2 displayed the image after the upgrade and again after restoring the ZIP and restarting. The next copy opened as “Trail journal (restored) 2”. Restore now checks media writes and leaves timers paused and alerts off in copies.",
    "Reminder routing passed on RC 1. Tested blocked notifications, the shortcut to Android settings, and opening a task and Focus after the process closed. A task alert arrived 19 seconds late. Android timing still needs a check with battery saver and a locked phone. The app defers navigation while a new draft is open. Journal follows the date when you return after midnight and keeps an active draft on its original day.",
    "Large notes. On RC 2, searching for “Silver birch” opened the highlighted passage after the images loaded. In a Windows Flutter test, 40 cursor movements across a 10,000-word document with 20 images caused zero extra image widget builds, down from 800. In the 5,000-note test, the first search took 479 ms, the warm run took 78 ms and a subsequent query took 49 ms. Treat these as test measurements. Physical Android typing and scrolling speeds are still unknown."
   ],
   "build": "1.0 RC 1 and 2"
  },
  {
   "v": "0.26",
   "icon": "search",
   "title": "Today & search",
   "desc": "Deadline groups, capture destinations and search that opens the matching passage",
   "body": [
    "Today and Quick capture. The offline upgrade from 0.25.0 kept the test workspace and showed overdue, due-today and starred tasks in order. Add a task in an empty workspace created a card due today. Quick capture named the destination, the note survived a cold restart and a second workspace returned no match for it.",
    "Workspace search. The same phrase opened at the highlighted passage in a 10,000-word note, a journal entry and a task description on the Android 15 emulator. Back returned to the query and results. Recent entries now live in Search journal, prompts in Templates and task CSV export in Local files.",
    "Performance. With 5,000 notes, the final Windows test run measured 81 ms for a warm search refresh and 50 ms for the query. Thirteen rapid inputs triggered two queries. The 10,000-word controller test measured 5.27 ms at the 95th percentile. These measurements exclude phone keyboard and screen rendering time."
   ],
   "build": "0.26"
  },
  {
   "v": "0.25",
   "icon": "archive",
   "title": "Note organization",
   "desc": "Undo, Recently Deleted, restore checks, folder drag and drop, Note Info and timed messages",
   "body": [
    "Move a note. Press and hold in Pages or Favorites, then drop onto a folder. Pause on a closed folder to open it. Hold near an edge to scroll. Drop on Pages to return to the top level. Move is still available in the note menu. Undo clears after eight seconds and Note captured after six.",
    "Open ⋯ → Info. Words, letters and characters come from the body. Lines follow Markdown source. Image and file counts appear with the export size and total size. Each available local file counts once, including the cover. Large notes calculate these details in the background when the tab opens.",
    "Android 15 emulator. The upgrade preserved the test workspaces. A long-press move survived a cold restart, both messages cleared on their own, and search found an edit in a 10,000-word document after reopening. Info reported 10,000 words, 41,000 letters and 50.8 KiB before editing. The four tabs remain in place, with shorter previews and updated controls.",
    "On a phone next. Time typing and scrolling in a 10,000-word page with images, formatting and checklists. Try a long drag while the list scrolls and use Move with TalkBack. Frame timings were unavailable on the emulator.",
    "Recover a note. Tap Undo within eight seconds, or open Notes → Pages menu → Recently Deleted. Deleted notes stay there until restored. Restoring preserves IDs, links, images and reading position. A missing folder sends the note to the workspace root. If its ID is already in use, Restore copy assigns a new one.",
    "Restore a workspace. In Settings → Local files, choose Restore backup. Check the name, counts and media before confirming Restore copy. The copy includes journal entries, tasks, focus history, preferences and deleted notes. It opens with timers paused, alerts off and no external folder connection. The ZIP and its expanded contents each have a 50 MiB limit, with 10 MiB for workspace data, 25 MiB per attachment and 5,000 entries maximum.",
    "Verified offline on Android 15. A test note survived the signed update from 0.24.1, Undo and recovery after a force-stop. Cancelling the preview left one workspace. Confirming a restore produced a separate copy, and both had the test note after restart. The app rejected a ZIP with missing media. A complete test archive restored a journal entry, task, image and working note link. Flutter tests also covered save failure, media collisions and corrupted archives.",
    "Performance. Backup compression and validation run off the UI thread. Transfer review and replacement index note IDs instead of scanning every note for each change. The test suite covered 5,000 notes. Physical phone performance is still unverified."
   ],
   "build": "0.25 and 0.25.1"
  },
  {
   "v": "0.24",
   "icon": "grid",
   "title": "Ceres identity",
   "desc": "Ceres branding, About, dedicated signing, website, transfer files and link updates",
   "body": [
    "The app and website adopted the Ceres name. New internal links use ceres:. Earlier builds read previous links and transfer files without rewriting existing note text. This historical compatibility ended with the separate 1.5 installation.",
    "The launcher, widget, notifications, app header and website use the new monochrome identity. Open the workspace switcher → Settings → About Ceres for the developer, build number, local storage information and open-source notices.",
    "Verification passed static analysis and 290 Flutter tests. On an Android 15 x86_64 emulator in airplane mode, both apps ran side by side. Checked both themes, licenses and a shared note after a force-stop and APK replacement. Verified a separate internal upgrade from 0.23.0. Physical ARM64, actual manufacturer keyboards and background notification delivery still need phone testing."
   ],
   "build": "0.24 and 0.24.1"
  },
  {
   "v": "0.23",
   "icon": "edit",
   "title": "Long note navigation",
   "desc": "Heading navigation, return to top and offline reading position",
   "body": [
    "More → Outline lists headings by level and marks the current section. Choose a heading to jump there without opening the keyboard. From Preview, the chosen heading opens in the editor. Back to top returns to the title and clears the saved position. The main toolbar stays unchanged.",
    "Reading positions stay local to each note and workspace. Ceres looks for the same paragraph after edits and remembers the position within a long paragraph. Repeated paragraphs, deleted text and complex Preview layouts can make the restored position approximate. The optional format 6 field travels in full backups and stays out of ordinary note and document exports.",
    "Passed on Android 15 in airplane mode. An upgrade from 0.22.2 kept both test notes. After a jump to the second heading and a force-stop, reopening the note produced an identical screenshot. Both checklist states survived. The dark outline marked the same section. After Back to top and another restart, the note opened at its title.",
    "Automated checks covered 100 headings, 200% type on a 320 dp screen, duplicate headings, code fences with Windows line endings, edits before a saved paragraph, renaming and matching note IDs across workspaces. Moving the cursor in Markdown source now reuses the parsed document. On the Windows host, 100 selection changes in 10,000 words took 797 ms before and under 1 ms afterward. Phone rendering speed remains unmeasured."
   ],
   "build": "0.23"
  },
  {
   "v": "0.22",
   "icon": "edit",
   "title": "Offline editing",
   "desc": "Offline saving, search, keyboard layouts, interactive checklists, shared text and repeat dates",
   "body": [
    "Android Share lost the first of two texts when both arrived while 0.22.1 was opening. On 0.22.2, Quick capture offered both drafts in order. Saving both, discarding only the first in another run, restarting and searching offline all passed on the Android 15 x86-64 emulator. Earlier notes remained after upgrading.",
    "Notes keeps heading levels and checklist state when editing adjacent lines. Editor tests also covered predictive edits across emoji and links. Journal skips the extra calendar refresh when the date marker stays the same. The emulator retained an entry and its marker after backgrounding and a force-stop.",
    "Tasks now guards against recreating an ended repeat and postponing beyond the calendar limit. On the emulator, completing a weekly card, undoing and completing again left one successor after restart. Automated tests covered edited reminders and a change in local time on resume. Verify actual notification delivery on a phone.",
    "Responsiveness improved in two measured ways. Dragging a task can reuse the current groups. In a 5,000-note test, 13 rapid inputs sent two queries to the search worker and kept all matches. Closing search or changing workspaces retires outdated replies. Phone frame times are still unmeasured.",
    "Notes now uses interactive checkboxes. On an Android 15 emulator in airplane mode, a two-item note created in 0.22.0 survived the upgrade. After checking one item and force-stopping Ceres, only that item was checked on reopening. Uncheck, Undo and Redo worked in dark mode.",
    "Menus and motion now share selection marks, close controls and grouped actions. Repeat opens a sheet with the current choice. The emulator test changed a task from Never to Weekly. Navigation and timer controls give brief feedback. The inline calendar fades between views and ignores taps on outgoing dates. Physical frame timing remains open.",
    "Search now scrolls above the keyboard in short landscape windows. Tests reproduced and fixed overflows in both the item picker and workspace search. The picker builds result rows as needed.",
    "Maintenance moved app lifecycle, Home state, desktop views, search and Focus out of the entry file.",
    "Android 15 emulator checks passed on x86-64 in airplane mode. A clean install opened an empty Personal workspace. Direct upgrades from 0.18, 0.20 and 0.21 retained test notes. After a cold restart, the new two-line page and daily entry were still present and search found the note saved through Android Share. The calendar expanded in place, a starred task appeared on Home and the Focus timer started and paused. Notes remained usable at 320 dp and 200% text.",
    "Saving now retries transient file write failures on a later save or when Ceres goes into the background. A failed older write no longer leaves a newer workspace edit waiting indefinitely. Regression tests reopened both workspaces and checked their journal entries.",
    "Writing and layout improved on narrow screens. Journal search, workspace results, Today and Focus durations stayed reachable with large text or a landscape keyboard in widget tests. Replace all sent one complete update for 160 matches and Undo restored the original. A literal backslash at the end of a table cell no longer skips the next column.",
    "Performance on the Windows test host improved by resolving shared folder paths once per search refresh and keeping SQLite row IDs stable. With 5,000 notes nested 80 levels deep, the full suite measured 735 ms for a cold index, 79 ms to reopen, 83 ms to find all matches and 70 ms to refresh after deleting the first page. The 10,000-word test measured 5.3 ms at the 95th percentile for controller edits alone. Android rendering and keyboard latency still need measurement.",
    "Automated checks also covered scrolling 500 cards with a running timer and transferring linked pages between two local stores. The transfer preserved a conflicting local edit, a cover, image bytes, width and the correct backlink. The two-phone test below remains open.",
    "Calendar motion needs a phone check. The month expanded and collapsed in place, but emulator traces showed uneven frame delivery with both software rendering and host GPU acceleration. Compare 0.21 and 0.22 on the same ARM64 phone before deciding whether the animation needs more work. The 60 Hz target remains unverified."
   ],
   "build": "0.22 to 0.22.2"
  },
  {
   "v": "0.21",
   "icon": "archive",
   "title": "Notes & Pages",
   "desc": "Instant drafts, folders, links and transfers",
   "body": [
    "The emulator upgraded from 0.20, retained a test page and reopened renamed, linked pages offline. Search, favorites, backlinks and a resized image survived."
   ],
   "build": "0.21"
  },
  {
   "v": "0.20",
   "icon": "check",
   "title": "Vertical task board",
   "desc": "Vertical task board and editable cards",
   "body": [
    "The Android 15 emulator retained board order and a starred task offline. Completing the December 31 repeat twice with Undo left one January 31 task."
   ],
   "build": "0.20"
  },
  {
   "v": "0.18.1–0.19",
   "icon": "edit",
   "title": "Visual editor & Journal",
   "desc": "Visual editor, simpler navigation and daily Journal",
   "body": [
    "Bold and italic survived Enter and a cold restart. Tests covered Quick capture, save failures, Settings, date changes and Undo."
   ],
   "build": "0.18.1 and 0.19"
  }
 ];
const checks = [["Backup and storage",["Preview a workspace with a shared file and a deleted note. Check the file count and open each source.","Cancel a save and verify the backup date. Save again, then check the ZIP offline."]],["Journal and habits",["Choose Sunday, reopen Ceres and compare Journal, habit history and Weekly review across New Year.","Switch back to Monday. Check that habit check-ins and reminder times stayed on their original dates."]],["Tasks and Focus",["Move a monthly card, undo it and check that only one reminder fires.","Select a starred task while Focus is running. Check that the deadline stays unchanged."]],["Filtered search",["Save the same phrase for two different folders. Reopen both in airplane mode and check that switching workspaces hides the bookmarks.","Include subfolders, open a matching paragraph, edit and go back. Check that the list stays in place. Delete the saved folder and verify that Ceres asks for a replacement."]],["Editing",["Type in a 10,000-word note with 20 images. Measure input latency and repeat search on a 60 Hz phone.","Rotate with the keyboard open at 200% text size. Switch list styles, undo, redo and scroll to the last tool. Check the caret and hide the keyboard.","Check TalkBack navigation and spoken labels in all four tabs. Try Ctrl+U and arrow-key suggestions with reduced motion on."]],["Workspace safety",["Install 1.13 over 1.12. Check pinned Quick capture, workspace selection, saved notes and backup dates. Then test a fresh install with an empty Personal workspace and widget details off.","Switch workspaces while typing, background Ceres and interrupt a write. Confirm previously saved edits survive and stay in their original workspace.","Force a save failure. Keep the latest draft visible, free space, tap Retry and confirm one copy after reopening."]],["Daily use",["On a phone, check in offline, change time zones, pause and resume across midnight, then restore the backup to another phone. Verify one record per local date, with skipped days preserved.","Capture text from the widget and Android Share. Switch workspaces and confirm that the old message disappears and the note stays in its original workspace.","Write in Journal across midnight. Keep the draft on its original date. Change days, rotate and undo. Each entry must keep its own text and history.","Move a repeating card to Done, undo and complete it again. Verify one successor, its checklist and reminder after restart.","Reschedule an overdue task, then complete it. Check for a stale alert.","Save a Quick capture draft after tapping a reminder and then Today. Only Today should open.","Lock the screen during Focus. Test breaks, skip, time zone changes and alerts with notification permission both granted and denied."]],["Transfer",["Send the linked pair, cover and resized image to another phone using .ceres. Review a matching title, import and restart offline. Check link destinations, backlinks, cover, image width and unchanged originals."]]];
checks.push(...[["Editor and pages",["Change a checklist to a bullet and back five times. Check that each row has exactly one marker. Press Enter, undo, rotate and reopen.","With the keyboard open, swipe to the last tool. Undo and Redo stay fixed. Dismiss the keyboard and confirm the row disappears.","Fold a chapter, edit another one from Outline and return. Check the complete manuscript, links and images after export."]],["Daily screens",["Expand the week on Home, start Focus, open the timer and return. Confirm one countdown. Try Pause and Reset independently.","Fold the entry from the date, fold Moments separately and expand the month. Filter for a photo-only day, edit its time and find it again offline.","Move a task with drag and again with Move. Check a step in Focus. Close full details and return to the same board position."]],["Search and Quick capture",["Save a filtered search, open a passage and go back. Check the original scroll position after editing and after reading only.","Change a draft from Note to Task to Moment, then append to a note. Confirm the preview, undo and verify later edits remain."]],["Settings and habits",["Switch workspaces, compare the week start and editor size, and cancel Delete forever. Test deletion only on a disposable inactive workspace and verify that shared media survives.","Log 5 minutes, then finish a linked 25-minute Focus round. Verify one 30-minute day and no change to today\u2019s fixed total. A second round on that date adds no second day.","Skip a round, take a break and disable the Focus link. Check that none adds minutes. Correct a previous date, back up, restore and compare both week starts."]]]);
