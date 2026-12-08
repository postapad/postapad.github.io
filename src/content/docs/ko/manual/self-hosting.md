---
title: 서버와 릴레이 직접 운영
description: Docker나 Cloudflare로 팀용 Postapad 서버나 페어링용 릴레이를 직접 운영합니다.
---

이 두 프로그램은 앱과 별개입니다. 원할 때만 쓰면 됩니다. 둘 다 GitHub에 키트로 있고, 단계별 안내를 따라 15분쯤이면 설치할 수 있습니다.

| | 용도 | 필요한 것 |
| --- | --- | --- |
| **서버** ([postapad-server](https://github.com/postapad/postapad-server)) | 팀이 같은 노트를 함께 편집합니다. 노트는 서버 폴더에 평범한 마크다운 파일로 있습니다. | Docker, 그리고 80·443 포트가 열린 도메인 또는 Tailscale 계정 |
| **릴레이** ([postapad-relay](https://github.com/postapad/postapad-relay)) | 내 기기끼리 직접 닿지 못할 때 서로를 찾고 노트를 보냅니다. | 무료 Cloudflare 계정, 또는 도메인이 있는 Docker |

## 서버

서버는 HTTPS와 함께 Docker로 실행합니다. 기기는 비밀번호 없이 기기 자체의 키로 로그인하고, 저장소마다 사람별 역할(소유자, 편집자, 보기 전용)이 있습니다.

1. 키트를 받고 `.env`에 도메인을 적습니다.
2. 처음 한 번 초기화합니다. 서버의 키를 만들고 **지문**을 출력합니다. 기기가 처음 연결할 때 이 지문을 확인하므로 잘 보관하세요.

   ```sh
   docker compose run --rm server serve init --bind 0.0.0.0:8787 --public-url https://postapad.example.com
   ```

3. `docker compose up -d`로 시작합니다.
4. 확인합니다. `https://postapad.example.com/v1/info`가 같은 지문으로 답해야 합니다.

비공개로 쓰고 싶다면 Tailscale 방식도 들어 있습니다. 이 경우 내 tailnet의 기기만 서버에 닿을 수 있습니다.

### 사람 초대하기

저장소 하나에 대한 초대를 만듭니다. 새 저장소의 첫 초대가 저장소를 만들고 소유자용이 되므로, 첫 초대는 내가 쓰세요.

```sh
docker compose run --rm server serve invite --vault team-notes
```

이 명령은 코드를 한 번만 출력하며, 서버 주소와 지문도 함께 나옵니다. 세 가지를 모두 참여할 사람에게 전하세요. 그 사람은 [서버의 저장소 열기](/ko/manual/remote-vaults/)를 따릅니다. 코드는 한 번만 쓸 수 있고 기본 10분 뒤에 만료됩니다. 이후의 초대는 기본이 편집자이며, `--role owner`, `--role editor`, `--role viewer`로 바꿀 수 있습니다. 소유자는 앱 안에서도 초대를 만들고 구성원을 관리할 수 있습니다.

### 데이터

모든 것이 `data` 볼륨에 있습니다. 저장소(평범한 마크다운 폴더), 서버의 비공개 키, 구성원 목록, `server.toml`입니다. 볼륨 전체를 백업하고, 키가 들어 있으므로 백업은 비공개로 두세요. 업데이트는 `docker compose pull`과 `docker compose up -d`입니다.

서버는 노트 내용, 키, 초대 코드, 접속자 주소를 기록하지 않습니다. 그 컴퓨터에 접근할 수 있는 사람은 저장소를 읽을 수 있으니, 믿을 수 있는 컴퓨터를 고르세요.

## 릴레이

릴레이는 내 두 기기가 서로를 찾고 연결을 만들도록 돕는 작은 서버입니다. 노트는 기기를 떠나기 전에 암호화되며, 릴레이는 암호화된 데이터만 전달하고 키는 갖지 않습니다. 운영자가 전달 기능을 켜면, 직접 연결이 불가능할 때 릴레이가 암호화된 데이터를 대신 전달할 수도 있습니다. 기본값은 꺼짐입니다.

**볼 수 있는 것:** 연결된 기기의 네트워크 주소(요청 제한을 위해 메모리에만 두고 기록에는 남기지 않음), 방 식별자, 메시지를 보낸 때와 대략의 크기, 방에 있는 기기 수.

**볼 수 없는 것:** 노트 내용, 제목, 첨부 파일, 페어링 코드의 숫자, 암호, 키.

### Cloudflare에서 (무료, 서버 불필요)

Node.js와 무료 Cloudflare 계정이 필요합니다.

```sh
git clone https://github.com/postapad/postapad-relay.git
cd postapad-relay
npx wrangler login
./deploy.sh
```

Windows에서는 `.\deploy.ps1`을 실행하세요. 스크립트가 릴리스를 내려받고 체크섬을 확인한 뒤 배포하며, 끝에 `wss://` 주소를 출력합니다.

### Docker에서

Docker가 있는 Linux 서버, 그 서버를 가리키는 도메인, 열려 있는 80·443 포트가 필요합니다. `.env.example`을 `.env`로 복사해 `POSTAPAD_DOMAIN`을 정하고, `relay.example.toml`을 `relay.toml`로 복사한 뒤 `docker compose up -d`를 실행합니다. 인증서는 Caddy가 알아서 받고 갱신합니다. `https://<내 도메인>/healthz`가 `ok`로 답해야 합니다.

### Postapad에 연결하기

**설정 > 공유**의 **릴레이**에서 `wss://` 주소를 붙여 넣고 **릴레이 추가**를 누른 뒤 켭니다. 그런 다음 **지금 다시 불러오기**를 누르세요. 앱이 한 번 다시 불러와지며, 그 전에 열려 있는 내용을 먼저 저장합니다. 그러면 [기기를 페어링](/ko/manual/sharing/)할 수 있습니다. Postapad에는 자체 릴레이가 없으므로, 추가하기 전에는 아무것도 연결되지 않습니다.

기본값에서는 릴레이 주소를 아는 누구나 요청 제한 안에서 쓸 수 있습니다. 내 기기만 쓰게 하는 토큰 모드를 켜는 방법은 키트에 설명되어 있습니다.
