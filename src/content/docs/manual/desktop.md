---
title: Install the desktop app
description: Install Postapad on Windows, macOS or Linux, and see where your notes are kept.
---

The desktop app is the same Postapad you get in the browser. The difference is that your notes are ordinary Markdown (`.md`) files in a folder you choose. It makes no network requests unless you turn on an optional feature.

The builds are **not code-signed yet**, so your system warns you the first time you open the app. The steps below show how to get past that. If you would rather not run an unsigned app, use the [web app](/manual/web-app/), which works the same way.

## Install

Open the [Releases page](https://github.com/postapad/postapad/releases) and download the file for your computer from the newest release. Or use the [Download](/download/) page.

### Windows

1. Download `Postapad-Setup-<version>.exe` and run it. Windows may say "Windows protected your PC". Choose **More info**, then **Run anyway**.
2. Finish the wizard. Postapad installs for your user account only, so you don't need administrator rights. It appears in the Start menu.

### macOS

1. Download the `.dmg` for your Mac: `mac-arm64` for Apple silicon (M1 or later), or `mac-x64` for an Intel processor. To check, open the Apple menu and choose **About This Mac**.
2. Open the `.dmg` and drag Postapad into **Applications**.
3. Open Postapad. macOS says it cannot check the app for malicious software. Open **System Settings > Privacy & Security**, scroll down to the message about Postapad and click **Open Anyway**. You only need to do this once.

### Linux

- **Debian, Ubuntu and similar:** download the `.deb` and install it with your software center, or run `sudo apt install ./Postapad-<version>-linux-amd64.deb`.
- **Fedora, RHEL and similar:** download the `.rpm` and run `sudo dnf install ./Postapad-<version>-linux-x86_64.rpm`.
- **Other distributions:** download the `.AppImage`, make it executable (`chmod +x Postapad-*.AppImage`) and run it. On Ubuntu 24.04 and later it may not start because of AppArmor; use the `.deb` there.

## Your vault folder

The first time you start Postapad, it asks where your notes live. You can choose any folder you like, for example one inside a synced folder. Or you can use `Documents/Postapad`, which Postapad creates for you. This folder is your vault.

Each note is one `.md` file, and sub-folders are note groups. You can edit the files with other programs. The changes show up in Postapad, and Postapad never overwrites a change it did not expect. Files that are not `.md` are left alone.

Some folders are refused as a vault, such as a whole drive, your home folder itself, or system folders.

In the **File** menu:

- **Open vault folder…** and **Switch vault** change the vault.
- **Reveal in Explorer** (**Reveal in file manager** on macOS and Linux) shows the open note's file. It is also in a note's right-click menu.
- **Check vault…** reads every note file and lists anything that looks wrong. It never changes your files.

## What is stored where

| What | Where |
| --- | --- |
| Notes | Your vault folder, one `.md` file each |
| Attachments | The `attachments` folder inside the vault |
| Trash, note history, labels | The `.postapad` folder inside the vault. Move the whole vault and they come with it. |
| Settings, recent vaults, window position, log files | The app data folder, on this computer only: `%APPDATA%\Postapad` (Windows), `~/Library/Application Support/Postapad` (macOS), `~/.config/Postapad` (Linux) |

The log file contains no note text, titles, file names or folder paths.

## Open with

- **Windows:** right-click a `.md` file in Explorer, choose **Open with** and pick Postapad.
- **Linux:** Postapad shows up under **Open With** in your file manager.
- **macOS:** opening files from Finder is not supported yet.

A file inside your vault opens that note. A file from anywhere else is offered as a new note in your vault. The original file is never changed.

## Other things the desktop app does

- **Remote access.** You can let your other devices open the vault you have open. It is off until you turn it on in **Settings > Remote access**. It can also be reached through the relay of your paired devices, with no network address. See [Remote access from the desktop app](/manual/remote-access/).
- **Sharing relay and QR codes.** The app can connect to a relay you set up, and use your camera to scan a pairing code or notes shown as QR codes. It asks only when you scan, never records, and never uses the microphone. See [Sharing notes and pairing devices](/manual/sharing/).
- **Safe mode.** Start the app with `--safe-mode` on the command line to keep every plugin off until you choose **Restart normally**. See [Plugins](/manual/plugins/).

## Updates

The app only looks for updates when you ask it to (**Help > Check for updates**) or when you turn that on in Settings. A check contacts GitHub (for a new installer) and `postapad.isaack.dev` (for new app content), and nothing else.

- **New installer:** download it from the Releases page and install it the same way as before. On macOS, replace the app in Applications. On Linux, install the new `.deb` or `.rpm`, or swap the AppImage file. Your notes and settings stay.
- **New app content:** sometimes only the part you see and use changes. Then the update window shows its size and what is new. Nothing downloads until you press **Download**. When it is done, press **Reload**. Postapad saves your notes in all windows first. If the new content doesn't start, Postapad goes back to the previous version by itself and tells you once.

## Uninstall

- **Windows:** uninstall Postapad from **Settings > Apps**.
- **macOS:** move Postapad from Applications to the Trash.
- **Linux:** run `sudo apt remove postapad` for the `.deb` or `sudo dnf remove postapad` for the `.rpm`, or delete the AppImage file.

This removes the program only. Your vault folder and the app data folder stay, so installing again picks up where you left off. Delete those folders yourself if you want everything gone.
