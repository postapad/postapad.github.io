---
title: Back up to GitHub
description: Keep a copy of your notes in your own GitHub repository. Off until you connect one.
---

Postapad can back up your notes to a GitHub repository. It is opt-in. Nothing is sent until you connect a repository, and it syncs only when you press **Sync**.

## Set it up

1. On GitHub, create a repository for your notes. Make it private.
2. Create a fine-grained personal access token that can reach that one repository only. Set Contents to read and write, and give it an expiry date.
3. In Postapad, open Settings and go to **Git backup**.
4. Enter the repository as `owner/name`. You can enter a branch, or leave it empty for the default branch.
5. Paste the token and press **Connect**.

After that, press **Sync** when you want to back up. Postapad sends your changes, brings in changes made on another device, and merges both.

## Sync report and conflicts

**Notes > Sync report and conflicts...** shows what the last sync in this window did: what was merged automatically, what was kept from which side, and which files were too large for git. When a sync finds conflicts, a message says so and offers **View report**.

A conflict means the same note was changed on two devices. Nothing is lost. The other device's version stays in the original note, and your version is kept as a note whose title starts with **Conflict:**. Press **Compare and resolve…** in the bar above that note, or **Resolve…** in the report. The two versions are shown line by line, and you choose:

- **Keep both (default)**: your copy stays, its title ending in "(local copy)".
- **Keep local** or **Keep remote**.
- **Use the merged result**: for each changed part pick **Local**, **Remote** or **Both**. You can edit the result before you save it.

The Conflict note you don't keep goes to the Trash. The next Sync pushes the result.

## Repository history

**Notes > Repository history of note...** lists the commits that changed the open note. Pick one to see what changed, and **Restore this version** to bring that text back. The text it replaces is kept as a snapshot in the note's history, and the next Sync pushes the restored version. Changes from before you connected the repository are in the note's own [history](/manual/windows/).

**Notes > Restore a note from the repository...** lists notes that were recently deleted from the repository. **Restore as a new note** brings one back, and the next Sync pushes it.

## Skills and history

Your edited AI skills travel with the backup, and sync carries them between your devices. If two devices changed the same skill, both versions are kept.

If you turned on **Tamper-evident history** (see [Windows, history and profiles](/manual/windows/)), each sync also saves a small file with the newest history fingerprint in your repository. A later check can then compare your history against those dated copies.

## What to know

- **GitHub can read the repository.** The backup is not end-to-end encrypted, so it is not private from GitHub.
- **Use a private repository.** If the repository is public, the app shows a warning bar. Anyone can read its notes, titles, attachments and history.
- **Big files are left out.** Files over 50 MB are skipped.
- **If the branch disappears or its history is replaced, Sync stops** and changes nothing until you reconnect.

To stop, press **Disconnect**.

More detail is on GitHub in [GIT-SYNC.md](https://github.com/postapad/postapad/blob/main/docs/GIT-SYNC.md) (English).
