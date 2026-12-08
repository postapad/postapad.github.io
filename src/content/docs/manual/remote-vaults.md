---
title: Opening a vault on a server
description: Connect to notes kept on a Postapad server that you or your team run.
---

Besides the notes on your own device, Postapad can open notes kept on a Postapad server that you or your team run. The notes live as plain Markdown files on that server. Your notes on this device stay as they are.

You need three things from whoever runs the server: its **address**, an **invite code**, and the server's **fingerprint**. To set up a server yourself, see [Run your own server and relay](/manual/self-hosting/). To open the vault of a desktop computer at home, see [Remote access from the desktop app](/manual/remote-access/).

## Connect

1. In the web app, open the profile menu and choose **Connect to vault…**.
2. Enter the **Server address**. Use the `https://` address of the server. Plain `http://` works only for a server on this computer.
3. Compare the **fingerprint** the server shows with the one that came with your invite, then tick **I compared it and it is the same**. Or paste the fingerprint from your invite and let the app compare it for you. If they differ, stop. You are not talking to the server you were invited to. The fingerprint you compared is the one the app trusts from then on. It does not ask the server for it a second time.
4. Enter the **Invite code** and a **Name of this device**. The server's member list shows that name.
5. Press **Join**.

The vault then shows up under **Vaults on your servers**, where you can press **Open**, and in the profile menu. To get back to the notes on this device, pick your own profile in the profile menu. If the connection to the server ends, a bar offers **Back to my notes**.

To keep your notes private, the app only contacts a server it knew when the page loaded. When you enter the address of a new server, the app asks you to reload once before it contacts that server. It saves what you have open first, then brings you back to compare the fingerprint and join.

## What you can do

Each person has a role per vault. The owner can do everything, an editor can read and write, and a viewer can only read. If you can only read a vault, a message at the top says so.

If the server cannot be reached, a bar tells you that editing is paused and that what you see may be out of date, and it keeps trying. Press **Try now** to try again at once.

If the connection drops before the server answers, the invite may already have been used. Look in the vault menu, and if the vault is not there, ask for a new invite. A code works once, and a server only accepts a new device that has one. A device is recognised by its own key, not by a password.

Text you have typed but not saved yet is kept apart for every server vault, so text from one vault is never offered to another. A request that gets no answer ends as "not sure it was saved" instead of hanging.

### Blocked notes

An owner can switch on **Block others' edits** for a note. Then only owners can change it. Everyone else sees that editing is switched off by the owner, and can still read the note live.

Actions on a group follow the same rule. If a group, or any group below it, holds a blocked note, someone who is not an owner cannot rename or trash that group. The whole action is refused, and nothing is skipped or half done.

## Forget a vault

**Forget on this device…** removes the vault from this device only. Nothing is deleted on the server. If the server no longer knows your device, or you were removed, the app tells you, and you can ask for a new invite.

## Which websites can connect to a server

A server answers web pages only from the Postapad app, so other websites cannot probe it. This does not stop members or change who may join: their keys still decide everything. If you run a server and serve your own copy of the web app, see [Run your own server and relay](/manual/self-hosting/).

## What goes over the network

Nothing, until you join a server. After that, the app talks only to the servers you joined, over an encrypted connection. Each connection checks the server's key against the fingerprint saved when you joined, so a different server is refused. A server's operator can read the notes stored on it, because they live there as files.
