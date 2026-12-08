---
title: Sharing notes and pairing devices
description: Send notes as a file, or straight to your own devices. Nothing connects until you set it up.
---

You can share notes in two ways: save them as a file and hand the file over yourself, or pair another device of yours and send notes to it. Both are opt-in. Postapad has no account and no server of its own, so nothing is sent anywhere until you do one of these.

## Share notes as a file

1. Choose **File > Share notes…**, or **Share…** in a note's menu.
2. Under **What to share**, pick **This note**, **Notes listed in the sidebar**, **A group, with its subgroups** or **All notes**.
3. Leave **Include attachments** on if the files should come along.
4. Under **How**, choose **File (.zip)** and press **Save file**.

The zip holds the notes, their attachments and the labels the notes use. The notes inside are ordinary Markdown files, so anyone can open them with an unzip tool and a text editor. Postapad can import the zip like any other import. Importing never overwrites anything: if a note has the same id as one you already have, you choose to keep both or skip it.

### An encrypted file

For a private copy choose **Encrypted file (.zip.age)**. Postapad makes a passphrase for you to copy. You can also choose **Type my own** (at least 12 characters). The file opens only with that passphrase.

:::caution[Keep the passphrase yourself]
Postapad does not keep the passphrase. Write it down and give it to the other person in a different way than the file. Nobody can open the file without it.
:::

The file uses the open [age](https://age-encryption.org) format, so standard age tools can open it with the passphrase too.

## Pair a device

Pairing lets two of your devices recognise each other. Once paired, you can send notes between them and [edit a note together](/manual/live/). Pairing is done once per device.

1. Open **Settings** and go to **Sharing**.
2. Under **Relays**, add the address of a relay you trust and turn it on. A relay is a small server that only helps two devices find each other. See [Run your own server and relay](/manual/self-hosting/). After you turn a relay on, press **Reload now**. The app reloads once, and saves everything first.
3. In the **Paired devices** section just below, choose **Pair a device…** and pick a way:
   - **Show a code** on one device and **Enter a code** on the other. The code works once.
   - **Show a QR code** on one device and **Scan a QR code** on the other.
   - **Swap codes face to face**. Each device shows a code and scans the other's. This needs no network and no relay.
4. Check that the **fingerprint** reads the same on both screens if you want to be sure it is the right device.

A device only gets its keys when you pair the first one. Nothing is created or contacted before that. You can rename or remove a paired device at any time.

Scanning uses the camera, and only while you scan. The camera is only requested when you scan, and your browser or operating system asks for permission. Postapad never records, and never uses the microphone.

## Send notes to a paired device

1. Choose **File > Share notes…**, pick the notes, and under **How** choose **Send to a paired device**.
2. Pick the device and press **Send**.

The other device needs Postapad open. It either has **File > Receive from devices…** open, or has **Receive while the app is open** turned on in **Settings > Sharing**. It sees who wants to send what, and presses **Accept** or **Decline**.

- Notes are encrypted on your device and only the other device can read them.
- They travel directly when the two devices can reach each other. If not, Postapad asks before it goes through the relay. The relay only passes encrypted bytes along and cannot read them.
- What arrives waits in the **Received** list until you press **Import**. Notes you already have are skipped, and a changed note is kept as a copy, so nothing on the receiving device is overwritten. You can also **Keep** or **Remove** a received item without importing it.
- If the connection drops, sending picks up where it stopped.

## What goes over the network

By default, nothing. Postapad has no relay of its own. A connection to a relay happens only after you add one and turn it on, and only when you pair, send or receive. The app tells you the relay's name and asks before it connects.

A relay can see roughly when devices connect and how much they send. It cannot see note text, titles, attachments, passphrases or keys. The relay kit's README lists exactly what it sees. Sending to a device on the same network may skip the relay entirely.
