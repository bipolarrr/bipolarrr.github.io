# Orca 오케스트레이션 운영

## 실행 기준

[AGENTS.md](../AGENTS.md)에 역할·모델 선택·검증 기준을 정의하였다.
기존 [README.md](../README.md)의 발표자료 제작·검증·배포 절차를 함께 사용한다.

2026-12-01 확인 환경은 노트북 `song-galaxybook4-nixos`, 프로젝트 경로
`/home/song/Desktop/americanCultureSociety`, `main` 브랜치,
기준 커밋 `574e33105a7f3fb2a031ea92c8f751b09b5be7ff`이다.
현재 작업 폴더가 Orca의 로컬 main 작업 폴더로 등록된 사실을
`orca worktree current --json`으로 확인하였다.

## 모델 확인

`orca agent installed --json`에서 `codex`를 확인하였다. 노트북의
`codex-cli 0.172.0`에서 `codex app-server --stdio`를 시작하고 JSON-RPC의
`initialize`, `initialized`, `model/list` 순서로 조회하였다.
`includeHidden: false` 응답에는 아래 10개 모델이 포함되었고 `nextCursor`는
`null`이었다. 목록 확인과 실제 과제 실행 결과는 구분하여 기록한다.

| 모델 | 지원 effort |
| --- | --- |
| `gpt-6.2-sol`, `gpt-6.2-astra`, `gpt-6.1-terra`, `gpt-6.1-sol` | `low`, `medium`, `high`, `xhigh`, `max`, `ultra` |
| `gpt-6-astra`, `gpt-6-sol`, `gpt-5.6-sol`, `gpt-5.6-terra` | `low`, `medium`, `high`, `xhigh`, `max`, `ultra` |
| `gpt-6-luna`, `gpt-5.6-luna` | `low`, `medium`, `high`, `xhigh`, `max` |

다음 실행에서는 현재 계정·호스트의 목록을 다시 확인한다. 전체 설정이나 인증 파일을
출력하지 않는다. 워커 시작 응답과 실행 기록의 모델·effort가 지정값과 일치하는지
확인하고, 증거가 부족하면 지정값과 실제 확인 범위를 구분한다.

## 명령 예시

프로젝트 홈에서 명세 파일을 먼저 작성한다. 아래 `TASK_ID`와 `RUN_ID`는 각 명령의
응답에서 얻은 실제 ID로 대체한다.

`no_active_sender_terminal`이 반환되면 현재 메인 대화의 터미널 handle을 확인하여
해당 명령에 `--from <메인 터미널 handle>`을 지정한다. 다른 워커의 handle을
대신 사용하지 않는다. 확인 명령에는 알림에 명시된 `--terminal`을 사용한다.

```bash
orca skills get orchestration
orca orchestration run-current --environment local --json
orca orchestration run-create --environment local --objective '발표자료 수정 및 검증' --json
orca orchestration task-create --environment local --run RUN_ID --spec-file /tmp/review-task.md --json
orca orchestration worker-start --environment local --run RUN_ID --task TASK_ID --worktree current --agent codex --model gpt-6-luna --effort low --json
```

의존 Task에는 실제 선행 ID의 JSON 배열을 지정한다.

```bash
orca orchestration task-create --environment local --run RUN_ID --spec-file /tmp/implementation-task.md --deps '["REVIEW_TASK_ID"]' --json
orca orchestration task-list --environment local --run RUN_ID --ready --brief
```

일반 구현 워커에는 `--model gpt-6.2-sol --effort medium`을 지정한다.
읽기 전용 검증 명세에는 파일 수정·빌드·커밋·푸시·배포 금지, 확인 대상과 완료 기준,
검사 실패 시 실패 보고를 명시한다. 노트북에서 실행할 명세의 마지막 줄은 다음과 같다.

```text
Placement: song-galaxybook4-nixos (local), the user named the laptop as the project home.
```

## 도입 검증

2026-12-01 읽기 전용 Orca 워커의 실제 실행과 완료 메시지 회수를 확인하였다.

| 항목 | 실행 기록 |
| --- | --- |
| Run | `run_0a39265e9bf9` |
| 지침 작성 Task | `task_3e1d7d322e06` |
| 읽기 전용 검증 Task | `task_3b885ffa7ff9`; 지침 작성 Task에 의존 |
| 결과 통합 Task | `task_3653197c5368`; 읽기 전용 검증 Task에 의존, 메인에서 수행 |
| 워커 Dispatch | `ctx_e9ced07bc5d9` |
| 실제 호스트·작업 폴더 | 노트북 `local`, 현재 `main` 작업 폴더 |
| 실제 agent·model·effort | `codex` · `gpt-6-luna` · `low` |
| 완료 메시지 | `msg_87de65216d6a`, `worker_done`, `outcome=succeeded` |

시작 명령은 다음과 같다.

```bash
orca orchestration worker-start --environment local --run run_0a39265e9bf9 --task task_3b885ffa7ff9 --worktree current --agent codex --model gpt-6-luna --effort low --json
```

워커는 간략 응답에서 effort를 확인하지 못하였으나, 메인에서
`worker-show --dispatch ctx_e9ced07bc5d9 --json --full`을 조회하여
`worker.startOptions.launch.requested`와 `effective`가 모두
`model: gpt-6-luna`, `effort: low`인 사실을 확인하였다.
Dispatch는 `completed`, 결과는 `succeeded`로 기록되었다.

| 검사 | 결과 |
| --- | --- |
| 지침·README 정합성 | 세 역할, 의존성, 노트북 배치, 모델·effort 명시 확인; 모순 없음 |
| 워커의 `npm run check` | 종료 코드 0; 20개 장면, 28개 출처, 로컬 자산, 탐색·음악 참조 통과 |
| 보호 경로의 `git diff --exit-code HEAD -- …` | 종료 코드 0; 발표 원본·생성 HTML·자산·테스트·배포 설정 변경 없음 |
| 워커의 파일 변경 | 없음 |
| 메인의 문체·구조 검사 | 통과; 문체 검사에 `--no-morph` 사용 |
| 메인의 `git diff --check` | 통과 |

변경 파일은 `AGENTS.md`, `docs/orchestration.md`, `README.md`이다.
이번 검증은 읽기 전용 정적 검사로 한정하였으며 빌드·브라우저·실제 YouTube 재생은
재실행하지 않았다. 커밋·푸시·배포는 수행하지 않았다.
모델 목록, 시작 응답, 워커 상세 기록과 반환된 transcript는 Git 추적에서 제외되는
`test-results/orchestration/`에 보관하였다. 워커는 Orca 자동 정리 대상으로 확인하였다.
