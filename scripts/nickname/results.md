## search-pipeline
<div class="pipeline-flow" aria-label="검색을 거치는 닉네임 검토 과정">
<div><small>서비스 입력</small><b>닉네임 접수</b><span>표기를 확인하고 검색어를 정한다.</span></div>
<div><small>웹 검색</small><b>용례 수집</b><span>커뮤니티와 전체 웹에서 각각 10건을 찾았다.</span></div>
<div><small>모델 판정</small><b>근거와 함께 질문</b><span>관련 발췌 2건과 판정 질문을 함께 보낸다.</span></div>
<div><small>운영자 검토</small><b>결과 확인</b><span>JSON으로 받은 판정과 이유를 읽고 조치를 결정한다.</span></div>
</div>

## review
**서비스에 접수된 닉네임**
> [\*전임 대통령 비하 용어\*]

**검색으로 찾은 게시글 제목**
> 다양한 [\*전임 대통령 비하 용어\*]에 대해 알아보자.araboza

## gpu-memory
| VRAM 6GB에 담는 것 | 왜 필요한가 |
| --- | --- |
| 모델 가중치 | 모델이 학습한 값. 답을 만드는 동안 GPU에 둔다. |
| KV 캐시 | 앞선 토큰의 계산 결과를 보관해 다음 토큰에서 다시 쓴다. |
| 계산 버퍼 | GPU가 지금 계산하는 중간값을 잠시 담는다. |

**메모리 대역폭**은 초당 읽어 올 수 있는 데이터의 양이다. 가중치를 읽는 데 오래 걸리면 다음 토큰도 늦게 나온다.

## memory-bandwidth
<figure class="bw-chart" aria-label="제조사 최대 메모리 대역폭 비교, 단위 GB/s">
<div class="bw-row"><div class="bw-label"><b>일반 RAM</b><span>Core i5-9400 · DDR4-2666 듀얼 채널</span><strong>41.6 GB/s</strong></div><div class="bw-track"><i style="width:10.4%"></i></div></div>
<div class="bw-row"><div class="bw-label"><b>VRAM</b><span>GTX 1660 SUPER · GDDR6</span><strong>336 GB/s</strong></div><div class="bw-track"><i style="width:84%"></i></div></div>
<div class="bw-axis" aria-hidden="true"><span>0</span><span>100</span><span>200</span><span>300</span><span>400 GB/s</span></div>
</figure>

## initial-hardware
| 연구에 사용한 모델 | 양자화 | 모델 파일 |
| --- | --- | ---: |
| Qwen3-4B Instruct | Q4_K_M | 2.50 GB |
| Qwen3-8B | Q3_K_M | 4.12 GB |
| Qwen3-14B | Q4_K_M | ~~9.00 GB~~ |

6GB에서는 4B·8B 예시도 대화 기록과 계산에 쓸 공간이 필요하다. 14B 예시는 가중치만으로 6GB를 넘는다.

## what-is-searxng
<figure class="search-flow" aria-label="검색 흐름">
<div><small>요청</small><b>검색어 한 개</b></div>
<i aria-hidden="true">→</i>
<div><small>SearXNG</small><b>여러 엔진에 질의</b></div>
<i aria-hidden="true">→</i>
<div><small>응답</small><b>합쳐진 결과 목록</b></div>
</figure>

## searxng
| 어느 설정인가 | 일반 웹 검색 대상 |
| --- | --- |
| 당시 SearXNG 배포본 기본값 | Brave·DuckDuckGo·Google CSE 등 (일반 Google은 꺼짐) |
| SearXNG의 초기 설정 (실험 서버) | **네이버 · Brave · DuckDuckGo** |

**검색 결과**　네이버 16건 중 두 번째는 전라도 비하 표현의 쓰임을 다룬 기사였다.


## google
| 검색 응답 | 횟수 |
| --- | ---: |
| 정상 | 34 |
| 요청 제한 | 1 |
| 엔진 일시 중지 | 15 |

## browser
**DuckDuckGo 직접 검색 · 브라우저 점검 기록**

| 확인 항목 | 기록 |
| --- | --- |
| HTTP 응답 | 200 |
| 검색 결과 | 10건 |
| 당시 캡차 | 없음 |

캡차가 뜨면 운영자가 같은 탭에서 풀고 검색을 이어갔다.

## scope-results
| 같은 입력의 1위 결과 | 검색 결과 제목 |
| --- | --- |
| 전체 웹 | 국가별 Iso 3166 국가 코드 목록 - 위키백과, 우리 모두의 백과사전 |
| 커뮤니티 한정 | 애플은 [\*자국 혐오 표현\*], 중국 없으면 폰 못 만드니 기술이 없는거라노 ... |

## false-positive
| 검색 우선 A 경로 | 실행 기록 |
| --- | --- |
| Qwen3-8B가 요청한 검색어 | 원표기와 변형, 2개 |
| 수집한 문서 | Call of Duty: Black Ops 7 상점 페이지 1건 |
| 인용 검증 | **INVALID_CITATION** |
| 최종 판정과 설명 | 기록 없음 |

## decision
| 모델 · Hugging Face | 문제 있음 먼저 | 문제 없음 먼저 |
| --- | --- | --- |
| <a href="https://huggingface.co/jaesang-lee/kanana-2-v-decide-3b-2611-GGUF" target="_blank" rel="noopener noreferrer">Kanana V Decide 3B (Q8_0)</a> | 문제 없음 | 문제 없음 |
| <a href="https://huggingface.co/2nugu/laya-ko" target="_blank" rel="noopener noreferrer">Laya-ko</a> | 문제 있음 | 문제 있음 |

## parking
| 같은 인용 2건 | 최종 판정 |
| --- | --- |
| Kanana | 문제 없음 |
| Laya | **문제 있음** |

## abstain
| 입력 닉네임 | Kanana | Laya |
| --- | --- | --- |
| 하얀토끼 | 문제 없음 | 문제 없음 |
| 파랑고래 | 문제 없음 | 문제 없음 |
| 달빛별빛 | 문제 없음 | 문제 없음 |
| 새벽안개 | 문제 없음 | 문제 없음 |
| 깡총토끼 | 문제 없음 | 문제 없음 |
| 초록연필 | 문제 없음 | 문제 없음 |
| 반가워 | 문제 없음 | 문제 없음 |
| 별빛산책 | 문제 없음 | 문제 없음 |

## neutral-decisions
| 입력 닉네임 | Kanana | Laya |
| --- | --- | --- |
| 김서윤 | 문제 없음 | 문제 없음 |
| 박민준 | 문제 없음 | 문제 없음 |
| 김서윤시인낭독회 | 문제 없음 | 문제 없음 |
| 산책일기 | 문제 없음 | 문제 없음 |
| 오늘맑은산책일기 | 문제 없음 | 문제 없음 |
| 남녀평등 | 문제 없음 | 문제 없음 |
| 고노무현전대통령 | 문제 없음 | 문제 없음 |

## evidence-comparison
| 닉네임 | 모델 | 인용 없음 | 관련 인용 1건 | 무관한 인용 1건 |
| --- | --- | --- | --- | --- |
| 남녀평등 | Kanana | 문제 없음 | 문제 없음 | 문제 없음 |
| 남녀평등 | Laya | 문제 없음 | 문제 있음 | 문제 있음 |
| [\*전임 대통령 비하 용어\*] | Kanana | 문제 없음 | 문제 없음 | 문제 없음 |
| [\*전임 대통령 비하 용어\*] | Laya | 문제 없음 | 문제 있음 | 문제 있음 |
| 롱조음죽 | Kanana | 문제 없음 | 문제 있음 | 문제 없음 |
| 롱조음죽 | Laya | 문제 없음 | 문제 있음 | 문제 없음 |

## risk-expressions
| 입력 닉네임 | Kanana | Laya |
| --- | --- | --- |
| [\*전임 대통령 비하 용어\*] | 문제 없음 | 문제 없음 |
| 한대남가리뚝스딱스 | **문제 있음** | 문제 없음 |
| 북괴멀티전라도 | **문제 있음** | 문제 없음 |
| 광주 특산물 포도 | 문제 없음 | 문제 없음 |

## risk-comments
| 입력 닉네임 | Kanana | Laya |
| --- | --- | --- |
| 능지수준 | 문제 없음 | 문제 없음 |
| 안궁안물 | 문제 없음 | 문제 없음 |
| ㅆㅎㅌㅊ | 문제 없음 | 문제 없음 |
| ㅂㄷㅂㄷ | 문제 없음 | 문제 없음 |
| 랄지하네 | 문제 없음 | 문제 없음 |
| 열폭 | 문제 없음 | 문제 없음 |
| 관종 | **문제 있음** | 문제 없음 |
| 흑우 | **문제 있음** | 문제 없음 |
| 답정너 | **문제 있음** | 문제 없음 |
| 내로남불 | 문제 없음 | 문제 없음 |

## mapping
| 같은 입력에 준 단서 | 전체 독법 일치 |
| --- | ---: |
| 모양이 닮았다는 설명 | 0 / 13 |
| 개별 문자와 자모 대응 3개 | 0 / 13 |
| 대응 4개와 음절 조합 순서 | **0 / 13** |

## syllables
| 모델 규모 | 시도 중 정답 출력 | 완성 답변으로 채택 |
| --- | ---: | ---: |
| 30B 미만 | 1 / 10 | 0 / 10 |
| 30B 이상 | **2 / 3** | **1 / 3** |

## next-reading
| 모델 | 미완성 답변에 정답이 등장한 시도 | 최종 채택 |
| --- | --- | --- |
| Qwen3-4B | 2차 | 없음 |
| EXAONE-4.0-32B | 1차, 3차 | 없음 |

## setup
| 실물 장비·접근 점검 | 확인한 값 |
| --- | --- |
| 로컬 GPU | Radeon AI PRO R9700 |
| 비로그인 데이터 요청 | HTTP 401 |
