# Hip-Hop: From the Streets to the Mainstream

대학교 「미국문화와사회」 수업을 위한 영어 웹 프레젠테이션이다. 영어 문구 아래에 읽기 쉬운 한국어 번역을 배치하며, 발표자 해설은 영어로 작성하였다. 브롱크스의 공동체 문화부터 저항, 산업화, 인터넷 세대, 종교, 세계화까지 미국 사회와 힙합의 상호 영향을 설명한다.

## 실행

```bash
npm start
```

`http://127.0.0.1:4173`에서 열람한다. Python 3을 사용하는 정적 서버이며 패키지 설치가 필요하지 않다. YouTube iframe에는 출처를 식별하는 HTTP Referer가 필요하므로 음악 감상에는 이 주소 또는 GitHub Pages 주소를 사용한다. [index.html](index.html)을 직접 열면 발표·열람·리듬 비교 기능은 작동하지만 YouTube 재생은 제한될 수 있다. 공식 영상에는 인터넷 연결이 필요하다.

## 발표 구성과 조작

핵심 경로는 17개 발표 장면과 출처 화면으로 구성하였다. 약 12–15분을 기준으로 하며, 대표곡은 두세 곡을 짧게 선택한다. 공정 이용 판례와 병렬 연표는 보충 장면이다. 종교와 인터넷 세대의 변화는 핵심 경로에 포함하였다.

발표 화면에는 콘텐츠와 조작 버튼만 표시한다. 사용법과 재생 환경에 관한 안내는 이 문서에서 확인한다.

| 기능                  | 조작                                                       |
| --------------------- | ---------------------------------------------------------- |
| 다음 단계             | 화면 클릭, 오른쪽·아래 방향키, Page Down, Space, 하단 버튼 |
| 이전 단계             | 왼쪽·위 방향키, Page Up, Shift+Space                       |
| 처음·마지막           | Home·End                                                   |
| 전체화면              | F 또는 상단 버튼                                           |
| 해설                  | N 또는 상단 버튼                                           |
| 목차·경로 선택        | M 또는 목차 버튼                                           |
| 발표·열람 모드 전환   | R 또는 상단 버튼                                           |
| 본문으로 복귀·창 닫기 | Esc                                                        |
| 모바일 이동           | 하단 버튼 또는 좌우 스와이프                               |

열람 모드에서는 모든 장면을 스크롤하여 읽는다. 각 장면의 해설에 상세 설명과 해석 범위를 수록하였다. `#mental-health`처럼 주소의 해시로 특정 장면을 공유할 수 있다. 발표 화면이 작은 경우 본문 안에서 세로 스크롤할 수 있다.

음악이 있는 장면에서는 화면 클릭 한 번으로 아래의 YouTube iframe 플레이어로 이동하고, 다음 클릭으로 다음 장면에 이동한다. 이동에는 720ms의 ease-in-out을 적용하며, 운영체제의 동작 줄이기 설정에서는 즉시 이동한다. 곡이 없는 장면은 바로 다음 장면으로 이동한다. 대표곡 버튼으로 곡을 직접 선택할 수도 있다. 플레이어 내부 클릭은 음악 조작으로 유지한다. 재생은 영상의 재생 버튼으로 시작하며, 다음 장면으로 이동하면 iframe을 제거하여 정지한다.

표준 `https://www.youtube.com/embed/VIDEO_ID` 주소를 직접 사용하므로 Brave의 기본 광고·추적 차단 기능인 Shields가 적용되는 구성이다. 차단 여부는 브라우저 설정과 필터 업데이트에 따르며 사이트에서 Shields를 강제로 변경하지 않는다. 필요 시 주소창의 Shields에서 광고·추적 차단을 Aggressive로 설정할 수 있다. [Brave Shields 설명](https://brave.com/shields/), [YouTube 임베드 출처 요구사항](https://developers.google.com/youtube/terms/required-minimum-functionality#embedded-youtube-player-and-video-playback)을 참조한다. 재생 제한 시 공식 링크를 이용하며, 수업 전에 가사와 재생 구간을 확인한다.

리듬 비교실에는 Old School, Boom Bap, G-Funk, Trap, Emo Rap의 특징을 단순화한 자체 제작 합성음이 있다. 원곡 샘플을 포함하지 않으며 네트워크 없이 작동한다. 각 예시는 4마디 후 자동으로 정지한다. 장면 이동, 창 닫기, 탭 이탈 시에도 정지한다.

## 콘텐츠 수정

| 파일                         | 역할                                              |
| ---------------------------- | ------------------------------------------------- |
| `scripts/content.mjs`        | 장면 메타데이터, 핵심 경로, 참고문헌              |
| `scripts/slides.mjs`         | 영어 본문·발표자 해설과 한국어 보조문             |
| `scripts/bilingual.mjs`      | 영어·한국어 문구 및 곡·사진 마크업                |
| `scripts/build.mjs`          | 정적 HTML 생성, 사진 크레딧 반영, `_site` 패키징  |
| `styles.css`                 | 시대별 디자인과 반응형 화면                       |
| `app.js`                     | 발표 조작, 음악 플레이어, Web Audio 리듬 예시     |
| `music-excerpts.js`          | 20초 구간, 짧은 가사 인용·한국어 뜻·해설·출처     |
| `lyrics.js`                  | 재생 위치에 따른 강조, 가사 스크롤, 텍스트 마스킹 |
| `assets/images/credits.json` | 사진의 촬영자, 촬영일, 출처, 이용 조건            |
| `research-notes.md`          | 추가 조사 기록과 주장 범위                        |

```bash
npm run build
npm run check
```

Node.js 20 이상에서 실행한다. `index.html`은 생성 결과이므로 본문과 발표자 해설은 `scripts/slides.mjs`에서, 참고문헌과 장면 메타데이터는 `scripts/content.mjs`에서 수정한다. `core: true`인 장면이 핵심 발표에 포함된다. 출처 화면은 두 경로의 끝에 자동으로 추가된다. 발표 본문과 리듬 예시는 외부 서비스 없이 작동한다. 음악 감상과 재생 시간 연동에는 YouTube 연결이 필요하다.

## GitHub Pages

1. 이 폴더를 GitHub 저장소의 `main` 브랜치로 업로드한다.
2. 저장소의 **Settings → Pages → Source**에서 **GitHub Actions**를 선택한다.
3. 포함된 `pages.yml`이 `_site`를 생성하고 배포한다.

저장소 하위 경로에서도 사용할 수 있도록 로컬 자산의 경로는 모두 상대 경로로 작성하였다. 브랜치 기반 배포를 선택하는 경우 생성된 `index.html`, `styles.css`, `app.js`, `lyrics.js`, `music-excerpts.js`, `assets`, `.nojekyll`을 함께 배포한다.

## 자료와 라이선스

본문의 근거 링크와 마지막 참고문헌에서 자료를 확인할 수 있다. 2017년 Nielsen의 R&B/Hip-Hop은 합산 범주이며, 정신건강 도표는 청취 효과가 아닌 가사 내용 분석이다. 개념 지도와 유통 구조는 실제 통계와 구분하였다.

역사 사진 2점은 미국 연방정부의 공개 자료이다. 나머지 사진은 CC BY 또는 CC BY-SA 조건으로 사용하며, 원문 링크·촬영자·변형 내역·라이선스를 이미지 크레딧에 명시하였다. 사진의 이용 조건은 사이트 코드와 별개로 유지한다. AI 생성 역사 사진과 원곡의 로컬 복제본은 포함하지 않았다.

## 검증

`npm run check`는 구문, 로컬 자산, 참조 대상과 콘텐츠 구조를 검사한다. 브라우저 검증 스크립트는 `tests/browser.cjs`이다. Playwright와 Chromium 계열 브라우저가 필요하며, 실행 예시는 다음과 같다.

```bash
# 별도 QA 환경에 Playwright를 설치한 경우
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/browser.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/playback.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/bilingual.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/lyrics.cjs
```

브라우저 검증 결과와 스크린샷은 추적하지 않는 `test-results` 폴더에 저장한다. 외부 영상의 실제 재생 가능 여부는 강의실 네트워크와 권리자의 설정에 따라 달라질 수 있다.

영문판 검증에서는 20개 화면의 영어·한국어 문구 339쌍을 확인하였다. 한국어 보조문이 영어 아래에 위치하고 본문에서 14–18px 이상으로 표시되는지, 곡·도시·리듬 선택 후에도 두 언어가 유지되는지 검사하였다. 발표자 해설의 본문은 영어로 확인하였다.

2026-12-01 검증에서는 1440×900, 1366×768, 1280×720, 390×844의 80개 화면에서 가로 넘침과 깨진 이미지를 확인하였으며 모두 통과하였다. 데스크톱에서는 긴 참고문헌을 제외한 모든 장면이 세로 넘침 없이 표시되었다. 키보드·전체화면·열람 모드, 외부 플레이어의 선택적 로딩과 제거, 오프라인 리듬 5종의 실제 오디오 신호, 하위 경로 로딩도 통과하였다. 20개 장면의 axe WCAG A·AA 자동 검사에서 위반이 검출되지 않았다. 한국어 문체·구조 검사를 수행하였으며 형태소 검사는 제외하였다.

## 20초 감상 구간과 동기화 인용

10곡의 감상 구간을 각각 20초로 지정하였다. 공식 YouTube 임베드의 `start`·`end`와 IFrame API의 실제 재생 위치를 함께 사용하며, 구간 끝에서 정지한다. `Replay excerpt`로 같은 구간을 다시 들을 수 있다. 영상 안에서 구간 밖으로 탐색하면 지정 구간으로 복귀하거나 정지한다.

왼쪽 영역은 짧은 가사 인용·한국어 뜻과 자체 작성 해설로 구성하였다. `LYRIC EXCERPT`는 원곡의 짧은 인용이며, `COMMENTARY`는 음악적 특징과 사회적 의미에 관한 해설이다. 곡당 영어 가사 인용은 10단어 이내이며 전체 가사·전체 번역은 포함하지 않았다. 현재 항목을 강조하고 해당 항목으로 부드럽게 스크롤한다. 가사 영역의 클릭과 키보드 탐색은 장면 이동을 발생시키지 않는다.

| 곡                      | YouTube 감상 구간 | 주제                          |
| ----------------------- | ----------------- | ----------------------------- |
| Can I Kick It?          | 0:00–0:20         | 청중의 응답과 공동체          |
| Bad and Boujee          | 0:14–0:34         | 트랩의 리듬과 호화로운 이미지 |
| Ms. Jackson             | 0:29–0:49         | 사과와 멜로디를 통한 이야기   |
| Rapper’s Delight        | 0:13–0:33         | MC와 청중, 파티 문화          |
| The Message             | 1:02–1:22         | 도시 생활의 압박              |
| Nuthin’ but a ‘G’ Thang | 1:04–1:24         | 펑크의 그루브와 느긋한 보컬   |
| Alright                 | 2:54–3:14         | 공동체의 희망                 |
| Star Shopping           | 0:23–0:43         | 자기 의심과 취약함            |
| Lucid Dreams            | 0:21–0:41         | 상실과 감정의 성찰            |
| Jesus Walks             | 0:17–0:37         | 신앙과 도덕적 갈등            |

구간·인용·한국어 뜻·해설·원본 링크는 `music-excerpts.js`에 수록하였다. `lyrics.js`가 이를 표시하며 별도의 가사 서비스 계정이나 API 키는 필요하지 않다. 인용 시각은 특정 YouTube 영상에 종속되므로 영상 ID를 변경하면 함께 조정해야 한다. G-funk 예시는 영상의 도입부와 음반의 시간 차이를 줄이기 위해 [권리자가 제공한 공식 오디오](https://www.youtube.com/watch?v=i4B5VcoaS9s)를 사용한다.

Can I Kick It?, Ms. Jackson, Alright는 공식 영상의 영어 자막을, The Message·Rapper’s Delight·Star Shopping은 해당 영상의 자동 자막을 시간 기준으로 참조하였다. 나머지 네 곡은 공개 동기화 자료의 시점을 참고한 근사값이며 실제 영상과의 세부 오차는 현장 재생으로 확인해야 한다. [G-funk 동기화 자료](https://www.lyricdown.com/lrc/dr-dre-nuthin-but-a-g-thang-feat-snoop-dogg-1992-14063994), [Bad and Boujee 동기화 자료](https://www.lyricdown.com/lrc/migos-quavo-offset-lil-uzi-vert-bad-and-boujee-feat-lil-uzi-vert-9097485), [Lucid Dreams 동기화 자료](https://www.lyricdown.com/lrc/juice-wrld-lucid-dreams-543567), [Jesus Walks 동기화 자료](https://www.lyricdown.com/lrc/kanye-jesus-walks-9982586)를 참조하였다. 원문 자료 전체는 저장소에 복제하지 않았다.

음악 화면의 `Educational Purpose · Fair Use Rationale`은 수업의 비평·해설이라는 이용 취지를 나타낸다. 특정 이용의 법적 판단을 보증하는 표시는 아니다. [미국 저작권청의 공정 이용 안내](https://www.copyright.gov/fair-use/)를 참조한다.

`tests/lyrics.cjs`는 인용 분량·20초 구간, 재생 위치에 따른 강조, 일시 정지 중 탐색, 구간 종료, 다시 듣기, 장면 이동 시 정리, 마스킹, 글꼴과 반응형 배치를 검사한다. 외부 플레이어를 제어하는 테스트는 YouTube API 모형을 사용한다.

본문 한국어는 최소 14px로 확대하였다. 큰 제목의 보조문만 영어의 30%를 유지하되 최소 14px를 적용한다. 가사 영역은 두 언어 모두 Pretendard를 사용하며 한국어는 영어 크기의 90%이다.
