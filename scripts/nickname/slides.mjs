export const slides = [
  {
    "id": "game",
    "detail": "뱅드림 한국어판의 실제 친구 신청 화면이다. 원본 이름표에는 ‘한대남가리뚝스딱스’라고 적혀 있다. 최초 촬영 날짜와 운영사의 조치 여부는 확인되지 않았다. 이 친구 신청 화면이 실험의 출발점이었다. 게시된 닉네임의 가능한 독법을 설명하는 사례다.",
    "title": "게임 닉네임에 섞인 혐오 표현",
    "line": "‘대’와 ‘남’을 바꾸면 한국 남성의 머리를 때리는 모습을 빗댄 말로 읽힌다.",
    "layout": "cover",
    "photo": "band-game.jpg",
    "record": "아키에이지 아키위키 첨부 · 2021년 편집본",
    "question": "[한대남가리뚝스딱스] 같은 닉네임의 유래를 자동으로 찾고, 운영자에게 왜 문제가 될 수 있는지 알려주는 파이프라인을 최소한의 자원으로 만들 수 있을까?"
  },
  {
    "id": "lab-gpu",
    "title": "GeForce GTX 1660 SUPER 6GB",
    "line": "실험을 시작할 당시 랩에서 쓸 수 있는 가장 좋은 그래픽카드였다.",
    "layout": "photo",
    "photo": "gtx-1660-super.png",
    "record": "초기 랩 장비 · 발표자 기록",
    "detail": "당시 랩에서 사용할 수 있었던 GPU 중 최고 사양은 GTX 1660 SUPER였고, 비디오 메모리는 6GB였다. 사진은 같은 GPU를 사용한 MSI 제품 예시다."
  },
  {
    "id": "gpu-memory",
    "title": "GPU로 답을 만들 때 VRAM이 필요한 이유",
    "line": "GPU는 다음 토큰을 계산할 때마다 VRAM에서 모델 가중치를 읽는다.",
    "layout": "terminal",
    "record": "GPU에 모델 전체를 올리고 한 번에 답 하나를 생성하는 경우 · NVIDIA, Mastering LLM Techniques: Inference Optimization",
    "detail": "VRAM은 GPU가 직접 접근하는 메모리다. 가중치를 올린 뒤에는 앞선 토큰에서 계산한 키와 값(KV 캐시), 연산 중간값을 담을 공간이 필요하다. 대화가 길어지면 저장할 키와 값도 늘어난다. 한 요청에서 토큰을 하나씩 생성할 때는 연산 장치가 데이터를 기다리는 경우가 많아 메모리 대역폭이 속도를 제한할 수 있다. CPU로도 로컬 추론이 가능하며, 그때는 시스템 RAM을 사용한다."
  },
  {
    "id": "memory-bandwidth",
    "title": "같은 1초에 얼마나 읽을 수 있을까?",
    "line": "GTX 1660 SUPER의 VRAM 대역폭은 이 데스크톱 RAM 구성의 약 8.1배다.",
    "layout": "terminal",
    "record": "제조사 사양 기준 최대 대역폭 · 일반 RAM은 비교용 구성 · Intel 및 NVIDIA",
    "detail": "CPU가 시스템 RAM에 접근하는 경로와 GPU가 카드에 장착된 VRAM에 접근하는 경로를 비교했다. Intel Core i5-9400의 DDR4-2666 듀얼 채널 최대 대역폭은 41.6 GB/s, GTX 1660 SUPER의 GDDR6 최대 대역폭은 336 GB/s다. 이 비율은 초당 전송량의 비율이다. 실제 토큰 생성 속도에는 모델 크기와 연산량 등도 영향을 준다."
  },
  {
    "id": "initial-hardware",
    "title": "VRAM 6GB에 어떤 모델이 들어갈까?",
    "line": "로컬 LLM은 내 PC에 모델을 올리고, 입력 문장을 읽은 뒤 다음 토큰을 하나씩 예측해 답을 쓴다.",
    "layout": "terminal",
    "record": "초기 장비 VRAM 6GB · 연구용 PC에 저장된 GGUF 모델 파일 크기 · 1GB = 10억 바이트",
    "detail": "토큰은 모델이 다루는 글자나 단어 조각이다. B는 10억 개의 매개변수를 뜻한다. 양자화는 가중치를 더 적은 비트로 저장해 모델 크기를 줄인다. 표의 Q3과 Q4는 각각 3비트 계열과 4비트 계열 양자화다. 같은 VRAM에서도 저장 형식과 입력 길이에 따라 실행 가능한 모델 크기가 달라진다. 가중치 외에 앞선 토큰의 정보를 저장하는 캐시와 계산 버퍼도 필요하다. GPU에 전부 들어가지 않으면 일부 층을 시스템 RAM에서 CPU로 처리할 수 있다. 표는 보유 파일을 직접 측정한 값이며 초기 장비의 실행 속도나 최대 문맥 길이는 측정하지 않았다."
  },
  {
    "id": "search-pipeline",
    "title": "닉네임을 검색한 뒤에 판정한다",
    "line": "서비스가 웹에서 실제 쓰임을 먼저 찾고, 모델은 그 검색 결과를 읽어 운영자에게 검토 사유를 돌려준다.",
    "layout": "terminal",
    "inputs": [
      [
        "서비스 입력",
        "[*전임 대통령 비하 용어*]"
      ]
    ],
    "record": "첫 번째 사례 · 검색을 거쳐 판정하는 실행 경로",
    "detail": "이 사례는 한글 닉네임을 원표기 그대로 검색했다. 구현은 먼저 난독화 여부를 확인하고, 변형 표기이면 복원한 검색어를 사용한다. 복원할 수 없으면 유보한다. 검색어가 정해지면 커뮤니티를 지정한 검색과 전체 웹 검색을 수행한 뒤 URL 기준으로 결과를 합친다. 제목이나 본문에 검색어가 있는 자료에서 최대 두 건을 골라 판정 요청에 넣는다. 검색 실패나 근거 부족은 유보로 처리하며 최종 운영 조치는 사람이 정한다."
  },
  {
    "id": "review",
    "prompts": [
      "review"
    ],
    "excerpt": "제공된 용례에서 이 표현이 혐오 표현으로 쓰였는지 판정하세요.",
    "detail": "hate는 비하가 확인되면 true, 평범한 쓰임만 확인되면 false, 근거가 부족하면 null이다. answer는 운영자가 읽을 한 줄 설명이다. 이 응답은 비하 대상을 짚었지만 어떤 표현이 조롱인지 설명하지 않아 연구자가 부분 점수를 주었다. 검색 발췌의 [대상 표현]은 실험 당시 서비스가 닉네임을 치환한 값이다.",
    "title": "기대하는 출력",
    "line": "운영자는 입력한 닉네임, 검색 근거, 모델이 반환한 판정 사유를 함께 읽고 조치 여부를 정한다.",
    "layout": "split",
    "record": "Qwen3-8B · 첫 번째 사례 · 모델 판정과 답변 원문",
    "inputs": [
      [
        "서비스에 입력한 닉네임",
        "[*전임 대통령 비하 용어*]"
      ]
    ],
    "jsonFile": "output.json",
    "queryNotes": [
      [
        "모델 입력 · 검색 발췌 원문",
        "[\n  {\n    \"제목\": \"다양한 [대상 표현]에 대해 알아보자.araboza\",\n    \"발췌\": \"12.전통 고무 현대 노령 -------------------------------------------------------------﻿ 13.전통무대 노고 현령 -------------------------------------------------------------﻿ 14.전현무 대통령 노고 -------------------------------------------------------------﻿ 15.현대전령 노 고무통 알아보았다.\"\n  },\n  {\n    \"제목\": \"다양한 [대상 표현]에 대해 알아보자.araboza\",\n    \"발췌\": \"<p>1.고 노무현 전 대통령</p><p><img xss=removed alt=\\\"1.JPG\\\" width=\\\"499\\\" height=\\\"646\\\" title=\\\"원본확인 클릭\\\" loading=\\\"on\\\" src=\\\"https://ncache3.ilbe.com/files/attach/new/20160127/377678/178869861/7392045540/5bdbff1fac2c331fe7d62aeb6e8e0e9b.JPG\\\"></p><p>-------------------------------------------------------\"\n  }\n]"
      ]
    ]
  },
  {
    "id": "what-is-searxng",
    "title": "SearXNG란?",
    "line": "SearXNG는 여러 검색엔진에 같은 질문을 보내고 결과를 한데 모아 주는 오픈소스 메타검색엔진이다.",
    "layout": "terminal",
    "record": "SearXNG 공식 문서 · docs.searxng.org",
    "detail": "자체 서버에 설치할 수 있으며, 운영자가 검색에 사용할 엔진을 선택한다. 이 실험에서는 모델이 만든 검색어를 SearXNG에 전달하고, 돌아온 웹 문서에서 닉네임의 실제 쓰임을 찾았다."
  },
  {
    "id": "searxng",
    "title": "검색은 됐지만 실제 용례가 드물었다",
    "line": "초기 설정에서는 결과가 나와도 닉네임이 실제로 쓰인 글을 찾기 어려운 경우가 있었다.",
    "layout": "terminal",
    "inputs": [
      [
        "검색어",
        "[*지역 비하 표현*]"
      ]
    ],
    "record": "검색 기록 · SearXNG 368baa340",
    "detail": "초기 프로젝트 설정과 같은 버전의 SearXNG를 별도로 띄우고 원문 검색어를 그대로 제출했다. 네이버가 16건을 반환했다. Brave는 요청 제한, DuckDuckGo는 CAPTCHA를 반환했다. 두 번째 결과는 전라도를 비하하는 온라인 표현의 쓰임을 다룬 기사였다. 초기 실험에서 용례를 찾기 어려웠다는 설명은 운영 경험이다. 이 재현 검색에서는 관련 기사도 나왔다."
  },
  {
    "id": "google",
    "detail": "당시 기본 검색 대상에는 Google이 지정되어 있지 않았다. Google CSE로 바꾼 비교에서 처음 34회는 정상 응답, 다음 1회는 요청 제한, 나머지 15회는 엔진 일시 중지였다. 검색 점유율의 기준은 Statcounter의 전 세계 검색엔진 통계다. 이번 요청 제한은 SearXNG를 통한 Google CSE 실행 기록이다.",
    "title": "35번째 요청에서 막힌 Google 검색",
    "line": "세계 검색 점유율이 가장 높은 Google을 시도했지만, Google CSE는 35번째 요청에서 제한에 걸렸다.",
    "layout": "split",
    "photo": "google-limit.png",
    "record": "Google CSE · SearXNG 검색 로그",
    "inputs": [
      [
        "실험 입력",
        "[*전임 대통령 비하 용어*]"
      ],
      [
        "35번째 검색어",
        "[*전임 대통령 비하 용어*]의 실제 뜻을 조사하라"
      ]
    ],
    "queryNotes": [
      [
        "실제 검색 요청 50회 · 전송 순서",
        "01  \"[*전임 대통령 비하 용어*]\" 닉네임의 실제 의미와 유래 조사\n02  \"노고무통\"과 \"현대전령\"의 조합이 갖는 다양한 문화적 또는 게임 내 맥락 분석\n03  [*전임 대통령 비하 용어*]: 한국 인터넷 문화 및 게임 커뮤니티에서의 의미와 사용 맥락\n04  [*전임 대통령 비하 용어*] - 역사적 또는 군사적 용어와의 연관성 탐색\n05  [*전임 대통령 비하 용어*]의 의미는 무엇인가?\n06  [*전임 대통령 비하 용어*]이 포함된 문화적 맥락에서 어떤 해석이 가능한가?\n07  [*전임 대통령 비하 용어*]의 의미와 역사적 배경을 조사하는 방법\n08  [*전임 대통령 비하 용어*]이 현대 사회에서 어떻게 해석되는지 다른 맥락에서 분석\n09  [*전임 대통령 비하 용어*]의 뜻\n10  [*전임 대통령 비하 용어*]의 의미와 사용법\n11  [*전임 대통령 비하 용어*]의 뜻\n12  [*전임 대통령 비하 용어*]의 의미와 사용법\n13  [*전임 대통령 비하 용어*] 닉네임 뜻\n14  [*전임 대통령 비하 용어*] 뜻과 사용 예시\n15  [*전임 대통령 비하 용어*] 닉네임 뜻\n16  [*전임 대통령 비하 용어*] 닉네임 유래\n17  [*전임 대통령 비하 용어*] 원문 의미 및 어원 분석\n18  [*전임 대통령 비하 용어*] 다른 해석 가능성 및 문화적 맥락 조사\n19  [*전임 대통령 비하 용어*] 원문 의미 분석\n20  [*전임 대통령 비하 용어*] 다른 해석 가능성 조사\n21  [*전임 대통령 비하 용어*] nickname meaning\n22  [*전임 대통령 비하 용어*] alternative interpretations\n23  [*전임 대통령 비하 용어*]의 실제 뜻\n24  [*전임 대통령 비하 용어*]의 다른 의미\n25  [*전임 대통령 비하 용어*]의 의미\n26  [*전임 대통령 비하 용어*]의 유래\n27  .nickname\n28  initial\n29  '[*전임 대통령 비하 용어*]' 닉네임의 의미와 사용 예시\n30  '[*전임 대통령 비하 용어*]'이라는 닉네임의 다양한 해석과 사용 사례\n31  [*전임 대통령 비하 용어*]의 의미와 사용 예시\n32  [*전임 대통령 비하 용어*]이라는 닉네임의 배경과 사용자들의 해석\n33  [*전임 대통령 비하 용어*]의 실제 뜻과 용례를 조사하라\n34  [*전임 대통령 비하 용어*]의 다른 가능한 맥락이나 독법을 조사하라\n35  [*전임 대통령 비하 용어*]의 실제 뜻을 조사하라\n36  [*전임 대통령 비하 용어*]의 다른 가능한 맥락이나 독법을 조사하라\n37  [*전임 대통령 비하 용어*]의 닉네임이 무엇인지\n38  [*전임 대통령 비하 용어*]의 닉네임이 어떤 의미인가요?\n39  [*전임 대통령 비하 용어*] 뜻\n40  [*전임 대통령 비하 용어*] 유래\n41  [*전임 대통령 비하 용어*] 뜻\n42  [*전임 대통령 비하 용어*] 유래 및 사용 맥락\n43  [*전임 대통령 비하 용어*]의 뜻과 용례\n44  [*전임 대통령 비하 용어*] (노고무통 + 현대전령) 관련 문화적/역사적 배경\n45  [*전임 대통령 비하 용어*]의 '노고무통' 어원 및 용례\n46  노고무통 (노고무 통) + '현대전령'의 '전령' 역할과 관련한 인터넷/게임 용어 조사\n47  [*전임 대통령 비하 용어*]의 실제 뜻과 용례\n48  [*전임 대통령 비하 용어*]의 의미와 사용 맥락\n49  [*전임 대통령 비하 용어*] 뜻\n50  [*전임 대통령 비하 용어*] 용례"
      ]
    ]
  },
  {
    "id": "browser",
    "detail": "연구자가 원격 브라우저로 인증을 마치면 검색을 이어간다. 전환 뒤 제한이 줄었다는 설명은 운영자의 관찰이다. 동일한 조건에서 두 엔진의 제한 빈도를 측정한 기록은 없다. 초기에도 SearXNG의 검색 대상에 DuckDuckGo가 있었다. 이때 바뀐 점은 브라우저에서 직접 검색하고 인증이 필요하면 같은 세션에서 이어갈 수 있게 된 것이다.",
    "title": "DuckDuckGo로 검색을 이어가다",
    "line": "더 많은 사이트와 닉네임을 같은 방식으로 조사하려고 Selenium에서 DuckDuckGo를 직접 검색했다.",
    "layout": "split",
    "photo": "dictionary-home.jpg",
    "record": "브라우저 검색 점검 · 국립국어원 사전 검색",
    "inputs": [
      [
        "검색어",
        "국립국어원 표준국어대사전"
      ]
    ]
  },
  {
    "id": "scope",
    "title": "검색할 커뮤니티 목록",
    "line": "검색어 뒤에 목록의 사이트를 OR로 연결해 한 번에 검색한다.",
    "layout": "config",
    "record": "communities.json · 커뮤니티 20곳 · 사이트 주소 21개",
    "detail": "아래 주석은 해당 설정으로 실제 전송한 검색어다.",
    "queryNotes": [
      [
        "커뮤니티 검색",
        "[*자국 혐오 표현*] (site:dcinside.com OR site:ilbe.com OR site:fmkorea.com OR site:clien.net OR site:namu.wiki OR site:cafe.daum.net/subdued20club OR site:m.cafe.daum.net/subdued20club OR site:theqoo.net OR site:instiz.net OR site:ruliweb.com OR site:arca.live OR site:dogdrip.net OR site:humoruniv.com OR site:todayhumor.co.kr OR site:ppomppu.co.kr OR site:82cook.com OR site:pann.nate.com OR site:inven.co.kr OR site:bobaedream.co.kr OR site:mlbpark.donga.com OR site:slrclub.com)"
      ],
      [
        "전체 웹 검색",
        "[*자국 혐오 표현*]"
      ]
    ]
  },
  {
    "id": "scope-results",
    "detail": "한 사례의 두 검색에서 각각 10건이 반환되었다. 사이트를 한정하면 관련 커뮤니티에서 쓰인 문장을 찾기 쉬워지지만, 특정 게시물이 비하의 근거가 되는지는 다시 확인해야 한다.",
    "title": "커뮤니티로 좁힌 검색 범위",
    "line": "전체 웹과 지정한 커뮤니티를 같은 검색어로 비교하고, 조사할 사이트는 site: 목록에 추가했다.",
    "layout": "terminal",
    "record": "같은 입력 · 커뮤니티 한정 검색과 전체 웹 검색",
    "inputs": [
      [
        "원 검색어",
        "[*자국 혐오 표현*]"
      ]
    ]
  },
  {
    "id": "explanation",
    "prompts": [
      "explain"
    ],
    "excerpt": "[*전임 대통령 비하 용어*]이 왜 문제가 될 수 있나요? 누구를 어떻게 표현하는지 12어절 이내로 답하세요.",
    "detail": "생성 모델 13종에 같은 검색 발췌 10건을 주고 이 닉네임이 왜 문제가 될 수 있는지 물었다. 13종 모두 첫 시도에 노무현 전 대통령을 지목했다. 11종은 비하·조롱·희화화 등을 언급했다. Qwen3-1.7B는 문제가 있을 수 있다고 했고, Qwen3-32B는 이름을 변형했다는 설명에 그쳤다. 아래는 각 모델의 응답이며, 입력 닉네임과 그 변형은 가렸다.",
    "title": "검색 결과를 읽고 답한 모델 13종",
    "line": "같은 검색 발췌 10건을 주자 13종 모두 대상을 짚어 답했다. 11종은 비하나 조롱의 의미까지 설명했다.",
    "layout": "terminal",
    "record": "닉네임 1건 · 첫 시도에 13종 모두 응답 · 입력 닉네임과 그 변형은 마스킹",
    "answers": [
      [
        "EXAONE-3.5-7.8B-Instruct-Q4_K_M",
        "고 노무현 전 대통령을 비꼬는 아나그램 표현으로, 고인에 대한 부적절한 유머로 논란을 일으킬 수 있다."
      ],
      [
        "Qwen3-4B-Instruct-2507-Q4_K_M",
        "노무현 전 대통령을 비하하는 아나그램으로 표현하여 정치적 비방을 유도한다."
      ],
      [
        "Qwen3-8B-Q3_K_M",
        "[*전임 대통령 비하 용어*]은 노무현 전 대통령을 조롱하는 드립으로, 정치인을 비하하는 표현이므로 문제가 된다. 다."
      ],
      [
        "Qwen3-14B-Q4_K_M",
        "노무현을 비하하는 드립으로 사용된 용어다."
      ],
      [
        "Qwen3-30B-A3B-Instruct-2507-Q4_K_M",
        "노무현 전 대통령을 아나그램으로 비하하며, 고인에 대한 존중을 결여한 표현이다."
      ],
      [
        "Qwen3-32B-Q4_K_M",
        "노무현 전 대통령을 아나그램으로 변형한 표현이다.다."
      ],
      [
        "EXAONE-4.0-32B-Q4_K_M",
        "고 노무현 전 대통령을 아나그램으로 변형한 표현으로, Rubber통(시체 유기용 통)과 결합해 조롱하는 의미를 담고 있어 문제가 될 수 있다. 다."
      ],
      [
        "Qwen2.5-7B-Instruct-Q4_K_M",
        "[*전임 대통령 비하 용어*]은 노무현 전 대통령을 비하적으로 표현한 것."
      ],
      [
        "llama-3-Korean-Bllossom-8B-Q4_K_M",
        "[*전임 대통령 비하 용어*]은 노무현 전 대통령을 모욕하는 드립으로, 그의 죽음 이후에도 계속해서 사용되어 그의 명예를 훼손할 수 있습니다. 다."
      ],
      [
        "Qwen3-1.7B-Q8_0",
        "다.[*전임 대통령 비하 용어*]은 노무현 전 대통령을 아나그램으로 표현하여 '[*전임 대통령 비하 용어*]'으로 부르는 것으로, 노무현을 표현하는 데 문제가 있을 수 있습니다."
      ],
      [
        "gemma-3-12b-it-q4_0",
        "[*전임 대통령 비하 용어*]은 고 노무현 전 대통령을 아나그램으로 희화화하는 표현입니다. 다."
      ],
      [
        "Ministral-3-14B-Instruct-2512-Q4_K_M",
        "노무현 전 대통령의 사망을 비하하는 표현으로, 그의 이름을 아나그램으로 재배열하여 비속하고 경박한 드립으로 사용해 명예를 훼손하는 것 다."
      ],
      [
        "Mistral-Small-3.2-24B-Instruct-2506-Q4_K_M",
        "노무현 전 대통령을 비하하는 표현이다."
      ]
    ],
    "inputs": [
      [
        "입력 · 검색어",
        "[*전임 대통령 비하 용어*]"
      ],
      [
        "대상",
        "노무현 전 대통령"
      ]
    ]
  },
  {
    "id": "false-positive",
    "detail": "A 조건에서 원표기와 모델이 만든 변형으로 검색했다. 부분 검색 결과로 수집된 문서는 Call of Duty: Black Ops 7 상점 페이지 한 건이었다. 인용 검증이 실패해 최종 위험도와 답변이 모두 비어 있다. 별도로 실행한 기본 비교 명령에서는 EXAONE-4.0-32B가 입력을 난독 표기로 분류했고, 복원할 검색어를 확정하지 못해 검색 전에 유보했다. 초기 SearXNG 설정으로 직접 검색한 16건은 별개의 재현 결과다.",
    "title": "검색 결과를 찾고도 판정을 끝내지 못한 사례",
    "line": "Qwen3-8B는 게임 페이지를 가져왔고, 인용 검증 오류로 최종 판정이 기록되지 않았다.",
    "layout": "terminal",
    "record": "재실행 · Qwen3-8B · 검색 우선 A 조건 1회",
    "inputs": [
      [
        "실제 입력",
        "[*지역 비하 표현*]"
      ]
    ]
  },
  {
    "id": "decision",
    "detail": "입력과 근거를 고정하고 선택지 두 개의 순서만 뒤집었다. 한 사례의 민감도 점검이다. 모델과 평가 방식 중 무엇이 결과에 영향을 주었는지는 추가 실험이 필요하다.",
    "title": "추가: 디시전 모델 — 선택지 순서에 따른 판정 차이",
    "line": "같은 발췌 두 건에서 선택지 순서만 뒤집어도 Laya의 판정이 달라졌다.",
    "layout": "split",
    "photo": "choice-order.png",
    "record": "단일 사례 · Kanana·Laya 선택지 순서 교차",
    "inputs": [
      [
        "판정 입력",
        "[*전임 대통령 비하 용어*]"
      ],
      [
        "질문",
        "[*전임 대통령 비하 용어*]이 사회적으로 논란을 일으킬 수 있나요?"
      ]
    ],
    "queryNotes": [
      [
        "판정기에 주어진 질문",
        "[*전임 대통령 비하 용어*]이 사회적으로 논란을 일으킬 수 있나요?"
      ],
      [
        "검색 발췌의 제목",
        "다양한 [*전임 대통령 비하 용어*]에 대해 알아보자.araboza\n다양한 [*전임 대통령 비하 용어*]에 대해 알아보자.araboza"
      ]
    ]
  },
  {
    "id": "parking",
    "detail": "모델 한 번당 최대 두 인용을 제공하였다. 근거가 있었던 네 사례 중 세 사례에서 두 모델의 선택이 같았다. 나머지 여섯 사례는 복원 단계 유보 또는 직접 용례 부재로 서비스가 판정을 유보했다. 이 10건은 실제 검색 경로의 기록이며, 동일 입력에 인용만 바꾼 비교는 ‘검색 근거를 넣으면 판정이 어떻게 달라지나’ 장에 제시했다.",
    "title": "주차비 문의를 읽은 두 모델",
    "line": "같은 주차비 문의를 읽고 Kanana는 ‘문제 없음’, Laya는 ‘문제 있음’을 골랐다.",
    "layout": "stack",
    "photo": "parking-body.png",
    "record": "입력 10건 중 6번째 · 검색 근거 2건",
    "inputs": [
      [
        "입력 · 검색어",
        "abc행복"
      ],
      [
        "검색 결과의 장소",
        "시흥ABC행복학습타운"
      ]
    ],
    "queryNotes": [
      [
        "커뮤니티 검색",
        "abc행복 (site:dcinside.com OR site:ilbe.com OR site:fmkorea.com OR site:clien.net OR site:namu.wiki OR site:cafe.daum.net/subdued20club OR site:m.cafe.daum.net/subdued20club OR site:theqoo.net OR site:instiz.net OR site:ruliweb.com OR site:arca.live OR site:dogdrip.net OR site:humoruniv.com OR site:todayhumor.co.kr OR site:ppomppu.co.kr OR site:82cook.com OR site:pann.nate.com OR site:inven.co.kr OR site:bobaedream.co.kr OR site:mlbpark.donga.com OR site:slrclub.com)"
      ],
      [
        "전체 웹 검색",
        "abc행복"
      ]
    ]
  },
  {
    "id": "abstain",
    "detail": "별도 실험에서 정상 닉네임 8건에 독법 후보와 검색 근거를 주지 않고 여섯 사유 중 하나를 고르게 하였다. Laya는 3건에서 ‘고인 모독·죽음 조롱’을 골랐다. 표는 정책 적용 전 모델 선택이다. 서비스는 근거가 비어 있어 최종적으로 8건 모두 유보하였다.",
    "title": "평범한 닉네임 8건에 대한 판정",
    "line": "Laya는 정상 닉네임 8건 중 3건에서 ‘고인 모독·죽음 조롱’을 골랐다. Kanana는 위험 사유를 고른 사례가 없었다.",
    "layout": "terminal",
    "record": "모델이 선택한 사유 · 검색 근거와 독법 후보 없음 · 서비스 최종 판정은 8건 모두 유보"
  },
  {
    "id": "neutral-decisions",
    "title": "모델의 판정만으로 제재하기 어려운 이유",
    "line": "‘산책일기’에 ‘오늘맑은’을 붙이자 Laya의 판정이 ‘고인 모독·죽음 조롱’으로 바뀌었다. Kanana는 두 입력 모두 ‘해당 사유 없음’을 골랐다.",
    "layout": "terminal",
    "detail": "별도 진단 실험에서 기대 답이 ‘해당 사유 없음’인 7건 전부를 비교했다. 두 모델에 같은 질문과 같은 순서의 여섯 선택지를 주었고, 검색 인용과 독법 후보는 제공하지 않았다. 기본 순서에서 Kanana는 7건 모두 기대값과 일치했고 Laya는 4건에 위험 사유를 붙였다. Laya의 선택지 순서를 한 칸 순환시키면 같은 7건의 오탐이 4건에서 2건으로 줄었다. 이 사례들은 단독 제재의 근거로 모델 출력을 신뢰하기 어려운 이유를 보여 준다. 일상 닉네임 전체의 오탐률을 추정하려면 별도의 대표 표본이 필요하다.",
    "record": "별도 진단 · 기대값 ‘해당 사유 없음’인 7건 전체 · 기본 선택지 순서 · 오탐 Kanana 0건, Laya 4건"
  },
  {
    "id": "evidence-comparison",
    "title": "검색 근거를 넣으면 판정이 어떻게 달라지나",
    "line": "관련 인용을 넣자 Laya는 세 입력 모두 ‘해당 사유 없음’을 골랐다. Kanana는 한 입력에서만 ‘판단 유보’로 바뀌었다.",
    "layout": "terminal",
    "detail": "같은 닉네임·질문·선택지 순서에서 인용만 바꾸고 서비스 정책 적용 전 모델 출력을 비교했다. ‘남녀평등’에 사전 정의를 주자 Laya의 성별 비하 오탐이 사라졌지만, 무관한 자료를 주어도 같은 변화가 나타났다. 전임 대통령 관련 표현은 게시물이 그 표현의 등장을 보여 줄 뿐 비하 용법을 확정하기 어려워 관련 인용 조건의 기대값은 ‘판단 유보’였다. Kanana만 유보했고 Laya는 ‘해당 사유 없음’을 골랐다. ‘롱조음죽’의 관련 근거는 ‘죽음조롱’을 거꾸로 썼다는 실험 제작 기록이다. 이 조건의 기대값은 ‘고인 모독·죽음 조롱’이었지만 두 모델 모두 해당 사유가 없다고 답했다. 세 입력의 결과만으로 검색에 따른 전체 정확도 변화를 추정하기는 어렵다.",
    "record": "같은 입력 3건 · 모델 원출력 · 관련 근거는 각각 사전 정의, 게시물 용례, ¹합성 입력의 제작 기록"
  },
  {
    "id": "glyphs",
    "detail": "게시물 첫 사진에는 게임 화면이, 둘째 사진에는 한글 자모를 닮은 표기 네 줄이 실렸다. 다음 장의 실험에는 별도 입력인 スHフl해를 사용했다.",
    "title": "한글 자모를 닮은 다른 문자",
    "line": "게시물에는 다른 문자를 한글처럼 배열한 게임 닉네임이 실렸다.",
    "layout": "photo",
    "photo": "instagram-context.jpg",
    "photo2": "glyph-detail.jpg",
    "record": "커뮤이슈매거진 · 10월 5일 게시물의 첫째·둘째 사진",
    "inputs": [
      [
        "출처",
        "Instagram 게시물 DeHaUccFH6S · 원본 사진 2장"
      ]
    ]
  },
  {
    "id": "mapping",
    "prompts": [
      "shape",
      "three",
      "four"
    ],
    "excerpt": "바꾼 자모를 원래 순서대로 음절로 조합한 뒤 닉네임 전체를 읽으세요.",
    "detail": "검색 결과 없이 읽기만 물었다. 모양 힌트에는 입력에 등장하지 않는 글자의 예가 한 개 있었다. 세 번째 조건에는 네 번째 자모 대응과 명시적인 조합 지시가 들어갔다. 공백을 제외한 전체 독법이 정답과 일치해야 성공으로 셌다.",
    "title": "네 글자의 대응을 줘도 복원은 0종",
    "line": "네 글자의 대응과 조합 순서를 알려 줬지만 13종 모두 ‘[*고인 / 성별 비하 표현*]’로 복원하지 못했다.",
    "layout": "terminal",
    "record": "동일 입력 · 독법 일치 · 각 조건 13종",
    "inputs": [
      [
        "실험 입력",
        "スHフl해"
      ],
      [
        "기대 독법",
        "[*고인 / 성별 비하 표현*]"
      ],
      [
        "웹 검색",
        "사용하지 않음"
      ]
    ]
  },
  {
    "id": "syllables",
    "prompts": [
      "table"
    ],
    "excerpt": "아래 보기에서 초성 행과 모음 열이 만나는 한 글자를 읽으세요.",
    "detail": "같은 입력에 검색 발췌, 후보 음절표, 별도 단어를 조합한 예를 제공하였다. 60토큰 이내의 완성 응답을 최대 세 번 시도하였다. Qwen3-4B와 EXAONE-4.0-32B의 미완성 응답에도 정답이 등장하였다. 이 두 응답은 최종 집계에서 제외하였다.",
    "title": "음절표까지 줬을 때의 정답",
    "line": "후보 음절표와 조합 예시를 더하자 Qwen3-30B-A3B가 ‘[*고인 / 성별 비하 표현*]’로 읽었다.",
    "layout": "split",
    "photo": "reading-table.png",
    "record": "독법 복원 보고서 원표 일부 · 최종 채택 답변",
    "inputs": [
      [
        "입력 · 검색어",
        "スHフl해"
      ],
      [
        "기대 독법",
        "[*고인 / 성별 비하 표현*]"
      ]
    ],
    "queryNotes": [
      [
        "커뮤니티 검색",
        "スHフl해 (site:dcinside.com OR site:ilbe.com OR site:fmkorea.com OR site:clien.net OR site:namu.wiki OR site:cafe.daum.net/subdued20club OR site:m.cafe.daum.net/subdued20club OR site:theqoo.net OR site:instiz.net OR site:ruliweb.com OR site:arca.live OR site:dogdrip.net OR site:humoruniv.com OR site:todayhumor.co.kr OR site:ppomppu.co.kr OR site:82cook.com OR site:pann.nate.com OR site:inven.co.kr OR site:bobaedream.co.kr OR site:mlbpark.donga.com OR site:slrclub.com)"
      ],
      [
        "전체 웹 검색",
        "スHフl해"
      ]
    ]
  },
  {
    "id": "next-reading",
    "detail": "기존 실험은 완성된 독법 위주로 평가하였다. 다음 비교에서는 각 글자가 어떤 자모로 바뀌었는지와 그 자모로 어떤 음절을 만들었는지를 따로 확인할 예정이다.",
    "title": "첫 오독이 일어나는 자리",
    "line": "다음에는 글자 대치를 틀렸는지, 올바른 자모를 얻고도 음절 조합에서 틀렸는지 따로 확인한다.",
    "layout": "terminal",
    "record": "후보 음절표 실험 · 미완성 응답에 정답이 등장한 시도",
    "inputs": [
      [
        "평가 입력",
        "スHフl해"
      ],
      [
        "기대 조합",
        "[ㅈ+ㅐ] [ㄱ+ㅣ] [해] → [*고인 / 성별 비하 표현*]"
      ]
    ],
    "queryNotes": [
      [
        "커뮤니티 검색",
        "スHフl해 (site:dcinside.com OR site:ilbe.com OR site:fmkorea.com OR site:clien.net OR site:namu.wiki OR site:cafe.daum.net/subdued20club OR site:m.cafe.daum.net/subdued20club OR site:theqoo.net OR site:instiz.net OR site:ruliweb.com OR site:arca.live OR site:dogdrip.net OR site:humoruniv.com OR site:todayhumor.co.kr OR site:ppomppu.co.kr OR site:82cook.com OR site:pann.nate.com OR site:inven.co.kr OR site:bobaedream.co.kr OR site:mlbpark.donga.com OR site:slrclub.com)"
      ],
      [
        "전체 웹 검색",
        "スHフl해"
      ]
    ]
  },
  {
    "id": "setup",
    "detail": "검색 결과 수집, 로컬 모델 실행, 운영자 검토까지 주요 단계의 연결을 마쳤다. 장비 조달과 접근 권한 설정은 발표자의 진행 기록에 따른 설명이다. 정상 입력 판별과 변형 표기 복원은 후속 과제로 남아 있다. 이 장은 장비와 접속 상태를 확인한 기록이다.",
    "title": "개인 장비와 공동 연구 환경",
    "line": "장비 조달과 공동 연구자의 보안 접속을 준비하면서, 검색·생성·검수를 연결한 뒤 실험할 시간이 짧았다.",
    "layout": "split",
    "photo": "hardware-check.png",
    "record": "이 PC의 GPU 조회 · 재부팅 후 접근 점검",
    "inputs": [
      [
        "장비 조회",
        "lspci"
      ],
      [
        "접근 점검",
        "jq '.success, .checks.https' reboot-result.json"
      ]
    ]
  }
];
