---
title: Privacy and network use
description: What Postapad sends over the network, and when.
---

Postapad has no account. It has no analytics. It loads no fonts or scripts from other sites. Out of the box it makes no requests to other servers. Your notes stay on your device.

A few features do use the network. Each is opt-in, and each tells you where it connects.

| Feature | When it connects | Where |
| --- | --- | --- |
| [AI](/manual/ai/) | Only after you turn it on, add a provider and start a task | The providers you set up |
| [Git backup](/manual/git-backup/) | Only after you connect a repository, when you press Sync | GitHub (`api.github.com`) |
| AI web search | Only after you turn on **Let the AI search the web**, and you choose it for a message, skill or task | Anthropic (with Claude), or the search server you set up |
| [Sharing and pairing](/manual/sharing/) | Only after you add a relay and turn it on, when you pair, send, receive or edit together. With **Receive while the app is open** on, it stays connected while Postapad is open | The relay you added (a small server that only passes encrypted data) |
| [A vault on a server](/manual/remote-vaults/) | Only after you join a server with an invite | The server you joined |
| [Remote access](/manual/remote-access/) (desktop app) | Nothing listens until you turn it on. Then it listens on this computer, or where you choose | Your invited devices |
| [Plugins](/manual/plugins/) | Never by themselves. A plugin can reach a website only if it lists it and you allowed it. | The websites you allowed |
| Video players | Off by default. A YouTube or Vimeo link gets a placeholder, and the player loads only when you click it | YouTube (privacy-enhanced mode) or Vimeo |
| Update check (desktop app) | When you choose Help > Check for updates, or at start if you turned that on in Settings (off by default) | GitHub Releases |
| App content updates (desktop app) | When that same check finds a newer version and you press Download | `postapad.isaack.dev` |

## Good to know

- **Sharing as a file or as QR codes uses no network.** Nothing connects, and you hand the file or show the codes yourself. A file can be locked for your paired devices only. Then it opens on those devices without a passphrase, and not even the sender can open it again.
- **Sharing is end-to-end encrypted.** Notes you send to a paired device or edit together are encrypted on your device. A relay passes encrypted bytes and cannot read them. It can see roughly when devices connect and how much they send.
- **A server you run or join** keeps the notes as plain files on that machine, so whoever runs it can read them. Devices sign in with their own keys, and a device checks the server's fingerprint.
- **Plugins** run in a locked box with no network of their own and no access to your storage. They can do only what you approve. A browser cannot close every way out, though, so a plugin that can read your notes could still pass what it reads on. Allow that only for plugins whose maker you trust, and know that plugins marked "Not verified" or "Signed, publisher not verified" run as trusted code.
- **A relay that asks for an access token** gets it only in the first message on the connection. The token stays on this device and is not part of your exported settings.
- **Reminders** are shown by the app on your device. Nothing is sent to a server.

- **Link previews** are off by default and fetch nothing. They show the link text and the website's name.
- **Links in notes** open outside the app, in your browser. Postapad does not fetch pages, titles, icons or images that a note points to.
- **Desktop updates are signed.** The app checks a signature on every app content update before it uses it. It never downloads an installer by itself. "Download installer" opens the release page in your browser.
- **Your key** for AI or GitHub stays on your device. See [AI](/manual/ai/) and [Back up to GitHub](/manual/git-backup/).

The full technical details are on GitHub in [SECURITY.md](https://github.com/postapad/postapad/blob/main/docs/SECURITY.md). To report a security problem, use a private GitHub security advisory.
