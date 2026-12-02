# 발표 자료

[발표 목록](index.html)에서 [게임 닉네임에 섞인 혐오표현을 검출하고 유래를 찾는 파이프라인 구축](nickname/index.html)과 [힙합과 미국 사회](hip-hop.html)를 연다. 닉네임 발표는 방향키·클릭으로 이동한다. 각 장에 해당 사례의 입력 닉네임, 검색어 또는 점검 명령을 원문으로 표시한다. 생성 모델 13종의 응답을 다룬 장에는 해당 실험의 프롬프트를 발췌했다. P를 누르면 그 장의 노트와 출처를 볼 수 있다. 표와 응답 인용은 `scripts/nickname/results.md`에서 빌드 시 Marked로 렌더링한다. 발표 문안과 제작 원본은 `scripts/nickname/`에 있다.

## Hip-Hop: From the Streets to the Mainstream

대학교 「미국문화와사회」 수업을 위한 영어 웹 프레젠테이션이다. 영어 문구 아래에 읽기 쉬운 한국어 번역을 배치하며, 발표자 해설은 영어로 작성하였다. 브롱크스의 공동체 문화부터 저항, 산업화, 인터넷 세대, 종교, 세계화까지 미국 사회와 힙합의 상호 영향을 설명한다.

## 실행

```bash
npm start
```

`http://127.0.0.1:4173`에서 열람한다. Python 3을 사용하는 정적 서버이며 패키지 설치가 필요하지 않다. YouTube iframe에는 출처를 식별하는 HTTP Referer가 필요하므로 음악 감상에는 이 주소 또는 GitHub Pages 주소를 사용한다. [힙합 발표](hip-hop.html)를 직접 열면 발표·열람·리듬 비교 기능은 작동하지만 YouTube 재생은 제한될 수 있다. 공식 영상에는 인터넷 연결이 필요하다.

## 발표 구성과 조작

핵심 발표 17개 주제와 보충 15개 주제의 세부 내용을 각각 독립된 슬라이드로 구성하였다. 전체 경로는 참고문헌을 포함해 109페이지이며, 핵심 경로는 본문 50페이지와 참고문헌 1페이지로 구성하였다. 한 화면에는 한 개념이나 한 사례를 배치하고 영어 본문과 한국어 보조문, 관련 사진을 확대하였다. 데스크톱 주요 본문은 영어 28–36px, 한국어 22–28px이며, 모바일에서는 영어 27px와 한국어 22px를 기준으로 한다. 대표곡은 두세 곡을 짧게 선택한다. 브롱크스의 도시사, 1990년대 여성의 목소리·판례, 남부 도시, 디지털 음반, 이모 랩의 선행 작품 등은 보충 경로에서 확장한다. 종교와 인터넷 세대의 변화는 핵심 경로에 포함하였다. [이전 전시형 개편 기록](docs/exhibition-review.md)은 33개 화면 구성 당시의 기록이다.

상단 바를 제거하고 발표 조작을 하단에 모았다. 해설·열람·전체화면·리듬 비교는 하단 **Tools / 도구** 메뉴에서 연다. 사진은 원래 종횡비와 전체 구도를 유지하며, 16:9 발표 화면을 기준으로 배치하였다. 사용법과 재생 환경에 관한 안내는 이 문서에서 확인한다.

| 기능                  | 조작                                                       |
| --------------------- | ---------------------------------------------------------- |
| 다음 단계             | 화면 클릭, 오른쪽·아래 방향키, Page Down, Space, 하단 버튼 |
| 이전 단계             | 왼쪽·위 방향키, Page Up, Shift+Space                       |
| 처음·마지막           | Home·End                                                   |
| 전체화면              | F 또는 하단 도구 메뉴                                           |
| 해설                  | N 또는 하단 도구 메뉴                                           |
| 목차·경로 선택        | M 또는 목차 버튼                                           |
| 발표·열람 모드 전환   | R 또는 하단 도구 메뉴                                           |
| 본문으로 복귀·창 닫기 | Esc                                                        |
| 모바일 이동           | 하단 버튼 또는 좌우 스와이프                               |

각 주제의 **Explore the archive / 사진·음반·기록 열람** 버튼으로 추가 자료를 연다. 사진은 출처·촬영일·라이선스와 함께 표시하며, 문서는 원본으로 연결한다. 음반의 **View album / 음반 열람** 버튼은 Apple Music 공식 임베드를 선택적으로 불러온다. 창을 닫거나 장면을 이동하면 임베드를 제거한다. 최초 로딩에는 외부 음악 서비스를 요청하지 않는다.

열람 모드에서는 모든 장면을 스크롤하여 읽는다. 각 장면의 해설에 상세 설명과 해석 범위를 수록하였다. `#mental-health`처럼 주소의 해시로 특정 장면을 공유할 수 있다. 발표 화면이 작은 경우 본문 안에서 세로 스크롤할 수 있다.

핵심 발표의 도입부는 브롱크스의 탄생(01), 네 가지 문화 요소(02), 랩의 사회적 발언(03) 순서이다. DJing·Breaking·Graffiti·MCing을 각각 한 장씩 설명한다. 마지막 MCing 화면에서 다음 장면으로 이동하면 MCing을 중심으로 960ms 동안 확대하며 랩의 사회적 발언으로 전환한다. MCing 제목 버튼으로도 같은 장면에 이동한다. 전체 경로에서는 각 주제의 보충 장면을 순서대로 열람한다.

나머지 설명 화면과 음악 감상 화면에는 720ms 가로 넘김을 적용한다. 다음 화면은 오른쪽에서 들어오고 현재 화면은 왼쪽으로 나가며, 이전 화면으로 돌아갈 때는 방향이 반대이다. 화면 클릭·방향키·하단 버튼·스와이프에 같은 전환을 적용하고, 전환 중의 중복 이동 입력은 무시한다. 운영체제의 동작 줄이기 설정에서는 즉시 이동한다.

음악이 있는 장면에서는 화면 클릭 한 번으로 YouTube iframe 플레이어 화면에 이동하고, 다음 클릭으로 다음 장면에 이동한다. 곡이 없는 장면은 바로 다음 장면으로 이동한다. 대표곡 버튼으로 곡을 직접 선택할 수도 있다. 플레이어 내부 클릭은 음악 조작으로 유지한다. 재생은 영상의 재생 버튼으로 시작하며, 화면 이동을 시작하면 일시정지하고 전환이 끝나면 iframe을 제거한다. 열람 모드에서는 기존의 세로 스크롤을 사용한다.

표준 `https://www.youtube.com/embed/VIDEO_ID` 주소를 직접 사용하므로 Brave의 기본 광고·추적 차단 기능인 Shields가 적용되는 구성이다. 차단 여부는 브라우저 설정과 필터 업데이트에 따르며 사이트에서 Shields를 강제로 변경하지 않는다. 필요 시 주소창의 Shields에서 광고·추적 차단을 Aggressive로 설정할 수 있다. [Brave Shields 설명](https://brave.com/shields/), [YouTube 임베드 출처 요구사항](https://developers.google.com/youtube/terms/required-minimum-functionality#embedded-youtube-player-and-video-playback)을 참조한다. 재생 제한 시 공식 링크를 이용하며, 수업 전에 가사와 재생 구간을 확인한다.

리듬 비교실에는 Old School, Boom Bap, G-Funk, Trap, Emo Rap의 특징을 단순화한 자체 제작 합성음이 있다. 원곡 샘플을 포함하지 않으며 네트워크 없이 작동한다. 각 예시는 4마디 후 자동으로 정지한다. 장면 이동, 창 닫기, 탭 이탈 시에도 정지한다.

## 콘텐츠 수정

에이전트 작업은 [AGENTS.md](AGENTS.md)의 프로젝트 지침을 따른다. Orca의 과제 분담,
모델·effort 선택과 실행 기록은 [오케스트레이션 운영](docs/orchestration.md)에 명시하였다.

| 파일                         | 역할                                              |
| ---------------------------- | ------------------------------------------------- |
| `scripts/content.mjs`        | 장면 메타데이터, 핵심 경로, 참고문헌              |
| `scripts/slides.mjs`         | 영어 본문·발표자 해설과 한국어 보조문             |
| `scripts/bilingual.mjs`      | 영어·한국어 문구 및 곡·사진 마크업                |
| `scripts/build.mjs`          | 정적 HTML 생성, 사진 크레딧 반영, `_site` 패키징  |
| `styles.css`                 | 시대별 디자인과 반응형 화면                       |
| `archive.css`                | 사진·음반·기록 자료실과 공식 음반 임베드           |
| `app.js`                     | 발표 조작, 음악 플레이어, Web Audio 리듬 예시     |
| `music-excerpts.js`          | 30초 구간, 제공된 가사·한국어 번역·시간축 근거·출처 |
| `lyrics.js`                  | 재생 위치에 따른 강조, 가사 스크롤, 텍스트 마스킹 |
| `assets/images/credits.json` | 사진의 촬영자, 촬영일, 출처, 이용 조건            |
| `research-notes.md`          | 추가 조사 기록과 주장 범위                        |

```bash
npm ci --ignore-scripts
npm run build
npm run check
```

Node.js 20 이상에서 실행한다. `hip-hop.html`은 생성 결과이므로 본문과 발표자 해설은 `scripts/slides.mjs`에서, 참고문헌과 장면 메타데이터는 `scripts/content.mjs`에서 수정한다. `core: true`인 장면이 핵심 발표에 포함된다. 출처 화면은 두 경로의 끝에 자동으로 추가된다. 발표 본문과 리듬 예시는 외부 서비스 없이 작동한다. 음악 감상과 재생 시간 연동에는 YouTube 연결이 필요하다.

여러 화면으로 구성한 주제는 `slideContent`의 `pages` 배열에서 수정한다. 각 페이지의 `id`·영어 제목·한국어 제목·본문을 지정하며, 첫 페이지는 기존 주제의 `id`를 유지한다. 주제의 핵심·보충 구분과 출처·해설은 각 페이지에 상속한다. 같은 주제의 대표곡은 음악 감상 화면에서 함께 선택할 수 있다.

## GitHub Pages

1. 이 폴더를 GitHub 저장소의 `main` 브랜치로 업로드한다.
2. 저장소의 **Settings → Pages → Source**에서 **GitHub Actions**를 선택한다.
3. 포함된 `pages.yml`이 `_site`를 생성하고 배포한다.

저장소 하위 경로에서도 사용할 수 있도록 로컬 자산의 경로는 모두 상대 경로로 작성하였다. 브랜치 기반 배포를 선택하는 경우 생성된 `index.html`, `hip-hop.html`, `nickname/`, `styles.css`, `archive.css`, `app.js`, `lyrics.js`, `music-excerpts.js`, `assets`, `.nojekyll`을 함께 배포한다.

## 자료와 라이선스

본문의 근거 링크와 마지막 참고문헌에서 자료를 확인할 수 있다. 2017년 Nielsen의 R&B/Hip-Hop은 합산 범주이며, 정신건강 도표는 청취 효과가 아닌 가사 내용 분석이다. 개념 지도와 유통 구조는 실제 통계와 구분하였다.

사진·기록 이미지 54점은 퍼블릭 도메인, CC0, CC BY 또는 CC BY-SA 조건으로 사용하며, 원문 링크·촬영자·변형 내역·라이선스를 이미지 크레딧에 명시하였다. 재사용이 허용된 이미지는 로컬 WebP로 제공한다. 재킷·광고·영상의 재사용 조건을 확보하지 못한 경우 공식 원자료 링크 또는 허용된 임베드를 사용한다. 사진의 이용 조건은 사이트 코드와 별개로 유지한다. AI 생성 역사 사진과 원곡의 로컬 복제본은 포함하지 않았다.

## 검증

`npm run check`는 구문, 로컬 자산, 참조 대상과 콘텐츠 구조를 검사한다. 브라우저 검증 스크립트는 `tests/browser.cjs`이다. Playwright와 Chromium 계열 브라우저가 필요하며, 실행 예시는 다음과 같다.

```bash
# 별도 QA 환경에 Playwright를 설치한 경우
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/browser.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/playback.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/transitions.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/bilingual.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/lyrics.cjs
NODE_PATH=/path/to/qa/node_modules BROWSER_PATH=/path/to/chromium node tests/archive.cjs
```

브라우저 검증 결과와 스크린샷은 추적하지 않는 `test-results` 폴더에 저장한다. 외부 영상의 실제 재생 가능 여부는 강의실 네트워크와 권리자의 설정에 따라 달라질 수 있다.

109개 화면을 대상으로 빌드·정적 검사와 배치·발표 조작·전환·영어/한국어·음악 재생 제어·가사·자료실 검사를 통과하였다. 영어·한국어 문구 1,035쌍을 확인하며, 주요 본문은 데스크톱 영어 28px·한국어 22px 이상인지와 영어 아래의 한국어 배치를 검사한다.

1920×1080, 1600×900, 1440×900, 1366×768, 1280×720, 390×844의 654개 화면에서 넘침·사진 비율·깨진 이미지·지도 도시명 겹침을 검사한다. 데스크톱에서는 긴 참고문헌을 제외한 모든 장면이 세로 넘침 없이 표시되어야 한다. 키보드·전체화면·열람 모드, 오프라인 리듬 5종의 오디오 신호, 하위 경로 로딩도 확인한다. 자료실은 95개 페이지와 198개 사진 표시를 대상으로 모바일 배치·초점 복귀·닫기·음반 임베드 정리를 검사한다.

YouTube 재생 제어와 Apple Music 임베드의 자동 검사는 모형 응답을 사용한다. 외부 서비스의 실제 음성 재생이나 강의실 네트워크를 검증한 결과와 구분한다. 이전 33개 화면 구성의 실행 환경과 증거는 [전시형 개편 검증 기록](docs/exhibition-review.md)에 보관하였다.

## 30초 감상 구간과 가사 동기화

10곡 모두 기존 영상 ID와 시작 시점을 유지하고 감상 시간을 30초로 연장하였다. 재생 길이는 `end - start`로 표시하며, YouTube 임베드의 `start`·`end`와 IFrame API로 구간 끝에서 정지한다. `Replay excerpt`는 재생 위치·가사 강조·스크롤 추적을 초기화한다. 장면이나 곡을 변경하면 이전 플레이어를 제거한다.

가사 영역에는 사용자가 제공한 영어 원문과 바로 아래의 한국어 번역만 표시한다. 감상 해설·분류 라벨·안내 배지는 포함하지 않는다. 현재 줄을 강조하고 이전·이후 줄의 명도를 구분하며, 줄을 클릭하면 해당 시점으로 이동한다. 수동 스크롤 후 4초가 지나면 자동 추적을 재개한다. 표시할 가사가 없는 구간은 비워 둔다. 클린 버전의 `-,` 표기와 기존 비속어 마스킹을 유지한다.

| ID | 곡 | YouTube 구간 | 시간축 근거 |
| --- | --- | --- | --- |
| tribe | Can I Kick It? | 0:00–0:30 | 보관된 영어 자막 |
| migos | Bad and Boujee | 0:14–0:44 | 기존 15.5초 기준점과 줄 간격 추정 |
| outkast | Ms. Jackson | 0:29–0:59 | 보관된 영어 자막, 마지막 줄 끝 추정 |
| delight | Rapper’s Delight | 0:13–0:43 | 보관된 자동 자막의 단어 시점 |
| message | The Message | 1:02–1:32 | 보관된 자동 자막, 일부 줄 경계 추정 |
| gfunk | Nuthin’ but a ‘G’ Thang | 1:04–1:34 | 기존 65.82초 첫 후렴 기준점과 줄 간격 추정 |
| alright | Alright | 2:54–3:24 | 보관된 해당 영상 자막, 합쳐진 후렴 내부 경계 추정 |
| peep | Star Shopping | 0:23–0:53 | 보관된 자동 자막, 일부 줄 경계 추정 |
| lucid | Lucid Dreams | 0:21–0:51 | 기존 23.24초 기준점과 줄 간격 추정 |
| jesus | Jesus Walks | 0:17–0:47 | 보관된 LRC 시점, 합창 끝 추정 |

`music-excerpts.js`의 모든 cue는 영상 시작부터의 절대 초 단위를 사용한다. 구간 시작 전에 시작하여 안으로 이어지는 줄과 구간 끝에 걸치는 줄을 포함하며, 구간 밖에서 시작하는 뒤쪽 줄은 포함하지 않는다. `lyrics.js`에서도 범위와 영상 ID를 검사한다. 줄의 자연스러운 시작·끝은 유지하고, 클릭 이동과 화면 표시는 감상 구간으로 제한한다.

각 cue의 `timing`은 `caption`(보관된 영어 자막 경계), `asr`(자동 자막 단어 시점), `estimate`(추정)을 구분한다. 자동 자막의 줄 끝에는 다음 줄 시작을 사용한 경우가 있다. **이 값은 음성을 직접 대조하여 검증한 줄별 시점이 아니며, 전곡의 `audioVerified`는 `false`이다.** Migos·G-funk·Lucid Dreams의 확장된 줄 간격과 반복 시작은 기존 기준점에서 추정하였으므로 실제 영상 재생으로 보정해야 한다. Jesus Walks의 LRC와 영상 사이 오프셋, 25.6초 합창 종료 추정도 확인 대상이다. 가사와 번역은 재수집하지 않고 제공된 문구를 사용하였다.

영상별 적용 범위는 다음과 같다.

- Tribe: 이 영상 자막의 11.218초 첫 응답형 후렴부터 7회 반복을 각각 배치하였다. 제공된 앞부분 인사말은 해당 영상의 시점 근거가 없어 표시하지 않는다. 28.559초 마지막 줄은 종료 지점에 걸친다.
- OutKast: 28.828초 도입부의 뒷부분부터 두 차례 후렴과 첫 벌스를 포함한다. 마지막 줄은 56.696초부터이며, 끝을 59.2초로 추정하였다. 다음 줄의 시작이 59초 앞인지 여부는 청취 확인 대상이다.
- Rapper’s Delight: 제공된 첫 줄은 14.759초부터 적용한다. 앞의 구호는 제공된 문구에 없으므로 비워 둔다. 다음 MC 소개는 구간 밖이므로 제외하였다.
- The Message: 기존 64.64초는 첫 후렴의 문장 중간이다. 첫 후렴 시작을 62.64초로 보정하고 앞줄의 마지막 부분도 포함하였다. 84–91.32초의 자동 자막 오인식 구간은 줄 경계를 추정하였다.
- G-funk: 65.82초 첫 후렴을 기준으로 세 번의 후렴과 이어지는 벌스를 배치하였다. 뒤에서 반복되는 후렴의 시점은 사용하지 않았다.
- Alright: 해당 뮤직비디오의 174–179초와 197.533–204초는 제공된 도입부·다음 벌스와 다르다. 제공된 문구와 겹치는 179–197.5초 후렴만 표시한다. 나머지 공백은 무음 판정이 아니라 대응 원문이 없는 구간이다.
- Star Shopping: 21.4초에 시작한 첫 줄의 뒷부분부터 52.32초에 시작하는 줄까지 포함한다.
- Lucid Dreams: 추정 시간축에서 두 번째 후렴의 두 번째 줄까지 포함한다.
- Jesus Walks: 17.12초 합창부터 첫 벌스까지 포함한다. 앞선 전쟁 도입부와 47.12초 이후 줄은 제외하였다. 25.6–27.85초는 합창 종료 추정에 따른 공백이다.

이전 네 곡의 기준점 출처는 [G-funk 동기화 자료](https://www.lyricdown.com/lrc/dr-dre-nuthin-but-a-g-thang-feat-snoop-dogg-1992-14063994), [Bad and Boujee 동기화 자료](https://www.lyricdown.com/lrc/migos-quavo-offset-lil-uzi-vert-bad-and-boujee-feat-lil-uzi-vert-9097485), [Lucid Dreams 동기화 자료](https://www.lyricdown.com/lrc/juice-wrld-lucid-dreams-543567), [Jesus Walks 동기화 자료](https://www.lyricdown.com/lrc/kanye-jesus-walks-9982586)이다. 이번 수정에서는 보관된 시점과 기존 기준점을 참조하였다. G-funk의 영상은 [공식 오디오](https://www.youtube.com/watch?v=i4B5VcoaS9s)를 유지하였다.

YouTube 플레이어는 제공되는 영어 자막을 기본으로 요청한다(`cc_load_policy=1`, `cc_lang_pref=en`). 가사 UI의 사용자 제공 번역과 YouTube 자체 자막은 별개이다. [YouTube 공식 매개변수 설명](https://developers.google.com/youtube/player_parameters#cc_load_policy).

`tests/lyrics.cjs`는 10곡의 영상 ID·30초 범위·모든 cue 강조·빈 구간·탐색·재생 종료·다시 듣기·곡 전환·마스킹·수동 스크롤 복귀·반응형 배치를 검사한다. 이 검사는 YouTube API 모형을 사용하므로 실제 음성과의 일치를 검증하지 않는다. 실행 결과는 `test-results/lyrics-report.json`에 저장한다.

2026-12-01 적용본은 `npm run build`, `npm run check`, `tests/lyrics.cjs`, `tests/playback.cjs`, `tests/bilingual.cjs`, `tests/browser.cjs`를 통과하였다. 가사 112개 cue와 198개 화면 배치를 검사하였다. 환경은 노트북 `song-galaxybook4-nixos`, Node.js 26.13.0, Playwright 1.65.1, Brave 149.1.91.180의 headless 실행이다. 브라우저 검사와 빌드에는 전체 논리 CPU 시간의 90% 한도와 낮은 CPU·I/O 가중치를 적용하였다.

별도의 실제 YouTube 검사에서 10곡 모두 지정 ID로 재생을 시도하였다. The Message는 62초부터 92.004초까지, Rapper’s Delight는 13초부터 43.004초까지 재생이 진행된 뒤 종료 상태를 확인하였다. 나머지 8곡은 이 환경에서 IFrame API 오류 150을 반환하였다. 이 검사는 음소거 상태의 영상 시계·종료 확인이며 가창과 줄별 시점의 청취 대조는 수행하지 않았다. 실제 결과와 스크린샷은 `test-results/lyrics-update/live-report*.json`, `live-*.png`에 저장하였다.

시간축 검토 Orca 워커는 `gpt-6.2-sol`·`medium`으로 실행되었으며 실제 적용값과 완료 보고를 확인하였다. Run은 `run_c0ae62101ebb`, Task는 `task_d8d5144d25dd`, Dispatch는 `ctx_44ae1bf5eaf3`이다. 보관된 자막 검토 결과와 워커 실행 기록은 `test-results/lyrics-update/`에 저장하였다.

가사 영역은 두 언어 모두 Pretendard를 사용하며 영어는 22–32px, 한국어는 영어 크기의 90%로 표시한다. 영어 600·한국어 400의 굵기로 위계를 구분한다.

## 음악·가사의 교육 목적 및 공정 이용 취지

음악 구간과 사용자가 제공한 가사·번역은 「미국문화와사회」 수업에서 작품을 비평·해설하기 위한 교육 목적으로 사용한다. 공식 YouTube 영상으로 연결하며, 원곡 음성·영상 파일은 저장소에 복제하지 않는다. 이 설명은 이용 취지를 명시한 것으로 특정 이용의 법적 판단을 보증하지 않는다. [미국 저작권청의 공정 이용 안내](https://www.copyright.gov/fair-use/). 안내는 README에만 두며 음악 감상 화면에는 표시하지 않는다.
