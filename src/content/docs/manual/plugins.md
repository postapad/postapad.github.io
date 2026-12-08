---
title: Plugins
description: Add views, commands, importers and AI skills. Each plugin runs in a locked box and can do only what you allow.
---

Plugins add things to Postapad: a new view, a command, an importer or exporter, a small panel, or AI skills. They are optional. With none installed, nothing changes.

Each plugin runs in a locked box, called a sandbox. It cannot touch your notes, your storage or the network by itself. It can only do what you approve when you install it. For a list of the plugins the project publishes, see the [plugin index](/manual/plugins-index/).

## Built-in plugins

Postapad comes with its own plugins built in: **Cat**, **Kanban**, **Gantt** and **Stickies**. They are checked when the app is built, work offline and appear in your plugin list. You turn on the ones you want. Anything you turn off or remove stays that way.

- **Cat** lives in a small strip under the note list. It naps, plays, eats, likes to be petted and notices when you are typing. Its size and look are in the paw menu in the strip. The old Fun section in Settings is gone.
- **Kanban** shows a board of columns made from labels, checkboxes or a note property.
- **Gantt** shows notes and items that have start and due dates as a timeline. Drag the bars to reschedule.
- **Stickies** shows your pinned notes as a wall of colourful stickies, made for the phone.

## Install a plugin

1. Open **Settings > Plugins**.
2. Choose **Install from file** and pick a `.postapad-plugin` file, or drop one on the window.
3. The install window shows the plugin's name, publisher, version, size and signature, what it adds, and the permissions it asks for. Read it, then press **Allow and install**.

If Postapad has not checked the plugin, the window says so. Allow it only if you trust where the file came from. A package whose signature does not match is refused. In the desktop app a plugin can also be fetched from a link. Postapad first asks you in a system dialog that names the address, downloads it without cookies or saved sign-ins, and then shows the same install window.

When a plugin is updated and asks for more permissions than before, it stays off until you approve the new ones.

## Permissions

You see the list when you install, and you can change it later in **Settings > Plugins**. A plugin with no special permissions can still show a view or a command.

| It can | What that means |
| --- | --- |
| Read the titles, tasks and labels of your notes | A summary of all your notes, and changes to it |
| Read the full text of your notes | Marked sensitive |
| Change tasks and labels in your notes | Small guarded edits that refuse to act on stale data. It cannot rewrite whole notes. |
| Create new notes | Always in a new group |
| Keep its own data on this device | Its own small store, 5 MiB by default |
| Know when you are typing and which note is open | Never the text |
| Send requests to your AI provider | Answers come back as suggestions that you accept or reject. The plugin never sees your keys. |
| Connect to the websites listed | Marked sensitive. Takes effect after the app reloads. |

A plugin can be allowed to connect only to the websites it lists, and Postapad checks each request itself. Requests carry no cookies or sign-ins.

## Manage plugins

**Settings > Plugins** lists each plugin with its status: on, off, waiting for your approval, stopped, damaged, or needing a different version of Postapad. You can turn plugins on and off, review their permissions, and uninstall them.

Uninstalling keeps the plugin's data. It is removed only when you choose **Remove plugin data**. Plugin code is stored on each device and is not part of your vault, so a synced vault never carries code to another device. A plugin's own data, such as a board layout, is kept inside the vault's `.postapad` folder in the desktop app.

If a plugin stops answering, the view says so and offers **Restart** or **Disable**.

## Importers, exporters and AI skills from plugins

A plugin can add formats to **File > Import from** and **Export to**, next to the built-in ones. They show the same report afterwards. See [Importing and exporting notes](/manual/import-export/).

A plugin can also bring its own AI skills. They appear in the AI skills window with the plugin's name, and you can run them like the built-in ones. They are only instructions and never run code. **Copy to my skills** makes an editable copy of your own that stays even if you turn the plugin off.

## Safe mode

If something goes wrong, choose **Help > Restart in safe mode**. Postapad starts with every plugin turned off. A banner says safe mode is on, and **Restart normally** brings plugins back. If the app fails to finish starting twice in a row, it offers safe mode on its own. In the desktop app you can also start it with `--safe-mode` on the command line. Your plugins, permissions and data are untouched.

## What goes over the network

Nothing, by default. A plugin has no network of its own. It can reach a website only if its manifest lists that address and you allowed it, and the app then makes the request for it. Built-in plugins ask for no network at all. The sandbox, the checks and the full API are written down on GitHub in [PLUGINS.md](https://github.com/postapad/postapad/blob/main/docs/PLUGINS.md) (English).
