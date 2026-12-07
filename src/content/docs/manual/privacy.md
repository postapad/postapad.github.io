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
| Video players | Off by default. A YouTube or Vimeo link gets a placeholder, and the player loads only when you click it | YouTube (privacy-enhanced mode) or Vimeo |
| Update check (desktop app) | When you choose Help > Check for updates, or at start if you turned that on in Settings (off by default) | GitHub Releases |
| App content updates (desktop app) | When that same check finds a newer version and you press Download | `postapad.isaack.dev` |

## Good to know

- **Link previews** are off by default and fetch nothing. They show the link text and the website's name.
- **Links in notes** open outside the app, in your browser. Postapad does not fetch pages, titles, icons or images that a note points to.
- **Desktop updates are signed.** The app checks a signature on every app content update before it uses it. It never downloads an installer by itself. "Download installer" opens the release page in your browser.
- **Your key** for AI or GitHub stays on your device. See [AI](/manual/ai/) and [Back up to GitHub](/manual/git-backup/).

The full technical details are on GitHub in [SECURITY.md](https://github.com/postapad/postapad/blob/main/docs/SECURITY.md). To report a security problem, use a private GitHub security advisory.
