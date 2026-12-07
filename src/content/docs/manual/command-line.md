---
title: Command line and MCP
description: "The postapad command: check and count an exported vault, and run the read-only MCP server."
---

The `postapad` command works with your notes outside the app. It reads a desktop vault folder or an exported `.zip` file. It never changes your notes.

There are no prebuilt downloads yet. Build the command from source with Rust installed:

```
cargo build --release -p postapad-cli
```

The program is `target/release/postapad` (`postapad.exe` on Windows). Put it on your PATH, or type its full path.

Check the version:

```
postapad --version
```

## Check a vault

```
postapad verify "D:\Notes\My vault"
postapad verify --json notes.zip
```

`verify` reads every note and reports each problem it finds, with the file and line. It exits with code 1 when it finds errors.

## Count what a vault holds

```
postapad stats "D:\Notes\My vault"
postapad stats --json notes.zip
```

`stats` prints counts for the vault: notes, labels and similar totals.

Add `--json` to either command to get output that another program can read.

## Use notes with an AI assistant (MCP)

`postapad mcp` starts a read-only MCP server. An AI assistant that supports the Model Context Protocol, such as Claude Code or Claude Desktop, can then search and read the notes in a vault folder.

```
claude mcp add postapad -- postapad mcp --vault "D:\Notes\My vault"
```

Add `--scope user` after `add` to make it available in every project. Use `claude mcp list` to check that it starts.

For Claude Desktop, add this to `claude_desktop_config.json` and restart the app:

```json
{
  "mcpServers": {
    "postapad": {
      "command": "postapad",
      "args": ["mcp", "--vault", "D:\Notes\My vault"]
    }
  }
}
```

Use the full path of the program as `command` if it is not on your PATH.

The server only reads:

- It has no tool that creates, edits, moves or deletes notes.
- It writes nothing into the vault folder.
- It does not open a network port. It talks only through standard input and output.
- It can read the vault while the app has it open.
- It does not read notes in the trash, the attachments folder, or anything outside the vault.

The assistant can search notes, read a note, list notes, list labels, find notes with a label, show backlinks and show a note's headings.

Exit codes: 0 when the assistant disconnects, 2 for a wrong command, 3 when the vault folder cannot be opened.
