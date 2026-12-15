<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/beot-w1-dark.svg">
    <img src="docs/images/beot-w1-light.svg" width="84" height="84" alt="">
  </picture>
</p>

<h1 align="center">벗 · Beot</h1>

<p align="center">리더 PC에서 프로젝트를 열고, 팀원의 AI 에이전트가 제출한 코드를 <b>3단 자동 CI 검증</b>과 <b>사람의 최종 승인</b>을 거쳐 <code>main</code>에 합칩니다.</p>

<p align="center">
  <a href="https://dotorilab.github.io/Beot/"><img src="https://img.shields.io/badge/Windows-v3.0.8-b6452c?style=flat-square" alt="Windows v3.0.8"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-233938?style=flat-square" alt="AGPL-3.0 라이선스"></a>
  <a href="https://dotorilab.github.io/Beot/"><img src="https://img.shields.io/badge/DotoriLab-Beot-40605a?style=flat-square" alt="벗 공식 사이트"></a>
</p>

<p align="center">
  <strong><a href="https://dotorilab.github.io/Beot/#start">Windows 설치 파일 받기</a></strong> ·
  <a href="https://dotorilab.github.io/Beot/#desk">승인 체험</a> ·
  <a href="docs/안내서/벗_안내서.pdf">안내서 PDF</a> ·
  <a href="https://github.com/DotoriLab/Beot/releases/tag/v3.0.8">v3.0.8 릴리스 노트</a>
</p>

## 한눈에 보기

한 팀이 같은 저장소에서 일합니다. 리더 PC에는 원본과 작업 기록이 남습니다. 팀원은 각자 받은 사본에서 Claude Code나 Codex로 일합니다.

| 단계 | 담당 | 결과 |
| --- | --- | --- |
| 일 배정 | 리더 | 계획서에서 일을 나누고 담당자와 선행 작업을 정합니다. |
| 작업과 제출 | 팀원과 에이전트 | `member/이름/…` 가지에 변경을 올리고 1단 로컬 검사를 거쳐 제출합니다. |
| 3단 CI · 검토 | 서버 · 검토자 | 리더 PC 격리 재검증(2단)과 최종 게이트(3단) 결과를 확인합니다. |
| 최종 승인 | 사람 | 비밀번호를 확인한 커밋만 `main`에 합칩니다. 새 커밋이 올라오면 다시 검토합니다. |

<details open>
<summary>작업 화면 미리보기 (한지·벼루 테마)</summary>

| 프로젝트 홈 (한지) | 제출 검토 · 3단 CI 승인 레일 |
| --- | --- |
| ![한지 테마에서 본 팀별 작업 현황](docs/images/shots-v201/v201-home-hanji.png) | ![제출 단계와 검토 결과](docs/images/shots-v201/v201-review-hanji.png) |
| ![벼루 테마의 프로젝트 홈](docs/images/shots-v201/v201-home-byeoru.png) | ![팀 채널과 대화 기록](docs/images/shots-v201/v201-chat-hanji.png) |

[일 목록과 모바일(먹 테마) 화면까지 공식 사이트에서 보기](https://dotorilab.github.io/Beot/#screens)

</details>

## 핵심 기능 (v2.2.0)

### 3단 CI 파이프라인 (Fail-Closed 자동 검증)
에이전트의 자기 보고만 믿지 않고, 제출부터 병합까지 3단계로 자동 검증합니다.

| 단계 | 실행 시점 · 위치 | 역할 |
| --- | --- | --- |
| **1단 · 로컬** (`pre_submit`) | 제출 전 · 팀원 PC | 빠른 문법·린트 사전 검사 |
| **2단 · 리더 격리** (`on_submit`) | 제출 즉시 · 리더 PC | `.git`을 제거한 클린 격리 트리(`BASE_ENV_WHITELIST` + `BEOT_TREE_FILES`)에서 재검증, 실시간 SSE 로그 스트리밍, 스마트 스킵, 충돌 감지 |
| **3단 · 최종 게이트** (`pre_merge`) | 병합 직전 · GitHub Actions 비공개 미러 / 로컬 폴백 | `tier3_enabled` 시 Fail-Closed 차단 및 자동 큐잉, 원격 장애 시 안전 폴백, 서버 재시작 시 자동 복구 |

- 과업별 외부 필수 검사(`check_cmd`)가 있으면 로컬 CI 통과 여부와 별개로 AND 조건으로 함께 검증합니다.
- 꼭 필요한 경우에만 비밀번호를 입력한 리더가 사유를 남겨 긴급 우회할 수 있습니다(충돌은 우회 불가).

### AI 보조 자가검증 초기 CI 세팅 (`beot ci init --verify / --ai`)
- Python, Node, Rust, Go, ROS 2(`package.xml`) 모노레포와 커스텀 게이트 스크립트, 호스트 런타임을 자동 프로파일링합니다.
- `.git` 없는 클린 격리 트리에서 전 체크를 실제 드라이런(최대 3회 루프 · 실패/미지원 런타임 자동 가지치기)해 **100% PASS가 증명된 `.beot/checks.toml`** 과 실행 증거 표를 생성합니다.
- 웹 UI `[프로젝트 관리]`에서도 버튼 한 번으로 검증된 CI 초안과 권장 보호 경로(`protect_paths`)를 확인하고 적용합니다.

### 모바일 PWA · 자체 Web Push & 양방향 격리 AI 비서 브리핑
- **모바일 PWA + 1클릭 Web Push**: 별도 메신저 앱 설치 없이 폰 브라우저(Android Chrome · iOS Safari 홈 화면 추가)에서 종단간 암호화(RFC 8291/8292) 알림을 받습니다. 기본 무제목 · 기기별 40자 토글 · 5분 묶음 · 방해 금지(22:00~08:00)를 지원합니다.
- **양방향 격리 AI 비서 브리핑 (`sc_brief`)**: Claude Duet · Meta Muse 같은 모바일 AI 비서에 읽기 전용 MCP 도구(`assistant_brief`)를 연결합니다. 쓰기·타 도구·REST·git 역개입을 차단하고, 팀원 입력 본문도 0바이트만 내보내(Zero-Text) 간접 프롬프트 인젝션을 막습니다.

### 사람 중심 승인 · 협업 · 다국어 UI
- **결정마다 비밀번호 · 보호 파일 경고**: 최종 승인·반려는 비밀번호로 로그인한 사람만 결정하며, `CLAUDE.md`·`.github/**` 등 보호 경로 변경 시 명시적 확인을 요구합니다. 프로젝트마다 팀원 다수결 승인 인원도 지정합니다.
- **일과 대화 · 파일 탭**: 목록, 칸반, 타임라인, 대화형 보기를 제공하고, 파일 탭에서 버전 기록 확인과 되돌리기를 지원합니다.
- **한국어·영어 & 문방사우 4테마**: 한/영 즉시 전환, 한지·벼루·먹·붓 테마, 자동 업데이트 후 프로젝트 서버·데스크톱 앱 자동 재기동을 지원합니다.

<details>
<summary><b>최근 릴리스별 업데이트 요약 (v3.0.8 ~ v1.3.5)</b></summary>

- [**v3.0.8**](https://github.com/DotoriLab/Beot/releases/tag/v3.0.8) — 긴급 보안 패치 6종(CI `CREATE_SUSPENDED` Job Object · 업데이터 설치 직전 SHA-256 재검증 · `agy` 채팅 비밀 마스킹 · 에이전트 홈·환경변수 격리 · 보호 경로/Codex MCP 기본 `prompt` · Worker IP 레이트리밋·nonce CSP), 승인 모달 자동완성 차단 및 메모 복사 체크박스 제거, 휴면 코드 대정리.
- [**v3.0.7**](https://github.com/DotoriLab/Beot/releases/tag/v3.0.7) — Antigravity(`agy`) 무인 도우미 읽기 전용 Q&A 브리지 · 1차 검토 지원, 리더 폴더 3종(`agy`·`claude`·`codex`) 허용 및 `agy → claude → codex` 기본 우선순위.
- [**v3.0.6**](https://github.com/DotoriLab/Beot/releases/tag/v3.0.6) — `[동의하고 켜기]` 1클릭 시 기본 설치 에이전트로 무인 도우미 즉시 시작, 동의 안내 문구 완화.
- [**v3.0.5**](https://github.com/DotoriLab/Beot/releases/tag/v3.0.5) — 기존 사용자 전원(로그인된 리더 · 합류 프로젝트 보유 팀원) 대상 무인 도우미 자동 재개 1회 동의 배너 표시 및 보류 상태(`auto_resume_dismissed`) 저장.
- [**v3.0.4**](https://github.com/DotoriLab/Beot/releases/tag/v3.0.4) — 앱 홈 ↔ 프로젝트 화면 간 문방사우 테마 양방향 통일, 구독 방식 무인 도우미 1회 동의 자동 재개(신규 연결 시 동시 동의 · 기존 사용자 재동의 배너).
- [**v3.0.3**](https://github.com/DotoriLab/Beot/releases/tag/v3.0.3) — 긴급 수정: 계획 변경 승인·외부 알림 커넥터 `Room._log()` `kind` 중복 인자 크래시 수정 및 기병합 PR 재승인 멱등 복구, 좌측 `도구 · 분석` · `내 설정` 탭 신설 및 홈 상단 간결화.
- [**v3.0.2**](https://github.com/DotoriLab/Beot/releases/tag/v3.0.2) — 앱 접속화면 진입 시 `상시 자동 응답 켜기 (추천)` 카드 즉시 표시 수정.
- [**v3.0.1**](https://github.com/DotoriLab/Beot/releases/tag/v3.0.1) — 접속화면 1클릭 상시 자동 응답 카드, 오프라인 넛지 알림 통폐합(DND·쿨다운), 폐기 잔재·미연결 API 정리, 로컬 CI `isolated_home` `GIT_CEILING_DIRECTORIES` 격리 수정.
- [**v3.0.0**](https://github.com/DotoriLab/Beot/releases/tag/v3.0.0) — 해시 체인 승인 원장 & 오프라인 감사 캡슐(`beot audit verify`), 실기기·GPU 러너 1회용 임대(`POST /api/runner/report`), 로컬 전용 에이전트 성적표, 프로젝트 이전 검증/복원(`beot backup verify/restore`) · 입구 Worker 버전 자동 알림, 비Windows(macOS/Linux) 팀원 정식 지원, 리더 교차 승인 옵션(`owner_needs_peer`), 앱 시작 시 무인 도우미 자동 재개 토글, 대화 사이드바 접기.
- [**v2.6.0**](https://github.com/DotoriLab/Beot/releases/tag/v2.6.0) — 흐름 보기 인터랙티브 SVG 미니맵(줌·리사이즈 동기화), 초대 대기·내보냄 멤버 그룹화, 대화 1:1 DM 요청 최적화, 표준 캘린더(`.ics`, RFC 5545) 내보내기.
- [**v2.5.4**](https://github.com/DotoriLab/Beot/releases/tag/v2.5.4) — 1단 사전 검사 실패(`ok: false`) 시 `task_submit` 제출 단계에서 즉시 거부, 주간 보기 선행 대기 막대를 5px 연회색 반투명 윤곽 막대로 개선.
- [**v2.5.3**](https://github.com/DotoriLab/Beot/releases/tag/v2.5.3) — 일 상세 패널 `읽는 중...` 영구 멈춤 수정(`tasks.js`), 주간 보기 선행 대기 막대를 깔끔한 수평 점선으로 변경(`tasks.css`), 실브라우저 E2E 검증 범위 보강.
- [**v2.5.2**](https://github.com/DotoriLab/Beot/releases/tag/v2.5.2) — 3단 CI 활성화 상태에서 1차 검토 통과(실행) 전 그래프가 `꺼짐` 대신 `GitHub Actions` · `대기`로 표시되도록 수정.
- [**v2.5.1**](https://github.com/DotoriLab/Beot/releases/tag/v2.5.1) — `v2.5.0` Windows 배포판에서 PyInstaller `smtplib` 제외로 프로젝트 서버가 기동하지 않던 문제 긴급 수정.
- [**v2.5.0**](https://github.com/DotoriLab/Beot/releases/tag/v2.5.0) — CI 관측성·Flaky/기준선 자동 판정, 흐름 보기 크리티컬 패스 강조, 주간 리포트 Markdown/HTML 내보내기, 의사결정 추적(`Blame → Decision Trace`), GitHub 비공개 저장소 지원 & HMAC-SHA256 웹훅 알림, 모바일 PWA 빠른 승인 카드(스와이프/1탭·375px/QR 다듬기), 선택형 외부 알림 커넥터(Slack/Discord/Telegram/SMTP, 기본 꺼짐), 사람 화면 1:1 DM 시작 버튼.
- [**v2.4.3**](https://github.com/DotoriLab/Beot/releases/tag/v2.4.3) — 1단(Tier 1) 에이전트 자기 보고 결과가 `ci_runs(tier=1)` 및 `ci_check_results`에 실제 기록되도록 긴급 수정(`task_submit` · `beot finish` preflight 결과 전달).
- [**v2.4.2**](https://github.com/DotoriLab/Beot/releases/tag/v2.4.2) — v2.4 완결: 무토큰 정적 가드(`Decision Memory → Zero-Token Guard`, ReDoS·긴 줄 방어), 작업 중 파일·심볼 충돌 조기 레이더(`Semantic Conflict Radar`), 무인 도우미 발신자 제한(`helper_senders_set`) 및 관리 UI 모달·경고 배너.
- [**v2.4.1**](https://github.com/DotoriLab/Beot/releases/tag/v2.4.1) — `1단 자기 보고 없이 제출 차단` 선택 옵션(`ci_require_tier1`, 기본 꺼짐), CI 그래프 1단 `미보고 (2단 검증)` 표기, 승인 모달 `[메모 내용으로 후속 일 함께 등록]` 체크박스 추가.
- [**v2.4.0**](https://github.com/DotoriLab/Beot/releases/tag/v2.4.0) — 에이전트 연결 안정화·자가 복구(`beot watch` 401/403 즉시 중단·절전 복귀 catch-up·원자적 `watch_seq`·PID 락, 죽은 세션 PID 1분 복귀, AC 전원 한정 절전 방지), 채팅·일 상세 에이전트 실시간 상태 안내·`자리 비움` 토글·반려 재시도 브리프·미착수 병목 안내, CI 파이프라인 가운데 정렬 및 `[지금 확인]` 배너 스크롤 수정.
- [**v2.3.0**](https://github.com/DotoriLab/Beot/releases/tag/v2.3.0) — 조건부 승인 & 후속 일 자동 생성(`Approve with follow-up`), Diff 파일 분류·범위 울타리(`Scope Fence`)·커밋 SHA별 확인 체크리스트, `빠른 검토` 큐 탭, 일 스레드→결정 요청 원클릭 승격, 기존 대형 UI 7모듈 분해 및 독립 보안 검토(브레이스 DoS 상한·사전 검증) 반영.
- [**v2.2.2**](https://github.com/DotoriLab/Beot/releases/tag/v2.2.2) — CI 미실행 인장 중립화(`.na`) 및 2단 미실행 Fail-Closed, 계획 변경 제안(`kind=plan`) CI 비대칭 수정, 검토 우측 사이드바 리디자인(540px·카드 계층·긴 메모/1차 검토/스킵 접기·`04 최종 결정` 하단 고정) 및 흐름 보기 카드 공간 최적화.
- [**v2.2.1**](https://github.com/DotoriLab/Beot/releases/tag/v2.2.1) — 팀원 프로젝트 토큰(데스크톱 앱) 일 상세(`task_attachments`)·주간 요약(`weekly_report`) 403 오류 수정, 일 상세 `[흐름에서 선후행 보기 →]` 버튼 추가, 흐름 보기 필터 시 좌측 상단 자동 압축 정렬, `[배정 시뮬레이션]` 버튼 제거.
- [**v2.2.0**](https://github.com/DotoriLab/Beot/releases/tag/v2.2.0) — 3단 CI 엔진 결함 6건 수정(Tier 3 Fail-Closed·원격 폴러 타임아웃 분리·큐 격리·`check_cmd` AND·`BEOT_TREE_FILES`·`env_error`), AI 보조 자가검증 초기 CI 파이프라인(`beot ci init --verify/--ai` + 웹 UI 모달), 2차 독립 교차 보안 검토(Claude Opus 5.5 + Gemini 4 Carbon) 반영.
- [**v2.1.1 ~ v2.1.4**](https://github.com/DotoriLab/Beot/releases/tag/v2.1.4) — 3단 GitHub Actions 미러 설정 UI/CLI(`beot ci config`), 업데이트 후 프로젝트 서버·데스크톱 앱 자동 재기동, `[AI 비서 연결]` 범용 4단계 안내 및 공개 터널 주소 우선 표시.
- [**v2.1.0**](https://github.com/DotoriLab/Beot/releases/tag/v2.1.0) — 모바일 PWA + 1클릭 자체 Web Push 알림(RFC 8291/8292), 양방향 격리 모바일 AI 비서 브리핑(`sc_brief` / `assistant_brief`).
- [**v2.0.0 ~ v2.0.1**](https://github.com/DotoriLab/Beot/releases/tag/v2.0.1) — 3단 CI 파이프라인 도입, 한국어·영어 다국어(i18n) 지원, 4계층 DAG 모듈화 및 전 화면 UI E2E 밸런스 최적화.
- [**v1.3.0 ~ v1.3.5**](https://github.com/DotoriLab/Beot/releases/tag/v1.3.5) — 문방사우 4테마 UI 개편, 초대 링크 1줄 합류, 승인 커밋 SHA 고정 병합, 검토 중 재제출 차단, 팀원 승인 인원 설정.

</details>

## 예정된 업데이트 로드맵 (PR 환영)

앞으로 추가될 기능 계획입니다. 버전이 릴리스될 때마다 완료된 항목은 이 표에서 내려가고 위 **최근 릴리스별 업데이트 요약**으로 옮겨집니다.  
관심 있는 항목으로 이슈나 Pull Request를 올려 주시면 환영합니다. **🔥 `[대형 · 장기]`** 표시는 설계·아키텍처 영향이 크거나 구현 기간이 긴 과제이므로, PR 전에 이슈로 방향을 먼저 맞춰 주세요.

| 예정 판 | 목표 | 예정 항목 (🔥 대형·장기 강조) |
| --- | --- | --- |
| **v3.1+** | **커뮤니티 제안 · 다음 마일스톤** | v3.0 로드맵 항목이 모두 완료되었습니다. 새 기능 제안이나 PR을 [Issues](https://github.com/DotoriLab/Beot/issues)로 자유롭게 올려 주세요. |

## 빠른 시작

Windows 10 또는 11과 Git이 필요합니다. 팀원은 사용할 AI 에이전트에 미리 로그인하세요. 설치판은 Python을 따로 설치할 필요가 없습니다.

1. [설치판 (beot-setup-3.0.8.exe)](https://github.com/DotoriLab/Beot/releases/download/v3.0.8/beot-setup-3.0.8.exe)을 실행하거나 [포터블 ZIP (beot-portable-3.0.8.zip)](https://github.com/DotoriLab/Beot/releases/download/v3.0.8/beot-portable-3.0.8.zip)을 폴더째 풉니다. [SHA256SUMS.txt](https://github.com/DotoriLab/Beot/releases/download/v3.0.8/SHA256SUMS.txt)에서 파일별 해시를 확인할 수 있습니다.
2. `app` 폴더와 같은 위치에 있는 `beot.exe`를 엽니다.
3. 아래에서 내 역할에 맞는 절차를 따릅니다.

| 역할 | 처음 할 일 |
| --- | --- |
| [서버장](docs/안내서/벗_안내서.md#2부-서버장) | Cloudflare 도메인을 준비합니다. **입구 열기**로 팀이 접속할 주소를 만들고 리더를 초대합니다. |
| [리더](docs/안내서/벗_안내서.md#3부-리더) | 초대를 받아 **계정 만들기**를 마칩니다. **만들고 켜기**로 프로젝트를 연 뒤 3단 CI와 팀원을 설정합니다. |
| [팀원](docs/안내서/벗_안내서.md#4부-팀원) | **기존 입구로 들어가기**에서 받은 주소와 프로젝트 코드, 초대 코드를 입력합니다. 작업 폴더에서 에이전트를 엽니다. |

팀원은 PowerShell에서도 합류하거나 CI 초안을 자가검증할 수 있습니다.

```powershell
# 팀원 합류 (example.com을 받은 입구 주소로 변경)
.\beot.exe join --server example.com

# 저장소에서 자가검증된 .beot/checks.toml 자동 생성
beot ci init --verify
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
