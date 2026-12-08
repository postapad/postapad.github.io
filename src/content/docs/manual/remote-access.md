---
title: Remote access from the desktop app
description: Open your desktop vault from your other devices. Off until you turn it on.
---

The desktop app can let your other devices open and edit the vault it has open, while Postapad is running there. Only devices you invite can join, and every connection is encrypted. It is off by default, and it appears only in the desktop app, not in the browser.

## Turn it on

1. Open the vault you want to share, then open **Settings > Remote access**.
2. Turn on **Let invited devices connect**. The page now shows the address it listens on and the **Fingerprint**.
3. Under **Invite a device**, choose what the device may do (**Can edit** or **Can view**) and how long the code is valid (10 minutes, 1 hour or 1 day), then press **Create invite code**.
4. Give the code, the address and the fingerprint to the other device. The code is shown only once and works once.
5. On the other device, choose **Connect to vault…** and follow [Opening a vault on a server](/manual/remote-vaults/).

You can edit the same notes from both sides while the desktop app runs. A change made on a remote device shows up in your desktop windows, and the other way round.

## Who can reach it

At first only this computer can connect. To let other devices in, pick where Postapad listens under **Listen on**:

- **This computer only** (the default).
- **Tailscale address**, which uses this computer's Tailscale address.
- **All networks (LAN)**.

For the last two, Postapad first asks you in a system dialog, because a yes opens a port. Devices other than this computer connect only over HTTPS, so put HTTPS in front of it.

### Using Tailscale

The simple way is to keep **This computer only**, turn remote access on, and run the command that the settings show in a terminal on this computer. It is `tailscale serve` with your port, and it needs HTTPS to be enabled for your tailnet. Your other devices then connect to `https://<this computer's name>.<your tailnet>.ts.net`. Tailscale shows the exact address. Compare the fingerprint when a device joins. `tailscale serve reset` turns it off again.

## Through your paired devices' relay

If you do not want to deal with network addresses, you can reach your home computer through the relay of your [paired devices](/manual/sharing/).

1. On the desktop app, turn on **Settings > Remote access** and **Also reachable through paired devices' relay**, then create an invite code for the other device.
2. On that device, choose **Connect to vault > A paired computer**, enter the code once, and open the vault to browse and edit it.

Pairing alone gives no access. The device has to be invited as well. This is off until you turn it on, and it works for as long as Postapad is running on the computer. A relay must be on in **Settings > Sharing** on both devices.

If it does not connect, the app tells you why:

- **That computer did not answer.** Postapad must be running there with remote access on and **Also reachable through paired devices' relay** switched on, and a relay must be enabled on both devices.
- **Paired but not a member.** This device is paired with that computer but was never invited. Ask its owner for an invite code (**Settings > Remote access**) and enter it.

Once you are in, the vault shows as offline if the link drops, and a request that gets no answer ends as "not sure it was saved" instead of hanging.

## Manage who has access

**Devices with access** lists every device that joined. You can change what a device may do, or press **Remove access** at any time. Invites that are still waiting can be cancelled with **Cancel invite**. You are the only owner. Invites are for editors or viewers.

Turning remote access off ends every connection but keeps every edit. Devices that joined keep working when you turn it on again, and the fingerprint stays the same. You can also close it by closing the app or switching vaults.

## Good to know

- Other websites cannot reach the port to probe it. The port answers web pages only from the Postapad app.
- Devices that come in through Tailscale or through the relay do not share one allowance of tries. Each device has its own.
- Invites are for editors or viewers. The desktop user stays the only owner.

## What goes over the network

By default, nothing listens. Only after you turn it on does the app listen on one port, and only on this computer unless you chose otherwise. The port serves the server's public fingerprint and the encrypted session for members and invite holders. It serves no web page, no file list and no admin controls. Invites and members are managed inside the app, never over the network. The server's private key is kept in the app's data folder, outside your vault. If you also turned on **Also reachable through paired devices' relay**, the app stays in your paired devices' relay rooms while it runs. The relay sees only encrypted bytes.
