const releases = {
 "Upcoming": [
  {
   "v": "1.11.x",
   "icon": "shield",
   "title": "Android device checks",
   "desc": "Verify offline upgrades, restores and alerts on a physical phone. Set a speed baseline for 1.11.",
   "body": [
    "Use a test workspace on an ARM64 phone. Upgrade in airplane mode, open a shared file from the preview, cancel once, then save and verify the ZIP. Restore into a separate workspace and compare the notes and media.",
    "Check the preview with TalkBack and large text. Lock the phone during Focus and check that reminders arrive once after waking it.",
    "Record cold launch to first editable note, first and repeat searches, typing latency and dropped frames. Repeat on the same device with battery saver on. Keep the original workspace untouched."
   ],
   "ready": "Record the model, Android version and results. Fix and retest any lost edits, broken upgrades, incorrect restores or duplicate alerts before moving on."
  },
  {
   "v": "1.12",
   "icon": "edit",
   "title": "Reliable editing and smoother scrolling",
   "desc": "Fix list markers and the keyboard toolbar first. Measure long notes, large folders and busy task boards on the same phone.",
   "body": [
    "Give each paragraph one list marker. Switching between checklist, bullet and number replaces the previous marker. Enter continues the list, an empty row exits it and a tap on a checkbox changes only that item. Scrolling over a box leaves it alone.",
    "Show one row of formatting and insert tools only while the page is active and the on-screen keyboard is open. Stop scrolling at the last tool. Pin Undo and Redo to the right. Keep hardware shortcuts and the selection menu available.",
    "Profile a 10,000-word note with 20 images, deep folders and 500 tasks with Focus running. Reuse unchanged paragraphs and image sizes, refresh only changed folder branches and keep the timer from refreshing the whole screen."
   ],
   "ready": "Switch list types repeatedly, press Enter, rotate, undo and reopen offline. Check every style for stray Markdown or lost text. On a 60 Hz phone, target 95% of frames within 16.7 ms and 95% of keystrokes visible within 50 ms."
  },
  {
   "v": "1.13",
   "icon": "grid",
   "title": "Home, Focus and the four tabs",
   "desc": "See the day in one scroll. Tap the date to unfold the week or tap the Focus bar to open the full timer.",
   "body": [
    "Keep Home, Journal, Tasks and Notes in that order. Use one header per tab. Keep Search and Back in predictable places and put secondary actions in short menus. Make Settings reachable through the workspace menu from every tab. Restore each tab’s date, filter, folder, draft and scroll position.",
    "On Home, show Tasks, Habits, the compact Focus bar, a short Journal excerpt and up to five recent notes. Tap the date to reveal a week above the tasks. Keep Search and Quick capture within reach. Respect saved section order, compact mode and hidden sections. Start empty workspaces with one clear action.",
    "Give Play or Pause and Reset their own tap targets. Tapping the rest of the bar opens Focus without changing the clock. Center the digits in the orbital dial with Start below. Include short and long breaks, Skip, adjustable durations, task choice, rounds and history."
   ],
   "ready": "Open a running timer, go back and switch tabs without resetting it. At 320 dp and 200% text, use all four tabs in both themes with TalkBack and reduced motion. Back closes the keyboard before the sheet and returns focus to the original control."
  },
  {
   "v": "1.14",
   "icon": "edit",
   "title": "Notes, pages and the writing canvas",
   "desc": "Start on a blank page. Organize a library, fold sections or work on a single chapter of a long manuscript.",
   "body": [
    "Use collapsible Favorites, Recent and Pages. Switch between the nested folder tree, recent notes and an open folder. Tap a folder name to enter it or its arrow to fold it. Drag a page into a folder or use Move. Create pages in the open folder and offer New folder in the menu.",
    "Keep a continuous page with optional title, cover and icon. Fold headings or individual text sections. Check items without opening the keyboard. Preserve reading position, Last edit, backlinks and searchable Outline. Open one chapter to write, then return to the same place in the complete page.",
    "Keep text styles and inserts in one keyboard row. Include headings, quotes, lists, checklists, dividers, links, images, tables, files and templates. Selected text gets a floating Bold, Italic, Underline, Link and More menu. Keep slash commands optional and let two opening brackets start a page link.",
    "Keep reading mode and distraction-free writing. Put Templates in Insert once. Separate Attach file from Manage files. Keep Info, Find and replace and Markdown export easy to find. Move source and Records to Advanced and less common exports to More formats."
   ],
   "ready": "Try the same edit in a short page and a novel-length manuscript. Check section order, hidden text, link destinations and image positions after folding, moving, editing a chapter, exporting and reopening offline. Test all tools at 200% text."
  },
  {
   "v": "1.15",
   "icon": "search",
   "title": "Search and saved views",
   "desc": "Start with recent items, saved searches and tags. Narrow a search and return to the same highlighted passage.",
   "body": [
    "Search the current workspace from Home, or start in the current section. Show the last three opened items, saved searches and tags in collapsible groups. Offer All, Notes, Tasks and Journal. Show highlighted snippets and paths for duplicate titles.",
    "Filter by date, folder with optional subfolders, or task status. Remove one filter or reset them all. Save the query and filters together. Allow one optional saved search in Favorites.",
    "Restore the query, filters, keyboard state and scroll position on return. Refresh changed matches only, with a full refresh if the index is uncertain. Ask for a replacement if a saved folder disappears. Include Moments in Journal search when that content is available."
   ],
   "ready": "With 5,000 notes, target visible results within 150 ms for 95% of repeat searches. Measure cold searches separately. Rename, move and delete a match. Check that previous workspaces never appear in results."
  },
  {
   "v": "1.16",
   "icon": "list",
   "title": "Quick capture and append",
   "desc": "Write once, then choose a new note, task, journal moment or an existing note without losing the draft.",
   "body": [
    "Open the same composer from the Home pencil, Android widget or Share. Default to New note, use the first line as its title and show the folder. Let the writer switch to Task and choose a status, or switch to Moment and confirm the date and time.",
    "Give each text moment a date and time. Make it searchable and reopen it from Journal. Reuse the same saved moment in the 1.18 photo timeline.",
    "For Append to note, pick a recent page or search this workspace. Preview its title, path and last paragraph. Confirm before appending one new paragraph. If the page changed or disappeared, keep the draft and ask again. Offer Open and a brief Undo that preserves later edits."
   ],
   "ready": "Share two snippets offline. Switch destinations, cancel one, interrupt the other and retry. Verify one correct addition after restart. Keep drafts in their original workspace and off widgets and lock screens."
  },
  {
   "v": "1.17",
   "icon": "check",
   "title": "Vertical tasks and task details",
   "desc": "Expand a checklist on the board, edit a card in a sheet or take the next step into Focus.",
   "body": [
    "Stack In progress, To do and Done vertically. Start with Done folded. Add inline and tap progress to reveal steps. Keep filters separate from grouping. Use Status by default or group by Due date, including overdue and undated tasks.",
    "Long-press to drag in the status board. Show the insertion point, scroll at the edges and cancel drops outside. Offer Move without dragging. Keep manual order when switching back from dates.",
    "Tap a card for quick details without raising the keyboard. Swipe up or tap Open full details for the description, dates, reminders, repeats, checklist and linked note. Give both views a Close button. More → Focus on task shows the next unchecked step and waits for Play.",
    "Try Select for moving several deadlines. Preview reminders before applying Today, Tomorrow or a chosen date to open, non-repeating cards. Explain exclusions. Keep this shortcut only if it saves steps."
   ],
   "ready": "Expand a checklist, move its card, close full details and return to the same board position. Checking a step leaves its parent open. Undo three date changes and verify reminders after restart. A repeat creates at most one successor."
  },
  {
   "v": "1.18",
   "icon": "calendar",
   "title": "Journal, photo moments and Weekly review",
   "desc": "Keep writing and a timestamped timeline on the same day. Fold either independently and browse moments across dates.",
   "body": [
    "Put the entry chevron beside the date itself. Give Moments its own count and chevron. A separate Calendar button expands the week into a month in place. Filter by All, Journal or Moments. Select a day to return to the week and reveal the matching content.",
    "Keep the Add moment button and save status at the bottom. Capture text or a photo from the camera or gallery, with an optional caption and editable date and time. Search all dates, jump to a day and edit an earlier moment. Keep drafts safe when leaving the composer.",
    "Keep Undo, Redo, preview-and-append templates, timestamps, linked notes, Habit history and optional Mood and energy in Journal tools. Leave daily writing free of note lists and automatic summaries.",
    "Weekly review shows entries, moments, check-ins, habit progress and Focus. Offer a Next week prompt. Preview the date and destination before appending a reflection or creating one task."
   ],
   "ready": "Test every combination of folded sections, a photo-only day, missing camera permission, a midnight draft and a restored photo. Check both week starts across New Year. Closing a review creates nothing and a repeated confirmation saves only once."
  },
  {
   "v": "1.19",
   "icon": "archive",
   "title": "Settings, workspaces and storage",
   "desc": "Find settings by name, switch between recent workspaces and see exactly what a deletion would remove.",
   "body": [
    "Open Settings from the workspace menu on any tab. Separate workspace preferences from device settings and show current values. Preview Light, Dark or System, change the first weekday inline and expand Focus durations, automatic breaks, sound and notifications independently.",
    "Show the current workspace, pinned spaces and up to three other recent spaces without duplicates. Manage opens the searchable full list. Create an empty workspace, pin, rename or change its icon.",
    "Keep deletion inside Manage. Protect the active and last workspace. Show the exact name, content counts and permanent effect, with Cancel and Delete forever. Leave shared files used elsewhere, other spaces and exported backups intact.",
    "Under Backups & files, explain local storage versus the ZIP estimate. Show active files, Recently Deleted and possible leftovers on demand. Count shared files once. Check every workspace and unsaved edit privately. Keep the report read-only."
   ],
   "ready": "Switch with a draft open, then cancel and test a confirmed deletion using disposable workspaces. Verify isolation, shared media, reminders, widget privacy and exported backups. Scanning never changes files or flags referenced media as unused."
  },
  {
   "v": "1.20",
   "icon": "calendar",
   "title": "Flexible habits and Focus goals",
   "desc": "Check in from Home, compare the week or open a habit’s month. Track partial amounts and optionally count Focus minutes.",
   "body": [
    "Open the daily sheet from Habits on Home. Count only scheduled habits in today’s total. Keep flexible goals under Any day this week. Show all habits together by week and a selected habit by month. Correct past dates and keep Skip, Undo, optional reminders, pause, resume, archive and restore.",
    "Choose Daily, Set days or Flexible for any 1–7 distinct days each week. Choose a simple check-in or a daily target in pages, glasses, repetitions, kilometers or minutes. Log part of the target, adjust the total or fill it in one tap.",
    "Link to Focus is off by default and is available only for minutes. Count completed linked Focus rounds once. Manual entries still work. Breaks, resets and skipped rounds add nothing. Several rounds on the same date still count as one qualifying day."
   ],
   "ready": "Log 5 minutes of guitar and finish a linked 25-minute round. The target reaches 30 minutes and the week moves from 2 of 3 to 3 of 3 days. Log another round on that date, undo it, restart and restore offline. The weekly count must stay at three. Check both week starts, an unlinked round and a skipped break."
  }
 ],
 "Finished": [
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
