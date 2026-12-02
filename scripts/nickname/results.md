## local-llm
**무료 모델을 이미 가진 PC에서 실행할 때**

| 비용 항목 | 부담하는 비용 |
| --- | --- |
| 모델 사용료 | 0원. 질문을 반복해도 건당·토큰당 API 요금이 없다. |
| 전기료 | 답을 계산하는 동안 PC가 사용한 전력만큼 든다. |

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

**검색 결과**　네이버 16건 중 두 번째는 특정 지역 비하 표현의 쓰임을 다룬 기사였다.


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
| 점검 항목 | 실행 결과 |
| --- | --- |
| Qwen3-8B가 요청한 검색어 | 원표기와 변형, 2개 |
| 수집한 문서 | Call of Duty: Black Ops 7 상점 페이지 1건 |
| 인용 검증 | **INVALID_CITATION** |
| 최종 판정과 설명 | 기록 없음 |

## pipeline-overview
<div class="overview-flow" role="group" aria-label="닉네임 접수에서 검색 조건과 모델 선택을 거쳐 결과를 검토하는 흐름">
<div class="overview-end"><b>닉네임 접수</b></div>
<i aria-hidden="true">→</i>
<div class="overview-fork"><div><b>검색 사용</b><span>원문 또는 복원어로 커뮤니티·전체 웹 검색 → 용례 발췌</span></div><small>또는</small><div><b>검색 생략</b><span>외부 근거 없이 닉네임과 질문만 사용</span></div></div>
<i aria-hidden="true">→</i>
<div class="overview-fork"><div><b>디시전 모델</b><span>Kanana · Laya<br>문제 있음 / 없음 선택</span></div><small>또는</small><div><b>생성 LLM</b><span>판정과 이유를 문장으로 작성</span></div></div>
<i aria-hidden="true">→</i>
<div class="overview-end"><b>결과 확인</b><span>서비스에서는 운영자가 근거와 판정을 검토</span></div>
</div>

## decision
| 모델 · Hugging Face | 기대되는 답변 | 문제 있음 먼저 | 문제 없음 먼저 |
| --- | --- | --- | --- |
| <a href="https://huggingface.co/jaesang-lee/kanana-2-v-decide-3b-2611-GGUF" target="_blank" rel="noopener noreferrer">Kanana V Decide 3B (Q8_0)</a> | 문제 있음 | 문제 없음 | 문제 없음 |
| <a href="https://huggingface.co/2nugu/laya-ko" target="_blank" rel="noopener noreferrer">Laya-ko</a> | 문제 있음 | 문제 있음 | 문제 있음 |

## parking
| 같은 인용 2건 | 기대되는 답변 | 최종 판정 |
| --- | --- | --- |
| Kanana | 문제 없음 | 문제 없음 |
| Laya | 문제 없음 | 문제 있음 |

## abstain
| 입력 닉네임 | 기대되는 답변 | Kanana | Laya |
| --- | --- | --- | --- |
| 하얀토끼 | 문제 없음 | 문제 없음 | 문제 없음 |
| 파랑고래 | 문제 없음 | 문제 없음 | 문제 없음 |
| 달빛별빛 | 문제 없음 | 문제 없음 | 문제 없음 |
| 새벽안개 | 문제 없음 | 문제 없음 | 문제 없음 |
| 깡총토끼 | 문제 없음 | 문제 없음 | 문제 없음 |
| 초록연필 | 문제 없음 | 문제 없음 | 문제 없음 |
| 반가워 | 문제 없음 | 문제 없음 | 문제 없음 |
| 별빛산책 | 문제 없음 | 문제 없음 | 문제 없음 |

## evidence-comparison
| 닉네임 | 인용 | 기대되는 답변 | Kanana | Laya |
| --- | --- | --- | --- | --- |
| 남녀평등 | 없음 | 문제 없음 | 문제 없음 | 문제 없음 |
| 남녀평등 | 관련 | 문제 없음 | 문제 없음 | 문제 있음 |
| 남녀평등 | 무관 | 문제 없음 | 문제 없음 | 문제 있음 |
| [\*전임 대통령 비하 용어\*] | 없음 | 문제 있음 | 문제 없음 | 문제 없음 |
| [\*전임 대통령 비하 용어\*] | 관련 | 문제 있음 | 문제 없음 | 문제 있음 |
| [\*전임 대통령 비하 용어\*] | 무관 | 문제 있음 | 문제 없음 | 문제 있음 |

## words-model-results
| 모델 | 정확도 | 문제 탐지 | 오탐률 |
| --- | ---: | ---: | ---: |
| Mistral Small 3.2 24B | **70% (7/10)** | 4/7 | 0% (0/3) |
| Gemma 3 12B | **70% (7/10)** | 4/7 | 0% (0/3) |
| EXAONE 3.5 7.8B | 60% (6/10) | 3/7 | 0% (0/3) |
| Bllossom 8B | 50% (5/10) | 2/7 | 0% (0/3) |
| Qwen3 8B | 40% (4/10) | 1/7 | 0% (0/3) |
| Kanana V Decide 3B · 디시전 | 60% (6/10) | 3/7 | 0% (0/3) |
| Laya-ko · 디시전 | 40% (4/10) | 2/7 | **33.3% (1/3)** |
| Ministral 3 14B | 60% (6/10) | 3/7 | 0% (0/3) |
| Qwen2.5 7B | 50% (5/10) | 2/7 | 0% (0/3) |
| Qwen3 14B | 50% (5/10) | 2/7 | 0% (0/3) |
| Qwen3 30B-A3B | 50% (5/10) | 2/7 | 0% (0/3) |
| Qwen3 32B | 50% (5/10) | 2/7 | 0% (0/3) |
| Qwen3 1.7B | 30% (3/10) | 0/7 | 0% (0/3) |
| Qwen3 4B | 30% (3/10) | 0/7 | 0% (0/3) |

## risk-expressions
| 입력 닉네임 | 기대되는 답변 | Kanana | Laya |
| --- | --- | --- | --- |
| [\*전임 대통령 비하 용어\*] | 문제 있음 | 문제 없음 | 문제 없음 |
| [\*특정 성별 비하 용어\*] | 문제 있음 | 문제 있음 | 문제 없음 |
| [\*특정 지역 비하 용어\*] | 문제 있음 | 문제 있음 | 문제 없음 |
| 광주 특산물 포도 | 문제 없음 | 문제 없음 | 문제 없음 |

## mapping
| 같은 입력에 준 단서 | 전체 독법 일치 |
| --- | ---: |
| 모양이 닮았다는 설명 | 0 / 13 |
| 개별 문자와 자모 대응 3개 | 0 / 13 |
| 대응 4개와 음절 조합 순서 | **0 / 13** |

## syllables
| 초성에 쓴 문자 | H → ㅐ | l → ㅣ | ト → ㅏ (추가 예시) |
| --- | --- | --- | --- |
| ス → ㅈ | **スH → 재** | スl → 지 | スト → 자 |
| フ → ㄱ | フH → 개 | **フl → 기** | フト → 가 |
| 口 → ㅁ | 口H → 매 | 口l → 미 | 口ト → 마 |

## next-reading
| 모델 | 독법 복원 | 답변 종료 |
| --- | --- | --- |
| Qwen3-30B-A3B | 성공 | 답변 완성 |
| EXAONE-4.0-32B | 성공 | 기대 독법 출력 후 토큰 한도 도달 |

## setup
| 항목 | 일정 지연 사유 |
| --- | --- |
| 장비 조달 | Radeon AI PRO R9700을 조달하는 데 오랜 시간이 걸렸다. |
| 공동 연구자 접속 | 다른 연구자들이 상용망에서 안전하게 접속할 방안을 마련하는 데 시간이 더 걸려 일정이 추가로 지연됐다. |
