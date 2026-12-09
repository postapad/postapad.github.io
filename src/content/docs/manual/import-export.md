---
title: Importing and exporting notes
description: Bring notes over from Obsidian, Notion, Evernote, Google Keep, Markdown folders and Flagmark, and export to other apps.
---

Your notes are plain Markdown, so they are easy to move. Postapad can read the formats of several other apps, and write a few. Everything runs on your device. Nothing is uploaded, and an import never opens a link or fetches anything a note points to.

## Import from another app

Choose **File > Import from** and pick the app:

| App | What you choose |
| --- | --- |
| **Obsidian** | A vault folder, or a `.zip` of it |
| **Notion** | The `.zip` of a Notion "Markdown & CSV" export |
| **Evernote or Apple Notes** | One or more `.enex` files |
| **Google Keep** | The Google Takeout `.zip` |
| **Markdown folder** | A folder, or a `.zip`, of Markdown or text files |
| **Flagmark review** | A review file exported from Flagmark |

Before anything is saved, you see a **preview**. It tells you what will not carry over exactly. Everything lands in a new group named **Imported**, followed by the app and the date, and you can move the whole group to the trash in one click. Nothing you already have is overwritten. An id that already exists is a conflict, and you choose to keep both or skip.

When it is done, a report shows what was imported and what was changed or left out.

Plugins that read other formats can show up in the same menu. See [Plugins](/manual/plugins/).

## Flagmark reviews

**File > Import from > Flagmark review** reads a review file you exported from Flagmark and keeps its text exactly as it was. If you import a review of the same PDF again, you can choose to update the note you already have or keep both. Nothing is replaced unless you pick update, and the old text stays in the note's history.

**File > Export to > Flagmark review** saves the open note back as a plain review file. **File > Import from > Open Flagmark** takes you to the site.

## Export to other apps

**File > Export to** writes:

- **Obsidian vault (.zip)**
- **Evernote or Apple Notes (.enex)**
- **Flagmark review (.md)**

The other export commands are unchanged: **Export note (.md)**, **Export all notes (.zip)** and **Export as Beamer (.tex)**. See [Where your notes live](/manual/your-notes/).

**File > Export with embedded notes written out (.md)** saves the open note as one Markdown file, with each embedded note written out in its place instead of left as a link.

## Print a note

**File > Print…** (<kbd>Ctrl+P</kbd>, <kbd>Cmd+P</kbd> on a Mac) prints the open note. To get a PDF, choose to save as PDF in the print window. Choose what happens to the notes it links to or embeds:

- **This note only**: embedded notes stay as links.
- **Linked notes after this note**: the notes it links to or embeds follow it, each with its title. You can start each one on a new page.
- **As one document**: embedded notes are written out in place.

You can also choose whether to print the note title as a heading and the date.

## Share notes with another Postapad

To hand notes to another person or device, use **File > Share notes…**. It keeps attachments and labels together and can encrypt the file. See [Sharing notes and pairing devices](/manual/sharing/).

The exact rules for what each app's field becomes are on GitHub in [IMPORT-EXPORT.md](https://github.com/postapad/postapad/blob/main/docs/IMPORT-EXPORT.md) (English).
