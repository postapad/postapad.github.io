---
title: Windows, history and profiles
description: Open a note in its own window, go back to an earlier version, and keep separate sets of notes.
---

## A note in its own window

Double-click a note in the sidebar to move it into its own window. You can also right-click a note and choose **Open note in new window**, use the button at the right end of the editor toolbar, or pick it from the **Window** menu or the command palette.

The note window edits that note. The main window leaves the note alone and shows a banner that can bring the window forward. If you move the note to its own window from the toolbar, the main window keeps only the sidebar. In the desktop app or an installed app it shrinks to fit. Pick a note again and it widens back out.

Other things in the **Window** menu:

- **Keep window on top** shows the note in a small window above your other windows. It works in the desktop app and in browsers that support it.
- **Gather windows** moves every note window next to the main window.
- **Reopen windows from last time** brings your note windows back where they were after a restart.
- **Take over editing** lets you edit a note here when another window is editing it.

## The sidebar in its own window

On a large screen you can give the sidebar a window of its own. Choose **Window > Open sidebar in its own window**, or press the button in the sidebar's header next to **New note**. The main window then keeps just the editor, and a note you pick in the sidebar window opens there.

To bring the sidebar home, close its window, press **Attach back** in it, or choose **Window > Put the sidebar back in this window**. If the main window is closed or reloading, the sidebar window waits, and notes you pick open once the main window is back.

**Window > Open groups in their own window** moves only the group tree out of the sidebar. **Put groups back in the sidebar** returns it.

These windows are not offered on phones or in a narrow window. In a browser, allow pop-ups for the site if nothing opens.

## Note history

Postapad can keep earlier versions of a note on this device. Turn it on for every note in Settings, or for one note with **Notes > Note history**.

- A snapshot is saved 5 minutes after your last change. It is never saved in the middle of typing Korean or other IME input.
- **Save snapshot now** saves one whenever you want.
- The history lists each snapshot and can show the changes line by line, either from the snapshot before it or up to the note as it is now.
- **Restore this version** brings the old text back. The text it replaced is kept as a snapshot, so nothing is overwritten.

Old snapshots thin out over time. All are kept for 7 days, then one a day for 90 days, then one a week, up to 200 per note. When old ones are removed, you are told. If storage is full, automatic snapshots pause and say so. Nothing is removed to make room.

History stays on the device. It is not part of an export.

### Who made a snapshot

When you edit a note together with others (see [Editing a note together](/manual/live/)), the history shows who made each snapshot, in the same colour each person has while editing. You can show only one person's snapshots, and the changes view says who made them.

### Tamper-evident history

Turn on **Tamper-evident history** in Settings if you want to be able to check later that your history was not changed. From then on, every snapshot, restore and removal on this device is written to a chained record. Each entry is tied to the one before it, so an edit, a reordering or a missing piece shows up.

- Choose **Notes > Verify history**, or open the History window of a note, to check one note (**Verify this note**) or everything (**Verify all history**).
- **Copy receipt** copies a short fingerprint of the newest entry. Keep it somewhere outside this device, such as a message to yourself, an e-mail or a printout. Later, paste your receipts into **Check against receipts**, one per line, and the check also tells you whether the history was changed or cut off after each one.
- With a connected [GitHub backup](/manual/git-backup/), the check also compares against the earlier fingerprints saved there. In a vault folder on the desktop app, it checks the record of every device.

### What the check says

The check only says **No sign of tampering** when it also compared your history with something kept outside this device: a receipt you pasted, or the fingerprints saved in your connected GitHub repository. If it compared only against this device, it says **Consistent, but only checked against this device** and reminds you to copy a receipt and keep it elsewhere. Someone with full access to the device could have rewritten the record and the snapshots together. If nothing has been recorded yet, it says so instead of reporting a pass.

What the check looks for:

- A break in the chain of entries, and a record that stops in the middle of an entry.
- A snapshot whose text differs from what was recorded, or that was recorded but is gone without a removal being recorded.
- A snapshot that is stored but was never recorded, for example one added from outside Postapad.
- A snapshot that was edited while recording was off.
- A receipt that does not match, or points past the end of the record because the end was cut off.
- A receipt that names a record that is not here any more, because its file was deleted or never arrived.
- A connected repository that could not be read, so the saved fingerprints were not compared. The check tells you this rather than ignoring it.

What the check can and cannot prove, as the app says it too:

- It shows whether the recorded history was edited, reordered or shortened after it was recorded, as far as a receipt or a copy kept elsewhere can tell.
- It shows that the history is unchanged, not who wrote it. Snapshots that existed when you turned it on are marked as recorded late, and the record proves nothing about them before that moment.
- The times come from this device's clock and prove nothing. Only the order of entries counts.
- Without a receipt kept outside this device, someone with full access to the device could rewrite the whole record, or cut off its end, and a check against this device alone would find nothing wrong. So copy a receipt now and then.
- It covers snapshots, not every keystroke. Text typed since the last snapshot is shown as changes since the last snapshot, not as tampering.

Everything stays on the device unless you connect a Git backup. Nothing is sent anywhere by the check.

## Side panels

Side panels, such as backlinks and the outline, have a menu in their header. Use it to move a panel up or down, to the left side, the right side or the bottom, to open it in its own window, or to close it. The lines between panels can be resized with the arrow keys as well as by dragging.

The **Panes** menu has the same moves for every panel. **Panes > Reset the panel layout** puts every panel back where it started.

## Profiles (web app)

In the web app, a profile is a separate set of notes on the same device. The **Profile menu** switches between profiles and creates a new one with **New profile…**. A profile never shows another profile's notes, search, board or windows.

Your existing notes are in the Default profile and stay where they were.

The desktop app has no profiles. Your notes are the files in your vault folder. To keep two sets apart, use two folders.
