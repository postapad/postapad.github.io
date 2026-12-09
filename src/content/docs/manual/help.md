---
title: Help and feedback
description: Fixes for common problems, and where to report a bug or ask a question.
---

## Common problems

**My browser notes are gone.** In the browser, your notes live in the browser's storage on this device. Browsers can clear a site's storage, and Safari does this for sites you haven't used in a while. Using a different browser, profile or device also shows an empty app. Export your notes now and then with **File > Export all notes (.zip)**, or use the [desktop app](/manual/desktop/), where your notes are files in a folder.

**Postapad says storage is full, and my notes are read-only.** Your notes are safe. Free some space on your device and reload the page.

**A received share only partly arrived.** If storage was full, the share stays in **Received**. Free some space and press **Retry**. It stores only what is missing. Shares that never fully arrived are listed under **Unfinished transfers**, where you can discard them. See [Sharing notes and pairing devices](/manual/sharing/).

**Pairing says the relay is busy or needs an access token.** Wait a minute and try again, or type the relay's token next to it in **Settings > Sharing** and press **Save token**. See [Sharing notes and pairing devices](/manual/sharing/).

**A share file says it was locked for another device.** It was made for specific paired devices and opens only on those. The sender must make a new file, with a passphrase or for your device.

**It asks me to close other Postapad tabs.** An update of the stored data is waiting for the other tabs. Close them and it continues.

**I see a note named "Recovered".** If a page closed before a save finished, Postapad recovers the text the next time it starts. When the saved note had changed in the meantime, the recovered text is kept as a new note so nothing is lost. Compare the two, then delete the one you don't need.

**Another program changed my note while I was editing.** Postapad asks which version to keep. The other one is saved as a new note.

**The Linux AppImage won't start on Ubuntu 24.04.** Use the `.deb` instead. See [Install the desktop app](/manual/desktop/).

**Windows or macOS warns me when I open the desktop app.** The builds are not code-signed yet. The [install steps](/manual/desktop/) show how to continue.

**The app does not finish starting, or a plugin misbehaves.** Choose **Help > Restart in safe mode**. Postapad starts with every plugin turned off, and **Restart normally** brings them back. If the app fails to finish starting twice in a row, it offers safe mode itself. See [Plugins](/manual/plugins/).

**The app looks stuck or out of date.** Choose **Reload app** in the command palette. It saves first, and does not reload if a save fails.

**I can't type a shortcut with my input method.** Shortcuts pause while you are composing text, for example in Korean. Finish the word first.

## Look it up

- Press `?` in the app for the list of keyboard shortcuts.
- Use the search box at the top of this page to find a topic in the manual.

## Report a problem or ask something

Postapad is open source, and feedback is welcome.

- In the app, choose **Help > Report a bug…** or **Help > Request a feature…**. It opens a form on GitHub in your browser, with your version, app type, system, language, style and screen size already filled in. Nothing is sent until you submit it there.
- **Help > About Postapad…** also has **Report a problem**.
- Or open an issue on [GitHub](https://github.com/postapad/postapad/issues).

Please say which version you use, and whether it is the web app or the desktop app. Don't paste private notes into an issue, since issues are public.
