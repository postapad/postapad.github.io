---
title: Run your own server and relay
description: Set up a Postapad server for a team, or a relay for pairing, with Docker or Cloudflare.
---

These two small programs are separate from the app. You only need them if you want to. Both come as kits on GitHub with step-by-step instructions that take about 15 minutes.

| | What it is for | Needs |
| --- | --- | --- |
| **Server** ([postapad-server](https://github.com/postapad/postapad-server)) | A team edits the same notes. Notes live as plain Markdown files in a folder on the server. | Docker, and a domain name with ports 80 and 443 open, or a Tailscale account |
| **Relay** ([postapad-relay](https://github.com/postapad/postapad-relay)) | Your devices find each other and send notes when they cannot reach each other directly. | A free Cloudflare account, or Docker with a domain name |

## The server

The server runs in Docker with HTTPS. Devices sign in with their own keys, with no passwords. Each person has a role per vault: owner, editor or viewer.

1. Get the kit and set your domain in `.env`.
2. Initialise it once. This creates the server's keys and prints its **fingerprint**. Keep it, because devices check it when they first connect.

   ```sh
   docker compose run --rm server serve init --bind 0.0.0.0:8787 --public-url https://postapad.example.com
   ```

3. Start it with `docker compose up -d`.
4. Check it: `https://postapad.example.com/v1/info` should answer with the same fingerprint.

For a private setup, a Tailscale variant is included. Then only devices on your tailnet can reach the server.

### Invite people

Create an invite for a vault. The first invite for a new vault creates it and is for its owner, so make that one for yourself.

```sh
docker compose run --rm server serve invite --vault team-notes
```

The command prints a code once, with the server address and fingerprint. Send all three to the person joining. They follow [Opening a vault on a server](/manual/remote-vaults/). A code works once and expires after 10 minutes by default. Later invites default to the editor role, and you can choose `--role owner`, `--role editor` or `--role viewer`. Owners can also create invites and manage members from inside the app.

### Your data

Everything is in the `data` volume: your vaults as plain Markdown folders, the server's private keys, the member list and `server.toml`. Back up the whole volume and keep the backup private, because it contains the keys. Update with `docker compose pull` and `docker compose up -d`.

The server never logs note text, keys, invite codes or client addresses. Whoever has access to the machine can read the vaults, so choose a machine you trust.

## The relay

A relay is a small server that lets two of your devices find each other and set up a connection. Notes are encrypted before they leave your device, and the relay carries only encrypted bytes. It never has the keys. If the operator turns on the forwarder, the relay can also pass encrypted data along when a direct connection is impossible. It is off by default.

**What it can see:** the network address of each connected device (kept in memory for rate limits, not written to logs), room identifiers, and when messages are sent, roughly how big they are and how many devices are in a room.

**What it cannot see:** note text, titles, attachments, the digits of a pairing code, passphrases or keys.

### On Cloudflare (free, nothing to run)

You need Node.js and a free Cloudflare account.

```sh
git clone https://github.com/postapad/postapad-relay.git
cd postapad-relay
npx wrangler login
./deploy.sh
```

On Windows, run `.\deploy.ps1` instead. The script downloads the release, checks its checksum and deploys it. At the end it prints a `wss://` address.

### In Docker

You need a Linux server with Docker, a domain name that points at it, and ports 80 and 443 open. Copy `.env.example` to `.env`, set `POSTAPAD_DOMAIN`, copy `relay.example.toml` to `relay.toml`, then run `docker compose up -d`. Caddy gets and renews the certificate by itself. `https://<your domain>/healthz` should answer `ok`.

### Connect Postapad to it

Open **Settings > Sharing**, paste the `wss://` address under **Relays**, press **Add relay**, and turn it on. Then press **Reload now**: the app reloads once, and saves what you have open first. Then you can [pair a device](/manual/sharing/). Postapad has no relay of its own, so nothing connects until you add one.

By default anyone who knows a relay's address can use it, within rate limits. The kit explains how to switch on token mode so that only your devices can.
