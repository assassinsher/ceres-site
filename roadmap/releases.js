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
   "title": "Smoother writing and scrolling",
   "desc": "Keep the caret steady in long notes and folders responsive while Focus runs.",
   "body": [
    "Profile a 10,000-word note with 20 images, a deep folder tree and a board with 500 cards. Compare with 1.11 on the same phone. Check typing, list scrolling and switching tabs separately.",
    "Where traces show delays, reuse unchanged paragraphs and image layouts. Rebuild only the folder branch that changed. Keep the running countdown from refreshing unrelated rows.",
    "Keep selections, checklists and undo history intact after formatting, rotating or switching keyboards. Respect reduced motion when expanding folders and the Journal calendar."
   ],
   "ready": "At 60 Hz, target 95% of frames within 16.7 ms and 95% of keystrokes visible within 50 ms. Reopen offline and compare the text, links and image positions."
  },
  {
   "v": "1.13",
   "icon": "grid",
   "title": "Four consistent tabs",
   "desc": "Keep the same header, spacing and Back behavior across Home, Journal, Tasks and Notes.",
   "body": [
    "Use the same title position and at most two header actions. Keep the four tabs in their current order. Returning to a tab should bring back the same date, filter or folder and scroll position.",
    "Home keeps the workspace switcher, Quick capture and Search. Hide empty summaries by default for new workspaces, keep the first action visible and respect existing layouts. Keep Focus and habits optional.",
    "Journal keeps the calendar in place. Show the date once, keep writing tools near the keyboard and leave activity summaries in Weekly review. Tasks keeps one filter and a vertical board with inline Add. Collapse Done by default and respect saved choices.",
    "Notes keeps Search and +. A tap starts a page in the current folder. Put New folder in a labeled menu as well as the long press. Keep drag and drop optional."
   ],
   "ready": "At 320 dp and 200% text, visit all four tabs with TalkBack, open and close a sheet, then resume the same page, date and board filter. No clipped controls, lost drafts or extra tabs."
  },
  {
   "v": "1.14",
   "icon": "list",
   "title": "Shorter menus and clearer actions",
   "desc": "Give each note tool a clear home and keep the four main tabs easy to use one-handed.",
   "body": [
    "Keep Templates under Insert. Remove its duplicate in Note settings. Use “Attach file” for adding a file and “Manage files” for reviewing existing ones. Put Markdown source and Records under Advanced.",
    "Keep Preview for reading and Writing mode for uninterrupted editing. Keep Markdown easy to export and group less common formats under More formats. Hide empty groups, while keeping creation actions visible.",
    "Use the same selected row, close button and action order on every sheet. Back dismisses the keyboard before the sheet and returns focus to the opener. Keep transitions brief and skip movement with reduced motion."
   ],
   "ready": "At 320 dp and 200% text, insert a template, attach a file, export and return to the same cursor with TalkBack. Interactive targets measure at least 48 dp in both themes."
  },
  {
   "v": "1.15",
   "icon": "search",
   "title": "Faster search and saved views",
   "desc": "Open a saved search from Notes and return to the same result after reading.",
   "body": [
    "Offer one optional shortcut to a saved search such as “#ideas in Design” in the existing Favorites group. Reuse the saved filters. Add no new section, and keep the shortcut local to this workspace.",
    "When you return from reading, skip the workspace refresh if nothing changed. After an edit, refresh affected results and snippets. Fall back to a full refresh if the index is uncertain.",
    "Keep the scroll position, keyboard state and folder filter. If a folder disappears, ask for a replacement before showing results."
   ],
   "ready": "With 5,000 notes, target visible warm results within 150 ms for 95% of queries. Measure cold searches separately. Rename, move and delete a match, then check for stale or cross-workspace results."
  },
  {
   "v": "1.16",
   "icon": "edit",
   "title": "Quick capture to an existing note",
   "desc": "Add a thought to a running list without creating another untitled page.",
   "body": [
    "Keep New note as the default. Offer “Append to note” in Quick capture, including text shared from Android. Show recent notes and search within the active workspace.",
    "Show the destination title, folder and a short preview. Append a separate paragraph only on confirmation. If the note changes, moves away or is deleted, keep the draft and ask again.",
    "Offer Undo for the appended paragraph. Never overwrite later edits. Keep capture text out of widgets and lock-screen notifications."
   ],
   "ready": "Send two snippets offline, cancel one and save the other. After a restart the right note contains one addition. A failed save leaves the draft available."
  },
  {
   "v": "1.17",
   "icon": "check",
   "title": "Reschedule several tasks",
   "desc": "Move selected deadlines in one review, with no extra controls on everyday task cards.",
   "body": [
    "Try a Select action in the board menu. Show selection controls only while choosing cards. Offer Today, Tomorrow or a chosen date, using the existing scheduling controls.",
    "Show the affected dates and reminders before applying. Start with ordinary open tasks. Leave recurring and completed cards untouched and explain why. No new Today list, priority scale or extra board."
   ],
   "ready": "Move three deadlines, undo once and restart offline. Original dates and reminders must return exactly once. Keep this feature only if it saves steps over changing three cards individually."
  },
  {
   "v": "1.18",
   "icon": "calendar",
   "title": "Weekly review you can act on",
   "desc": "Turn one reflection into a next step without filling the daily journal with activity.",
   "body": [
    "Add an optional “Next week” prompt inside Weekly review. Write one line, then choose whether to add it to a journal entry or turn it into a task. Show the destination before saving.",
    "Reuse the existing habit and Focus summaries. Keep daily writing free of automatic recaps. Skip streak pressure, scores, new dashboards and extra reminders."
   ],
   "ready": "Check Monday and Sunday week starts across New Year. Closing the review creates nothing. Saving twice by accident creates only one item."
  },
  {
   "v": "1.19",
   "icon": "archive",
   "title": "Storage you can safely review",
   "desc": "Explain why on-device storage can exceed the backup estimate and find unused files.",
   "body": [
    "Extend Local files with an on-demand breakdown of active files, Recently Deleted and possible leftovers. Count shared files once and make the difference between device usage and a workspace ZIP clear.",
    "Start with a read-only report. Check all workspaces and unsaved changes before classifying anything as unused. Hide other workspaces’ titles and filenames. Leave uncertain files alone.",
    "Defer deletion until there is a separate, tested recovery path. Avoid automatic cleanup and background scans."
   ],
   "ready": "Test shared covers, deleted notes, interrupted imports and unsaved attachments. A scan changes no files and never labels a referenced file as unused."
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
