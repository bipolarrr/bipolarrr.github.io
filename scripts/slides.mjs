import { readFileSync } from "node:fs";
import { b, track, esc } from "./bilingual.mjs";
const eyebrow = (en, ko) => `<p class="eyebrow">${b(en, ko)}</p>`;
const heading = (en, ko) => `<h2>${b(en, ko)}</h2>`;
const credits = JSON.parse(readFileSync(new URL('../assets/images/credits.json', import.meta.url), 'utf8'));
const art = (file, en, ko) => {
  const c = credits.find(c => c.file === `assets/images/${file}`);
  if (!c) throw new Error(`Uncredited exhibition image: ${file}`);
  return `<figure class="ex-photo"><img src="${c.file}" alt="${esc(c.title)}" loading="lazy"><figcaption>${b(en, ko)}</figcaption></figure>`;
};
const recordings = {
 chiefKeefFaneto:["Faneto","파네토","Chief Keef","2014","Drawn-out syllables","길게 늘인 음절"],
 blasePopIt:["Pop It","팝 잇","BLASÉ feat. Koonta","2022","A bilingual hook","한국어·영어 후렴"],
 message:['The Message','메시지','Grandmaster Flash & The Furious Five','1982','Listen to the urban narrative','도시 생활의 서사'],
 gfunk:['Nuthin’ but a ‘G’ Thang','갱스터의 방식','Dr. Dre feat. Snoop Doggy Dogg','1992 / 1993','Bass, high synth, laid-back flow','베이스·고음 신시사이저·느긋한 플로'],
 tribe:['Can I Kick It?','나도 함께해도 될까?','A Tribe Called Quest','1990','A sampled groove and response','샘플 그루브와 관객의 응답'],
 outkast:['Ms. Jackson','잭슨 부인','OutKast','2000','Melody and Southern storytelling','멜로디와 남부의 서사'],
 migos:['Bad and Boujee','거칠고 호화로운','Migos feat. Lil Uzi Vert','2016','Half-time pulse, fast hi-hats','하프타임과 빠른 하이햇'],
 alright:['Alright','괜찮아','Kendrick Lamar','2015','A refrain shared at protests','시위에서 공유된 후렴'],
 peep:['Star Shopping','별을 바라보며','Lil Peep','2015','Guitar loop and a vulnerable voice','기타 반복과 취약함의 표현'],
 lucid:['Lucid Dreams','자각몽','Juice WRLD','2017 / 2018','Sung rap and a guitar loop','노래하는 랩과 기타 반복'],
 myAdidas:['My Adidas','마이 아디다스','Run-DMC','1986','Sneakers in the chorus','후렴에 등장하는 운동화'],
 war:['War','워','Drake','2019','A London beat','런던 프로듀서의 비트'],
 vinxenSong:['Yoo Jae Suk','유재석','VINXEN','2018','A question for the host','진행자에게 건네는 질문'],
};
const listen = (id) => track(id, ...recordings[id]);

export const chapters = [
  ["Opening", "도입"],
  ["Bronx parties", "브롱크스 파티"],
  ["Street stories", "동네의 이야기"],
  ["The market", "시장과 청중"],
  ["Local sounds", "지역의 소리"],
  ["Vulnerability", "감정과 고백"],
  ["Public voice", "발언과 해석"],
  ["Across borders", "국경을 넘어"],
  ["Participation", "청중의 참여"],
];

const listeningSurvey = `<figure class="listening-survey">
  <figcaption>${b("Daily hip-hop/R&B listening", "힙합·R&B를 매일 듣는 비율")}</figcaption>
  <div><span>${b("Ages 18–29", "18~29세")}</span><strong>20%</strong><meter min="0" max="100" value="20">20%</meter></div>
  <div><span>${b("Ages 65+", "65세 이상")}</span><strong>3%</strong><meter min="0" max="100" value="3">3%</meter></div>
</figure>`;

const stop = (chapterNumber, id, title, titleKo, en, ko, media, tracks, notes) => {
  const [chapter, chapterKo] = chapters[chapterNumber];
  const cue = `<div class="annotation"><p>${b(en, ko)}</p></div>`;
  const layout = Array.isArray(media)
    ? `<div class="compare-recordings">${tracks.map((key, i) =>
        `<div class="recording-example"><div class="focus-media">${media[i]}</div>${listen(key)}</div>`
      ).join("")}</div><div class="comparison-cue">${b(en, ko)}</div>`
    : `<div class="focus-layout"><div class="focus-media">${media}</div>
         <div class="focus-copy">${cue}${tracks.map(listen).join("")}</div></div>`;
  const body = `<div class="exhibition focus-exhibition">
    <header class="ex-heading">${eyebrow(`0${chapterNumber} · ${chapter}`, `제${chapterNumber}장 · ${chapterKo}`)}${heading(esc(title), titleKo)}</header>
    ${layout}</div>`;
  return { id, title, titleKo, chapterNumber, chapter, era: chapter, core: true, theme: "paper", body, notes };
};

export const presentation = [
  {
    title: "HIP-HOP: A Culture Without Boundaries",
    body: `<div class="cover-copy">${eyebrow("AMERICAN CULTURE & SOCIETY", "미국문화와사회")}
      <h1><en-text>HIP-HOP</en-text><ko-text lang="ko">힙합</ko-text><span>${b("A CULTURE<br>WITHOUT BOUNDARIES", "경계를 넘는 문화")}</span></h1>
      <div class="cover-bottom"><p class="cover-korean">${b("How America shaped hip-hop, and how hip-hop reshaped the world.", "미국은 힙합을 어떻게 빚었고, 힙합은 세계를 어떻게 바꾸었을까?")}</p></div></div>
      <figure class="cover-image"><img src="assets/images/bronx-street-1973.webp" alt="Children beside a graffiti-covered wall in the Bronx, April 1973" fetchpriority="high"><span class="image-date">${b("THE BRONX", "브롱크스")}<b>1973</b></span><figcaption>${b("Dan McCoy · Bronx, April 1973 · NARA 549865", "브롱크스 거리의 아이들 · 1973년 4월")}</figcaption></figure>`,
    notes: "<p>Picture a DJ holding on to the few seconds of a record that keep people dancing. Now picture a Korean rapper repeating a phrase until a room can shout it back. What can travel between those rooms, and what belongs to each place? Keep those two questions in mind as we listen.</p>",
    id: "intro", titleKo: "힙합, 경계를 넘는 문화", chapterNumber: 0,
    chapter: chapters[0][0], era: "THE BRONX → THE WORLD", core: true, theme: "cover",
  },
  stop(1, "neighborhood-party",
    "Bronx teenagers made their own dance floor", "브롱크스 청소년들은 동네에 직접 무대를 만들었다",
    "In 1973, Cindy Campbell booked the recreation room. Her brother Herc brought the records.",
    "1973년 신디 캠벨이 건물의 공동 공간을 빌리고, 오빠 허크가 음반을 가져왔다.",
    art("sedgwick-avenue-2009.webp", "1520 Sedgwick Avenue · 2009", "파티가 열린 세지윅 애비뉴 1520번지 · 2009년"), [],
    "<p>In the 1970s the Bronx lost jobs and housing. Black and Latino young people wanted somewhere to meet and dance. Cindy wanted to earn money for back-to-school clothes. A room, admission money and a DJ made sense on their own terms. A community room meant the teenagers could decide who played without booking a nightclub or persuading a record label. Many parties helped the scene grow. The pleasure of getting people together matters as much to this story as the resources the neighborhood lacked. What could the dancers do with a record they already knew?</p>"),
  stop(1, "making-the-break",
    "Dancers gave DJs a reason to loop the break", "댄서들이 춤추는 동안 DJ는 브레이크를 늘렸다",
    "When the drums played alone, dancers stepped forward. Herc kept that moment going with two turntables.",
    "드럼만 남는 구간에 댄서들이 나섰다. 허크는 턴테이블 두 대로 그 순간을 이어 갔다.",
    art("kool-herc-james-brown-record-1999.webp", "Kool Herc with a James Brown record · 1999", "제임스 브라운의 음반을 든 쿨 허크 · 1999년"), [],
    "<p>Imagine the drummer briefly taking over a funk record. A dancer steps forward. Other young people claimed public space through graffiti and took the microphone as MCs. By extending that moment, the DJ gives the dancer time to try something and the next dancer time to answer. These practices had distinct histories. What brought them together was an audience that could take a turn making the culture. What else could someone do with the microphone?</p>"),
  stop(2, "street-narrator",
    "“The Message” put Bronx life on a dance beat", "〈The Message〉는 춤추는 비트에 동네의 현실을 담았다",
    "The beat barely changes. Listen to the strain in the narrator’s voice as he describes his street.",
    "비트는 한결같다. 거리를 묘사하는 화자의 목소리는 얼마나 팽팽하게 들리는가?",
    art("south-bronx-tenement-1973.webp", "A South Bronx tenement · 1973", "사우스 브롱크스의 공동주택 · 1973년"), ["message"],
    "<p>First imagine hearing only the beat at a party. Play the excerpt, then ask which detail changes the listener’s position from dancer to witness. Housing neglect and fear become somebody’s ordinary day. On the West Coast, N.W.A later put Black residents’ encounters with racist policing at the center of a song. Its confrontational delivery drew an objection from the FBI, making the struggle over who could describe police conduct especially visible. Jokes, boasts and dance records kept flourishing alongside both. Once these voices could travel on records, who else would hear them?</p>"),
  stop(3, "selling-the-west",
    "Dre and Snoop sold a West Coast sound nationwide", "드레와 스눕은 서부의 소리를 미국 전역에 팔았다",
    "Over a rolling funk bass, the two rappers sound unhurried. Record buyers far from Los Angeles could recognize that style.",
    "펑크 베이스 위로 두 래퍼가 느긋하게 말을 주고받는다. LA에서 먼 곳의 팬들도 알아듣는 서부의 소리였다.",
    art("dre-snoop.webp", "Dr. Dre and Snoop Dogg · Coachella, 2012", "코첼라 무대의 닥터 드레와 스눕 독 · 2012년"), ["gfunk"],
    "<p>Play the excerpt. How much effort do the two voices seem to spend sounding cool? That ease is a performance. A record could let a teenager elsewhere enjoy the persona without sharing the artists’ relationship to the city or the police. A place gained a national voice, while record buyers and labels gained a say in which version of the place sold.</p>"),
  stop(3, "listeners",
    "More young adults listened to hip-hop/R&B every day", "힙합·R&B를 매일 듣는 비율은 18~29세가 65세 이상보다 높았다",
    "A 2023 U.S. poll asked how often adults listened to hip-hop or R&B.",
    "2023년 미국 조사에서 성인들에게 힙합·R&B를 얼마나 자주 듣는지 물었다.",
    listeningSurvey, [],
    "<p>The early audience could answer the MC in the same room. A teenager buying a record in another state, or streaming it alone today, joins on different terms. In this poll the daily figure was 44% among Black respondents, 17% among Hispanic respondents and 9% among white respondents. All three income brackets included daily listeners. Those are percentages within groups, and the poll combines hip-hop and R&B. They tell us who reported listening in 2023, not the racial makeup of a concert crowd.</p>"),
  stop(3, "wearing-the-music",
    "Run-DMC turned fans’ sneakers into a brand deal", "런디엠시는 팬들의 운동화를 광고 계약으로 연결했다",
    "On “My Adidas,” the shoes fans wore became something they could sing about together.",
    "〈My Adidas〉에서는 팬들이 신고 온 운동화가 함께 따라 부르는 노래의 주인공이 된다.",
    art("adidas-superstar-2008.webp", "Adidas Superstar · photographed in 2008", "아디다스 슈퍼스타 · 2008년 촬영"), ["myAdidas"],
    "<p>Ask what changes when a fan’s shoes appear on a billboard. The fan has helped create a style and can now be sold the same style. Later, Rocawear gave artists a stake in selling the clothes themselves. Wealth and self-made success could signal control over a business while making ownership look like something anyone could buy at the checkout. An accent, a catchphrase or a slang term can travel with that image, too.</p>"),
  stop(4, "call-and-answer",
    "A Tribe Called Quest gave the crowd a line to sing", "트라이브는 후렴 한 줄을 청중에게 맡겼다",
    "Hear the bass loop. When the rapper asks his question, try answering in the gap.",
    "반복되는 베이스를 따라가 보자. 래퍼가 질문한 뒤 비워 둔 박자에 대답을 넣어 보자.",
    art("phife-dawg-cologne-1999.webp", "Phife Dawg of A Tribe Called Quest · Cologne, 1999", "어 트라이브 콜드 퀘스트의 파이프 도그 · 쾰른, 1999년"), ["tribe"],
    "<p>Let the class answer on the next repeat. The group’s jazz rap grew from a wide record collection. The distinctive bass here comes from Lou Reed’s “Walk on the Wild Side.” Sampling lets the same recorded phrase do different social work. Now keep that question-and-answer pattern in your ear as we move to Atlanta.</p>"),
  stop(4, "atlanta-voices",
    "Atlanta gave us both sung hooks and clipped trap flows", "애틀랜타에서는 노래하는 후렴도, 끊어 치는 트랩도 나왔다",
    "OutKast sings an apology. Migos trades clipped phrases and ad-libs.",
    "아웃캐스트는 사과를 노래하고, 미고스는 짧은 말과 애드리브를 주고받는다.",
    [art("outkast-2001.webp", "OutKast · 2001", "아웃캐스트 · 2001년"),
     art("migos.webp", "Migos · 2017", "미고스 · 2017년")], ["outkast", "migos"],
    "<p>Play a little of each excerpt using the track selector. In “Ms. Jackson” the recurring melody holds together two sides of a family dispute. In the trap recording “Bad and Boujee,” the spaces around short phrases give the ad-libs a place to answer. Both come from the Atlanta area. Local networks gave artists a place to be heard, while individual taste and collaborators shaped what they made there. What if the first audience were people online?</p>"),
  stop(5, "bedroom-audience",
    "Online fans carried Lil Peep’s bedroom recording", "팬들은 릴 핍이 침실에서 녹음한 곡을 온라인으로 퍼뜨렸다",
    "A quiet guitar loops under a voice that sounds close enough to be speaking to one person.",
    "기타가 조용히 맴돈다. 릴 핍의 목소리는 바로 옆 한 사람에게 말을 거는 듯하다.",
    art("lil-peep-los-angeles-2017.webp", "Lil Peep · Los Angeles, 2017", "릴 핍 · 로스앤젤레스, 2017년"), ["peep"],
    "<p>Play Peep after the Migos excerpt. Notice how close the voice feels to the microphone. Direct uploads made it possible to find a first audience before a label signed you. Listeners sharing a track helped make a scene out of scattered bedrooms. An upload still had to be found, and platforms shaped whose songs surfaced. How did that intimacy change what a rapper could say?</p>"),
  stop(5, "hurt-in-public",
    "Juice WRLD made heartbreak a singalong", "주스 월드는 이별의 아픔을 함께 부르는 후렴으로 만들었다",
    "The melody keeps coming back, as if the singer is still stuck on the breakup.",
    "같은 멜로디가 되돌아온다. 이별의 기억에서 벗어나지 못하는 화자처럼 들린다.",
    art("juice-wrld-vmas-2018.webp", "Juice WRLD · New York, 2018", "주스 월드 · 뉴욕, 2018년"), ["lucid"],
    "<p>Kanye West had already sung about loss on his 2008 album 808s & Heartbreak. Listen to how the tune keeps returning even as the speaker struggles to move on. Emo rap made this kind of sung confession a recognizable style. Male vulnerability already had a history in rap. New recording styles and online communities made it particularly audible to a generation negotiating what strength should sound like. Recognition can be a comfort. It also raises a harder question when audiences or promoters treat a performer’s distress or drug use as part of the attraction.</p>"),
  stop(6, "refrain-in-the-street",
    "Cleveland protesters turned “Alright” into a chant", "클리블랜드 시위대는 〈Alright〉의 후렴을 구호로 바꿨다",
    "In 2015, people facing police chanted the refrain together. Listen for the phrase a crowd could carry.",
    "2015년, 경찰과 마주한 시민들이 함께 외쳤다. 여러 사람이 한목소리로 부를 수 있는 구절을 들어 보자.",
    art("kendrick-2015.webp", "Kendrick Lamar · Hollywood Palladium, 2015", "켄드릭 라마 · 할리우드 팰러디움 공연, 2015년"), ["alright"],
    "<p>Play the refrain and ask the room to imagine singing it beside someone afraid of police violence. Its meaning shifts with the people, place and risk involved. The Cleveland footage is linked in this scene’s sources. The same freedom to speak can also be used to demean someone. Queen Latifah used rap to challenge misogynistic language and harassment, contesting from inside the culture who gets addressed with respect.</p>"),
  stop(6, "who-gets-believed",
    "California courts must weigh bias when lyrics are evidence", "캘리포니아 법원은 가사를 증거로 쓸 때 편견의 위험을 따진다",
    "A rapper can speak in character. A 2022 law asks what a lyric actually proves about a particular crime.",
    "래퍼는 인물을 연기할 수 있다. 2022년 제정된 법에 따라 판사는 가사가 해당 사건에서 무엇을 입증하는지 따진다.",
    art("state-capitol.webp", "California State Capitol · Sacramento, 2014", "캘리포니아 주의회 의사당 · 새크라멘토, 2014년"), [],
    "<p>Think back to Dre and Snoop sounding cool. We recognized a crafted performance. What happens when a court treats a first-person character as the author? The California rule covers creative work generally and sets conditions for weighing evidence. In another setting, listeners may also hear a cry for help as a glamorous image of self-destruction. The stakes differ, but in both cases someone besides the artist helps decide what the words mean.</p>"),
  stop(7, "drill-travels",
    "London sent drill beats back across the Atlantic", "런던에서 바꾼 드릴 비트가 대서양을 다시 건넜다",
    "Chicago drill took root in London. London producer AXL Beats then worked with Brooklyn rappers and produced Drake’s “War.”",
    "시카고 드릴은 런던에서 새 소리를 얻었다. 런던의 AXL Beats는 브루클린 래퍼들과 작업하고 드레이크의 〈War〉도 만들었다.",
    art("drake.webp", "Drake · Toronto International Film Festival, 2017", "드레이크 · 토론토 국제영화제, 2017년"), ["war"],
    "<p>Online releases let a rapper and a producer hear each other across an ocean. In “War,” listen to how Drake spaces his lines around the beat. AXL describes the transatlantic route in his interview. It helps explain why simply tracing a line from America to every other country misses part of the story. In the Korean example, listen for what the rhythm makes possible in a different language. A similarity we can hear and a collaboration someone documents are different kinds of evidence.</p>"),
  stop(7, "korean-drill",
    "Drill takes a different rhythm in Korean", "한국어를 얹자 드릴의 말맛이 달라졌다",
    "Keef draws out his syllables. BLASÉ alternates short Korean and English phrases.",
    "치프 키프는 음절을 길게 늘이고, 블라세는 짧은 한국어와 영어를 번갈아 얹는다.",
    [art("chief-keef.webp", "Chief Keef · 2019", "치프 키프 · 2019년"),
     art("blase.webp", "BLASÉ · 2020", "블라세 · 2020년")], ["chiefKeefFaneto", "blasePopIt"],
    "<p>Play the two excerpts in order. Keef’s lines trail into ad-libs, while BLASÉ’s clipped repetitions use the space around the beat differently. BLASÉ described choosing drill and other UK sounds that suited his own expression. Compare his phrasing with Keef’s on its own terms. We can hear a family resemblance without claiming these two artists collaborated or one copied this track. The recordings contain explicit language. Next, listen to what changes when a Korean rapper addresses someone almost everyone here recognizes.</p>"),
  stop(7, "behind-the-camera",
    "VINXEN used rap to ask how Yoo Jae Suk feels", "빈첸은 랩으로 유재석의 안부를 물었다",
    "What happens when the camera switches off? A teenage rapper asks the question of a host he grew up watching.",
    "카메라가 꺼지면 어떤 기분일까? 십 대 래퍼는 어릴 때부터 보던 국민 MC에게 말을 건넨다.",
    art("vinxen.webp", "VINXEN · C-Festival, Seoul, 2019", "빈첸 · 서울 C-Festival, 2019년"), ["vinxenSong"],
    "<p>Remember the melody of “Lucid Dreams.” Now imagine addressing someone most of this classroom grew up watching. VINXEN said that appearing on television himself made him think about the weight of the host’s role. One song turns a breakup into a shared refrain, the other turns a familiar public face into a question about private feelings. This comparison rests on the artists’ different choices of address, without assuming they heard each other’s songs.</p>"),
  stop(8, "conclusion",
    "Hip-hop changes when listeners make it their own", "힙합은 듣던 사람이 직접 참여하면서 바뀐다",
    "Dancers shaped the break, protesters reshaped a chorus, and Korean rappers gave drill a new accent.",
    "브롱크스 댄서들은 브레이크를 늘리게 했고, 클리블랜드 시민들은 후렴을 구호로, 한국 래퍼는 드릴을 자기 말로 바꿨다.",
    art("breaking-london-1987.webp", "Dancers and onlookers · Covent Garden, London, 1987", "댄서와 관객 · 런던 코번트가든, 1987년"), [],
    "<p>Return to the opening question. American inequality shaped where people could gather, but it took choices, pleasure and skill to turn that room into a scene. Records, markets and the internet changed who could enter the conversation and who could profit from it. The common thread across the excerpts is permission that artists claimed for themselves: take something familiar, give it a local accent, and let someone else respond. Which excerpt made you want to answer?</p>"),
];
