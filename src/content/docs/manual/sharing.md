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

### An encrypted file for paired devices only

Choose **Encrypted file for paired devices only** if the file should open without anyone typing a passphrase. Under **Only these devices can open it**, tick the paired devices. Postapad on those devices opens the file with its own key.

:::caution[You cannot reopen it yourself]
A file locked for other devices opens only on those devices. Your own device cannot open it again, and neither can anyone else. If you want a copy for yourself, save a second file as a plain zip or with a passphrase. Removing a paired device later does not stop it from opening a file that was already locked for it.
:::

## Share as QR codes

For a few notes, you can pass them without any file or relay. In **File > Share notes…**, choose **Show as QR codes (another device scans them)**. Postapad shows an animated QR code. On the other device, choose **File > Scan QR codes…** (or **Scan QR codes** in the Receive window) and point its camera at the screen.

- Without a lock, anyone whose camera can see the codes can read the notes. Tick **Lock for paired devices** if others might see the screen. Then only the devices you pick can open them.
- Attachments are left out of QR codes unless you tick **Include attachments** again.
- QR codes suit a few notes. A large share can take minutes to scan, and one that is too large is refused with a message to send it as a file or to a paired device.
- If the scan does not match its checksum, start again from the beginning.

## Open a share file

A share file you saved, plain or encrypted, opens from the Receive window. Choose **File > Receive from devices…**, then under **Without a relay** press **Open a share file…** and pick the file.

- A file made with a passphrase asks for it (**Passphrase for this file**). A wrong one says so, and nothing changes.
- A file locked for paired devices opens on those devices only. On any other device you see "This file was locked for another device."
- A zip that is not a Postapad share file is not opened here. Use **File > Import** for other zip files.
- Opening never overwrites a note. If a note has the same id as a different note you have, you choose **Keep both (the received note gets a new id)** or **Skip those notes**.

## Pair a device

Pairing lets two of your devices recognise each other. Once paired, you can send notes between them and [edit a note together](/manual/live/). Pairing is done once per device.

1. Open **Settings** and go to **Sharing**.
2. Unless you swap codes face to face, which needs no relay, go to **Relays** and add the address of a relay you trust and turn it on. A relay is a small server that only helps two devices find each other. See [Run your own server and relay](/manual/self-hosting/). After you turn a relay on, press **Reload now**. The app reloads once, and saves everything first.
3. In the **Paired devices** section just below, choose **Pair a device…** and pick a way:
   - **Show a code** on one device and **Enter a code** on the other. The code works once.
   - **Show a QR code** on one device and **Scan a QR code** on the other.
   - **Swap codes face to face**. Each device shows a code and scans the other's. This needs no network and no relay.
4. Check that the **fingerprint** reads the same on both screens if you want to be sure it is the right device.

A device only gets its keys when you pair the first one. Nothing is created or contacted before that. You can rename or remove a paired device at any time. Removing a device removes it on this device only. The other device still holds your keys until you remove it there too, and nothing tells it. If a device is lost, remove it on every device you still use.

### A relay that asks for a token

Some relays only accept devices that give an access token. In **Settings > Sharing**, type the token in **Access token (only if the relay asks for one)** next to the relay and press **Save token**. The token stays on this device. It is not part of your exported settings and is never put in the address. **Forget token** removes it. If a relay needs one and you have none saved, pairing says: "This relay needs an access token. Add it next to the relay in Settings, then start again."

### If pairing does not work

- **The relay is busy.** The relay is busy right now, or it has already given this device as many codes as it allows. Wait a minute and try again. A code that turns out to be taken is replaced by a new one automatically.
- **The relay in a QR code is not one you use yet.** A QR code can name a relay that is not in your list. Postapad never trusts that on its own. It asks whether to add the relay and turn it on, reloads once, and then you scan the code again.
- **A different device with a name you already paired.** If a device that says it is "Laptop" has a different key from the "Laptop" you paired before, a prompt shows both fingerprints and changes nothing. Compare the two fingerprints with the devices in front of you. Press **Keep the paired device** to stay with the old one, or **Replace it with the new device** only if you are sure the old device is gone and the new one is really yours.
- **A wrong code.** One code is one guess. If the code does not match, nothing is paired on either side. Start again with a new code.

Scanning uses the camera, and only while you scan. The camera is only requested when you scan, and your browser or operating system asks for permission. Postapad never records, and never uses the microphone. The desktop app can scan too, and it can connect to a relay you set up.

## Send notes to a paired device

1. Choose **File > Share notes…**, pick the notes, and under **How** choose **Send to a paired device**.
2. Pick the device and press **Send**.

The other device needs Postapad open. It either has **File > Receive from devices…** open, or has **Receive while the app is open** turned on in **Settings > Sharing**. It sees who wants to send what, and presses **Accept** or **Decline**.

- Notes are encrypted on your device and only the other device can read them.
- They travel directly when the two devices can reach each other. If not, Postapad asks before it goes through the relay. The relay only passes encrypted bytes along and cannot read them.
- What arrives waits in the **Received** list until you press **Import**. Notes you already have are skipped, and a changed note is kept as a copy, so nothing on the receiving device is overwritten. You can also **Keep** or **Remove** a received item without importing it.
- If the connection drops, sending picks up where it stopped.

### Cancel, retry and unfinished transfers

- While something is coming in, you can press **Cancel** in the Receive window. The sender can also press **Stop sending**.
- If a received share only partly fits in storage, it stays in **Received**. The message says what was stored and what was not. Free some space, then press **Retry**, which stores only what is missing. Nothing is lost.
- If a transfer cannot fit at all, it is refused right away, and a message says that storage is probably full.
- **Unfinished transfers** lists shares that never fully arrived, with their size and age. They take up room on this device. Press **Discard** to remove one. None of your notes are lost, and the sender can send it again. Unfinished transfers also remove themselves after 7 days.

## What goes over the network

By default, nothing. Postapad has no relay of its own. A connection to a relay happens only after you add one and turn it on, and only when you pair, send or receive, or while **Receive while the app is open** is on. The app tells you the relay's name and asks before it connects.

A relay can see roughly when devices connect and how much they send. It cannot see note text, titles, attachments, passphrases or keys. The relay kit's README lists exactly what it sees. Sending to a device on the same network may skip the relay entirely, and sharing as QR codes or as a file uses no relay at all.
