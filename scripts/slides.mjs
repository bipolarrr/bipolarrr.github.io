import { b, track, photo, cause } from "./bilingual.mjs";
const eyebrow = (en, ko) => `<p class="eyebrow">${b(en, ko)}</p>`;
const heading = (en, ko) => `<h2>${b(en, ko)}</h2>`;
const lead = (en, ko) => `<p class="lede">${b(en, ko)}</p>`;

export const slideContent = {
  intro: {
    title: "From the Streets to the Mainstream",
    body: `<div class="cover-copy">${eyebrow("AMERICAN CULTURE & SOCIETY", "미국문화와사회")}
      <h1><en-text>HIP-HOP</en-text><ko-text lang="ko">힙합</ko-text><span>${b("FROM THE STREETS<br>TO THE MAINSTREAM", "거리에서 주류로")}</span></h1>
      <div class="cover-bottom"><p class="cover-korean">${b("The evolution of hip-hop<br>and its impact on America", "힙합의 발전과 미국 사회에 미친 영향")}</p><p class="cover-question">${b("How did America shape hip-hop?<br>How did hip-hop reshape America?", "미국 사회는 어떻게 힙합을 탄생시켰으며, 힙합은 어떻게 미국 사회를 변화시켰는가?")}</p><button class="solid" data-next>${b("Begin", "시작")}</button></div></div>
      <figure class="cover-image"><img src="assets/images/bronx-street-1973.webp" alt="Children beside a graffiti-covered wall in the Bronx, April 1973" fetchpriority="high"><span class="image-date">${b("THE BRONX", "브롱크스")}<b>1973</b></span><figcaption>${b("Dan McCoy · Bronx, April 1973 · NARA 549865<br>Neighborhood life, not a photograph of a hip-hop party.", "당시 지역의 생활 사진이며 힙합 파티 촬영 자료는 아니다.")}</figcaption></figure>`,
    notes: `<p>Today, I will look at hip-hop as a relationship between culture and society. We will begin with urban inequality, migration, and community creativity, then move through protest, business, and digital platforms. My central question is how America shaped hip-hop, and how hip-hop reshaped America.</p><p>These periods overlap. Party music, social criticism, personal emotion, and commercial success have existed alongside one another throughout hip-hop’s history.</p>`,
  },
  culture: {
    title: "A Culture Beyond Music",
    body: `<div class="heading">${eyebrow("01 · WHAT IS HIP-HOP?", "01 · 힙합이란 무엇인가?")}${heading("More than music.<br><em>A culture.</em>", "음악을 넘어선 문화.")}${lead("Remaking sounds and spaces to express who you are.", "기존의 소리와 공간을 재구성하여 자신의 존재를 표현하는 방식.")}</div>
      <div class="elements">${[
        [
          "◎",
          "DJing",
          "디제잉",
          "Connecting breaks.<br>Creating new rhythms.",
          "음반의 브레이크를 연결하고 새로운 리듬을 구성한다.",
        ],
        [
          "≋",
          "MCing",
          "엠시잉",
          "Rhymes and stories<br>delivered over a beat.",
          "박자 위에 라임과 이야기를 배치한다.",
        ],
        [
          "↯",
          "Breaking",
          "브레이킹",
          "Turning rhythm<br>into movement.",
          "음악의 리듬을 몸과 움직임으로 표현한다.",
        ],
        [
          "✳",
          "Graffiti",
          "그래피티",
          "Names and images<br>that claim urban space.",
          "이름과 이미지를 통해 도시 공간에 흔적을 남긴다.",
        ],
      ]
        .map(
          ([mark, en, ko, desc, descKo]) =>
            `<div><span class="element-mark">${mark}</span><h3>${b(en, ko)}</h3><p>${b(desc, descKo)}</p></div>`,
        )
        .join("")}</div>
      <div class="definition-strip"><b>${b("SAMPLE + BEAT + FLOW", "샘플 + 비트 + 플로")}</b><p>${b("Sample: reworked recordings. Beat: a repeating rhythm.<br>Flow: the way words move over that rhythm.", "샘플링은 기존 녹음의 재구성, 비트는 반복되는 리듬, 플로는 그 위에 말을 배치하는 방식이다.")}</p><button class="outline" data-lab>${b("Rhythm Lab", "리듬 비교실")}</button></div>`,
    notes: `<p>Hip-hop is often introduced through four elements: DJing, MCing, breaking, and graffiti. Together, they show that hip-hop is more than a musical genre. Its wider culture also includes fashion, beatboxing, knowledge sharing, and local business. MCing is closely related to rapping, but it also includes hosting an event and engaging the audience.</p><p>A break is a passage where percussion and rhythm stand out. DJs extended breaks by switching between two copies of a record. Later, samplers and drum machines made it possible to cut and repeat recorded sounds. But not every early track used digital samples. The bass line in “Rapper’s Delight” was a replay of Chic’s “Good Times.”</p>${photo("grandmaster-flash-1999.webp", "Grandmaster Flash at the turntables in 1999", "Grandmaster Flash · 1999 · Mika Väisänen · CC BY-SA 3.0", "그랜드마스터 플래시 · 1999년 공연 사진")}`,
  },
  bronx: {
    title: "Urban Crisis, Community Creation",
    body: `<div class="split"><div>${eyebrow("02 · BORN IN THE BRONX / 1970s", "02 · 브롱크스에서 탄생한 문화 / 1970년대")}${heading("Urban crisis.<br><em>Community creation.</em>", "도시의 위기, 공동체의 창조.")}${lead("As jobs and public investment declined,<br>Black and Latino youth built spaces for music and dance.", "공공 투자와 일자리가 줄어든 도시에서 흑인·라틴계 청년들은 파티와 춤을 조직하였다.")}
      ${cause([
        [
          "SOCIAL CONDITIONS",
          "사회적 조건",
          "Deindustrialization · segregation · NYC’s 1975 fiscal crisis",
          "탈산업화 · 주거 분리 · 1975년 뉴욕 재정 위기",
        ],
        [
          "MUSICAL RESPONSE",
          "음악적 응답",
          "Funk and soul breaks · repeated beats · call and response",
          "펑크·소울의 브레이크 · 반복 비트 · 관객의 응답",
        ],
        [
          "SOCIAL IMPACT",
          "사회적 영향",
          "From neighborhood parties to the record market",
          "지역 파티에서 레코드 시장으로 확산",
        ],
      ])}${track("delight", "Rapper’s Delight", "래퍼의 기쁨", "The Sugarhill Gang", "1979", "Disco bass and party rap", "디스코 베이스와 파티 랩")}</div>
      <div class="archive-column">${photo("bronx-aerial-1973.webp", "Aerial view of the Lower Bronx, May 1973", "Chester Higgins Jr. · May 1973 · NARA 548424", "로어 브롱크스의 항공 사진 · 1973년 5월")}<div class="date-note"><b>${b("11 AUG 1973", "1973년 8월 11일")}</b><p>${b("Cindy Campbell’s party · DJ Kool Herc<br>1520 Sedgwick Avenue, Bronx", "신디 캠벨의 파티와 DJ 쿨 허크 · 브롱크스 세지윅 애비뉴 1520번지")}</p></div></div></div>`,
    notes: `<p>Postwar prosperity was uneven across places and racial groups. Manufacturing jobs declined, residents moved to the suburbs, and housing discrimination and reduced investment weakened parts of New York. Yet poverty did not automatically create hip-hop. Young people actively collected records, adapted equipment, organized parties, and developed new forms of dance.</p><p>One symbolic starting point is August 11, 1973. Cindy Campbell organized a party, and her brother DJ Kool Herc provided the music. This does not mean an entire culture appeared in a single night. In 1979, the success of “Rapper’s Delight” helped turn a local performance practice into a record that could circulate far beyond the neighborhood.</p>`,
  },
  resistance: {
    title: "Voices of Resistance",
    body: `<div class="protest-layout"><div class="protest-type" aria-hidden="true">${b("FIGHT<br>THE<br><span>POWER.</span>", "권력에 맞서라.")}</div><div>${eyebrow("03 · VOICES OF RESISTANCE / 1980s", "03 · 저항의 목소리 / 1980년대")}${heading("From lived experience<br>to a public voice.", "일상의 경험에서 공적인 발언으로.")}${lead("Poverty, racial inequality, and police conflict entered rap—and free-speech debates.", "도시 빈곤과 인종적 불평등, 경찰과의 갈등이 랩의 주제이자 표현의 자유 논쟁이 되었다.")}
      <div class="song-list"><p><b>${b("1982 · The Message", "1982 · 메시지")}</b><span>${b("Everyday housing problems, poverty, and anxiety", "주거·빈곤·불안의 구체적인 일상")}</span></p><p><b>${b("1988 · F*** tha Police", "1988 · 경찰에 대한 강한 항의")}</b><span>${b("N.W.A. · Anger at police violence and racism", "N.W.A. · 경찰 폭력과 인종 차별에 대한 분노")}</span></p><p><b>${b("1989 · Fight the Power", "1989 · 권력에 맞서라")}</b><span>${b("Public Enemy · Power and cultural representation", "Public Enemy · 권력과 문화적 대표성 비판")}</span></p></div>
      ${track("message", "The Message", "메시지", "Grandmaster Flash & The Furious Five", "1982", "Everyday life over a persistent beat", "일상 묘사와 반복 리듬")}</div></div>`,
    notes: `<p>In the 1980s, debates over social spending, drug problems, and aggressive policing formed part of the background to urban life. “The Message” described the pressures of that life in detail, bringing a different focus from the excitement of party rap.</p><p>Political hip-hop makes explicit statements about power and politics. Conscious hip-hop emphasizes social and cultural reflection. Gangsta rap describes violence and survival, while raising questions about testimony, storytelling, and exaggerated personas. These categories overlap, but they do not represent one musical form or one political position. Meanwhile, the strong kicks, snares, and sample-based production of boom bap became prominent from the late 1980s into the 1990s.</p>`,
  },
  industry: {
    title: "Rebellion Becomes an Industry",
    body: `${eyebrow("04 · REBELLION BECOMES AN INDUSTRY / 1990s", "04 · 저항 문화의 산업화 / 1990년대")}<div class="magazine-head">${heading("REBELLION.<br><em>BIG BUSINESS.</em>", "저항에서 거대한 산업으로.")}<p>${b("A culture challenging society<br>became a major industry within it.", "사회에 저항하는 문화가 그 사회의 거대한 산업으로 성장하였다.")}</p></div>
      <div class="coasts"><div><span class="micro">${b("NEW YORK", "뉴욕")}</span><h3>${b("East Coast", "동부")}</h3><p>${b("Boom Bap · Jazz Rap<br>Sample textures, intricate rhymes", "붐뱁 · 재즈 랩 · 샘플의 질감과 복잡한 라임")}</p><small>Nas · The Notorious B.I.G.<br>A Tribe Called Quest</small></div><div><span class="micro">${b("LOS ANGELES", "로스앤젤레스")}</span><h3>${b("West Coast", "서부")}</h3><p>${b("Gangsta Rap · G-Funk<br>Funk bass, synths, relaxed grooves", "갱스터 랩 · 지펑크 · 펑크 베이스와 느긋한 그루브")}</p><small>2Pac · Dr. Dre · Snoop Dogg</small></div><div class="counterpoint"><span class="micro">${b("WHO GETS TO SPEAK?", "누가 발언하는가?")}</span><h3>${b("Women’s voices", "여성의 자기표현")}</h3><p>${b("Queen Latifah · Lauryn Hill<br>Challenging misogyny and gender norms", "퀸 라티파 · 로린 힐 · 여성혐오와 산업의 성별 규범에 대한 응답")}</p></div></div>
      <div class="listening-pair">${track("gfunk", "Nuthin’ but a ‘G’ Thang", "갱스터의 방식", "Dr. Dre feat. Snoop Doggy Dogg", "1992 / 1993", "G-Funk bass and groove", "지펑크의 베이스와 그루브")}${track("tribe", "Can I Kick It?", "나도 함께해도 될까?", "A Tribe Called Quest", "1990", "A laid-back sampled groove", "느긋한 샘플 그루브")}</div>`,
    notes: `<p>The 1991 beating of Rodney King and the 1992 Los Angeles unrest brought racial distrust and policing into national debate. At the same time, MTV, record labels, and distribution networks carried hip-hop to larger audiences across racial and class boundaries.</p><p>The East Coast and West Coast contrast is a useful starting point, but each region contained many styles. Rivalry and violence cannot explain the whole decade. Women such as Queen Latifah and Lauryn Hill challenged misogyny and gender expectations. Jazz rap and alternative hip-hop also offered different possibilities from the narrow images of Black masculinity that parts of the industry promoted.</p>`,
  },
  "fair-use": {
    title: "Parody and Fair Use",
    body: `${eyebrow("CASE STUDY · LAW & CULTURE", "보충 사례 · 법과 문화")}${heading("Musical reinterpretation.<br><em>The fair-use question.</em>", "음악적 재해석과 공정 이용의 판단.")}<div class="legal-layout"><div class="legal-year">1994<span>Campbell v.<br>Acuff-Rose Music</span></div><div>${lead("2 Live Crew’s “Pretty Woman” parody<br>shaped the Supreme Court’s approach to fair use.", "2 Live Crew의 〈Pretty Woman〉 패러디가 연방대법원의 공정 이용 판단에 영향을 주었다.")}<div class="legal-rule"><h3>${b("Commercial parody can qualify as fair use", "상업적 패러디의 공정 이용 가능성")}</h3><p>${b("Consider a new purpose or character,<br>the amount used, and the effect on the market.", "새로운 목적·성격, 사용량과 시장 영향을 함께 판단한다.")}</p></div><p class="caveat">${b("The Court reversed and remanded.<br>This was not blanket permission to sample.", "대법원은 원심을 파기·환송하였다. 모든 샘플링을 허용하거나 해당 곡 전체의 공정 이용을 최종 승인한 것은 아니다.")}</p></div></div>`,
    notes: `<p>This case concerned 2 Live Crew’s commercial parody of Roy Orbison’s “Oh, Pretty Woman.” The Supreme Court rejected the idea that a commercial use should automatically be presumed unfair. It emphasized the purpose and character of the new work and the need to consider the four statutory factors in context.</p><p>The Court reversed the earlier judgment and sent the case back. This was an important case for parody, but it did not grant blanket permission for sampling or finally approve every aspect of this particular use.</p>`,
  },
  dream: {
    title: "From Artist to Entrepreneur",
    body: `<div class="heading">${eyebrow("05 · HIP-HOP & THE AMERICAN DREAM / 2000s", "05 · 힙합과 아메리칸 드림 / 2000년대")}${heading("THE ARTIST.<br><em>THE ENTERPRISE.</em>", "아티스트에서 기업가로.")}${lead("Musical influence expanded into clothing, footwear,<br>audio equipment, and brand ownership.", "음악가의 영향력이 옷, 신발, 음향기기와 브랜드 사업으로 확장되었다.")}</div>
      <div class="brand-path"><div><small>${b("1980s · FOOTWEAR", "1980년대 · 신발")}</small><h3>Run-DMC<br>× adidas</h3><p>${b("Music meets street fashion", "음악과 거리 패션의 연결")}</p></div><div><small>${b("1999–2000s · FASHION", "1999–2000년대 · 패션")}</small><h3>Jay-Z<br>Rocawear</h3><p>${b("Artists as brand owners", "음악가의 브랜드 소유와 사업")}</p></div><div><small>${b("2008 · AUDIO", "2008 · 음향기기")}</small><h3>Dr. Dre<br>Beats</h3><p>${b("Musical fame becomes consumer value", "음악적 명성의 소비재 확장")}</p></div></div>
      <p class="pull-line">${b("Greater economic power for Black creators.", "흑인 창작자의 경제적 영향력 확대.")}<span>${b("Individual success—and persistent structural inequality.", "개인의 성공과 구조적 불평등 사이의 긴장.")}</span></p>`,
    notes: `<p>Hip-hop success stories often use the language of the American Dream: self-reliance, ambition, and upward mobility. Run-DMC’s partnership with adidas connected music and fashion. Jay-Z’s Rocawear expanded into brand ownership; Iconix acquired its trademark business in 2007. Dr. Dre and Jimmy Iovine founded Beats in 2008, and Apple acquired it in 2014.</p><p>These examples show creators moving beyond performance income into ownership of brands and assets. That can increase their bargaining power. But the wealth of a few celebrities does not prove equal opportunity or rising incomes for an entire community. Entrepreneurship and structural inequality can coexist.</p>`,
  },
  south: {
    title: "A New Musical Geography",
    body: `<div class="split map-layout"><div>${eyebrow("05 · A NEW MUSICAL GEOGRAPHY", "05 · 확장된 음악 지도")}${heading("THE SOUTH<br><em>HAS A SAY.</em>", "남부의 목소리.")}${lead("Beyond New York and LA,<br>Southern scenes reshaped the mainstream.", "뉴욕과 LA를 넘어 미국 남부의 지역성이 주류의 소리를 확장하였다.")}<div class="city-detail" id="city-detail" aria-live="polite"><h3>${b("Atlanta", "애틀랜타")}</h3><p>${b("OutKast’s genre blending · Lil Jon’s Crunk<br>Early Trap: T.I., Jeezy, Gucci Mane", "OutKast의 장르 혼합 · Lil Jon의 크렁크 · T.I., Jeezy, Gucci Mane의 초기 트랩")}</p></div></div>
      <figure class="city-map"><svg viewBox="0 0 680 420" role="img" aria-label="Schematic map of major US hip-hop cities"><path class="land" d="M70 60 L250 86 405 84 485 66 525 102 564 96 594 122 568 153 547 203 514 237 521 289 540 342 526 347 502 304 482 278 451 282 419 272 391 291 361 283 338 295 318 327 296 312 276 271 232 260 215 229 173 220 148 199 113 193 90 162 78 121Z"/><path class="map-route" d="M560 134 Q330 28 109 183 Q195 338 329 285 Q457 369 462 235"/><text x="334" y="169" class="map-watermark">UNITED STATES</text></svg><div class="map-cities">${[
        ["ny", "New York", "뉴욕", 81, 30],
        ["la", "Los Angeles", "로스앤젤레스", 14, 44],
        ["houston", "Houston", "휴스턴", 47, 74],
        ["memphis", "Memphis", "멤피스", 58, 49],
        ["orleans", "New Orleans", "뉴올리언스", 62, 68],
        ["atlanta", "Atlanta", "애틀랜타", 72, 57],
      ]
        .map(
          ([id, en, ko, x, y]) =>
            `<button data-city="${id}" ${id === "atlanta" ? 'class="active" aria-pressed="true"' : ""} style="--x:${x}%;--y:${y}%">${b(en, ko)}</button>`,
        )
        .join(
          "",
        )}</div><figcaption>${b("Schematic map. Lines do not represent a single historical route.", "개념 지도이며 선은 시대의 단일 이동 경로를 뜻하지 않는다.")}</figcaption></figure></div>`,
    notes: `<p>Southern hip-hop was not simply a delayed imitation of New York or Los Angeles. Local labels, venues, car and club cultures, and independent distribution networks helped develop distinctive sounds. OutKast and Goodie Mob in Atlanta, DJ Screw in Houston, Three 6 Mafia in Memphis, and the bounce scene in New Orleans each had their own context.</p><p>Crunk emphasized forceful rhythms, repeated chants, and crowd participation. Early trap combined Southern street narratives with electronic drum production, later becoming a global production language. Southern hip-hop is a broad regional category, not a single sound.</p>${track("outkast", "Ms. Jackson", "잭슨 부인", "OutKast", "2000", "Southern melody and genre blending", "남부의 장르 혼합과 멜로디")}${photo("outkast-2001.webp", "OutKast performing at Area:One in 2001", "OutKast · Area:One, 2001 · Joe Greenheron · CC BY-SA 2.0", "OutKast · 2001년 Area:One 공연")}`,
  },
  politics: {
    title: "From Protest to Participation",
    body: `<div class="split"><div>${eyebrow("06 · FROM PROTEST TO PARTICIPATION", "06 · 저항에서 시민 참여로")}${heading("FROM THE MIC<br><em>TO THE STREETS.</em>", "마이크에서 거리로.")}${lead("Political criticism, voter mobilization,<br>and songs shared at protests.", "정치 비판에서 투표 독려, 그리고 집회에서 함께 부르는 노래로.")}<div class="milestones">${[
      [
        "2004",
        "Vote or Die",
        "투표하거나 죽거나",
        "Voter registration and turnout campaigns",
        "유권자 등록과 투표 참여 독려",
      ],
      [
        "2008",
        "Artists and the Obama campaign",
        "오바마 대선과 음악가들의 참여",
        "Young people and political expression",
        "청년층과 정치적 의사 표현",
      ],
      [
        "2015",
        "Kendrick Lamar · Alright",
        "켄드릭 라마 · 괜찮아",
        "A shared refrain at protests against police violence",
        "경찰 폭력 반대 시위에서의 집단적 사용",
      ],
    ]
      .map(
        ([year, en, ko, desc, descKo]) =>
          `<p><b>${year}</b><span>${b(en, ko)}<small>${b(desc, descKo)}</small></span></p>`,
      )
      .join(
        "",
      )}</div><p class="caveat">${b("Participation is documented.<br>Election results cannot be attributed to music alone.", "캠페인과 노래의 사용은 확인할 수 있지만, 당선이나 투표율 변화를 음악만의 효과로 볼 수는 없다.")}</p></div><div class="portrait-column">${photo("kendrick-2015.webp", "Kendrick Lamar at Hollywood Palladium in 2015", "Kendrick Lamar · Hollywood Palladium, 2015 · Connie Lodge", "켄드릭 라마 · 2015년 할리우드 팔라디움 공연")}${track("alright", "Alright", "괜찮아", "Kendrick Lamar", "2015", "A protest refrain and a sense of solidarity", "시위에서 공유된 후렴과 연대")}</div></div>`,
    notes: `<p>Criticizing political power and participating in political institutions are not opposites. Artists encouraged registration and voting through campaigns such as Vote or Die in 2004 and their involvement in the 2008 presidential election. This does not mean all artists or listeners shared the same politics.</p><p>In Cleveland in 2015, protesters against police violence sang Kendrick Lamar’s “Alright.” That is a concrete example of listeners turning a song into collective expression. It helps explain the song’s connection with Black Lives Matter. Still, political lyrics, documented participation, and measurable changes in policy or voting are different kinds of evidence.</p>`,
  },
  mainstream: {
    title: "Market Leadership and Artistic Recognition",
    body: `${eyebrow("07 · HIP-HOP TAKES OVER / 2010s", "07 · 주류의 중심에 선 힙합 / 2010년대")}${heading("THE NEW<br><em>MAINSTREAM.</em>", "새로운 주류.")}<div class="stat-spread"><div><span class="stat-year">2017</span><h3>${b("R&B / HIP-HOP", "알앤비 / 힙합")}</h3><p class="stat-caption">${b("No. 1 in annual US music consumption for the first time", "미국 연간 음악 소비량 기준 최초 1위")}</p><p class="stat-foot">${b("Nielsen’s combined R&B/Hip-Hop category.<br>Not hip-hop alone.", "Nielsen의 R&B와 Hip-Hop 합산 범주이며 힙합 단독 점유율이 아니다.")}</p></div><div><span class="stat-year">+72<small>%</small></span><h3>${b("ON-DEMAND AUDIO", "주문형 오디오")}</h3><p class="stat-caption">${b("Growth in the category’s on-demand audio streams", "해당 범주의 주문형 오디오 스트리밍 증가")}</p><p class="stat-foot">${b("2017 growth over 2016.<br>A growth rate, not a market share.", "2016년 대비 2017년 증가율이며 시장 점유율과 다른 지표이다.")}</p></div><div class="award"><span class="micro">${b("2018 · PULITZER PRIZE IN MUSIC", "2018 · 퓰리처상 음악 부문")}</span><h3>D***.</h3><p>Kendrick Lamar<small>${b("Album released in 2017", "2017년 발매 음반")}</small></p></div></div>
      <div class="sound-strip"><b>${b("808 BASS / HI-HAT / DIGITAL BEATS", "808 베이스 / 하이햇 / 디지털 비트")}</b><span>${b("Trap · Drill · Melodic Rap · Experimental hip-hop", "트랩 · 드릴 · 멜로딕 랩 · 실험적 힙합")}</span><button class="outline" data-lab>${b("Trap rhythm", "트랩 리듬")}</button></div>${track("migos", "Bad and Boujee", "거칠고 호화로운", "Migos feat. Lil Uzi Vert", "2016", "Half-time feel and rapid hi-hats", "하프타임과 촘촘한 하이햇")}`,
    notes: `<p>In 2017, Nielsen reported that the combined R&B and hip-hop category led annual US music consumption for the first time. Its on-demand audio streams increased by 72 percent from 2016. These are two different measures: a leading consumption category and a year-over-year growth rate. Neither figure is hip-hop’s standalone market share.</p><p>Institutional recognition also changed. Kendrick Lamar’s 2017 album “D***.” won the Pulitzer Prize for Music in 2018. Commercial success and artistic recognition are distinct, but together they show hip-hop’s growing centrality. Trap’s electronic bass and hi-hat patterns also became widely influential during this period.</p>`,
  },
  internet: {
    title: "Music from the Bedroom",
    body: `<div class="split"><div>${eyebrow("08 · THE SOUND OF A NEW GENERATION", "08 · 새로운 세대의 소리")}${heading("BEDROOM.<br>UPLOAD.<br><em>COMMUNITY.</em>", "침실에서 업로드, 그리고 공동체로.")}${lead("Computers and online platforms opened new paths<br>to making, releasing, and discovering music.", "개인용 컴퓨터와 온라인 플랫폼은 음악의 제작·발표·발견 경로를 확장하였다.")}<p class="platform-note">${b("<b>SoundCloud Rap</b>: a platform-centered movement,<br>rather than one fixed musical style.", "사운드클라우드 랩은 하나의 고정된 장르보다 플랫폼을 중심으로 형성된 문화적 흐름이다.")}</p></div>
      <div class="upload-diagram"><div class="window-bar"><span>${b("THE WAY MUSIC TRAVELS", "음악이 전달되는 경로")}</span><span>● ● ●</span></div><div class="distribution"><small>${b("Traditional distribution · schematic", "전통적 음반 유통 · 개념도")}</small><p>${b("Artist <i>›</i> Label <i>›</i> Distribution / broadcast <i>›</i> Audience", "아티스트 › 레이블 › 유통·방송 › 청중")}</p><div class="divider"></div><small>${b("Online distribution · schematic", "인터넷 기반 유통 · 개념도")}</small><p class="new-route">${b("Artist <i>›</i> Platform <i>›</i> Audience", "아티스트 › 플랫폼 › 청중")}</p><p class="feedback">${b("Sharing · Comments · Remixes · Feedback", "공유 · 댓글 · 재창작 · 피드백")}</p></div><div class="platform-tradeoff"><b>${b("More ways to enter", "진입 기회의 확대")}</b><p>${b("Easier to record and release.<br>Unequal visibility and revenue remain.", "녹음과 공개의 문턱은 낮아졌지만 노출과 수익 배분의 격차는 남았다.")}</p></div></div></div>`,
    notes: `<p>Online platforms allowed artists to reach listeners before signing with a record label. SoundCloud Rap brought together rough recording textures, trap rhythms, melody, and exaggerated vocal sounds. It describes a cultural movement around a platform, not one fixed genre, and it is not simply another name for emo rap.</p><p>The diagrams simplify the change in distribution. Labels, digital distributors, and managers can still play a role online. The ability to upload a song does not guarantee an audience or a stable income. Recommendation systems, visibility, and revenue sharing continue to shape who succeeds.</p>`,
  },
  "inner-voice": {
    title: "Strength and Vulnerability",
    body: `<div class="emo-heading">${eyebrow("08 · THE INNER VOICE", "08 · 내면의 목소리")}${heading("“I FEEL”", "“나는 느낀다”")}<p>${b("Alongside success and confidence:<br><em>loneliness, anxiety, and loss.</em>", "성공과 자신감의 언어에 더해 고독·불안·상실을 말하는 목소리.")}</p></div><div class="genre-row">${[
      [
        "Emo Rap",
        "이모 랩",
        "Melodic rap · Guitar · Introspective lyrics",
        "노래하는 랩 · 기타 · 내면적 가사",
      ],
      [
        "Cloud Rap",
        "클라우드 랩",
        "Dreamlike textures · A sense of space",
        "몽환적인 질감 · 공간감",
      ],
      [
        "Trap Metal",
        "트랩 메탈",
        "Distortion · Harsh vocals",
        "왜곡된 소리 · 거친 보컬",
      ],
    ]
      .map(
        ([en, ko, desc, descKo]) =>
          `<p><b>${b(en, ko)}</b><span>${b(desc, descKo)}</span></p>`,
      )
      .join(
        "",
      )}</div><div class="listening-pair">${track("peep", "Star Shopping", "별을 바라보며", "Lil Peep", "2015", "Guitar loops and vulnerability", "기타 반복과 취약함의 표현")}${track("lucid", "Lucid Dreams", "자각몽", "Juice WRLD", "2018", "Melody between singing and rapping", "노래와 랩 사이의 멜로디")}</div><p class="small-line">${b("Earlier examples: Kanye West · Heartless (2008); Kid Cudi · Pursuit of Happiness (2009)<br>Contemporary example: XXXTentacion · Jocelyn Flores (2017)", "선행 사례: 카니예 웨스트 〈Heartless〉(2008), 키드 커디 〈Pursuit of Happiness〉(2009) · 동시대 사례: XXXTentacion 〈Jocelyn Flores〉(2017)")}</p>`,
    notes: `<p>Vulnerability was not new to hip-hop. Kanye West and Kid Cudi had already made melodic expressions of pain and isolation prominent in the late 2000s. In the late 2010s, a younger generation combined emo and pop-punk influences, guitar loops, and trap rhythms in new ways.</p><p>Cloud rap mainly describes texture and atmosphere, while emo rap emphasizes emotion and musical influences. Melodic rap is a broader category. These terms can overlap. A song’s expression of suffering is not a clinical diagnosis of its artist. We should distinguish empathy from romanticizing drug use or self-destruction. “Lucid Dreams” appeared online in 2017 before its 2018 single release, while “Star Shopping” also has different original-release and reissue dates.</p>`,
  },
  "mental-health": {
    title: "Mental Health in Rap Lyrics",
    body: `<div class="heading">${eyebrow("08 · THE EVIDENCE / JAMA PEDIATRICS", "08 · 연구에서 확인한 변화")}${heading("A change<br><em>in the lyrics.</em>", "가사에서 확인한 변화.")}${lead("A content analysis of 125 popular US rap songs: more references to mental health.", "미국 인기 랩 125곡의 내용 분석: 정신건강 관련 표현의 증가.")}</div><figure class="mental-chart"><div class="chart-legend"><span><i class="before"></i>1998</span><span><i class="after"></i>2018</span><span>${b("Share of each year’s top 25 songs", "각 연도 상위 25곡 중 비율")}</span></div>${[
      ["Depression references", "우울 표현", 16, 32],
      ["Mental-health metaphors", "정신건강 관련 은유", 8, 44],
      ["Suicide references", "자살 언급", 0, 12],
    ]
      .map(
        ([en, ko, a, z]) =>
          `<div class="chart-row"><b>${b(en, ko)}</b><div class="bar-pair"><div class="bar before" style="--value:${a}%"><span>${a}%</span></div><div class="bar after" style="--value:${z}%"><span>${z}%</span></div></div></div>`,
      )
      .join(
        "",
      )}<div class="chart-axis"><span>0</span><span>25</span><span>50</span><span>75</span><span>100%</span></div><figcaption>${b("Kresovich et al. · Online 2020 / journal 2021 · 5 years × 25 songs = 125<br>Categories may overlap. Chart compares the first and last sampled years.", "Kresovich 외 · 온라인 발표 2020 / 학술지 2021 · 5개 연도 × 25곡 = 125곡 · 표현 범주는 중복될 수 있으며 첫 조사연도와 마지막 조사연도를 비교하였다.")}</figcaption></figure><p class="evidence-limit"><b>${b("Changes in lyrics ≠ effects on listeners", "표현의 변화 ≠ 청취자의 정신건강 효과")}</b><span>${b("This study does not establish reduced stigma or harmful effects.", "낙인 완화나 유해한 영향은 이 가사 분석만으로 입증되지 않는다.")}</span></p>`,
    notes: `<p>This study analyzed 125 popular US rap songs: 25 songs from each of five years, 1998, 2003, 2008, 2013, and 2018. Two coders examined the lyrics. Comparing the first and last years, depression references rose from 16 to 32 percent, mental-health metaphors from 8 to 44 percent, and suicide references from zero to 12 percent.</p><p>These percentages describe the sampled songs. They are not rates of illness among young Americans or shares of all hip-hop. Categories overlap, so the percentages cannot simply be added. Most importantly, the study measured lyrical content, not whether listening improved or worsened mental health. Greater public expression is observable; its effects on stigma or behavior require different evidence.</p>`,
  },
  fusion: {
    title: "Genre Boundaries and Cultural Identity",
    body: `${eyebrow("09 · A GENRE WITHOUT BORDERS", "09 · 경계 없는 장르")}${heading("BUILT TO <em>REMIX.</em>", "다시 섞으며 발전하는 음악.")}${lead("Sampling, flexible vocals, and digital production make room for other musical traditions.", "샘플링, 유연한 보컬, 디지털 제작은 다른 음악과의 결합을 가능하게 한다.")}<div class="fusion-grid">${[
      ["JAZZ", "재즈", "Jazz Rap", "재즈 랩"],
      ["FUNK", "펑크", "G-Funk", "지펑크"],
      ["EMO / POP PUNK", "이모 / 팝 펑크", "Emo Rap", "이모 랩"],
      ["METAL", "메탈", "Trap Metal", "트랩 메탈"],
      ["COUNTRY", "컨트리", "Country Rap", "컨트리 랩"],
      ["GOSPEL", "가스펠", "Christian Hip-Hop", "기독교 힙합"],
      ["ELECTRONIC", "전자음악", "Experimental / Rage", "실험적 힙합 / 레이지"],
    ]
      .map(
        ([a, ak, z, zk]) =>
          `<div><span>${b(a, ak)}</span><b>${b(z, zk)}</b></div>`,
      )
      .join(
        "",
      )}</div><div class="fusion-note"><p><b>${b("2019 · Old Town Road", "2019 · 오래된 시골길")}</b>${b("Lil Nas X’s country-chart exclusion sparked debate<br>about genre categories and racial identity.", "Lil Nas X의 컨트리 차트 제외 논쟁은 장르 분류와 인종적 정체성의 관계를 드러냈다.")}</p><p><b>${b("2020s · More transformations", "2020년대 · 계속되는 변형")}</b>${b("Rage synths · Familiar samples in Sample Drill<br>Miss the Rage (2021) · My Everything (2021)", "레이지의 신시사이저 질감 · 샘플 드릴의 친숙한 샘플 · Trippie Redd와 B-Lovee의 2021년 곡")}</p></div><p class="micro">${b("A map of musical influences, not a strict family tree.", "음악적 영향의 개념도이며 엄밀한 장르 계통도는 아니다.")}</p>`,
    notes: `<p>Hip-hop’s use of sampling and flexible vocal styles makes musical combination central to its history. But these labels simplify more complex relationships. G-funk also involves live playing, synthesizers, and regional production practices. Christian hip-hop can be defined by religious themes without necessarily using gospel sounds.</p><p>In 2019, Billboard removed Lil Nas X’s “Old Town Road” from its country chart, saying it lacked sufficient country elements. The decision sparked debate about Black identity and the boundaries of country music. Rage and sample drill illustrate further experimentation in the early 2020s. They are examples of change, not a claim that every artist is moving in the same direction.</p>`,
  },
  faith: {
    title: "Faith, Doubt, and Identity",
    body: `<div class="heading">${eyebrow("10 · FAITH, IDENTITY & HIP-HOP", "10 · 신앙, 정체성과 힙합")}${heading("FAITH.<br>DOUBT.<br><em>IDENTITY.</em>", "신앙, 의심, 정체성.")}</div><div class="faith-columns"><div><h3>${b("Christianity and gospel", "기독교와 가스펠")}</h3><p>${b("Black church music and language.<br>Sin, salvation, and moral conflict.", "흑인 교회의 음악과 언어, 죄·구원·도덕적 갈등의 표현.")}</p>${track("jesus", "Jesus Walks", "예수는 함께 걷는다", "Kanye West", "2004", "Faith alongside worldly success", "신앙과 세속적 성공의 공존")}</div><div><h3>${b("Black Muslim thought", "흑인 무슬림 사상")}</h3><p>${b("Nation of Islam and Five Percent Nation:<br>languages of self-knowledge and identity.", "Nation of Islam과 Five Percent Nation의 자기 지식·정체성에 관한 언어.")}</p><p class="small-line">${b("An influence on the names and philosophical vocabulary<br>used by some members of Wu-Tang Clan.", "Wu-Tang Clan 일부 구성원의 철학적 어휘와 이름에 나타나는 영향.")}</p></div></div>`,
    notes: `<p>Religious traditions in Black American communities have influenced music, language, and civic organization. In hip-hop, faith, doubt, material success, and moral conflict can appear in the same work. Kanye West’s “Jesus Walks” places religious belief at the center of a mainstream song.</p><p>Nation of Islam and Five Percent Nation are distinct movements. Five Percent Nation emerged from Nation of Islam and developed its own system of self-knowledge and language. Its relationship with artists such as members of Wu-Tang Clan should not be generalized to every group member, every rapper, or all Muslims.</p>`,
  },
  global: {
    title: "From Export to Exchange",
    body: `${eyebrow("11 · AMERICAN CULTURE GOES GLOBAL", "11 · 세계로 확산된 미국 문화")}${heading("ONE FORM.<br><em>MANY LOCAL VOICES.</em>", "하나의 형식, 다양한 지역의 목소리.")}<div class="global-layout"><div class="places">${[
      [
        "SEOUL",
        "서울",
        "Korean rhythms of speech and youth culture",
        "한국어의 운율과 지역 청년문화",
      ],
      [
        "TOKYO",
        "도쿄",
        "Japanese rap and beatmaking communities",
        "일본어 랩과 비트 제작 공동체",
      ],
      [
        "LONDON",
        "런던",
        "Grime, UK Drill, and sound-system traditions",
        "그라임·UK 드릴과 독자적 사운드시스템 문화",
      ],
      [
        "PARIS",
        "파리",
        "French rap, migration, and suburban life",
        "프랑스어 랩과 이민·교외의 경험",
      ],
    ]
      .map(
        ([en, ko, desc, descKo]) =>
          `<p><b>${b(en, ko)}</b><span>${b(desc, descKo)}</span></p>`,
      )
      .join(
        "",
      )}</div><div class="global-statement"><span class="micro">${b("CULTURAL EXCHANGE", "문화적 교류")}</span><h3>${b("An American form.<br>Local experiences.<br>Global exchange.", "미국의 형식, 각 지역의 경험, 국제적 교류.")}</h3><p>${b("UK Drill and New York Drill show<br>that influence travels in more than one direction.", "UK 드릴과 뉴욕 드릴의 교류처럼 영향은 한 방향으로만 전달되지 않는다.")}</p><p class="olympic-note"><b>PARIS 2024</b>${b("Breaking’s Olympic debut", "브레이킹의 올림픽 정식 종목 데뷔")}</p></div></div>`,
    notes: `<p>Hip-hop’s global reach shows the influence of American popular culture, but local audiences are not passive consumers. Language, migration, discrimination, youth identity, and local industries change what the music means. Grime, for example, also has roots in British electronic music and sound-system culture.</p><p>The exchange between UK drill producers and New York drill artists shows that influence can circulate back toward the United States. Similar themes in different countries do not automatically prove a direct line of influence. Breaking’s debut at the Paris 2024 Olympics is another form of global recognition, though it does not establish permanent inclusion in every future Olympics.</p>${photo("breaking-london-1987.webp", "Breaking and spectators at Covent Garden in London in 1987", "Covent Garden, London · 1987 · Per Egevad · CC BY 2.0", "런던 코번트가든의 브레이킹과 관중 · 1987년")}`,
  },
  contradictions: {
    title: "Greater Influence, Unresolved Tensions",
    body: `${eyebrow("12 · THE CONTRADICTIONS OF HIP-HOP", "12 · 힙합이 안고 있는 모순")}${heading("A greater voice.<br><em>Unresolved tensions.</em>", "더 넓어진 발언권, 사라지지 않은 모순.")}<div class="tensions">${[
      [
        "Minority self-expression",
        "소수자의 자기표현",
        "Racial stereotypes sold as products",
        "인종적 고정관념의 상품화",
      ],
      [
        "Economic success and ownership",
        "경제적 성공과 소유",
        "Materialism and industry inequality",
        "물질주의와 산업 내 불평등",
      ],
      [
        "Women speaking for themselves",
        "여성의 주체적인 발언",
        "Misogyny and hypermasculinity",
        "여성혐오와 과장된 남성성",
      ],
      [
        "Open discussion of mental distress",
        "정신적 고통의 공론화",
        "Romanticizing self-destruction",
        "자기파괴의 낭만화 우려",
      ],
    ]
      .map(
        ([a, ak, z, zk]) => `<p><b>${b(a, ak)}</b><span>${b(z, zk)}</span></p>`,
      )
      .join(
        "",
      )}</div><div class="law-note"><b>${b("CALIFORNIA<br>AB 2799 · 2022", "캘리포니아 · 2022년 법률")}</b><p>${b("Creative expression in criminal trials:<br>weigh relevance and the risk of racial bias.", "창작물이 형사재판의 증거가 될 때 사실 관련성과 인종적 편견의 위험을 고려하도록 규정.")}</p><small>${b("Not a blanket ban on lyrics as evidence.<br>Effective January 1, 2023 · Evidence Code §352.2", "가사 증거의 전면 금지가 아니다. 2023년 1월 1일 시행 · 증거법 §352.2")}</small></div>`,
    notes: `<p>Hip-hop’s expansion has not eliminated its contradictions. Self-expression can coexist with racial stereotyping, ownership with inequality, women’s agency with misogyny, and public discussion of distress with the romanticizing of self-destruction.</p><p>California enacted AB 2799 in 2022, effective January 1, 2023. It directs courts to examine the relevance and potential prejudice of creative expression offered as evidence, including the risk of racial bias. This connects with debates over treating rap lyrics as literal confessions, but the law is not limited to rap and does not ban all use of lyrics as evidence. The wider point is that cultural voice and market power expand within institutions that still contain unequal power.</p>`,
  },
  conclusion: {
    title: "A Record of America, a Force for Change",
    body: `${eyebrow("13 · CONCLUSION", "13 · 결론")}${heading("A RECORD.<br><em>A FORCE.</em>", "미국의 기록, 변화의 힘.")}<p class="closing-ko">${b("Hip-hop records a changing America.<br>It also helps change America.", "힙합은 변화해 온 미국 사회의 기록이자 미국 사회를 변화시킨 문화적 힘이다.")}</p><div class="closing-timeline">${[
      ["1970s", "Community & creation", "공동체와 창조"],
      ["1980s", "Protest & voice", "저항과 발언"],
      ["1990s", "Commerce & reach", "상업화와 대중화"],
      ["2000s", "Ownership & participation", "소유와 참여"],
      ["2010s", "Mainstream & inner life", "주류와 내면"],
      ["2020s", "Fusion & exchange", "융합과 교류"],
    ]
      .map(([year, en, ko]) => `<p><b>${year}</b><span>${b(en, ko)}</span></p>`)
      .join(
        "",
      )}</div><p class="closing-question">${b("When a culture becomes mainstream,<br>whose voices grow louder—and whose remain unheard?", "문화가 주류가 되었을 때 누구의 목소리는 더 커지고 누구의 목소리는 남겨지는가?")}</p><div class="closing-actions"><button class="solid" data-goto="sources">${b("Sources & image credits", "출처와 이미지 크레딧")}</button><button class="outline" data-goto="timeline">${b("America & hip-hop: a timeline", "미국 사회와 힙합 연표")}</button></div>`,
    notes: `<p>Hip-hop brings together central themes in American society: racial diversity and inequality, freedom of expression, individual ambition, entrepreneurship, religious identity, and technological change. Its history is a record of America, but it is also a force that changes how people speak, organize, create, and do business.</p><p>The evidence takes different forms. A party shows cultural formation; Nielsen measures an industry; the Pulitzer Prize shows institutional recognition; legal cases and legislation show institutional change. The mental-health study measures lyrical expression, not effects on listeners. Keeping those distinctions clear lets us explain hip-hop’s influence without exaggerating it.</p><p>I want to end with this question: when a culture becomes mainstream, whose voices grow louder, and whose remain unheard?</p>`,
  },
  timeline: {
    title: "America and Hip-Hop: Parallel Histories",
    body: `${eyebrow("APPENDIX · PARALLEL TIMELINE", "보충 · 병렬 연표")}${heading("The same decades.<br><em>Intersecting changes.</em>", "같은 시대, 서로의 변화.")}<div class="parallel-timeline"><div class="timeline-labels"><span>${b("Period", "시대")}</span><span>${b("American society & institutions", "미국 사회·제도")}</span><span>${b("Music & culture", "음악·문화")}</span></div>${[
      [
        "1970s",
        "Deindustrialization · segregation · NYC fiscal crisis",
        "탈산업화 · 주거 분리 · 뉴욕 재정 위기",
        "The 1973 party · breaks · Rapper’s Delight (1979)",
        "1973년 파티 · 브레이크 · 1979년 Rapper’s Delight",
      ],
      [
        "1980s",
        "Reagan era · tough policing · racial conflict",
        "레이건 시대 · 강경한 치안 정책 · 인종적 갈등",
        "The Message · political hip-hop · early gangsta rap",
        "The Message · 정치적 힙합 · 초기 갱스터 랩",
      ],
      [
        "1990s",
        "1992 LA unrest · MTV · consumer culture",
        "1992년 LA 소요 · MTV와 소비문화",
        "Boom bap · G-funk · women’s voices",
        "붐뱁 · 지펑크 · 여성 음악가의 자기표현",
      ],
      [
        "2000s",
        "Brand economy · voter mobilization",
        "브랜드 경제 · 투표 독려와 정치적 참여",
        "The South · crunk · early trap · pop rap",
        "남부의 부상 · 크렁크 · 초기 트랩 · 팝 랩",
      ],
      [
        "2010s",
        "Streaming · Black Lives Matter · online communities",
        "스트리밍 · 흑인 생명도 소중하다 운동 · 온라인 공동체",
        "Trap · SoundCloud · emo rap · 2018 Pulitzer",
        "트랩 · 사운드클라우드 · 이모 랩 · 2018년 퓰리처상",
      ],
      [
        "2020s",
        "Platform dependence · creative-evidence laws · exchange",
        "플랫폼 의존 · 창작물 증거 법제 · 국제 교류",
        "Rage · sample drill · Paris 2024 breaking",
        "레이지 · 샘플 드릴 · 파리 2024 브레이킹",
      ],
    ]
      .map(
        ([year, a, ak, z, zk]) =>
          `<div><b>${year}</b><p>${b(a, ak)}</p><p>${b(z, zk)}</p></div>`,
      )
      .join(
        "",
      )}</div><p class="micro">${b("Parallel developments do not, by themselves, establish direct causation.", "나란히 놓인 사건 사이에 직접적인 인과관계를 주장하는 것은 아니다.")}</p>`,
    notes: `<p>This timeline places social and musical changes alongside one another. The periods overlap, and genres develop at different speeds in different places. Sharing a row does not establish a single cause-and-effect relationship. The chart helps us connect the themes of the presentation while preserving those distinctions.</p>`,
  },
};
