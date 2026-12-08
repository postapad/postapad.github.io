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
