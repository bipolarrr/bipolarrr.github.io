# 프로젝트 에이전트 지침

## 기준 자료와 보존 범위

이 프로젝트는 「미국문화와사회」 수업용 영어·한국어 웹 발표자료이다. 작업 전에
[README.md](README.md)의 실행·콘텐츠 수정·검증 절차와
[research-notes.md](research-notes.md)의 주장 범위를 확인한다. 적용되는 상위
`AGENTS.md` 지침을 함께 준수한다. 노트북의 `/home/song/AGENTS.md`에 있는
합성 입력 금지와 빌드 자원 제한도 포함한다.

- 본문·발표자 해설은 `scripts/slides.mjs`, 장면 메타데이터·참고문헌은
  `scripts/content.mjs`에서 수정한다. 생성 파일 `index.html`을 직접 편집하지 않는다.
- 영어 본문 아래의 한국어 보조문, 영어 발표자 해설, 핵심 발표 경로를 유지한다.
  역사적 사실·통계·해석을 구분하고 사진 출처·라이선스와 음악 인용 범위를 보존한다.
- `README.md`의 GitHub Pages 절차와 `.github/workflows/pages.yml`을 배포 기준으로
  사용한다. 오케스트레이션 도입만으로 발표자료·자산·배포 설정을 수정하지 않는다.
- `git status --short`로 기존 변경을 먼저 확인한다. 사용자 작업을 덮어쓰지 않는다.
  닉네임 발표를 수정하면 부모 에이전트는 빌드와 관련 검사를 마친 즉시 해당 변경을 커밋해 `main`에 푸시한다. 별도 배포 요청을 기다리지 않고 GitHub Pages 배포 성공과 공개 발표 주소의 변경 내용을 확인한 뒤 보고한다. 사용자가 초안 작업이나 배포 보류를 지정하면 그 지시를 따른다.

## 메인 에이전트와 Orca 워커

메인 대화가 작업 범위, 파일 담당, 선행 관계, 결과 통합과 최종 보고를 담당한다.
새 요청과 대기 중인 요청마다 독립 산출물과 의존성을 먼저 확인한다. 조사·실험·검증이나 구현을 병렬로 수행할 수 있으면 별도 지시 없이 이 발표자료 아래에 Orca 자식 작업공간을 만들고 파일별 담당을 한 명으로 지정한다. 연속 요청도 입력별로 완료 여부·독립 산출물·의존성을 즉시 구분한다. 같은 파일의 문구 수정도 별도 패치나 검증으로 격리할 수 있으면 위임하고 메인이 통합한다. 완료한 실험과 검증은 재사용한다.
단순 확인 하나를 위해 불필요하게 여러 워커를 생성하지 않는다.

| 과제 | 담당 범위 | 산출물·완료 근거 |
| --- | --- | --- |
| 발표 내용·출처 검토 | 주장, 번역, 참고문헌, 사진·음악 크레딧 | 파일·장면별 근거 링크와 수정 제안, 사실과 해석의 구분 |
| HTML/CSS/JS 구현 | 지정된 원본·스타일·동작 파일 | 변경 내역, 생성 결과, 관련 검사 결과 |
| 브라우저·발표 검증 | 통합된 발표자료와 기존 `tests/*.cjs` | 실행 명령, 환경, 성공·실패, 화면·조작·재생 증거 |

읽기 전용 검토는 병렬 수행할 수 있다. 출처 검토가 문구 변경의 전제이면 구현 Task에
검토 Task를 `--deps`로 연결한다. 브라우저 검증은 구현 통합과 빌드 완료에 의존한다.
메인 에이전트는 워커 결과를 대조하고 충돌을 해결한 뒤 후속 과제를 시작한다.

각 Task에는 목표, 입력 파일, 수정 허용 파일 또는 읽기 전용 조건, 산출물,
완료 기준, 실패 기준, 실행 호스트를 명시한다. 같은 파일을 수정하는 워커를
현재 작업 폴더에서 동시에 실행하지 않는다. 충돌이 예상되면
`worker-start --worktree new-child`로 분리하고 메인에서 결과를 통합한다.
독립된 읽기 전용 검증도 `--worktree new-child`로 배정하고 입력 원본의 경로를 명시한다.

## 호스트·모델·effort

프로젝트 홈은 노트북 `song-galaxybook4-nixos`이다. 홈에서 실행하는 Run과 Task 및
워커 명령에는 `--environment local`을 지정한다. 다른 컴퓨터에서 이 저장소를
열었을 때 `local`을 노트북으로 간주하지 않는다. `orca host list --json`과
`orca worktree current --json`으로 실제 위치를 확인하고 프로젝트 홈을 선택한다.

실행 호스트의 `orca agent installed --json`과 Codex `model/list` 응답에서
모델 ID와 지원 effort를 확인한다. 최신 `~/.codex/models_cache.json`도 보조 근거로
사용할 수 있다. 캐시나 목록 노출만으로 실제 워커 실행 성공을 주장하지 않는다.

| 작업 난도 | 기본 모델 | effort |
| --- | --- | --- |
| 파일 존재·목록처럼 판단이 필요 없는 확인 | `gpt-6-luna` | `low` |
| 독립 검증, 출처 대조, 일반 구현 | `gpt-6.2-sol` | `medium` |
| 모델 간 결과 교차 분석, 결론이나 발표 주장에 영향을 주는 검증 | `gpt-6.2-sol` | `high` |
| 근거가 충돌해 복합 판단이 필요한 경우 | `gpt-6.2-astra` | `high` |

이 조합은 2026-12-01 노트북의 Codex 목록을 기준으로 한다. 실행 시 다시 확인하며,
가용 모델이 달라지면 같은 난도에 적합한 조합을 선택하고 근거를 기록한다.
상위 모델·높은 effort는 필요한 과제에만 적용한다. 이 프로젝트의 사용자 지시에
따라 모든 새 워커 실행에 `--model`과 `--effort`를 함께 명시한다.

## 실행과 결과 회수

1. `orca skills get orchestration`을 읽고 현재 CLI 절차를 사용한다. Task 의존성이
   있으면 `orca skills get orchestration --reference coordinator-loop`도 확인한다.
2. `run-current`로 기존 Run을 확인한다. 새 목표에는 `run-create`, 같은 목표의
   재개에는 기존 Run을 사용한다. 여러 Run을 관리하면 `--run`을 명시한다.
3. 작업 명세는 파일로 작성하여 `--spec-file`로 전달한다. `task-create --deps`의
   선행 Task ID를 기록하고 `task-list --ready`에서 착수 가능 여부를 확인한다.
4. `worker-start`의 Run·Task·Dispatch ID, 호스트, 모델·effort, 시작 결과를 기록한다.
   `worker-show --json --full`의 `worker.startOptions.launch.effective`에서
   적용 모델·effort를 확인한다. 시작 응답의 `ready`만으로 과제 완료를 판정하지 않는다.
5. 독립 작업 후 워커를 기다릴 때는 턴을 종료하고 Orca의 알림으로 재개한다.
   메일함을 반복 조회하는 스크립트를 실행하지 않는다. 알림에 `check` 명령이 있으면
   해당 명령을 실행한다. 결과는 `worker_done`, `worker-show`, `worker-read`로 확인한다.
6. 워커에는 `orchestration send --to dispatch:<id>`로 전달한다. 워커 터미널에
   입력을 주입하지 않는다. 시작 실패·결과 불명 시 `recovery-and-cleanup` 참조와
   CLI가 반환한 복구 절차를 따른다. 시간 초과만으로 새 워커를 중복 실행하지 않는다.
7. 완료된 워커는 자동 정리 절차를 따른다. `--keep-open`은 사용자가 계속 사용할
   필요가 있을 때만 지정한다. 최종 보고에는 변경 파일, 실제 적용 모델·effort,
   수행 검사, 결과와 남은 제약을 포함한다.

명령 예시와 도입 검증 기록은 [docs/orchestration.md](docs/orchestration.md)를 참조한다.

## 변경에 따른 검증

- 문서만 수정한 경우 링크·지침 정합성과 `git diff --check`를 확인한다.
- 콘텐츠·화면·동작 수정 후에는 `npm run build`와 `npm run check`를 실행한다.
  빌드는 `index.html`과 `_site`를 생성하므로 읽기 전용 워커에는 배정하지 않는다.
- 화면·동작 변경에는 README의 Playwright 검증 절차를 사용한다.
  `tests/browser.cjs`는 배치·발표 조작, `tests/playback.cjs`는 음악 화면 이동,
  `tests/bilingual.cjs`는 두 언어의 표시, `tests/lyrics.cjs`는 인용·재생 동기화를
  검사한다. 변경 범위에 해당하는 검사를 실행하고, 전반적 변경이면 전체를 실행한다.
- 브라우저 검증에는 실행 중인 로컬 서버, Playwright, Chromium 계열 브라우저가
  필요하다. 결과는 무시되는 `test-results/`에 저장한다. 모형 API 검사를
  외부 YouTube의 실제 재생 확인으로 보고하지 않는다.
- CPU 사용량이 큰 빌드·검사에는 상위 지침의 `systemd-run --user --scope` 자원
  제한을 적용한다. 전체 논리 CPU 수의 90%를 계산하여 사용한다.
