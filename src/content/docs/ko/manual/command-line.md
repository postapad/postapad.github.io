---
title: 명령줄과 MCP
description: "postapad 명령으로 내보낸 저장소를 점검하고 세어 보고, 읽기 전용 MCP 서버를 실행합니다."
---

`postapad` 명령은 앱 밖에서 노트를 다룹니다. 데스크톱 저장소 폴더나 내보낸 `.zip` 파일을 읽고, 노트를 바꾸지 않습니다.

아직 미리 빌드한 내려받기 파일은 없습니다. Rust를 설치한 뒤 소스에서 명령을 빌드하세요.

```
cargo build --release -p postapad-cli
```

프로그램은 `target/release/postapad`(Windows는 `postapad.exe`)입니다. PATH에 넣거나 전체 경로를 입력해 쓰세요.

버전을 확인합니다.

```
postapad --version
```

## 저장소 점검

```
postapad verify "D:\Notes\My vault"
postapad verify --json notes.zip
```

`verify`는 모든 노트를 읽고 찾은 문제를 파일과 줄 번호와 함께 알려 줍니다. 오류가 있으면 종료 코드 1로 끝납니다.

## 저장소에 든 것 세기

```
postapad stats "D:\Notes\My vault"
postapad stats --json notes.zip
```

`stats`는 노트, 라벨 같은 저장소의 개수를 출력합니다.

두 명령 모두 `--json`을 붙이면 다른 프로그램이 읽을 수 있는 출력이 나옵니다.

## AI 어시스턴트로 노트 쓰기 (MCP)

`postapad mcp`는 읽기 전용 MCP 서버를 시작합니다. Claude Code나 Claude Desktop처럼 Model Context Protocol을 지원하는 AI 어시스턴트가 저장소 폴더의 노트를 검색하고 읽을 수 있습니다.

```
claude mcp add postapad -- postapad mcp --vault "D:\Notes\My vault"
```

모든 프로젝트에서 쓰려면 `add` 뒤에 `--scope user`를 붙이세요. `claude mcp list`로 시작되는지 확인합니다.

Claude Desktop은 `claude_desktop_config.json`에 아래를 추가하고 앱을 다시 시작하세요.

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

프로그램이 PATH에 없으면 `command`에 전체 경로를 쓰세요.

서버는 읽기만 합니다.

- 노트를 만들고, 고치고, 옮기고, 지우는 도구가 없습니다.
- 저장소 폴더에 아무것도 쓰지 않습니다.
- 네트워크 포트를 열지 않습니다. 표준 입출력으로만 통신합니다.
- 앱이 저장소를 열어 둔 동안에도 읽을 수 있습니다.
- 휴지통의 노트, 첨부 파일 폴더, 저장소 밖의 것은 읽지 않습니다.

어시스턴트는 노트 검색, 노트 읽기, 노트 목록, 라벨 목록, 라벨이 있는 노트 찾기, 백링크 보기, 노트의 제목 목록 보기를 할 수 있습니다.

종료 코드: 어시스턴트 연결이 끊기면 0, 잘못된 명령은 2, 저장소 폴더를 열 수 없으면 3입니다.
