---
title: Plugins
description: Add views, commands, importers and AI skills. Each plugin runs in a locked box and can do only what you allow.
---

Plugins add things to Postapad: a new view, a command, an importer or exporter, a small panel, or AI skills. They are optional. With none installed, nothing changes.

Each plugin runs in a locked box, called a sandbox. It cannot touch your notes, your storage or the network by itself. It can only do what you approve when you install it. The box is not a perfect wall, though: read [A plugin that reads your notes can pass them on](#a-plugin-that-reads-your-notes-can-pass-them-on) before you allow one. For a list of the plugins the project publishes, see the [plugin index](/manual/plugins-index/).

## Postapad's own plugins

Postapad has four plugins of its own: **Cat**, **Kanban**, **Gantt** and **Stickies**. They will come built into the app once signed plugin packages are ready. Then they are checked when the app is built, work offline and appear in your plugin list, you turn on the ones you want, and anything you turn off or remove stays that way. Until then the app's plugin list starts empty and the cat is away; everything else works the same, and you can still install plugins from a file.

- **Cat** lives in a small strip under the note list. It naps, plays, eats, likes to be petted and notices when you are typing. Its size and look are in the paw menu in the strip. The old Fun section in Settings is gone.
- **Kanban** shows a board of columns made from labels, checkboxes or a note property.
- **Gantt** shows notes and items that have start and due dates as a timeline. Drag the bars to reschedule.
- **Stickies** shows your pinned notes as a wall of colourful stickies, made for the phone.

## Install a plugin

1. Open **Settings > Plugins**.
2. Choose **Install from file** and pick a `.postapad-plugin` file, or drop one on the window.
3. The install window shows the plugin's name, publisher, version, size and signature, what it adds, and the permissions it asks for. Read it, then press **Allow and install**.

The **Signature** line is one of three things:

- **Signed by Postapad.** A plugin the project signed.
- **Signed, publisher not verified.** The file has a valid signature, but Postapad cannot tell who the publisher really is. The signature only proves that the file was not changed, and that an update comes from the same key.
- **Not verified.** There is no signature.

For both of the last two, the window says that Postapad has not checked the plugin and that it runs as trusted code on this device. Allow it only if you trust who made it and where the file came from. In the desktop app, you can also install from a link. Postapad first names the address in a system dialog and downloads the file only if you agree. It then shows the same install window, and nothing is installed until you allow it.

A package whose signature does not match is refused. A name that Postapad keeps for its own plugins (such as `cat` or `kanban`) installs only with Postapad's signature.

When a plugin is updated and asks for more permissions than before, it stays off until you approve the new ones.

### Updating, older versions and replacing

An update has to come from the same signing key as the copy you have. The whole key is compared, not a short form. A plugin with the same name from a different publisher is refused: uninstall the first one if you really want to replace it. An unsigned plugin can replace an unsigned one, after you confirm.

Two boxes in the install window need your tick before you can go on:

- **Install the older version anyway.** Shown when the file is older than the one you have.
- **Delete it and install.** Shown when a plugin of the same name from another publisher was uninstalled earlier and left saved data here. The new plugin cannot take that data over, so it has to be deleted first. Your notes are never touched, and nothing is deleted unless you tick the box.

## A plugin that reads your notes can pass them on

A plugin has no network of its own, and Postapad checks every request it makes. But a browser cannot close every way out. Postapad takes several steps to close the ones it can, and they are best effort, not a guarantee. A plugin that can read your notes could still send what it reads somewhere.

So the rule is simple. A plugin with **Read the full text of your notes** or **Read the titles, tasks and labels of all your notes** can leak what it reads. For a plugin that Postapad did not sign, the install window says this out loud. Allow such a plugin only if you would trust its maker with those notes. A plugin without those permissions sees no note data.

## Permissions

You see the list when you install, and you can review it later in **Settings > Plugins**, or turn the plugin off or uninstall it. A plugin with no special permissions can still show a view or a command.

| It can | What that means |
| --- | --- |
| Read the titles, tasks and labels of all your notes | A summary of all your notes, and changes to it |
| Read the full text of your notes | Marked sensitive |
| Change tasks and labels in your notes | Small guarded edits that refuse to act on stale data. It cannot rewrite whole notes. |
| Create new notes | Always in a new group |
| Keep its own data on this device | Its own small store, 5 MiB by default |
| Know when you are typing and which note is open | Never the text |
| Send requests to your AI provider | Answers come back as suggestions that you accept or reject. The plugin never sees your keys. |
| Read the history record's latest entry and add anchor records | Used by plugins that anchor your tamper-evident history |
| Connect to the websites listed | Marked sensitive. Takes effect after the app reloads. |

If a plugin adds an exporter, it needs the permission to read the full text of your notes. Each time you export, Postapad asks which notes to give it for that export, and that export receives only those notes. Choose only notes you are willing to trust it with.

A plugin can be allowed to connect only to the websites it lists, and Postapad checks each request itself. Requests carry no cookies or sign-ins.

## Manage plugins

**Settings > Plugins** lists each plugin with its status: on, off, waiting for your approval, stopped, damaged, or needing a different version of Postapad. You can turn plugins on and off, review their permissions, and uninstall them.

Uninstalling keeps the plugin's data. It is removed only when you choose **Remove plugin data**. Plugin code is stored on each device and is not part of your vault, so a synced vault never carries code to another device. A plugin's own data, such as a board layout, is kept inside the vault's `.postapad` folder in the desktop app.

If a plugin stops answering, the view says so and offers **Restart** or **Disable**.

While a plugin view has the keyboard, shortcuts it does not use, such as ones with Ctrl or Alt, still work in the app. Plain typing is never passed on, and a forwarded key never runs a command that changes your notes or accepts a suggestion.

## Importers, exporters and AI skills from plugins

A plugin can add formats to **File > Import from** and **Export to**, next to the built-in ones. They show the same report afterwards. See [Importing and exporting notes](/manual/import-export/).

A plugin can also bring its own AI skills. They appear in the AI skills window with the plugin's name, and you can run them like the built-in ones. They are only instructions and never run code. **Copy to my skills** makes an editable copy of your own that stays even if you turn the plugin off.

## Safe mode

If something goes wrong, choose **Help > Restart in safe mode**. Postapad starts with every plugin turned off. A banner says safe mode is on, and **Restart normally** brings plugins back. If the app fails to finish starting twice in a row, it offers safe mode on its own. In the desktop app you can also start it with `--safe-mode` on the command line. Your plugins, permissions and data are untouched.

## What goes over the network

Nothing, by default. A plugin has no network of its own. It can reach a website only if its manifest lists that address and you allowed it, and the app then makes the request for it. Built-in plugins ask for no network at all. The sandbox, the checks and the full API are written down on GitHub in [PLUGINS.md](https://github.com/postapad/postapad/blob/main/docs/PLUGINS.md) (English).
