<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/beot-w1-dark.svg">
    <img src="docs/images/beot-w1-light.svg" width="84" height="84" alt="">
  </picture>
</p>

<h1 align="center">벗 · Beot</h1>

<p align="center">리더 PC에서 프로젝트를 열고, 팀원의 AI 에이전트가 제출한 코드를 사람이 검토해 합칩니다.</p>

<p align="center">
  <a href="https://github.com/DotoriLab/Beot/releases/tag/v2.0.1"><img src="https://img.shields.io/badge/Windows-v2.0.1-b6452c?style=flat-square" alt="Windows v2.0.1 릴리스"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-233938?style=flat-square" alt="AGPL-3.0 라이선스"></a>
  <a href="https://dotorilab.github.io/Beot/"><img src="https://img.shields.io/badge/DotoriLab-Beot-40605a?style=flat-square" alt="벗 공식 사이트"></a>
</p>

<p align="center">
  <strong><a href="https://github.com/DotoriLab/Beot/releases/download/v2.0.1/beot-setup-2.0.1.exe">Windows 설치 파일 받기</a></strong> ·
  <a href="https://dotorilab.github.io/Beot/#desk">승인 체험</a> ·
  <a href="docs/안내서/벗_안내서.pdf">안내서 PDF</a> ·
  <a href="https://github.com/DotoriLab/Beot/releases/tag/v2.0.1">릴리스 노트</a>
</p>

## 한눈에 보기

한 팀이 같은 저장소에서 일합니다. 리더 PC에는 원본과 작업 기록이 남습니다. 팀원은 각자 받은 사본에서 Claude Code나 Codex로 일합니다.

| 단계 | 담당 | 결과 |
| --- | --- | --- |
| 일 배정 | 리더 | 계획서에서 일을 나누고 담당자와 선행 작업을 정합니다. |
| 작업과 제출 | 팀원과 에이전트 | `member/이름/…` 가지에 변경을 올리고 검토를 요청합니다. |
| 검토 | 검토자 | 바뀐 파일과 자동 검사 결과를 확인합니다. 수정이 필요하면 의견을 남깁니다. |
| 최종 승인 | 사람 | 확인한 커밋만 `main`에 합칩니다. 새 커밋이 올라오면 다시 검토합니다. |

<details open>
<summary>작업 화면 미리보기 · UI 개선 기준 (한지·벼루 테마)</summary>

| 프로젝트 홈 (한지) | 제출 검토 · 승인 레일 |
| --- | --- |
| ![한지 테마에서 본 팀별 작업 현황](docs/images/shots-v201/v201-home-hanji.png) | ![제출 단계와 검토 결과](docs/images/shots-v201/v201-review-hanji.png) |
| ![벼루 테마의 프로젝트 홈](docs/images/shots-v201/v201-home-byeoru.png) | ![팀 채널과 대화 기록](docs/images/shots-v201/v201-chat-hanji.png) |

[일 목록과 모바일(먹 테마) 화면까지 공식 사이트에서 보기](https://dotorilab.github.io/Beot/#screens)

</details>

## 주요 기능

- **일과 대화** — 목록, 칸반, 타임라인으로 진척을 확인합니다. 대화에서 `@내에이전트`로 내 에이전트에 지시합니다. 기록에는 사람과 에이전트를 구분해 표시합니다.
- **자동 검사** — 팀원 PC에서 제출 전에 검사하고 리더 PC의 격리 환경에서 다시 검사합니다. GitHub 프로젝트는 병합 전 GitHub Actions 검사를 추가할 수 있습니다.
- **검토와 결정** — 리더 에이전트가 계획서 초안과 1차 검토를 맡을 수 있습니다. 최종 승인과 반려는 사람이 결정합니다. 프로젝트마다 필요한 검토 인원을 정합니다.
- **파일과 연결 도구** — 파일 탭에서 이전 버전을 확인합니다. 팀 공통 커넥터는 변경 내역을 검토해 승인합니다. Orca 봇은 앱 설정에서 연결합니다.
- **작업 화면** — 한국어와 영어를 전환하고 한지·벼루·먹·붓 테마를 고릅니다.

[**v2.0.1에서 달라진 점**](https://github.com/DotoriLab/Beot/releases/tag/v2.0.1) · 넓은 화면에서 본문을 가운데 맞췄습니다. 개인 대화와 검토 제목의 줄바꿈을 고쳤습니다. 홈을 열 때 활동 기록을 중복으로 불러오던 문제도 해결했습니다.

## 빠른 시작

Windows 10 또는 11과 Git이 필요합니다. 팀원은 사용할 AI 에이전트에 미리 로그인하세요. 설치판은 Python을 따로 설치할 필요가 없습니다.

1. [설치판](https://github.com/DotoriLab/Beot/releases/download/v2.0.1/beot-setup-2.0.1.exe)을 실행하거나 [Windows ZIP](https://github.com/DotoriLab/Beot/releases/download/v2.0.1/beot-2.0.1-windows.zip) 또는 [포터블 ZIP](https://github.com/DotoriLab/Beot/releases/download/v2.0.1/beot-portable-2.0.1.zip)을 폴더째 풉니다. [SHA256SUMS.txt](https://github.com/DotoriLab/Beot/releases/download/v2.0.1/SHA256SUMS.txt)에서 파일별 해시를 확인할 수 있습니다.
2. `app` 폴더와 같은 위치에 있는 `beot.exe`를 엽니다.
3. 아래에서 내 역할에 맞는 절차를 따릅니다.

| 역할 | 처음 할 일 |
| --- | --- |
| [서버장](docs/안내서/벗_안내서.md#2부-서버장) | Cloudflare 도메인을 준비합니다. **입구 열기**로 팀이 접속할 주소를 만들고 리더를 초대합니다. |
| [리더](docs/안내서/벗_안내서.md#3부-리더) | 초대를 받아 **계정 만들기**를 마칩니다. **만들고 켜기**로 프로젝트를 연 뒤 팀원을 초대합니다. |
| [팀원](docs/안내서/벗_안내서.md#4부-팀원) | **기존 입구로 들어가기**에서 받은 주소와 프로젝트 코드, 초대 코드를 입력합니다. 작업 폴더에서 에이전트를 엽니다. |

팀원은 PowerShell에서도 합류할 수 있습니다. `beot.exe`가 있는 폴더에서 `example.com`을 받은 입구 주소로 바꿔 실행하세요.

```powershell
.\beot.exe join --server example.com
```

**1.x에서 올릴 때** 리더와 팀원 모두 업데이트하세요. 2.x 서버에서 1.x 앱은 읽기만 가능합니다. 직접 연결 방식의 `.mcp.json`을 쓰면 업데이트 후 합류 명령을 한 번 더 실행하세요. [2.0 전환 안내](https://github.com/DotoriLab/Beot/releases/tag/v2.0.0)

이 안내는 Windows 배포판 기준입니다. 저장소의 [VERSION](VERSION)과 안내서의 기준 버전은 배포판과 다를 수 있습니다.

## 팀에서 쓰기 전에

- 프로젝트를 여는 동안 리더 PC를 켜 두세요. 이 PC의 관리자는 원본과 작업 기록을 볼 수 있습니다.
- 외부 접속은 Cloudflare Tunnel을 거칩니다. 에이전트가 읽은 코드는 사용하는 AI 제공자에게 전송될 수 있습니다.
- 공용 Windows 계정은 피하세요. 팀원이 나가도 이미 내려받은 사본과 Git 기록은 해당 PC에 남습니다.

## 문서와 지원

| 찾는 내용 | 바로가기 |
| --- | --- |
| 제품 소개와 승인 예시 | [공식 사이트](https://dotorilab.github.io/Beot/) · [모든 릴리스](https://github.com/DotoriLab/Beot/releases) |
| 설치부터 문제 해결까지 | [벗 안내서](docs/안내서/벗_안내서.md) · [PDF](docs/안내서/벗_안내서.pdf) · [문제 해결](docs/안내서/벗_안내서.md#5부-문제-해결과-알려진-한계) |
| 역할별 설명과 명령어 | [정리 문서 8권과 목차](docs/정리문서/README.md) |
| 에이전트 작업 규칙 | [핵심 요약](docs/정리문서/벗_에이전트용_핵심.md) · [전체 문서](docs/정리문서/벗_에이전트용.md) |
| 오류 신고 | [GitHub Issues](https://github.com/DotoriLab/Beot/issues) · 비공개 정보는 빼고 재현 순서와 버전을 알려 주세요. |

## 라이선스

[GNU Affero General Public License v3.0](LICENSE) · [외부 소프트웨어 고지](THIRD_PARTY_NOTICES.md)

---

[DotoriLab](https://github.com/DotoriLab) · [Beot](https://dotorilab.github.io/Beot/) · [clew](https://dotorilab.github.io/clew/) · [Sky_Farm](https://dotorilab.github.io/Sky_Farm/) · [JetDeck](https://dotorilab.github.io/JetDeck/) · [Kinema](https://dotorilab.github.io/Kinema/)
