---
title: AI (optional)
description: Use your own AI provider to organize, tidy and find links. Off until you turn it on.
---

AI features are off by default. Until you turn them on and add a provider, Postapad makes no AI requests and shows no AI controls.

## Turn it on

1. Open Settings and go to **AI**.
2. Turn on **Use AI features**.
3. Press **Add provider**. You can use Claude (Anthropic), OpenAI, an OpenAI-compatible server, or a local model such as Ollama or LM Studio.
4. Enter your own key, then pick a model.

Your key stays on this device. In the web app it is forgotten when you close or reload, unless you turn on **Remember on this device**. Then it is kept, encrypted, in this browser. On the desktop it is kept in your system's keychain. Keys never end up in settings or exports.

Requests go only to the providers you set up, and only when you start a task. Under **AI > AI settings** you can tune how a model answers.

## The AI panel

The **AI** menu has tasks you can run on the open note:

- **Organize this note with AI**
- **Restyle the selection with AI**
- **Find links to other notes with AI**
- **Suggest a title with AI**
- **Prepare this note for Beamer slides with AI**
- **Polish and check the selection with AI**: fixes spelling, grammar and awkward wording in the selected text, then a second pass checks that the meaning, facts, names and numbers stayed the same before you see the result.

The AI panel shows your tasks. It can sit under the editor, in the right sidebar, or in a window of its own for a second screen. Choose where from the AI menu. **AI > Cancel all AI tasks** stops whatever is still running, and **Remove finished AI tasks** clears the list.

Long notes are read in full. If one is too long for a model, you are told. The end is not quietly dropped.

## Skills

Each task is a skill, which is a set of instructions the AI follows. Open **AI > AI skills...** to edit the built-in ones or add your own. Your edits are saved inside your vault, so they travel with it, and you can reset one to the built-in text.

Built-in skills beyond the basic tasks include **Kanban from this note**, **Find dates** and **Review to tasks**. Skills you edit or add also travel with your Git backup and with the MCP server. A skill that a sync moved to the trash, or that you removed, is listed under **Removed skills**, where you can **Restore** it. [Plugins](/manual/plugins/) can bring their own skills too. They show with the plugin's name, and **Copy to my skills** makes a copy you can edit.

## Searching the web

AI can search the web, but only if you allow it. It is off until you turn on **Let the AI search the web** in Settings > AI, and then you choose it again for each message. A skill can allow it too with **May search the web when it runs**.

- With Claude, the search runs on Anthropic's side. The searches are listed under the answer, but the app cannot show a search before it is made.
- With other providers, you add the address of your own search server (SearXNG). The app sends the search words to that server only. It does not download web pages, only the short texts the server returns.
- **Ask me before each search** shows the search words first, and you can change them or press **Stop searching**.

Words from your message can end up in a search, so use it only for things you are happy to look up. A search is never started unless you turned this on.

## Ideas (Dreaming)

If you turn on **Let the AI suggest ideas for my notes (Dreaming)**, the **Ideas** tab can look through your notes when you press **Look for ideas**. It suggests small changes, such as a label, a link, a merge of duplicates or a move to a group. The notes it looks at are sent to your AI provider. Nothing changes until you accept an idea, and accepting one saves a restore point of the note first. You can leave groups out so they are never used.

## Suggestions change nothing until you accept them

A suggestion appears in the note. Press <kbd>Alt+Enter</kbd> to accept it, or <kbd>Esc</kbd> to leave it out. One undo takes an accepted suggestion back.

## Titles

Notes without a good title can get one. Postapad shows a main idea and two others to choose from. Only when you turn on **Suggest titles for untitled notes**, the text of an untitled note you edited is also sent to your provider when you leave it. That setting is off by default. The idea shows quietly above the note and is used only if you accept it.

## Chat

The **Chat** tab lets you talk with a model. Your notes are shared only when you add one to a message, or let the AI search them. Answers can show sources you can follow. Sources the app cannot check are marked unverified.

You can save a chat as a note, with a short summary if you like. Chats stay on this device.

## Letting an assistant read your notes

To let a tool such as Claude Code or Claude Desktop read your desktop vault, see [Command line and MCP](/manual/command-line/).
