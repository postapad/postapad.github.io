---
title: Where your notes live
description: Your notes are plain Markdown files. Export, import and back up.
---

Postapad keeps your notes as plain Markdown, with a small YAML header at the top of each file. You can open them in any other editor and still read them years from now.

Postapad keeps your text exactly as you wrote it. It never reformats a file. The format is written down on GitHub in [FORMAT.md](https://github.com/postapad/postapad/blob/main/docs/FORMAT.md), so other tools, scripts and language models can read and write it too.

## Where the files are

- **Desktop app.** Your notes are ordinary `.md` files in a folder you choose, called your vault. Other programs and sync tools can work with that folder.
- **Web app.** Your notes are stored in the browser, on this device. Browsers can clear a site's storage. Safari does this for sites you have not used in a while. So export now and then, or use the desktop app.

:::caution[Back up browser notes]
A browser can clear its storage without asking. Export a `.zip` now and then, or use the desktop app.
:::

## Export

- **File > Export note (.md)** saves the open note as a `.md` file, with its text exactly as stored.
- **File > Export all notes (.zip)** saves everything outside the trash as one `.zip`. Groups become folders.
- **File > Export as Beamer (.tex)** turns the open note into LaTeX slides. It runs on your device. See [how Beamer export works](https://github.com/postapad/postapad/blob/main/docs/BEAMER.md) on GitHub.

## Import

To bring notes over from Obsidian, Notion, Evernote, Google Keep, a folder of Markdown files or Flagmark, see [Importing and exporting notes](/manual/import-export/). To send notes to someone else, see [Sharing notes and pairing devices](/manual/sharing/).

To import plain Markdown files, use **File > Import notes (.md, .txt)**, or drop `.md` and `.txt` files on the sidebar. Each file becomes a note, and the original file name is kept as its source.

Import never overwrites a note. If a file has the same id as a note you already have, you choose to keep both or skip it. Files that are not valid UTF-8 are refused.

## Nothing is deleted behind your back

Deleting a note moves it to the trash. Resolving a label strikes the line through instead of removing it.
