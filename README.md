# 발표 자료

[발표 목록](index.html)에서 [게임 닉네임에 섞인 혐오표현을 검출하고 유래를 찾는 파이프라인 구축](nickname/index.html)과 [힙합과 미국 사회](hip-hop.html)를 연다. 닉네임 발표는 방향키·클릭으로 이동한다. 각 장에 해당 사례의 입력 닉네임, 검색어 또는 점검 명령을 원문으로 표시한다. 생성 모델 13종의 응답을 다룬 장에는 해당 실험의 프롬프트를 발췌했다. P를 누르면 그 장의 노트와 출처를 볼 수 있다. 표와 응답 인용은 `scripts/nickname/results.md`에서 빌드 시 Marked로 렌더링한다. 발표 문안과 제작 원본은 `scripts/nickname/`에 있다.

## From street to mainstream

대학교 「미국문화와사회」 수업을 위한 영어 웹 프레젠테이션이다. 영어 문구 아래에 읽기 쉬운 한국어 번역을 배치하며, 발표자 해설은 영어로 작성하였다. 브롱크스의 공동체 문화부터 저항, 산업화, 인터넷 시대의 유통과 새로운 장르까지 미국 사회와 힙합의 상호 영향을 설명한다.

## 실행

```bash
npm start
```

`http://127.0.0.1:4173`에서 열람한다. Python 3을 사용하는 정적 서버이며 패키지 설치가 필요하지 않다. YouTube iframe에는 출처를 식별하는 HTTP Referer가 필요하므로 음악 감상에는 이 주소 또는 GitHub Pages 주소를 사용한다. [힙합 발표](hip-hop.html)를 직접 열면 발표·열람·리듬 비교 기능은 작동하지만 YouTube 재생은 제한될 수 있다. 공식 영상에는 인터넷 연결이 필요하다.

## 발표 구성과 조작

발표는 브롱크스의 파티를 열던 사람들이 자기 동네를 설명할 수 있는 목소리를 얻은 데서 출발한다. 음반 시장과 디지털 유통이 그 목소리의 도달 범위와 경제적 가치를 어떻게 바꾸었는지 살펴본다.

| 장 | 사회문화적 변화 | 주요 사례 |
| --- | --- | --- |
| 1 | 1970년대 미국과 브롱크스에서 시작된 힙합 | 제조업 쇠퇴와 도시 재정 위기, 캠벨 남매의 파티, 두 턴테이블로 늘린 브레이크, 〈Rapper’s Delight〉 |
| 2 | 힙합의 네 가지 요소 | 그래피티·브레이킹·디제잉·엠씨잉 |
| 3 | 파티 음악에서 사회적 발언으로 | 레이건 시기 경제정책과 흑인 거주 지역의 현실, 〈The Message〉, 〈Fight the Power〉 |
| 4 | 갱스터 랩과 미국 사회의 모순 | 민권법·투표권법, 주거 분리와 소득 격차, 〈F*** tha Police〉, 성공의 과시와 폭력적 이미지의 상품화 |
| 5 | 힙합의 상업화와 아메리칸 드림 | 런디엠시와 아디다스, 제이지와 로커웨어, 칸예 웨스트와 이지, 50 센트의 영화·주류 홍보, Beats by Dr. Dre, 음반 판매와 청취층 |
| 6 | 인터넷 시대의 힙합 | 음반 발매에서 스트리밍으로, 미고스와 트랩의 대중화, 치프 키프의 〈I Don’t Like〉, 릴 핍·XXXTentacion·주스 월드의 이모 랩 |
| 7 | 힙합과 정치 | 에미넴·카디 비의 해리스 유세, 칸예 웨스트의 백악관 면담, 릴 펌·셰프 지의 트럼프 유세 |
| 8 | 결론 | 브롱크스의 파티와 사회적 발언, 상업화·인터넷·정치 참여를 요약하고 솔직함과 삐딱함을 주제로 자유 발표 |

표지와 결론을 포함한 본문 34장 뒤에 참고문헌·사진 크레딧이 있다. N 키로 각 장면의 영어 해설을 열 수 있다. 마지막 화면에서 [영어 대본 전문](hip-hop-script.html)과 [조사 부록](research-notes.md)도 열 수 있다.

| 기능 | 조작 |
| --- | --- |
| 다음 슬라이드 번호로 이동 | 오른쪽 방향키(→) |
| 다음 슬라이드로 이동 | 화면 클릭, 아래 방향키, Page Down, Space |
| 이전 단계 | 왼쪽·위 방향키, Page Up, Shift+Space |
| 처음·마지막 | Home·End |
| 전체화면 | F |
| 해설 | N |
| 목차 | M |
| 본문 언어 | 목차에서 영어·한국어 병기, 영어, 한국어 선택 |
| 리듬 비교실 | L — 1–5로 장르 선택, Space로 재생·정지 |
| 발표·열람 모드 전환 | R |
| 감상 영역·자료 창 닫기 | Esc — 자료 창은 바깥 영역을 클릭해도 닫힘 |
| 모바일 이동 | 좌우 스와이프 또는 화면 클릭 |


열람 모드에서는 모든 장면을 스크롤하여 읽는다. 해설도 펼쳐 표시한다. `#hurt-in-public`처럼 주소의 해시로 특정 장면을 공유할 수 있다. 발표 화면이 작은 경우 본문 안에서 세로 스크롤할 수 있다.

슬라이드 이동에는 720ms 가로 넘김을 적용한다. 다음 화면은 오른쪽에서 들어오고 현재 화면은 왼쪽으로 나가며, 이전 화면으로 돌아갈 때는 방향이 반대이다. 화면 클릭·방향키·스와이프에 같은 전환을 적용하고, 전환 중의 중복 이동 입력은 무시한다. 운영체제의 동작 줄이기 설정에서는 즉시 이동한다.

1장의 〈Rapper’s Delight〉는 설명 바로 다음의 흰색 슬라이드에서 곡 제목, 한영 가사, 영상을 함께 보여 준다. 재생 전과 가사가 없는 구간에도 가사 목록이 보이며, 노래가 나올 때 해당 줄이 강조된다. 오른쪽 방향키로 들어가면 기존 플레이어가 0:13~0:43 구간의 재생을 요청한다. 다음 번호는 2장의 첫 화면이다.

3장에서는 시대 배경을 살펴본 뒤 〈The Message〉와 〈Fight the Power〉를 차례로 감상한다. 오른쪽 방향키로 각 장면에 들어가면 기존 플레이어가 첫 후렴의 재생을 요청한다.

4장에서는 민권 입법 이후에도 지속된 불평등과 로스앤젤레스의 치안 문제를 살펴본 뒤, N.W.A.의 〈F*** tha Police〉 도입부를 감상한다. 이어지는 감상 화면에 진입하면 기존 플레이어가 0:00~0:26 구간의 재생을 요청한다.

6장에서는 시카고 드릴을 설명한 뒤 치프 키프의 〈I Don’t Like〉 원본 영상 도입부를 감상한다. 감상 화면에 진입하면 기존 플레이어가 0:00~0:30 구간의 재생을 요청한다. 로컬 검증에서 임베드가 제한되었으므로 플레이어 아래의 공식 링크로도 원본 영상을 열 수 있다.

그 밖의 음악 예시는 본문의 곡 제목 버튼을 선택하면 같은 장면 아래에 열린다. 브라우저가 자동재생을 제한하거나 다른 곡을 듣는 경우 영상의 재생 버튼을 누른다. 영상 조작 후 방향키로 이동하려면 Tab으로 포커스를 발표 페이지로 옮긴다. 슬라이드를 이동하면 플레이어가 제거된다.

표준 `https://www.youtube.com/embed/VIDEO_ID` 주소를 직접 사용하므로 Brave의 기본 광고·추적 차단 기능인 Shields가 적용되는 구성이다. 차단 여부는 브라우저 설정과 필터 업데이트에 따르며 사이트에서 Shields를 강제로 변경하지 않는다. 필요 시 주소창의 Shields에서 광고·추적 차단을 Aggressive로 설정할 수 있다. [Brave Shields 설명](https://brave.com/shields/), [YouTube 임베드 출처 요구사항](https://developers.google.com/youtube/terms/required-minimum-functionality#embedded-youtube-player-and-video-playback)을 참조한다. 임베드 제한 시 플레이어 아래의 YouTube 링크가 같은 곡의 감상 시작 시점으로 이동한다. 수업 전에 가사와 재생 구간을 확인한다.

리듬 비교실에는 Old School, Boom Bap, G-Funk, Trap, Emo Rap의 특징을 단순화한 자체 제작 합성음이 있다. 원곡 샘플을 포함하지 않으며 네트워크 없이 작동한다. 각 예시는 4마디 후 자동으로 정지한다. 장면 이동, 창 닫기, 탭 이탈 시에도 정지한다.

## 콘텐츠 수정

에이전트 작업은 [AGENTS.md](AGENTS.md)의 프로젝트 지침을 따른다. Orca의 과제 분담,
모델·effort 선택과 실행 기록은 [오케스트레이션 운영](docs/orchestration.md)에 명시하였다.

| 파일                         | 역할                                              |
| ---------------------------- | ------------------------------------------------- |
| `scripts/content.mjs`        | 장면 메타데이터와 참고문헌              |
| `scripts/slides.mjs`         | 영어 본문·발표자 해설과 한국어 보조문             |
| `scripts/bilingual.mjs`      | 영어·한국어 문구 및 곡·사진 마크업                |
| `scripts/build.mjs`          | 정적 HTML 생성, 사진 크레딧 반영, `_site` 패키징  |
| `styles.css`                 | 시대별 디자인과 반응형 화면                       |
| `archive.css`                | 사진·음반·출처의 표시 스타일           |
| `app.js`                     | 발표 조작, 음악 플레이어, Web Audio 리듬 예시     |
| `music-excerpts.js`          | 기본 감상 구간, 제공된 가사·한국어 번역·시간축 근거·출처 |
| `lyrics.js`                  | 재생 위치에 따른 강조, 가사 스크롤, 텍스트 마스킹 |
| `assets/images/credits.json` | 사진의 촬영자, 촬영일, 출처, 이용 조건            |
| `research-notes.md`          | 추가 조사 기록과 주장 범위                        |

```bash
npm ci --ignore-scripts
npm run build
npm run check
```

Node.js 20 이상에서 실행한다. `hip-hop.html`은 생성 결과이므로 본문과 발표자 해설은 `scripts/slides.mjs`에서, 참고문헌과 장면 메타데이터는 `scripts/content.mjs`에서 수정한다. 발표 순서는 `presentation`에 정의한다. 출처 화면은 결론 뒤에 자동으로 추가된다. 발표 본문과 리듬 예시는 외부 서비스 없이 작동한다. 음악 감상과 재생 시간 연동에는 YouTube 연결이 필요하다.


## GitHub Pages

1. 이 폴더를 GitHub 저장소의 `main` 브랜치로 업로드한다.
2. 저장소의 **Settings → Pages → Source**에서 **GitHub Actions**를 선택한다.
3. 포함된 `pages.yml`이 `_site`를 생성하고 배포한다.

저장소 하위 경로에서도 사용할 수 있도록 로컬 자산의 경로는 모두 상대 경로로 작성하였다. 브랜치 기반 배포를 선택하는 경우 생성된 `index.html`, `hip-hop.html`, `hip-hop-script.html`, `research-notes.md`, `nickname/`, `styles.css`, `archive.css`, `app.js`, `lyrics.js`, `music-excerpts.js`, `assets`, `.nojekyll`을 함께 배포한다.

## 자료와 라이선스

본문의 근거 링크와 마지막 참고문헌에서 자료를 확인할 수 있다. 2023년 미국 조사 도표의 수치는 연령대별 힙합·R&B 일일 청취 비율이다.

기록 사진은 퍼블릭 도메인, CC0, CC BY 또는 CC BY-SA 조건으로 사용하며, 원문 링크·촬영자·변형 내역·라이선스를 이미지 크레딧에 명시하였다. 재사용이 허용된 이미지는 로컬 WebP로 제공한다. 재킷·광고·영상의 재사용 조건을 확보하지 못한 경우 공식 원자료 링크 또는 허용된 임베드를 사용한다. 사진의 이용 조건은 사이트 코드와 별개로 유지한다. AI 생성 역사 사진과 원곡의 로컬 복제본은 포함하지 않았다.

## 검증

`npm run check`는 구문, 로컬 자산, 참조 대상과 콘텐츠 구조를 검사한다. 브라우저 검증 스크립트는 `tests/browser.cjs`이다. Playwright와 Chromium 계열 브라우저가 필요하며, 실행 예시는 다음과 같다.

```bash
# 별도 QA 환경에 Playwright를 설치한 경우
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/browser.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/playback.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/transitions.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/bilingual.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/lyrics.cjs
```

브라우저 검증 결과는 추적하지 않는 `test-results` 폴더에 저장한다. 1440×900 화면에서 촬영한 모든 장면은 `test-results/story-final/`에 발표 순서대로 저장한다. 외부 영상의 실제 재생 가능 여부는 강의실 네트워크와 권리자의 설정에 따라 달라질 수 있다.

한영 배치 검사는 데스크톱 주요 본문의 영어가 28px, 한국어가 22px 이상인지, 한국어가 영어 아래에 표시되는지 확인한다.

배치 검사는 1920×1080, 1600×900, 1440×900, 1366×768, 1280×720, 390×844의 여섯 화면 크기에서 넘침·사진 비율·깨진 이미지·사진 캡션을 검사한다. 데스크톱에서는 긴 참고문헌을 제외한 모든 장면이 세로 넘침 없이 표시되어야 한다. 키보드·전체화면·열람 모드, 오프라인 리듬 5종의 오디오 신호, 하위 경로 로딩도 확인한다.

YouTube 재생 제어의 자동 검사는 모형 응답을 사용한다. 외부 서비스의 실제 음성 재생이나 강의실 네트워크를 검증한 결과와 구분한다. 초기 전시형 구성의 실행 환경과 증거는 [전시형 개편 검증 기록](docs/exhibition-review.md)에 보관하였다.

## 감상 구간과 가사 동기화

본문의 감상곡은 10곡이다. 6곡은 한영 가사와 함께 재생한다. 재생 길이는 `end - start`로 표시하며, YouTube 임베드의 `start`·`end`와 IFrame API로 구간 끝에서 정지한다. 장면이나 곡을 변경하면 이전 플레이어를 제거한다.

가사 영역에는 영어 발췌문과 바로 아래의 한국어 번역을 표시한다. 감상 해설·분류 라벨·안내 배지는 포함하지 않는다. 현재 줄을 강조하고 이전·이후 줄의 명도를 구분하며, 줄을 클릭하면 해당 시점으로 이동한다. 수동 스크롤 후 4초가 지나면 자동 추적을 재개한다. 표시할 가사가 없는 구간은 비워 둔다. 클린 버전의 `-,` 표기와 기존 비속어 마스킹을 유지한다.

| ID | 곡 | YouTube 구간 | 시간축 근거 |
| --- | --- | --- | --- |
| delight | Rapper’s Delight | 0:13–0:43 | 보관된 자동 자막 |
| migos | Bad and Boujee | 0:14–0:44 | 기존 15.5초 기준점과 줄 간격 추정 |
| message | The Message | 1:02–1:17 | 보관된 자동 자막의 첫 후렴 |
| fightThePower | Fight the Power | 0:44–1:04 | 공식 영상과 사운드트랙의 음성 구간 대조 |
| fThaPolice | F*** tha Police | 0:00–0:26 | 모의재판 도입부 감상 |
| peep | Star Shopping | 0:23–0:53 | 보관된 자동 자막, 일부 줄 경계 추정 |
| lucid | Lucid Dreams | 0:21–0:51 | 기존 23.24초 기준점과 줄 간격 추정 |
| chiefKeefFaneto | Faneto | 0:46–1:16 | 감상 전용 |
| chiefKeefDontLike | I Don’t Like | 0:00–0:30 | 디게인즈가 게시한 원본 영상 도입부 |
| myAdidas | My Adidas | 0:40–1:10 | 운동화와 옷차림, 후렴 |

`music-excerpts.js`의 모든 cue는 영상 시작부터의 절대 초 단위를 사용한다. 구간 시작 전에 시작하여 안으로 이어지는 줄과 구간 끝에 걸치는 줄을 포함하며, 구간 밖에서 시작하는 뒤쪽 줄은 포함하지 않는다. `lyrics.js`에서도 범위와 영상 ID를 검사한다. 줄의 자연스러운 시작·끝은 유지하고, 클릭 이동과 화면 표시는 감상 구간으로 제한한다.

각 cue의 `timing`은 `caption`(보관된 영어 자막 경계), `asr`(자동 자막 단어 시점), `estimate`(추정)을 구분한다. 자동 자막의 줄 끝에는 다음 줄 시작을 사용한 경우가 있다. **이 값은 음성을 직접 대조하여 검증한 줄별 시점이 아니며, 전곡의 `audioVerified`는 `false`이다.** Bad and Boujee와 Lucid Dreams의 확장된 줄 간격과 반복 시작은 기존 기준점에서 추정하였으므로 실제 영상 재생으로 보정해야 한다. 기존 곡의 가사와 번역은 제공된 문구를 사용하였다.

기존 가사 자료의 영상별 검증 기록은 다음과 같다.

- Rapper’s Delight: 제공된 첫 줄은 14.759초부터 적용한다. 앞의 구호는 제공된 문구에 없으므로 비워 둔다. 다음 MC 소개는 구간 밖이므로 제외하였다.
- The Message: 기존 64.64초는 첫 후렴의 문장 중간이다. 보관된 자동 자막을 기준으로 첫 후렴을 62.64–76.84초로 표시한다.
- Star Shopping: 21.4초에 시작한 첫 줄의 뒷부분부터 52.32초에 시작하는 줄까지 포함한다.
- Lucid Dreams: 추정 시간축에서 두 번째 후렴의 두 번째 줄까지 포함한다.

기존 감상 구간의 기준점은 [Bad and Boujee 동기화 자료](https://www.lyricdown.com/lrc/migos-quavo-offset-lil-uzi-vert-bad-and-boujee-feat-lil-uzi-vert-9097485)와 [Lucid Dreams 동기화 자료](https://www.lyricdown.com/lrc/juice-wrld-lucid-dreams-543567)를 참조하였다.

YouTube 플레이어는 제공되는 영어 자막을 기본으로 요청한다(`cc_load_policy=1`, `cc_lang_pref=en`). 가사 UI의 사용자 제공 번역과 YouTube 자체 자막은 별개이다. [YouTube 공식 매개변수 설명](https://developers.google.com/youtube/player_parameters#cc_load_policy).

`tests/lyrics.cjs`는 본문에 쓰는 10곡의 영상 ID·감상 구간·모든 cue 강조·빈 구간·탐색·재생 종료·곡 전환·마스킹·수동 스크롤 복귀·반응형 배치를 검사한다. 이 검사는 YouTube API 모형을 사용하므로 실제 음성과의 일치를 검증하지 않는다. 실행 결과는 `test-results/lyrics-report.json`에 저장한다.

2026-12-05 개편본은 여섯 해상도에서 30장 전체의 배치 180건을 검사하였다. 노트북에서 공식 YouTube 플레이어를 음소거로 실행한 결과, 〈Rapper’s Delight〉·〈The Message〉·〈Pop It〉·〈유재석〉은 구간 끝까지 진행되었다. 〈Faneto〉는 재생 중 오류 5, 나머지 10곡은 임베드 오류 150을 반환하였다. 해당 장면에서는 플레이어 아래의 공식 YouTube 링크로 같은 시작 시점을 열 수 있다.

2026-12-01 적용본은 `npm run build`, `npm run check`, `tests/lyrics.cjs`, `tests/playback.cjs`, `tests/bilingual.cjs`, `tests/browser.cjs`를 통과하였다. 가사 112개 cue와 198개 화면 배치를 검사하였다. 환경은 노트북 `song-galaxybook4-nixos`, Node.js 26.13.0, Playwright 1.65.1, Brave 149.1.91.180의 headless 실행이다. 브라우저 검사와 빌드에는 전체 논리 CPU 시간의 90% 한도와 낮은 CPU·I/O 가중치를 적용하였다.

별도의 실제 YouTube 검사에서 10곡 모두 지정 ID로 재생을 시도하였다. The Message는 62초부터 92.004초까지, Rapper’s Delight는 13초부터 43.004초까지 재생이 진행된 뒤 종료 상태를 확인하였다. 나머지 8곡은 이 환경에서 IFrame API 오류 150을 반환하였다. 이 검사는 음소거 상태의 영상 시계·종료 확인이며 가창과 줄별 시점의 청취 대조는 수행하지 않았다. 실제 결과와 스크린샷은 `test-results/lyrics-update/live-report*.json`, `live-*.png`에 저장하였다.

시간축 검토 Orca 워커는 `gpt-6.2-sol`·`medium`으로 실행되었으며 실제 적용값과 완료 보고를 확인하였다. Run은 `run_c0ae62101ebb`, Task는 `task_d8d5144d25dd`, Dispatch는 `ctx_44ae1bf5eaf3`이다. 보관된 자막 검토 결과와 워커 실행 기록은 `test-results/lyrics-update/`에 저장하였다.

가사 영역은 두 언어 모두 Pretendard를 사용하며 영어는 22–32px, 한국어는 영어 크기의 90%로 표시한다. 영어 600·한국어 400의 굵기로 위계를 구분한다.

## 음악·가사의 교육 목적 및 공정 이용 취지

음악 구간과 사용자가 제공한 가사·번역은 「미국문화와사회」 수업에서 작품을 비평·해설하기 위한 교육 목적으로 사용한다. 공식 YouTube 영상으로 연결하며, 원곡 음성·영상 파일은 저장소에 복제하지 않는다. 이 설명은 이용 취지를 명시한 것으로 특정 이용의 법적 판단을 보증하지 않는다. [미국 저작권청의 공정 이용 안내](https://www.copyright.gov/fair-use/). 안내는 README에만 두며 음악 감상 화면에는 표시하지 않는다.
