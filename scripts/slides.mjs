import { readFileSync } from "node:fs";
import { b, track, esc } from "./bilingual.mjs";
const eyebrow = (en, ko) => `<p class="eyebrow">${b(en, ko)}</p>`;
const heading = (en, ko) => `<h2>${b(en, ko)}</h2>`;
const credits = JSON.parse(readFileSync(new URL('../assets/images/credits.json', import.meta.url), 'utf8'));
const art = (file, en, ko, cls = '') => {
  const c = credits.find(c => c.file === `assets/images/${file}`);
  if (!c) throw new Error(`Uncredited exhibition image: ${file}`);
  return `<figure class="ex-photo ${cls}"><img src="${c.file}" alt="${esc(c.title)}" loading="lazy"><figcaption>${b(en, ko)}</figcaption></figure>`;
};
const original = (url, en = 'View original record', ko = '원자료 열람') => `<a class="record-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${b(en,ko)}</a>`;
const archive = (items) => `<template class="exhibit-template"><div class="exhibit-grid">${items.join("")}</div></template>`;
const object = (file, en, ko, text, textKo) => {
  const c=credits.find(c=>c.file===`assets/images/${file}`);
  if(!c) throw Error(`Missing archive credit: ${file}`);
  return `<article class="exhibit-object">${art(file,en,ko)}<p>${b(text,textKo)}</p><p class="object-credit">${esc(c.author)} · ${esc(c.date)} · ${esc(c.license)}</p>${original(c.source)}</article>`;
};
const record = (artist, title, year, en, ko, url) => `<article class="record-entry exhibit-object"><span class="record-year">${year}</span><h3>${esc(title)}</h3><p class="record-artist">${esc(artist)}</p><p>${b(en,ko)}</p>${original(url,'Official music / artwork','공식 음원·음반 자료')}</article>`;
const document = (date,title,en,ko,url) => `<article class="document-entry exhibit-object"><span class="document-date">${date}</span><h3>${title}</h3><p>${b(en,ko)}</p>${original(url)}</article>`;
const listen = (id) => {
 const rows = {
 chiefKeefFaneto:["Faneto","파네토","Chief Keef","2014","Drawn-out syllables","길게 늘인 음절"],
 blasePopIt:["Pop It","팝 잇","BLASÉ feat. Koonta","2022","A bilingual hook","한국어·영어 후렴"],
 delight:['Rapper’s Delight','래퍼의 기쁨','The Sugarhill Gang','1979','Replay + party rhymes','베이스 재연주와 파티 랩'],
 message:['The Message','메시지','Grandmaster Flash & The Furious Five','1982','Listen to the urban narrative','도시 생활의 서사'],
 gfunk:['Nuthin’ but a ‘G’ Thang','갱스터의 방식','Dr. Dre feat. Snoop Doggy Dogg','1992 / 1993','Bass, high synth, laid-back flow','베이스·고음 신시사이저·느긋한 플로'],
 tribe:['Can I Kick It?','나도 함께해도 될까?','A Tribe Called Quest','1990','A sampled groove and response','샘플 그루브와 관객의 응답'],
 outkast:['Ms. Jackson','잭슨 부인','OutKast','2000','Melody and Southern storytelling','멜로디와 남부의 서사'],
 migos:['Bad and Boujee','거칠고 호화로운','Migos feat. Lil Uzi Vert','2016','Half-time pulse, fast hi-hats','하프타임과 빠른 하이햇'],
 alright:['Alright','괜찮아','Kendrick Lamar','2015','A refrain shared at protests','시위에서 공유된 후렴'],
 peep:['Star Shopping','별을 바라보며','Lil Peep','2015','Guitar loop and a vulnerable voice','기타 반복과 취약함의 표현'],
 lucid:['Lucid Dreams','자각몽','Juice WRLD','2017 / 2018','Sung rap and a guitar loop','노래하는 랩과 기타 반복'],
 jesus:['Jesus Walks','예수는 함께 걷는다','Kanye West','2004','Choir, marching pulse, faith','합창·행진 리듬·신앙']
 };return track(id,...rows[id]);
};

const topic = (id, title, titleKo, en, ko, options = {}) => {
  const { media = "", track: trackId, tracks = [], zoomTo, notes } = options;
  const label = zoomTo
    ? `<h3>${b(esc(title), titleKo)}</h3>`
    : "";
  const layout = `<div class="focus-layout${media ? "" : " focus-text-only"}">
${media ? `    <div class="focus-media">${media}</div>` : ""}
    <div class="focus-copy"><div class="annotation"${zoomTo ? ` data-zoom-to="${zoomTo}"` : ""}>${label}<p>${b(en, ko)}</p></div>${trackId ? listen(trackId) : ""}${tracks.length ? `<div class="paired-tracks">${tracks.map(listen).join("")}</div>` : ""}</div>
  </div>`;
  return { id, title, titleKo, layout, ...(notes ? { notes } : {}) };
};

const visual = (id, title, titleKo, body) => ({
  id, title, titleKo, layout: `<div class="focus-visual">${body}</div>`,
});

const southernCities = [
  { id: "south-new-york", title: "New York", titleKo: "뉴욕", x: 870, y: 216,
    en: "Early experiments in breaks, samples, and rhyme. A major center for boom bap and jazz rap.",
    ko: "브레이크, 샘플과 라임의 초기 실험. 붐뱁과 재즈 랩의 중요한 중심." },
  { id: "south-los-angeles", title: "Los Angeles", titleKo: "로스앤젤레스", x: 87, y: 363,
    en: "Gangsta rap and G-funk. Funk bass and synthesizer grooves.",
    ko: "갱스터 랩과 지펑크. 펑크 베이스와 신시사이저의 그루브." },
  { id: "south-houston", title: "Houston", titleKo: "휴스턴", x: 510, y: 509,
    en: "DJ Screw’s chopped and screwed style. Slowed playback and repeated passages.",
    ko: "DJ Screw의 촙드 앤 스크루드. 재생 속도를 낮추고 구간을 반복하는 제작." },
  { id: "south-memphis", title: "Memphis", titleKo: "멤피스", x: 607, y: 383,
    en: "Dark electronic textures and repeating patterns. Three 6 Mafia and connections to later trap.",
    ko: "Three 6 Mafia 등 지역의 어두운 전자음과 반복적 패턴. 이후의 트랩과도 연결." },
  { id: "south-new-orleans", title: "New Orleans", titleKo: "뉴올리언스", x: 614, y: 501,
    en: "Bounce rhythms and audience response. Local labels: No Limit and Cash Money.",
    ko: "바운스의 빠른 리듬과 관객의 응답. No Limit·Cash Money의 지역 레이블." },
  { id: "south-atlanta-context", title: "Atlanta", titleKo: "애틀랜타", x: 715, y: 405,
    en: "OutKast’s genre blending · Lil Jon’s Crunk<br>Early Trap: T.I., Jeezy, Gucci Mane",
    ko: "OutKast의 장르 혼합 · Lil Jon의 크렁크 · T.I., Jeezy, Gucci Mane의 초기 트랩." }
];

function southernMapPage(city) {
  const scale = city ? 2.8 : 1;
  const camera = city
    ? `translate(${500 - city.x * scale}px, ${310 - city.y * scale}px) scale(${scale})`
    : "translate(0px, 0px) scale(1)";
  const markers = southernCities.map((place, index) =>
    `<g transform="translate(${place.x} ${place.y})" class="atlas-pin${place === city ? " selected" : ""}">
      <circle r="15"/><text y="1">${index + 1}</text></g>`).join("");
  const map = `<svg class="atlas-map" viewBox="0 0 1000 620" role="img" aria-label="${city ? city.title : "Six hip-hop cities in the contiguous United States"}">
    <g class="atlas-camera" style="transform:${camera}">
      <image href="assets/us-states.svg" width="975" height="610"/>${markers}
    </g></svg>`;
  const detail = city
    ? `<div class="focus-copy"><div class="annotation"><p>${b(city.en, city.ko)}</p></div></div>`
    : `<div><ol class="atlas-key">${southernCities.map((place) =>
      `<li class="city-label" data-city="${place.id}">${b(place.title, place.titleKo)}</li>`).join("")}</ol><p class="atlas-instruction">${b("Click to explore each city’s sound.", "화면을 클릭할 때마다 다음 도시의 음악을 살펴봅니다.")}</p></div>`;
  return visual(city?.id ?? "south", city?.title ?? "The Southern Hip-Hop Map", city?.titleKo ?? "미국 남부 힙합 지도",
    `<div class="atlas-layout">${map}${detail}</div>`);
}

const decade = (id, title, titleKo, society, societyKo, music, musicKo) =>
  visual(id, title, titleKo, `<div class="focus-copy">
    <div class="annotation"><h3>${b("American society &amp; institutions", "미국 사회·제도")}</h3><p>${b(society, societyKo)}</p></div>
    <div class="annotation"><h3>${b("Music &amp; culture", "음악·문화")}</h3><p>${b(music, musicKo)}</p></div>
    <p class="chart-note">${b("Parallel developments alone cannot establish causation.", "같은 시대에 나타난 변화만으로 인과관계를 판단할 수는 없다.")}</p>
  </div>`);

const loop = (blocks) => `<figure class="early-loop">
  <div class="early-loop-blocks" aria-hidden="true">${blocks.map((block) => `<span>${block}</span>`).join("")}</div>
  <figcaption>${b("Conceptual diagram · each block is a repeated phrase", "반복 방식 개념도 · 각 칸은 반복되는 구절")}</figcaption>
</figure>`;

const focusPages = (kicker, kickerKo, pages, archiveTemplate = "") =>
  pages.map(({ layout, ...page }) => ({
    ...page,
    body: `<div class="exhibition focus-exhibition"><header class="ex-heading">${eyebrow(kicker, kickerKo)}${heading(esc(page.title), page.titleKo)}</header>${layout}${archiveTemplate}</div>`,
  }));

export const slideContent = {
  intro: {
    title: "HIP-HOP: A Culture Without Boundaries",
    body: `<div class="cover-copy">${eyebrow("AMERICAN CULTURE & SOCIETY", "미국문화와사회")}
      <h1><en-text>HIP-HOP</en-text><ko-text lang="ko">힙합</ko-text><span>${b("A CULTURE<br>WITHOUT BOUNDARIES", "경계를 넘는 문화")}</span></h1>
      <div class="cover-bottom"><p class="cover-korean">${b("How America shaped hip-hop, and how hip-hop reshaped the world.", "미국은 힙합을 어떻게 빚었고, 힙합은 세계를 어떻게 바꾸었을까?")}</p><p class="cover-question">${b("How could one neighborhood’s party sound become so many people’s own?", "한 동네의 파티 음악이 어떻게 서로 다른 사람들의 이야기가 되었을까?")}</p></div></div>
      <figure class="cover-image"><img src="assets/images/bronx-street-1973.webp" alt="Children beside a graffiti-covered wall in the Bronx, April 1973" fetchpriority="high"><span class="image-date">${b("THE BRONX", "브롱크스")}<b>1973</b></span><figcaption>${b("Dan McCoy · Bronx, April 1973 · NARA 549865<br>Neighborhood life, not a photograph of a hip-hop party.", "당시 지역의 생활 사진이며 힙합 파티 촬영 자료는 아니다.")}</figcaption></figure>`,
    notes: "<p>Picture a DJ holding on to the few seconds of a record that keep people dancing. Now picture a Korean rapper repeating a phrase until a room can shout it back. What can travel between those rooms, and what belongs to each place? Keep those two questions in mind as we listen.</p>",
  },
  bronx: {
    title: "Urban Crisis, Community Creation",
    pages: focusPages("APPENDIX · THE BRONX, 1970s", "부록 · 1970년대 브롱크스", [
      topic("bronx", "The Sedgwick Avenue Party", "세지윅 애비뉴의 파티",
        "On August 11, 1973, Cindy Campbell organized a back-to-school party at 1520 Sedgwick Avenue. Her brother, DJ Kool Herc, played the records.",
        "1973년 8월 11일, 신디 캠벨은 세지윅 애비뉴 1520번지에서 개학 파티를 열었다. 신디와 남매인 DJ 쿨 허크가 음악을 틀었다.",
        { media: art("bronx-aerial-1973.webp", "Lower Bronx from above · May 1973 · New York City", "로어 브롱크스 항공 사진 · 1973년 5월 · 뉴욕") }),
      topic("bronx-breaks", "A Sound Built at Parties", "파티에서 만들어진 소리",
        "DJs extended percussion breaks from funk and soul records. Dancers moved to the breaks while MCs drew responses from the crowd.",
        "DJ는 펑크와 소울 음반의 타악기 구간을 길게 이었다. 댄서는 브레이크에 맞춰 춤을 추고 MC는 관객의 호응을 이끌었다.",
        { media: art("kool-herc-james-brown-record-1999.webp", "DJ Kool Herc with a James Brown single · 1999", "제임스 브라운 싱글을 든 DJ 쿨 허크 · 1999년"),
          notes: "<p>Jamaican sound-system practice was part of Herc’s background. Black American funk and soul records supplied breaks. Black American, Caribbean, Puerto Rican and other Latino youth took part in early hip-hop, and these identities often overlapped.</p>" }),
      topic("bronx-party-record", "Party Rhymes on Record", "음반에 담긴 파티 랩",
        "In 1979, The Sugarhill Gang’s “Rapper’s Delight” brought party rhymes to record buyers far beyond the Bronx.",
        "1979년 슈거힐 갱의 〈Rapper’s Delight〉는 파티 랩을 음반에 담아 브롱크스 밖의 청중에게 전하였다.",
        { track: "delight", notes: "<p>Listen for the recurring bass line under the changing voices. Session bassist Chip Shearin played that line anew from Chic’s “Good Times.”</p>" }),
    ], archive([
        document("Aug. 11, 1973", "Campbell family collection", "The family collection places the back-to-school party in the recreation room at 1520 Sedgwick Avenue in the Bronx.", "캠벨 가족 소장품으로 브롱크스 세지윅 애비뉴 1520번지의 공동 공간에서 열린 개학 파티를 확인한다.", "https://press.christies.com/christies-presents-dj-kool-herc-amp-the-birth-of-hip-hop/"),
        object("sedgwick-community-room-2023.webp", "50th anniversary · Aug. 11, 2023 · 1520 Sedgwick Avenue, West Bronx, New York City", "50주년 행사 · 2023년 8월 11일 · 뉴욕 웨스트 브롱크스 세지윅 애비뉴 1520번지", "A later gathering marks the party’s place in public memory.", "후대의 기념 행사는 초기 파티가 어떻게 기억되는지 보여 준다."),
        object("sedgwick-avenue-2009.webp", "1520 Sedgwick Avenue · July 21, 2009 · West Bronx, New York City", "세지윅 애비뉴 1520번지 · 2009년 7월 21일 · 뉴욕 웨스트 브롱크스", "The building’s later facade locates the address associated with the party.", "후대 건물 외관 사진에서 파티가 열린 주소를 확인할 수 있다."),
        object("bronx-aerial-1973.webp", "Lower Bronx from above · May 1973 · New York City", "로어 브롱크스 항공 사진 · 1973년 5월 · 뉴욕", "A federal documentary photograph places the neighborhood in its wider built environment.", "연방정부의 기록 사진으로 지역의 도시 구조를 살펴볼 수 있다."),
        object("bronx-street-1973.webp", "Children at play · April 1973 · Bronx, New York City", "보도에서 노는 어린이들 · 1973년 4월 · 뉴욕 브롱크스", "Children turn a sidewalk into a play space, an example of ordinary neighborhood life.", "어린이들이 보도를 놀이 공간으로 쓰는 지역의 일상이다."),
        object("kool-herc-james-brown-record-1999.webp", "DJ Kool Herc holds a James Brown single · 1999 · Place unrecorded", "제임스 브라운 싱글을 든 DJ 쿨 허크 · 1999년 · 장소 미상", "In this later photograph, the record points to the importance of Black American funk in early sets.", "후대 사진 속 음반은 초기 디제잉에서 미국 흑인 펑크 음악이 중요했음을 보여 준다."),
        document("Dec. 8, 1979", "P.A.L. event flyer", "Buddy Esquire’s Bronx flyer for Brothers Disco shows how organizers publicized events at other venues.", "브롱크스의 다른 공연장에서 열린 행사를 버디 에스콰이어가 어떻게 알렸는지 보여 주는 전단이다.", "https://digital.library.cornell.edu/catalog/ss%3A1333903"),
        record("The Sugarhill Gang", "Rapper’s Delight", "1979", "A studio replay of Chic’s bass line supported party rhymes on a record that traveled far beyond the Bronx.", "시크의 베이스 선율을 재연주한 반주에 파티 랩을 얹은 음반이 브롱크스 밖으로 퍼졌다.", "https://www.youtube.com/watch?v=mcCK99wHrk0"),
      ])),
    notes: `<p>The August 1973 party is a landmark in a culture that formed across many gatherings. Cindy Campbell organized it and her Jamaican-born brother Kool Herc DJed. Jamaican sound-system practice was part of Herc’s background. Black American funk and soul records supplied breaks, and Black American, Caribbean, Puerto Rican and other Latino youth took part in early hip-hop. Those identities and activities often overlapped.</p>
      <p>Manufacturing job losses, housing discrimination and disinvestment, and highway displacement shaped neighborhood life. The citywide 1975 fiscal crisis came after the Sedgwick party. The evidence of cultural formation lies in what people did: they organized rooms and crowds, worked with the records and equipment they had, and developed ways to dance and perform together.</p>
      <p>The Sugarhill Gang’s “Rapper’s Delight” carried party rhymes to a record-buying audience in 1979. In the excerpt, listen for the recurring bass line under the changing voices. Session bassist Chip Shearin played that line anew from Chic’s “Good Times.”</p>`,
  },
  culture: {
    title: "A Culture Beyond Music",
    pages: focusPages("APPENDIX · FOUR ELEMENTS", "부록 · 힙합의 네 가지 요소", [
      topic("culture", "DJing", "디제잉",
        "DJs cue records and extend the percussion break, making room for dancers and MCs to perform over the beat.",
        "DJ는 음반의 시작점을 맞추고 타악기 중심의 브레이크를 늘려 댄서와 MC가 비트에 맞춰 공연할 수 있게 한다.",
        { media: art("grandmaster-flash-1999.webp", "Grandmaster Flash · Mar. 9, 1999 · Place unrecorded", "그랜드마스터 플래시 · 1999년 3월 9일 · 장소 미상") }),
      topic("culture-breaking", "Breaking", "브레이킹",
        "Breakers answer the beat with movement and footwork. Dance made the performers’ response to the music visible.",
        "브레이커는 몸짓과 발동작으로 비트에 응답한다. 음악을 받아들이고 표현하는 방식이 춤의 움직임에 드러난다.",
        { media: art("breaking-london-1987.webp", "Breaking · 1987 · Covent Garden, London", "브레이킹 · 1987년 · 런던 코번트가든"),
          notes: "<p>The photograph shows a later London scene. Compare the shared space of the dancers and spectators with the interaction between MCs and crowds at parties.</p>" }),
      topic("culture-graffiti", "Graffiti", "그래피티",
        "Writers put their names and lettering styles into public view. Painted subway cars carried those styles across New York.",
        "그래피티 작가는 이름과 글자 양식을 도시 공간에 드러냈다. 그림과 글자가 그려진 지하철 차량은 그 양식을 뉴욕 곳곳으로 실어 날랐다.",
        { media: art("nyc-subway-graffiti-1974.webp", "Subway writing · July 1974 · Lexington Avenue Line, NYC", "지하철 그래피티 · 1974년 7월 · 뉴욕 렉싱턴 애비뉴선"),
          notes: "<p>The Lexington Avenue Line image is a period photograph from 1974. Graffiti had a history of its own and met other hip-hop practices through shared communities and networks.</p>" }),
      topic("culture-mcing", "MCing", "엠시잉",
        "MCs host the party and trade rhymes with the crowd. Rap grew from this live exchange into a way to tell stories and speak in public.",
        "MC는 파티를 진행하고 관객과 라임을 주고받는다. 이런 현장 교류에서 자란 랩은 이야기를 전하고 공적으로 발언하는 방식이 되었다.",
        { media: art("grandmaster-caz-2007.webp", "Grandmaster Caz · Apr. 10, 2007 · New York City", "그랜드마스터 캐즈 · 2007년 4월 10일 · 뉴욕"),
          zoomTo: "resistance", notes: "<p>Grandmaster Caz’s photograph is a later portrait of an MC associated with the Cold Crush Brothers. Follow MCing from party rhymes into accounts of daily life and public debate.</p>" }),
    ], archive([
        object("nyc-subway-graffiti-1974.webp", "Subway writing · July 1974 · Lexington Avenue Line, NYC", "지하철 그래피티 · 1974년 7월 · 뉴욕 렉싱턴 애비뉴선", "Moving trains carried writers’ lettering across the city.", "운행하는 열차를 따라 그래피티 글자가 도시 곳곳에 노출되었다."),
        object("grandmaster-flash-1999.webp", "Grandmaster Flash · Mar. 9, 1999 · Place unrecorded", "그랜드마스터 플래시 · 1999년 3월 9일 · 장소 미상", "A later photograph shows an early innovator at the decks.", "초기 디제잉의 개척자가 턴테이블을 다루는 후대 사진이다."),
        object("grandmaster-caz-2007.webp", "Grandmaster Caz · Apr. 10, 2007 · New York City", "그랜드마스터 캐즈 · 2007년 4월 10일 · 뉴욕", "This later portrait introduces an MC associated with the Cold Crush Brothers.", "콜드 크러시 브라더스의 MC를 소개하는 후대 인물 사진이다."),
        object("breaking-london-1987.webp", "Breaking · 1987 · Covent Garden, London", "브레이킹 · 1987년 · 런던 코번트가든", "Dancers and spectators share a public space in a later London scene.", "후대 런던의 공공 공간에서 댄서와 관객이 함께한 모습이다."),
        object("nyc-subway-graffiti-1978.webp", "Painted subway car · 1978 · New York City", "그래피티가 그려진 지하철 차량 · 1978년 · 뉴욕", "Compare the lettering and scale with the 1974 Lexington Avenue Line photograph.", "1974년 렉싱턴 애비뉴선 사진과 글자의 모양과 크기를 비교한다."),
        document("Dec. 8, 1979", "Buddy Esquire’s P.A.L. flyer", "A hand-designed notice for a Brothers Disco event at P.A.L. on Webster Avenue in the Bronx.", "브롱크스 웹스터 애비뉴 P.A.L.에서 열린 브라더스 디스코 행사의 수제 전단이다.", "https://digital.library.cornell.edu/catalog/ss%3A1333903"),
        document("1976–1984", "Joe Conzo Jr. Archive", "A Bronx photographer documents early crews, parties and neighborhood life.", "브롱크스 사진가가 초기 크루와 파티, 지역의 일상을 기록하였다.", "https://digital.library.cornell.edu/collections/conzo"),
      ])),
    notes: `<p>At Bronx parties, music, words, dance and visual art became connected. Follow these connections through DJing, breaking, graffiti and MCing. These practices had their own histories and often met at the same events or through shared networks. DJing shapes the beat, while MCing includes hosting as well as rapping. Breaking answers the music in movement. Graffiti writers made names visible on surfaces that could carry them across a city.</p><p>From these four elements, we will focus on MCing and follow rap from party rhymes into accounts of daily life and public debate.</p>
      <p>The 1974 subway image is a period photograph. The Flash, Caz and London photographs illustrate the practices at later dates. Cornell’s event flyers give a different kind of evidence: they preserve the names of crews and performers, venues and details of how live events were organized.</p>`,
  },
  resistance: {
    title: "Voices of Resistance",
    pages: focusPages("APPENDIX · RAP IN PUBLIC, 1980s", "부록 · 공적 발언이 된 랩, 1980년대", [
      topic("resistance", "The Message", "〈The Message〉",
        "In 1982, “The Message” brought housing conditions, economic stress and anxiety into a rap narrative. A repeating beat holds the verses together.",
        "1982년 〈The Message〉는 주거 환경과 경제적 압박, 불안을 랩으로 풀어냈다. 반복되는 비트가 이야기의 흐름을 이어 준다.",
        { track: "message" }),
      topic("resistance-nwa", "N.W.A. and the FBI Letter", "N.W.A.와 FBI 서한",
        "N.W.A. criticized policing on its 1988 album. In 1989, an FBI public-affairs official sent an objection to the distributor.",
        "N.W.A.는 1988년 음반에서 경찰을 비판하였다. 1989년 FBI 공보 담당자가 유통사에 항의 서한을 보냈다.",
        { media: art("nwa-fbi-letter-1989.webp", "FBI letter to Priority Records · Aug. 1, 1989 · Washington, D.C.", "프라이어리티 레코드에 보낸 FBI 서한 · 1989년 8월 1일 · 워싱턴 D.C.", "contain"),
          notes: "<p>The letter records an FBI official’s correspondence with Priority Records. Read it as a response to the group’s criticism, with its authority and purpose distinct from a court order.</p>" }),
    ], archive([
        document("1982", "The Message · National Recording Registry", "The Library of Congress describes the record’s attention to urban social conditions.", "미국 의회도서관은 이 음반이 도시의 사회적 현실에 주목하였다고 설명한다.", "https://www.loc.gov/static/programs/national-recording-preservation-board/documents/TheMessage.pdf"),
        document("Sept. 14, 1986", "Reagan’s national address on drug abuse", "The address presents prevention, treatment and enforcement within a national response.", "레이건 부부의 연설은 예방·치료·단속을 국가 차원의 대응으로 제시하였다.", "https://www.reaganlibrary.gov/archives/speech/address-nation-campaign-against-drug-abuse"),
        document("Oct. 27, 1986", "Anti-Drug Abuse Act · §1002", "The same five-year federal mandatory minimum applied at 5 g of cocaine base or 500 g of powder cocaine under the specified trafficking provision.", "해당 연방 유통 범죄 조항은 코카인 베이스 5g과 분말 코카인 500g에 같은 5년 의무최저형을 적용하였다.", "https://www.govinfo.gov/content/pkg/STATUTE-100/pdf/STATUTE-100-Pg3207.pdf#page=3"),
        record("N.W.A.", "Straight Outta Compton", "1988", "The official title-track video places the record’s public image in Southern California.", "공식 타이틀곡 영상에서 남부 캘리포니아를 배경으로 한 음반의 이미지를 살펴본다.", "https://www.youtube.com/watch?v=TMZi25Pq3T8"),
        object("nwa-fbi-letter-1989.webp", "FBI letter to Priority Records · Aug. 1, 1989 · FBI Headquarters, Washington, D.C.", "프라이어리티 레코드에 보낸 FBI 서한 · 1989년 8월 1일 · 워싱턴 D.C. FBI 본부", "FBI public-affairs official Milt Ahlerich sent his objections to Gui Manganiello at the distributor.", "FBI 공보 담당 밀트 앨러리치는 유통사 담당 기 망가니엘로에게 항의 서한을 보냈다."),
        record("Public Enemy", "Fight the Power", "1989 film", "Spike Lee commissioned the song for Do the Right Thing. It later appeared on the 1990 album Fear of a Black Planet.", "스파이크 리의 영화 〈Do the Right Thing〉을 위해 만든 곡이 1990년 음반 〈Fear of a Black Planet〉에도 실렸다.", "https://www.youtube.com/watch?v=mmo3HFa2vjg"),
        object("public-enemy-malmo-1991.webp", "Flavor Flav · 1991 · Slakthuset, Malmö, Sweden", "플레이버 플라브 · 1991년 · 스웨덴 말뫼 슬락트후세트", "A subsequent Public Enemy concert shows the group’s reach beyond the United States.", "후속 공연 사진은 퍼블릭 에너미의 활동이 미국 밖으로 이어졌음을 보여 준다."),
        object("run-dmc-uncle-jams-army-ticket-1984.webp", "Run-D.M.C. and Uncle Jam’s Army ticket · Aug. 10, 1984 · Oakland Convention Center, California", "런 디엠씨와 엉클 잼스 아미 공연 표 · 1984년 8월 10일 · 캘리포니아주 오클랜드 컨벤션 센터", "The billing documents a New York group sharing an Oakland stage with a California crew.", "뉴욕 그룹과 캘리포니아 크루가 오클랜드에서 한 무대에 올랐음을 보여 준다."),
      ])),
    notes: `<p>“The Message” from 1982 brought housing conditions, economic stress and anxiety into a rap narrative. Its repeating beat gives the voices a steady frame. The song precedes the 1986 federal Anti-Drug Abuse Act. The Reagan address and statute in the archive show how prevention, treatment and enforcement entered national debate, and how federal trafficking law treated cocaine base and powder cocaine differently.</p>
      <p>N.W.A.’s 1988 album staged anger about policing and racism. In August 1989 an FBI public-affairs official sent Priority Records an objection about one track. The document records official correspondence rather than a court order. Spike Lee’s 1989 commission of Public Enemy’s “Fight the Power” brought a different political address into a film, and the song appeared on a Public Enemy album in 1990.</p>
      <p>Political, conscious and gangsta rap overlap as descriptions of themes, approaches and personas. Each record deserves attention to the voice speaking, the production and the way the work reached its audience. The same decade supported entertainment, dance, film and advertising as well as social commentary.</p>`,
  },
  industry: {
    title: "Rebellion Becomes an Industry",
    pages: focusPages("APPENDIX · REGIONAL SOUNDS, NATIONAL MARKET", "부록 · 지역의 사운드와 전국 시장", [
      topic("industry", "New York Jazz Rap", "뉴욕의 재즈 랩",
        "On A Tribe Called Quest’s 1991 album <i>The Low End Theory</i>, jazz-derived bass lines and crisp drums give the MCs room to trade verses.",
        "어 트라이브 콜드 퀘스트의 1991년작 〈The Low End Theory〉에서는 재즈풍 베이스와 선명한 드럼 위로 MC들이 벌스를 주고받는다.",
        { media: art("phife-dawg-cologne-1999.webp", "Tribe member Phife Dawg · Cologne, Germany, 1999", "트라이브의 멤버 파이프 도그 · 1999년 독일 쾰른") }),
      topic("industry-can-i-kick-it", "“Can I Kick It?”", "〈Can I Kick It?〉",
        "A sampled bass groove supports a call-and-response hook. This excerpt comes from the group’s 1990 debut, one year before <i>The Low End Theory</i>.",
        "샘플 베이스 그루브 위로 주고받는 후렴이 이어진다. 이 곡은 〈The Low End Theory〉보다 1년 앞선 1990년 데뷔 음반에 실렸다.",
        { track: "tribe", notes: "<p>Listen for the repeating bass figure and the exchanges between the lead voice and the responses. This is a separate recording from the 1991 album discussed on the preceding page.</p>" }),
      topic("industry-west-coast", "Los Angeles G-Funk", "로스앤젤레스의 지펑크",
        "Dr. Dre’s 1992 album <i>The Chronic</i> pairs funk bass and high synthesizer leads with relaxed vocal timing.",
        "Dr. Dre의 1992년작 〈The Chronic〉은 펑크 베이스와 높은 신시사이저 선율에 여유로운 랩 타이밍을 결합하였다.",
        { track: "gfunk", notes: "<p>“Nuthin’ but a ‘G’ Thang” is from <i>The Chronic</i>. The archive’s Guard photograph documents the Los Angeles unrest, a separate history of policing and racial inequality.</p>" }),
    ], archive([
        record("A Tribe Called Quest", "The Low End Theory", "1991", "A featured New York album. Listen for the space bass and drums leave for the MCs.", "뉴욕 대표 전시 음반이다. 베이스와 드럼이 MC의 목소리에 남겨 주는 여백을 들어 본다.", "https://atribecalledquest.com/blogs/discography/1991-the-low-end-theory"),
        record("Dr. Dre", "The Chronic", "1992", "A featured Los Angeles album. Follow the contrast between deep funk bass, a high synthesizer lead and relaxed voices.", "LA 대표 전시 음반이다. 낮은 펑크 베이스, 높은 신시사이저 선율, 느긋한 목소리의 대비를 들어 본다.", "https://music.apple.com/us/album/the-chronic/1668460963"),
        record("Wu-Tang Clan", "Enter the Wu-Tang (36 Chambers)", "1993", "The ensemble changes voices over spare, rough-edged loops.", "거친 질감의 간결한 루프 위에서 여러 멤버의 목소리가 바뀐다.", "https://music.apple.com/us/album/enter-the-wu-tang-36-chambers/1746566237"),
        record("Nas", "Illmatic", "1994", "Dense rhymes and scene-setting detail evoke life in Queensbridge.", "촘촘한 라임과 구체적인 장면 묘사가 퀸스브리지의 생활을 그린다.", "https://music.apple.com/us/album/illmatic/662324135"),
        record("The Notorious B.I.G.", "Ready to Die", "1994", "Hear the shifts between expansive hooks and close-up storytelling.", "귀에 남는 후렴과 세밀한 이야기 사이의 전환을 들어 본다.", "https://music.apple.com/us/album/ready-to-die-the-remaster/204669415"),
        record("Snoop Dogg", "Doggystyle", "1993", "The album extends G-funk’s melodic hooks and slack vocal timing.", "지펑크의 선율적인 후렴과 여유 있는 랩 타이밍을 이어 간다.", "https://music.apple.com/us/album/doggystyle/1676306182"),
        record("2Pac", "All Eyez on Me", "1996", "A Death Row album that places bravado and vulnerability alongside each other.", "과시와 취약함이 함께 나타나는 데스 로 레코드 음반이다.", "https://music.apple.com/us/album/all-eyez-on-me/1588480719"),
        object("wu-tang-yo-mtv-raps-1992-95.webp", "Wu-Tang Clan on Yo! MTV Raps · ca. 1992–1995 · Place unrecorded", "〈Yo! MTV Raps〉에 출연한 우탱 클랜 · 1992–1995년경 · 장소 미상", "This television still points to national music-video circulation in the 1990s.", "이 방송 장면은 1990년대 음악 전문 방송의 전국 유통을 보여 준다."),
        object("phife-dawg-cologne-1999.webp", "Phife Dawg · 1999 · Cologne, Germany", "파이프 도그 · 1999년 · 독일 쾰른", "A concert image records an A Tribe Called Quest member performing abroad.", "어 트라이브 콜드 퀘스트 멤버의 해외 공연을 기록한 사진이다."),
        object("la-unrest-national-guard-1992.webp", "California Army National Guard · April 1992 · Los Angeles", "캘리포니아 육군 주방위군 · 1992년 4월 · 로스앤젤레스", "A separate city-history document: Guard deployment during the unrest, not a G-funk recording session.", "소요 당시 주방위군 배치를 기록한 별도의 도시사 자료다. 지펑크 녹음 현장을 촬영한 사진은 아니다."),
        object("nas-hamburg-2003.webp", "Nas · Mar. 22, 2003 · Hamburg, Germany", "나스 · 2003년 3월 22일 · 독일 함부르크", "This later concert photo follows the New York artist beyond the decade of Illmatic.", "〈Illmatic〉 발표 이후 나스의 활동을 보여 주는 후대 해외 공연 사진이다."),
      ])),
    notes: `<p>Record labels, national retail distribution and programs such as Yo! MTV Raps carried local records to new audiences. The broadcast still shows Wu-Tang Clan in that media context. The photograph from Los Angeles documents the 1992 unrest, a separate history of policing and racial inequality. Both archives help place the records in the cities where artists worked.</p>
      <p>These coasts contained many sounds. New York boom bap often emphasized the kick and snare, while jazz rap explored jazz-derived bass lines and other textures. Dr. Dre’s G-funk used a combination of funk-derived grooves, synthesizers and voice. “Nuthin’ but a ‘G’ Thang” is from The Chronic. “Can I Kick It?” is from A Tribe Called Quest’s 1990 debut, before The Low End Theory.</p>
      <p>Major-label circulation brought attention and rewarded some marketable images of masculinity. Listen across the archive and the companion scene on women’s voices for a wider range of approaches, including jazz rap, humor and melodic storytelling. The records show a broader cultural and commercial geography than the publicity around a coastal rivalry suggests.</p>`,
  },
  "fair-use": {
    title: "Parody and Fair Use",
    pages: focusPages("APPENDIX · COURT RECORD · MARCH 7, 1994", "부록 · 법원 기록 · 1994년 3월 7일", [
      topic("fair-use", "Parody and Fair Use", "패러디와 공정 이용",
        "In <i>Campbell v. Acuff-Rose Music</i>, the Supreme Court ruled that commercial parody can qualify as fair use under a case-by-case four-factor review. It reversed and remanded.",
        "캠벨 대 어커프 로즈 뮤직 사건에서 미국 대법원은 상업적 패러디도 사안별로 네 가지 요소를 심사해 공정 이용으로 인정할 수 있다고 판단하였다. 대법원은 원심을 파기·환송하였다.",
        { media: art("campbell-opinion-1994.webp", "First page of the opinion · printed p. 571 · March 7, 1994", "대법원 의견서 첫 페이지 · 인쇄본 571쪽 · 1994년 3월 7일", "contain") }),
    ], archive([
        object("campbell-opinion-1994.webp", "First page of the opinion, printed p. 571 · Mar. 7, 1994 · U.S. Supreme Court, Washington, D.C.", "다수의견 첫 페이지, 인쇄본 571쪽 · 1994년 3월 7일 · 워싱턴 D.C. 미국 연방대법원", "Justice Souter opens the opinion by identifying the commercial parody question.", "수터 대법관은 상업적 패러디의 공정 이용 가능성을 쟁점으로 제시하였다."),
        document("1994", "510 U.S. 569 · Full opinion", "The Court rejected a presumption against commercial parody and returned the case for further proceedings.", "대법원은 상업적 패러디에 불리한 추정을 배제하고 사건을 하급심으로 돌려보냈다.", "https://tile.loc.gov/storage-services/service/ll/usrep/usrep510/usrep510569/usrep510569.pdf"),
        document("17 U.S.C. §107", "U.S. Copyright Office · Fair Use Index", "The Office explains the four statutory factors and the need for a case-specific inquiry.", "미국 저작권청은 네 가지 법정 요소와 개별 판단의 필요성을 설명한다.", "https://www.copyright.gov/fair-use/"),
        document("Music rights", "U.S. Copyright Office · Musical Compositions and Sound Recordings", "The Copyright Office describes separate rights in the underlying music and the sounds of a particular recording.", "미국 저작권청은 곡 자체와 특정 녹음에 대한 권리가 별개임을 설명한다.", "https://www.copyright.gov/circs/circ56a.pdf"),
      ])),
    notes: `<p>In 1994 the U.S. Supreme Court considered 2 Live Crew’s commercial parody of “Oh, Pretty Woman.” The dispute concerned the underlying musical composition. A sound recording, or master, is a separate work. A studio replay can still raise composition rights. Copying from existing audio can implicate rights in the master as well as the composition.</p>
      <p>The Court held that a commercial parody can qualify as fair use. Consider the new purpose and character, the nature of the original work, how much and what part was used, and the effect on the potential market. A parody’s need to evoke its target can affect how the amount used is assessed. Commerciality is relevant within that inquiry.</p>
      <p>The Court reversed and remanded for further proceedings. The opinion establishes a framework for deciding the issue case by case. It did not finally approve the use at issue and grants no general permission for sampling.</p>`,
  },
  dream: {
    title: "From Artist to Entrepreneur",
    pages: focusPages("APPENDIX · THE AMERICAN DREAM, REMIXED", "부록 · 재구성된 아메리칸 드림", [
      topic("dream", "Run-DMC × adidas", "Run-DMC와 아디다스",
        "Run-DMC’s 1986 adidas endorsement turned the group’s music and streetwear into a brand partnership, an earlier example of hip-hop’s commercial influence.",
        "Run-DMC의 1986년 아디다스 후원 계약은 음악과 거리 패션을 브랜드 협업으로 연결한 초기 사례였다.",
        { media: art("adidas-superstar-2008.webp", "Superstar sneakers · product photo, 2008", "슈퍼스타 신발 · 2008년 제품 사진", "contain") }),
      topic("dream-rocawear", "From Roc-A-Fella to Rocawear", "Roc-A-Fella에서 Rocawear로",
        "Jay-Z expanded from recorded music into fashion. In 2007, Iconix paid $204 million in cash for specified Rocawear licensing and brand-management assets.",
        "Jay-Z는 음반 사업에서 패션으로 영역을 넓혔다. 2007년 Iconix는 Rocawear의 특정 라이선스·브랜드 관리 자산을 현금 2억 400만 달러에 인수하였다.",
        { notes: "<p>Rocawear dates to 1999. The transaction included a possible stock earn-out in addition to the cash payment for the assets. The SEC document describes the transaction rather than Jay-Z’s personal earnings. Sean John, founded in 1998, offers another fashion example in the archive.</p>" }),
      topic("dream-beats", "Beats and Apple", "Beats와 Apple",
        "Beats formally launched in 2008. In 2014 Apple announced a $3 billion acquisition that covered both Beats Music and Beats Electronics.",
        "Beats는 2008년 정식 출범하였다. 2014년 Apple은 Beats Music과 Beats Electronics를 총 30억 달러에 인수한다고 발표하였다.",
        { media: art("beats-headphones-2019.webp", "Beats headphones · later product, 2019", "Beats 헤드폰 · 2019년 후대 제품", "contain"),
          notes: "<p>The total is the announced price for both businesses. The product photograph dates to 2019. Use the announcement to identify what was acquired and distinguish the business valuation from any founder’s personal payment.</p>" }),
      topic("dream-ownership", "What Ownership Changes", "사업 소유가 바꾸는 것",
        "Owning a brand or a label can strengthen an artist’s bargaining power. Celebrity deals show commercial influence while leaving broader access to opportunity an open question.",
        "브랜드나 레이블을 소유하면 음악가의 협상력이 커질 수 있다. 유명인의 거래는 상업적 영향력을 보여 주며, 공동체 전체의 기회는 별도의 근거가 필요한 문제이다.",
        { notes: "<p>Use the American Dream here as an interpretive question: how does owning an asset change bargaining power compared with making a living from recording and touring? Individual deals cannot measure class mobility or equal opportunity for Black Americans generally.</p>" }),
    ], archive([
        object('run-dmc-music-express-1986.webp','Run-DMC · photographed in 1986','Run-DMC · 1986년 촬영','Sneakers, streetwear and rap performance became a visible commercial connection. This photograph dates to the endorsement era.','스니커즈·거리 패션·랩 공연의 상업적 연결. 후원 계약이 형성된 시기의 사진이다.'),
        object('adidas-superstar-2008.webp','Adidas Superstar · 2008 product photograph','아디다스 슈퍼스타 · 2008년 제품 사진','The object illustrates the shoe model; it is not a photograph of the 1986 concert or an original campaign advertisement.','신발 모델의 형태를 보여주는 자료이며 1986년 공연이나 당시 광고 사진은 아니다.'),
        document('1998 / 2010','Sean John × Macy’s','Launched in 1998, Sean John later announced a department-store sportswear partnership with Macy’s in 2010: hip-hop fashion in a national retail network.','1998년 출범한 Sean John은 2010년 Macy’s와 백화점 스포츠웨어 제휴를 발표하였다. 전국 유통망으로 확대된 힙합 패션 사례이다.','https://www.macysinc.com/newsroom/news/news-details/2010/Sean-John-Sportswear-to-be-Sold-Exclusively-at-Macys-05-05-2010/default.aspx'),
        document('2007','Rocawear: the assets being sold','The $204 million cash purchase concerned worldwide licensing and brand-management assets and rights; a contingent stock earn-out was separate. It was not Jay-Z’s personal net worth or take-home pay.','2억 400만 달러 현금 거래의 대상은 전 세계 라이선스·브랜드 관리 자산과 권리이다. 별도 조건부 주식 지급과 Jay-Z 개인의 재산·수령액은 구분한다.','https://www.sec.gov/Archives/edgar/data/857737/000114420407020547/v072533_ex99-1.htm'),
        object('beats-headphones-2019.webp','Beats product · photograph, 2019','Beats 제품 · 2019년 촬영','A later product photograph accompanies the corporate history, not the product’s original launch campaign.','기업 연혁을 보조하는 후대 제품 사진이며 최초 출시 광고는 아니다.'),
        document('2014','Apple’s acquisition announcement','Apple announced a total of $3 billion for Beats Music and Beats Electronics, including an amount vesting over time. The figure describes the two businesses, not Dr. Dre’s personal proceeds.','Beats Music과 Beats Electronics에 대한 총 30억 달러 인수 발표이며 일부는 기간에 걸쳐 지급된다. 두 기업의 거래액을 Dr. Dre 개인 수익으로 볼 수 없다.','https://www.apple.com/newsroom/2014/05/28Apple-to-Acquire-Beats-Music-Beats-Electronics/')
      ])),
    notes: `<p>Hip-hop entrepreneurship is more than a list of wealthy performers. It involves moving from income earned by recording and touring into control of a label, a trademark, a licensing agreement or a consumer product. Run-DMC’s 1986 adidas endorsement is an earlier precedent, not an event from the 2000s. Roc-A-Fella Records and Rocawear illustrate Jay-Z’s expansion from recorded music into fashion; Sean John, founded in 1998, extended hip-hop branding into department-store retail.</p><p>In March 2007 Iconix acquired specified Rocawear licensing and brand-management assets for $204 million in cash, with a possible additional stock earn-out. That figure is not Jay-Z’s personal earnings. Beats formally launched in 2008, and Apple’s $3 billion acquisition announcement came in 2014. It included both Beats Music and Beats Electronics, and cannot be described as Dr. Dre’s personal payment.</p><p>The American Dream is useful here as an interpretive question: what changes when creators can own a valuable asset instead of only selling performances? These examples demonstrate expanded commercial influence, but they do not measure class mobility or equal opportunity for Black Americans generally. Photographs of shoes and headphones are dated as later products, rather than presented as the original advertisements.</p>`
  },
  south: {
    title: "A New Musical Geography",
    pages: focusPages("APPENDIX · 1990s–2000s · A NEW MUSICAL GEOGRAPHY", "부록 · 1990–2000년대 · 확장된 음악 지도", [
      southernMapPage(),
      ...southernCities.map(southernMapPage),
      topic("south-atlanta", "OutKast’s Atlanta Sound", "애틀랜타의 OutKast",
        "OutKast brought melodic hooks, funk and electronic textures into Atlanta rap. Listen to “Ms. Jackson” for one approach to Southern storytelling.",
        "OutKast는 애틀랜타 랩에 멜로디 중심의 후렴과 펑크·전자음 질감을 담았다. 〈Ms. Jackson〉에서 이야기와 멜로디가 어우러지는 방식을 들어 보자.",
        { media: art("outkast-2001.webp", "OutKast · Area:One, July 11, 2001", "OutKast · 2001년 7월 11일 Area:One 공연"),
          track: "outkast", notes: "<p>OutKast’s melodic and experimental work sits alongside Lil Jon’s crunk and the early trap of T.I., Jeezy and Gucci Mane. Use the map and the Southern record collection to compare regional practices.</p>" }),
    ], archive([
        object('outkast-2001.webp','OutKast on tour · 2001','투어 무대의 OutKast · 2001년','The Stankonia-era photograph puts Atlanta’s experimentation in a national touring context.','Stankonia 시기의 공연 사진으로 애틀랜타의 음악적 실험과 전국 투어의 연결을 보여준다.'),
        object('three-six-mafia-2007.webp','Three 6 Mafia · 2007','Three 6 Mafia · 2007년','DJ Paul and Juicy J represent one part of Memphis music. Their 1995 Mystic Stylez recording provides a dated listening example.','DJ Paul과 Juicy J는 멤피스 음악의 한 흐름을 보여준다. 1995년 Mystic Stylez로 당시 소리를 비교할 수 있다.'),
        record('OutKast','Stankonia','2000','Compare melodic hooks with dense funk and electronic arrangements.','멜로디 중심 후렴과 펑크·전자음 편곡을 비교한다.','https://music.apple.com/us/album/stankonia/255836651'),
        record('Gucci Mane','Trap House','2005','An early Atlanta trap example, alongside the distinct deliveries of T.I. and Jeezy.','T.I.·Jeezy와 함께 비교할 수 있는 애틀랜타 초기 트랩 사례이다.','https://music.apple.com/vc/album/trap-house/577629542'),
        document('HOUSTON','DJ Screw’s records and tapes','The University of Houston’s collection documents slowed records, local collaboration and mixtape circulation.','휴스턴대학교 소장 자료에서 느린 재생·지역 협업·믹스테이프 유통을 확인할 수 있다.','https://exhibits.lib.uh.edu/s/dj-screw-records/page/june-27th'),
        document('1997–2007','Local scenes, national markets','Matt Miller’s Southern Spaces essay traces regional institutions and national distribution. The South is a geography of different musical practices.','Matt Miller의 Southern Spaces 연구에 지역 기반과 전국 유통의 관계가 제시되어 있다. 남부는 서로 다른 음악적 실천의 집합이다.','https://southernspaces.org/2008/dirty-decade-rap-music-and-us-south-1997-2007/')
      ])),
    notes: `<p>The schematic map introduces the six cities discussed in this section. The positions are simplified and the map does not claim a single historical migration route. New York and Los Angeles remained active while Atlanta, Houston, Memphis and New Orleans became increasingly visible nationally.</p><p>Local labels, clubs, tape networks and audiences developed distinctive musical practices. OutKast’s stylistic range differs from Lil Jon’s shouted crunk, and both differ from the early trap records of T.I., Jeezy and Gucci Mane. In Houston, DJ Screw slowed and repeated recordings. Memphis rap’s darker loop textures and New Orleans bounce’s call and response reflect other local histories.</p><p>The archive and the four-city collection provide specific albums and original sources. OutKast’s Ms. Jackson offers a melodic Southern listening example rather than a substitute for every scene on the map.</p>`
  },
  politics: {
    title: "From Protest to Participation",
    pages: focusPages("APPENDIX · 1989–2015 · PROTEST & PARTICIPATION", "부록 · 1989–2015년 · 저항과 정치 참여", [
      topic("politics", "Vote or Die", "Vote or Die 캠페인",
        "The 2004 campaign used celebrities’ public visibility to encourage voter registration and turnout, especially among young people.",
        "2004년 Vote or Die 캠페인은 유명인의 인지도를 활용해 청년층의 유권자 등록과 투표 참여를 독려하였다."),
      topic("politics-2008", "Artists on the Campaign Trail", "선거운동에 참여한 음악가",
        "Jay-Z publicly supported Barack Obama in 2008. The Philadelphia photograph documents a campaign appearance.",
        "Jay-Z는 2008년 버락 오바마를 공개적으로 지지하였다. 사진은 필라델피아 선거운동 행사에 참여한 모습을 기록한다.",
        { media: art("jayz-obama-rally-2008.webp", "Jay-Z · Philadelphia, November 3, 2008", "Jay-Z · 2008년 11월 3일 필라델피아"),
          notes: "<p>Artists endorsed candidates and performed at rallies. A photograph establishes a dated public appearance. Measuring persuasion or votes calls for separate evidence.</p>" }),
      topic("politics-2012", "The 2012 Columbus Rally", "2012년 콜럼버스 유세",
        "Jay-Z and Bruce Springsteen joined Barack Obama at a Columbus campaign rally. Performers’ presence shows one way they took part in electoral politics.",
        "Jay-Z와 브루스 스프링스틴은 콜럼버스에서 버락 오바마의 선거 유세에 참여하였다. 음악가가 선거 정치에 관여한 한 방식이다.",
        { media: art("obama-jayz-springsteen-2012.webp", "Columbus, Ohio · November 5, 2012", "오하이오주 콜럼버스 · 2012년 11월 5일"),
          notes: "<p>The Columbus photograph dates to 2012, four years after the Philadelphia appearance. Each documents public support at a particular event. The political positions of artists, organizers and listeners varied.</p>" }),
      topic("politics-alright", "“Alright” in Cleveland", "클리블랜드에서 울려 퍼진 〈Alright〉",
        "In 2015, Cleveland protesters sang the refrain of Kendrick Lamar’s “Alright.” The crowd used a recording as a shared public statement.",
        "2015년 클리블랜드 시위 참가자들은 켄드릭 라마의 〈Alright〉 후렴을 함께 불렀다. 청중은 노래를 집단적 발언으로 활용하였다.",
        { media: art("kendrick-2015.webp", "Kendrick Lamar · 2015 performance, Hollywood Palladium", "켄드릭 라마 · 2015년 할리우드 팔라디움 공연"),
          track: "alright", notes: "<p>REVOLT’s footage documents the Cleveland crowd protesting police violence and singing the refrain. The portrait on this page is a concert image. The archive’s San Jose photo documents a different protest in 2020.</p>" }),
    ], archive([
        object('jayz-obama-rally-2008.webp','Jay-Z · Philadelphia, November 3, 2008','Jay-Z · 2008년 11월 3일 필라델피아','This image belongs to the 2008 campaign, separately from the Columbus photograph of 2012.','2008년 선거운동 사진이며 2012년 콜럼버스 사진과 구분한다.'),
        object('obama-jayz-springsteen-2012.webp','Columbus campaign appearance · 2012','콜럼버스 선거 유세 · 2012년','Campaign participation connects performance, celebrity and electoral organization. The photograph does not measure persuasion or votes.','공연·인지도·선거 조직의 연결 사례이다. 사진으로 설득 효과나 득표수를 측정할 수는 없다.'),
        document('2004','Vote or Die: a participant’s account','Sean Combs explains the campaign in a contemporary CNN interview. Read the original statements alongside the later campaign imagery.','당시 CNN 인터뷰에 기록된 Sean Combs의 캠페인 설명. 활동 당사자의 발언으로 검토한다.','https://transcripts.cnn.com/show/acd/date/2004-09-02/segment/01'),
        document('2015','Cleveland: the chorus in a crowd','REVOLT’s on-site footage documents people singing “Alright.” This event supplies the evidence for the specific claim about protest use.','REVOLT의 현장 영상에서 〈Alright〉를 함께 부르는 모습을 확인할 수 있다. 노래의 시위 활용에 대한 구체적 근거이다.','https://www.youtube.com/watch?v=Z6bNTun3ZXg'),
        object('blm-san-jose-2020.webp','Black Lives Matter · San Jose, June 7, 2020','Black Lives Matter · 2020년 6월 7일 산호세','A later protest shows the public scale of the movement. It is not the 2015 Cleveland event and does not document this crowd singing “Alright.”','후대의 집회 규모를 보여주는 사진이다. 2015년 클리블랜드 현장이나 이 군중의 〈Alright〉 합창을 입증하는 사진은 아니다.'),
        object('kendrick-2015.webp','Kendrick Lamar · Hollywood Palladium, 2015','Kendrick Lamar · 2015년 할리우드 팔라디움','A performance portrait from the year of To Pimp a Butterfly, distinct from an image of political mobilization.','To Pimp a Butterfly 발매 연도의 공연 모습이며 정치적 동원 현장과는 구분한다.')
      ])),
    notes: `<p>Political participation takes several forms. Public Enemy’s criticism of power is not the same activity as registering a voter, endorsing a candidate or singing at a demonstration. The 1989 Stop the Violence Movement record, later hip-hop voter organizations and 2004 Vote or Die illustrate an expansion beyond the political content of songs.</p><p>Jay-Z appeared at events supporting Barack Obama in 2008 and 2012. The two photographs have different locations and dates. They demonstrate participation, not how many people were persuaded or whether hip-hop caused Obama’s victories. Artists, organizers and listeners did not share one political position.</p><p>In Cleveland in 2015, a crowd protesting police violence sang Kendrick Lamar’s Alright. The footage is more directly relevant to that claim than a portrait of Lamar. The local BLM image in the archive instead shows San Jose in 2020. It helps visualize public assembly but must not be used as photographic evidence of the Cleveland performance.</p>`
  },
  mainstream: {
    title: "Market Leadership and Artistic Recognition",
    pages: focusPages("APPENDIX · 2010s · MARKET SHARE & INSTITUTIONAL RECOGNITION", "부록 · 2010년대 · 시장 점유율과 제도적 인정", [
      visual("mainstream", "The 2017 U.S. Music Market", "2017년 미국 음악 시장",
        `<figure class="market-chart" aria-label="2017 U.S. total music consumption"><div class="market-row"><b>R&B / HIP-HOP</b><div><i style="--share:81.6667%">24.5%</i></div></div><div class="market-row rock"><b>ROCK</b><div><i style="--share:69.3333%">20.8%</i></div></div><p class="chart-note">${b('Scale: 0–30% · Two categories shown.','축 범위 0–30% · 전체 시장 중 두 범주만 표시.')}</p><figcaption>${b('Album-equivalent consumption · R&B and hip-hop combined.','환산 음반 소비량 · R&B와 힙합의 합산 범주.')}</figcaption></figure>`),
      topic("mainstream-measure", "What the Market Share Measures", "음악 소비량의 집계 기준",
        "Nielsen combines album sales with track and on-demand audio/video streaming equivalents. R&B/Hip-Hop is a combined category, not hip-hop alone or album sales alone.",
        "Nielsen은 음반 판매와 개별 곡·주문형 음원 및 영상 스트리밍의 음반 환산량을 합산하였다. R&B/Hip-Hop은 합산 범주이며 힙합 단독 수치나 음반 판매량 점유율이 아니다."),
      topic("mainstream-pulitzer", "A Pulitzer for DAMN.", "〈DAMN.〉의 퓰리처상 수상",
        "Kendrick Lamar’s 2017 album <i>DAMN.</i> won the 2018 Pulitzer Prize for Music, the first winning work outside classical music or jazz.",
        "켄드릭 라마의 2017년작 〈DAMN.〉은 2018년 퓰리처상 음악 부문을 수상하였다. 클래식과 재즈 이외 장르의 작품으로는 처음이었다.",
        { media: art("kendrick-2015.webp", "Kendrick Lamar · 2015 performance", "켄드릭 라마 · 2015년 공연"),
          notes: "<p><i>DAMN.</i> and <i>To Pimp a Butterfly</i> are separate albums. The award documents institutional recognition. The portrait shows a 2015 performance, and the official citation identifies the 2017 album honored in 2018.</p>" }),
      topic("mainstream-trap", "Trap in the Mainstream", "주류에 진입한 트랩",
        "In “Bad and Boujee,” Migos put quick hi-hat subdivisions and alternating voices against a slower-feeling pulse.",
        "Migos의 〈Bad and Boujee〉에서는 느리게 느껴지는 박 위로 하이햇이 빠르게 잘게 나뉘고 목소리가 번갈아 등장한다.",
        { media: art("tr808-phoenix-museum-2019.webp", "Roland TR-808 · museum photograph, 2019", "Roland TR-808 · 2019년 박물관 사진", "contain"),
          track: "migos", notes: "<p>The TR-808 was released in 1980. Trap often uses sampled or emulated descendants of its long kick. The photograph supplies hardware context for listening to the record’s production.</p>" }),
    ], archive([
        document('2017 · p. 31','The original Nielsen genre table','Total Volume: R&B/Hip-Hop 24.5%, Rock 20.8%. These are shares of album-equivalent consumption, not a listener survey or two categories adding to 100%.','Total Volume 기준 R&B/Hip-Hop 24.5%, Rock 20.8%. 환산 소비량의 점유율이며 청취자 설문이나 두 범주의 합계 100%를 뜻하지 않는다.','https://strivesponsorship.com/wp-content/uploads/2018/02/Nielsen-US-year-end-music-report-2017.pdf#page=31'),
        document('2017 · p. 4','What the denominator contains','636.6 million album-equivalent units across genres. Ten digital track purchases or 1,500 on-demand audio/video streams equal one album in this report.','전체 장르 합계 6억 3,660만 환산 음반 단위. 해당 보고서는 디지털 트랙 구매 10회 또는 주문형 오디오·비디오 스트리밍 1,500회를 음반 1장으로 환산한다.','https://strivesponsorship.com/wp-content/uploads/2018/02/Nielsen-US-year-end-music-report-2017.pdf#page=4'),
        document('2017 / 2016','72% is growth, not market share','The combined category’s on-demand audio streams rose 72% over 2016. Streaming growth helped shape consumption; the measure differs from the 24.5% total-volume share.','합산 범주의 주문형 오디오 스트리밍이 2016년 대비 72% 증가하였다. 전체 소비량 점유율 24.5%와 다른 지표이다.','https://www.nielsen.com/insights/2018/2017-music-us-year-end-report/'),
        object('tr808-phoenix-museum-2019.webp','Roland TR-808 · museum photograph, 2019','Roland TR-808 · 2019년 박물관 사진','The machine was released in 1980. Trap often uses sampled or emulated descendants of its long kick, rather than a physical vintage machine.','기기 출시는 1980년이다. 트랩에서는 실물 빈티지 기기뿐 아니라 그 킥을 샘플링·모방한 저음을 널리 활용한다.'),
        object('kendrick-2015.webp','Kendrick Lamar · 2015 performance','Kendrick Lamar · 2015년 공연','This is a performance portrait, not a photograph of the 2018 Pulitzer ceremony. The official award record identifies the winning album.','2018년 퓰리처 시상식 사진이 아닌 공연 모습이다. 수상 음반은 공식 수상 기록으로 확인한다.'),
        document('2018','Pulitzer Prize for Music','The official award record identifies Kendrick Lamar’s <i>DAMN.</i> as the winning album.','공식 수상 기록에는 켄드릭 라마의 〈DAMN.〉이 수상 음반으로 기재되어 있다.','https://www.pulitzer.org/winners/kendrick-lamar'),
        record('Kendrick Lamar','To Pimp a Butterfly','2015','Live jazz and funk textures, layered voices and political reflection; compare “Alright” with the market chart’s very different kind of evidence.','재즈·펑크 질감, 중첩된 목소리와 정치적 성찰. 음악적 내용과 산업 통계는 서로 다른 근거이다.','https://www.youtube.com/watch?v=Z-48u_uWMHY')
      ])),
    notes: `<p>Nielsen’s 2017 report measures U.S. Total Volume as albums plus track-equivalent albums and on-demand audio/video streaming-equivalent albums. Page 31 gives the combined R&B/Hip-Hop category 24.5 percent and Rock 20.8 percent. Page 4 gives the overall total of 636.6 million equivalent units. The report equates ten digital tracks or 1,500 on-demand streams with an album. The chart shows two categories on the same zero-to-thirty-percent scale, not the entire genre distribution.</p><p>The official summary separately reports 72 percent growth in R&B/Hip-Hop on-demand audio streams from 2016. A growth rate and a market share answer different questions. The combined category cannot be relabeled as hip-hop alone, and streaming-equivalent consumption cannot be relabeled as physical or digital album sales.</p><p>Kendrick Lamar’s 2017 album DAMN. received the 2018 Pulitzer Prize for Music. It was the first winning work outside classical music or jazz, a different kind of recognition from commercial chart success. To Pimp a Butterfly in 2015 and DAMN. in 2017 are separate albums. The existing Migos excerpt demonstrates fast hi-hat subdivisions against a slower-feeling pulse; the accompanying digital-sounds collection supplies contrasting drill, melodic and experimental examples.</p>`
  },
  internet: {
    title: "Music from the Bedroom",
    pages: focusPages("APPENDIX · INTERNET DISTRIBUTION", "부록 · 인터넷 유통", [
      topic("internet", "Music from the Bedroom", "침실에서 시작된 음악",
        "Lil Peep made “Star Shopping” in his bedroom in 2015. The spare guitar and intimate vocal could travel well beyond the room where he worked.",
        "Lil Peep은 2015년 침실에서 〈Star Shopping〉을 만들었다. 간결한 기타와 친밀하게 들리는 보컬은 작업 공간을 넘어 더 넓은 청중에게 전해졌다.",
        { media: art("lil-peep-los-angeles-2017.webp", "Lil Peep onstage in Los Angeles · May 10, 2017", "로스앤젤레스 무대의 Lil Peep · 2017년 5월 10일") }),
      topic("internet-distribution", "How Recordings Reach Listeners", "녹음이 청중에게 닿는 경로",
        "A label could distribute records through stores and broadcasters. An artist could upload directly to SoundCloud, where listeners helped circulate songs through reposts and responses.",
        "레이블은 판매점과 방송을 통해 음반을 유통할 수 있었다. 음악가는 SoundCloud에 직접 곡을 올릴 수 있었고, 청중은 공유와 반응을 통해 곡을 퍼뜨렸다.",
        { notes: "<p>These are two possible routes. Managers, digital distributors and labels could still become involved after a release, and online discovery could feed live touring as well as record deals.</p>" }),
      topic("internet-platforms", "Access and Platform Power", "공개 기회와 플랫폼의 영향력",
        "An upload can make a song public before a record deal. Recommendation systems and revenue rules still shape who gets heard and paid.",
        "음악가는 레이블과 계약하기 전에도 곡을 올려 공개할 수 있다. 추천 방식과 수익 배분 규칙은 여전히 노출과 수익에 영향을 미친다.",
        { notes: "<p>Access to upload gives no guarantee of visibility or steady revenue. SoundCloud can describe a scene and its routes of discovery. For musical comparisons, name the audible traits of individual recordings.</p>" }),
    ], archive([
        object("lil-peep-los-angeles-2017.webp", "Lil Peep · Los Angeles, 2017", "Lil Peep · 로스앤젤레스, 2017년", "The concert photograph documents Peep performing two years after he made “Star Shopping.”", "〈Star Shopping〉을 만든 지 2년 뒤의 공연이다."),
        object("yung-lean-brooklyn-2014.webp", "Yung Lean · Brooklyn, 2014", "Yung Lean · 브루클린, 2014년", "The Swedish artist’s Brooklyn appearance places the online scene within a touring circuit.", "스웨덴 아티스트의 브루클린 공연은 온라인에서 형성된 음악이 공연장에서도 유통된 사례다."),
        record("Lil Peep", "Star Shopping", "2015 · recording", "A guitar loop and an intimate delivery carry the song. The estate describes its bedroom recording.", "기타 반복과 친밀한 보컬이 중심이다. 유족 자료에 침실에서의 녹음 경위가 실려 있다.", "https://uk.lilpeep.com/products/star-shopping-7-lp"),
        record("Yung Lean", "Unknown Death 2002", "2013", "Hazy synthesized space and a detached delivery give the tape a different texture from Peep’s guitar-led track.", "흐릿한 신스 공간감과 무심한 창법이 Peep의 기타 중심 곡과 다른 질감을 형성한다.", "https://index.year0001.com/article/unknown-death-2002"),
        record("Juice WRLD", "Lucid Dreams", "2018 · single", "The official video documents the single’s wider release. Listen for the sung hook circling the guitar figure.", "공식 영상은 싱글이 널리 유통된 시기의 기록이다. 기타 선율 위에 반복되는 노래 후렴이 특징이다.", "https://www.youtube.com/watch?v=mzB1VGEGcSU"),
        document("2019", "SoundCloud and the music business", "Alphonse Pierre recounts how artists used the platform for discovery and built industry relationships.", "Alphonse Pierre가 새 음악의 발견 경로와 아티스트의 업계 진입 과정을 설명한다.", "https://pitchfork.com/thepitch/how-raps-soundcloud-generation-changed-the-music-business-forever/"),
      ])),
    notes: `<p>Start with a traceable production story. Lil Peep’s estate places the making of “Star Shopping” in a bedroom in the summer of 2015. The 2017 Los Angeles photograph shows the artist onstage. The recording story and the later image document two different settings in one career, from an inexpensive place to work to a live audience.</p>
      <p>The distribution pages describe two possible routes. An artist could post a track to SoundCloud, where comments, reposts and fan circulation could help it travel. By making public release possible before a record deal, platforms changed when labels might enter the process. Managers, digital distributors and labels could still enter later, and the ability to put a track online gave artists no guarantee of visibility or steady revenue.</p>
      <p>Compare Peep’s quiet guitar with the synthetic atmosphere of Yung Lean’s 2013 tape. The same online channels could carry both, so treat “SoundCloud rap” as a name for a scene and its routes of discovery. For a musical comparison, use the recordings in the archive and name the audible traits separately.</p>`,
  },
  "inner-voice": {
    title: "Strength and Vulnerability",
    pages: focusPages("APPENDIX · THE INNER VOICE", "부록 · 내면의 목소리", [
      topic("inner-voice", "Lil Peep: “Star Shopping”", "Lil Peep의 〈Star Shopping〉",
        "Peep’s quiet delivery leaves space around a repeating guitar figure. The spare production makes insecurity and vulnerability part of what the listener hears.",
        "Peep의 절제된 보컬은 반복되는 기타 사이에 여백을 남긴다. 간결한 편곡 속에서 불안과 취약함이 드러난다.",
        { media: art("lil-peep-portrait-2016.webp", "Lil Peep · portrait, August 19, 2016", "Lil Peep의 초상 · 2016년 8월 19일", "portrait"), track: "peep" }),
      topic("inner-voice-juice-wrld", "Juice WRLD: “Lucid Dreams”", "Juice WRLD의 〈Lucid Dreams〉",
        "A guitar loop supports a full-voiced sung hook. The return of both phrases gives the narrator’s recurring thoughts about a breakup a musical shape.",
        "반복되는 기타 위에 힘 있게 부른 후렴이 놓인다. 두 구절이 거듭 돌아오며 이별을 곱씹는 화자의 생각을 음악으로 표현한다.",
        { media: art("juice-wrld-vmas-2018.webp", "Juice WRLD · MTV VMAs, August 20, 2018", "Juice WRLD · MTV VMAs, 2018년 8월 20일", "portrait"),
          track: "lucid", notes: "<p>The official video documents the 2018 single period. Listen for the contrast with Peep’s subdued delivery. The recording presents a narrator’s feelings through the sound and lyrics.</p>" }),
      topic("inner-voice-jocelyn-flores", "XXXTentacion: “Jocelyn Flores”", "XXXTentacion의 〈Jocelyn Flores〉",
        "On <i>17</i> (2017), “Jocelyn Flores” frames grief with a soft recurring vocal fragment and a spare beat.",
        "2017년 음반 〈17〉에 실린 〈Jocelyn Flores〉는 잔잔하게 반복되는 목소리와 간결한 비트로 슬픔을 표현한다.",
        { notes: "<p>Keep the discussion on how the work expresses grief. The lyric study addresses changes in the frequency of subjects in songs and does not assess individual diagnoses or the effects of listening.</p>" }),
    ], archive([
        object("lil-peep-portrait-2016.webp", "Lil Peep · 2016", "Lil Peep · 2016년", "Pretty Puke’s portrait dates from the year after Peep made “Star Shopping.”", "Pretty Puke가 〈Star Shopping〉 녹음 이듬해에 촬영한 초상이다."),
        object("juice-wrld-vmas-2018.webp", "Juice WRLD · 2018 MTV VMAs", "Juice WRLD · 2018년 MTV VMAs", "The awards appearance documents one public setting for the artist in the year of the single’s wider release.", "싱글이 널리 유통된 해에 시상식에 참석한 모습이다."),
        record("Lil Peep", "Star Shopping", "2015 · recording", "Peep’s restrained delivery leaves room for the repeating guitar figure.", "절제된 보컬 사이로 반복되는 기타 선율이 들린다.", "https://uk.lilpeep.com/products/star-shopping-7-lp"),
        record("Juice WRLD", "Lucid Dreams", "2018 · single", "The looping guitar and full-voiced hook make the narrator’s recurring thoughts audible.", "반복되는 기타와 힘 있는 후렴이 화자의 되풀이되는 생각을 표현한다.", "https://www.youtube.com/watch?v=mzB1VGEGcSU"),
        record("XXXTentacion", "Jocelyn Flores", "2017", "A hushed vocal loop and sparse beat frame an account of grief.", "낮게 반복되는 목소리와 간결한 비트 위로 슬픔의 서사가 전개된다.", "https://www.youtube.com/watch?v=C1D3G2VGQ_8"),
        document("2020 / 2021", "Mental health in popular rap lyrics", "Kresovich and colleagues coded lyrics. The following scene shows selected results from their sample.", "Kresovich 외는 가사의 표현을 분류하였다. 다음 장면에서 표본 분석 결과를 확인할 수 있다.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7921905/#t2"),
      ])),
    notes: `<p>In “Star Shopping,” attend to the space left by the repeating guitar and the relatively subdued voice. Juice WRLD’s “Lucid Dreams” returns to a guitar phrase too, but the much more projecting, sung hook gives thoughts about a breakup a different shape. XXXTentacion’s “Jocelyn Flores,” from <i>17</i> (2017), is another comparison. It sets grief against a soft recurring vocal fragment and a spare beat.</p>
      <p>These records make insecurity, grief and loneliness part of public performance. The voices in the songs tell us about how the lyrics and production express those experiences. Keep the discussion on the works and the narratives they construct. In classroom listening, take the pain seriously without treating self-destruction as an artistic prerequisite.</p>
      <p>The dates refer to different evidence. The Peep estate describes a 2015 recording, and the Juice WRLD official video documents the 2018 single period. For a separate question about changes in the frequency of these subjects, use the lyric study’s five-year sample of popular rap lyrics. It measures language in songs and leaves clinical diagnoses and listener outcomes outside its scope.</p>`,
  },
  "mental-health": {
    title: "Mental Health in Rap Lyrics",
    pages: focusPages("APPENDIX · THE EVIDENCE / JAMA PEDIATRICS", "부록 · 연구에서 확인한 변화", [
      visual("mental-health", "Mental Health in Rap Lyrics", "랩 가사와 정신건강",
        `<figure class="mental-chart"><div class="chart-legend"><span><i class="before"></i>1998</span><span><i class="after"></i>2018</span><span>${b("Share of each year’s top 25 songs", "각 연도 상위 25곡 중 비율")}</span></div>${[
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
      )}<div class="chart-axis"><span>0</span><span>25</span><span>50</span><span>75</span><span>100%</span></div><figcaption>${b("125 popular U.S. rap songs · First and last sampled years shown.<br>Kresovich et al. · Online 2020 / journal 2021 · Categories may overlap.", "미국 인기 랩 125곡 · 첫 조사연도와 마지막 조사연도 비교. Kresovich 외 · 온라인 2020 / 학술지 2021 · 표현 범주 중복 가능.")}</figcaption></figure>`),
      topic("mental-health-limits", "Lyrics Are Not Listener Outcomes", "가사 표현과 청취 효과의 구분",
        "The study measures references in song lyrics. It does not establish changes in listeners’ mental health, reduced stigma or harmful effects. The categories overlap and cannot be added together.",
        "이 연구는 가사 속 표현을 분석하였다. 청취자의 정신건강 변화나 낙인 완화·유해한 영향을 입증한 결과가 아니다. 표현 범주는 중복될 수 있으므로 비율을 합산할 수 없다."),
    ]),
    notes: `<p>This study analyzed 125 popular US rap songs: 25 songs from each of five years, 1998, 2003, 2008, 2013, and 2018. Two coders examined the lyrics. Comparing the first and last years, depression references rose from 16 to 32 percent, mental-health metaphors from 8 to 44 percent, and suicide references from zero to 12 percent.</p><p>These percentages describe the sampled songs. They are not rates of illness among young Americans or shares of all hip-hop. Categories overlap, so the percentages cannot simply be added. Most importantly, the study measured lyrical content, not whether listening improved or worsened mental health. Greater public expression is observable; its effects on stigma or behavior require different evidence.</p>`,
  },
  fusion: {
    title: "Genre Boundaries and Cultural Identity",
    pages: focusPages("APPENDIX · CROSS-GENRE RECORDS", "부록 · 장르를 넘나드는 음반", [
      topic("fusion", "“Old Town Road” on the Country Chart", "컨트리 차트의 〈Old Town Road〉",
        "Banjo-like plucking and trap drums share the original track. Billboard cited its musical criteria when it removed the song from Hot Country Songs in 2019.",
        "원곡에는 밴조를 닮은 발현음과 트랩 드럼이 공존한다. Billboard는 2019년 음악적 기준을 들어 이 곡을 Hot Country Songs 차트에서 제외하였다.",
        { media: art("lil-nas-x-vmas-2019.webp", "Lil Nas X backstage at the MTV VMAs · August 26, 2019", "MTV VMAs 무대 뒤의 Lil Nas X · 2019년 8월 26일", "portrait") }),
      topic("fusion-old-town-remix", "Billy Ray Cyrus and the Remix", "빌리 레이 사이러스와 리믹스",
        "The 2019 remix adds Billy Ray Cyrus’s voice to the original’s combination of country imagery and trap production.",
        "2019년 리믹스는 컨트리 이미지와 트랩 사운드를 결합한 원곡에 빌리 레이 사이러스의 목소리를 더하였다.",
        { notes: "<p>Compare the two versions as arrangements. The original appeared in late 2018. Lil Nas X described it as country trap, while critics raised questions about how race and access to country music shaped the debate.</p>" }),
      topic("fusion-whole-lotta-red", "Carti’s Whole Lotta Red", "Carti의 〈Whole Lotta Red〉",
        "On 2020’s <i>Whole Lotta Red</i>, Carti uses rasp and abrupt ad-libs. “Stop Breathing” sets those vocal choices against a forceful repeated beat.",
        "Carti는 2020년작 〈Whole Lotta Red〉에서 거친 발성과 짧은 애드리브를 활용한다. 〈Stop Breathing〉에서는 강하게 반복되는 비트 위로 이런 발성이 드러난다.",
        { media: art("playboi-carti-toronto-2016.webp", "Playboi Carti in Toronto · November 28, 2016", "토론토 무대의 Playboi Carti · 2016년 11월 28일", "portrait"),
          notes: "<p>The Toronto photograph predates the album. Compare the raspy delivery with the bright, dominant synth loop in the later “Miss the Rage.”</p>" }),
      topic("fusion-my-everything", "“My Everything” and Sample Drill", "〈My Everything〉과 샘플 드릴",
        "In B-Lovee’s 2021 “My Everything,” Cash Cobain cuts a familiar Mary J. Blige sample into a fast, syncopated drill arrangement.",
        "2021년 B-Lovee의 〈My Everything〉에서 Cash Cobain은 친숙한 메리 J. 블라이즈의 샘플을 잘라 빠르고 엇박이 두드러지는 드릴 비트에 얹었다.",
        { notes: "<p>Compare the role of the familiar sample with the shifting bass and low voice of Pop Smoke’s “Dior” (2019). These are selected recordings with different producers and histories.</p>" }),
    ], archive([
        object("lil-nas-x-vmas-2019.webp", "Lil Nas X · August 2019", "Lil Nas X · 2019년 8월", "The backstage photograph comes from later in the year of the country-chart dispute.", "컨트리 차트 논쟁이 벌어진 뒤 같은 해 열린 시상식의 무대 뒤 사진이다."),
        record("Lil Nas X", "Old Town Road", "2018 · original", "Hear the plucked loop and trap beat on the solo version in Columbia’s later catalog.", "Columbia의 후속 음반에 수록된 솔로 버전에서 발현음의 반복과 트랩 비트를 들을 수 있다.", "https://www.youtube.com/watch?v=9YpvNgCSaCU"),
        record("Lil Nas X feat. Billy Ray Cyrus", "Old Town Road (Remix)", "2019", "Cyrus adds a second vocal approach to the country–trap combination. This is the later remix discussed in the notes.", "사이러스가 컨트리와 트랩을 결합한 곡에 또 하나의 창법을 더한 후속 리믹스다.", "https://www.youtube.com/watch?v=r7qovpFAGrQ"),
        document("April 2019", "Billboard on the country charts", "Billboard’s trade publication discusses the initial chart entry, removal, airplay and genre categorization.", "Billboard의 업계지가 최초 차트 진입과 제외, 방송 실적, 장르 분류를 설명한다.", "https://www.worldradiohistory.com/Archive-All-Music/Billboard/00s/2019/Billboard-2019-04-13.pdf#page=21"),
        document("March 2019", "Lil Nas X on the chart controversy", "In a TIME interview, Lil Nas X discusses country trap and makes his own case for the song’s genre.", "Lil Nas X가 TIME 인터뷰에서 컨트리 트랩과 자기 곡의 장르에 관한 견해를 밝힌다.", "https://time.com/5561466/lil-nas-x-old-town-road-billboard/"),
        record("Pop Smoke", "Dior", "2019", "A low voice, shifting bass and sharp syncopation mark this Brooklyn drill example.", "낮은 보컬, 움직이는 저음, 뚜렷한 당김음이 특징인 브루클린 드릴 사례다.", "https://www.youtube.com/watch?v=oorVWW9ywG0"),
        record("Playboi Carti", "Stop Breathing · Whole Lotta Red", "2020", "Raspy attacks, ad-libs and a forceful repeated beat give the track its rough edge.", "거친 발성, 애드리브, 강하게 반복되는 비트가 곡의 질감을 형성한다.", "https://www.youtube.com/watch?v=JRK_in-dkRY"),
        record("Trippie Redd feat. Playboi Carti", "Miss the Rage", "2021", "A bright looping synth phrase takes up much of the beat’s space.", "밝게 반복되는 신스 구절이 비트의 중심을 이룬다.", "https://www.youtube.com/watch?v=lqrVRKlVLXM"),
        record("B-Lovee", "My Everything", "2021", "Cash Cobain sets a Mary J. Blige sample against a fast, syncopated drill beat.", "Cash Cobain은 Mary J. Blige의 샘플을 빠른 당김음의 드릴 비트와 결합한다.", "https://www.youtube.com/watch?v=_qQY0XdsqBk"),
        record("Cash Cobain & Bay Swag", "fisherrr", "2024", "A softer melodic approach illustrates one direction in New York drill.", "부드러운 멜로디는 뉴욕 드릴에서 선택한 한 가지 음악적 방향을 보여 준다.", "https://www.youtube.com/watch?v=KqXi4drGucY"),
      ])),
    notes: `<p>The original version appeared in late 2018. Its banjo-like plucked figure, country imagery and trap drums invite different judgments about the track. In March 2019 Billboard removed the original version from its Hot Country Songs chart. Billboard described a review of its genre fit, citing the track’s musical elements. Lil Nas X defended his own description of the song as country trap. In public debate, critics asked how race and the history of Black artists’ access to country music shaped genre classification. The fact of removal and the stated criteria can be established separately from claims about the decision-makers’ motives.</p>
      <p>The Billy Ray Cyrus remix followed. It adds a country performer’s voice to an already hybrid record. Compare the two versions as arrangements and ask what genres the listeners, rights holders and chart editors heard. A trade chart’s eligibility decision is one institutional classification with consequences for where the song appears.</p>
      <p>Other cases show musicians reshaping the sound itself. Pop Smoke’s “Dior” (2019) supplies a late-2010s Brooklyn drill comparison for B-Lovee’s “My Everything” (2021), which reworks a Mary J. Blige sample. Carti’s <i>Whole Lotta Red</i> (2020) and the dense synth loop of “Miss the Rage” (2021) give two reference points for the early-2020s rage sound. These are selected listening cases, with different producers and histories behind them.</p>`,
  },
  faith: {
    title: "Faith, Doubt, and Identity",
    pages: focusPages("APPENDIX · FAITH, IDENTITY & HIP-HOP", "부록 · 신앙, 정체성과 힙합", [
      topic("faith", "Gospel in “Jesus Walks”", "〈Jesus Walks〉에서 들리는 가스펠",
        "The choir-like sound and marching beat in Kanye West’s 2004 single bring questions of faith, sin and salvation into mainstream rap.",
        "카니예 웨스트의 2004년 싱글은 합창을 닮은 음색과 행진 비트를 통해 신앙·죄·구원의 질문을 주류 랩에 담았다.",
        { media: art("mahalia-jackson-amsterdam-1961.webp", "Mahalia Jackson · Concertgebouw, Amsterdam, April 23, 1961", "Mahalia Jackson · 1961년 4월 23일 암스테르담 콘세르트헤바우"),
          track: "jesus" }),
      topic("faith-coloring-book", "Group Singing on Coloring Book", "〈Coloring Book〉의 함께 부르는 목소리",
        "On “Blessings,” from Chance the Rapper’s 2016 <i>Coloring Book</i>, group singing and a repeated refrain evoke the sound of a congregation.",
        "Chance the Rapper의 2016년작 〈Coloring Book〉에 실린 〈Blessings〉에서는 여러 목소리가 후렴을 반복하며 회중의 노래를 연상시킨다.",
        { notes: "<p>Compare the sound of the group refrain here with the choir-like timbre on “Jesus Walks.” These are descriptions of the recordings’ musical vocabulary.</p>" }),
      topic("faith-jesus-is-king", "Worship on Jesus Is King", "〈Jesus Is King〉에 담긴 예배",
        "Kanye West’s 2019 <i>Jesus Is King</i> places Christian worship at the center through devotional themes and the Sunday Service Choir.",
        "카니예 웨스트의 2019년작 〈Jesus Is King〉은 신앙을 직접 드러낸 가사와 Sunday Service Choir를 통해 기독교 예배를 작품의 중심에 둔다.",
        { notes: "<p>Compare how the choir and devotional subject matter shape an entire album with the questions of faith and moral conflict in the earlier single “Jesus Walks.”</p>" }),
      topic("faith-five-percent", "Five Percenter Ideas in Rap", "랩에 나타난 Five Percent Nation의 사상",
        "Rakim describes how Five Percenter lessons informed his writing. Scholars also trace the movement’s vocabulary in Wu-Tang Clan’s recorded work.",
        "Rakim은 Five Percent Nation의 가르침이 자신의 작사에 준 영향을 설명하였다. 연구자들은 Wu-Tang Clan의 작품에서도 이 운동의 어휘를 분석한다.",
        { media: art("rakim-hamburg-1998.webp", "Rakim in Hamburg · June 3, 1998", "함부르크 무대의 Rakim · 1998년 6월 3일"),
          notes: "<p>Clarence 13X founded the Five Percent Nation after leaving the Nation of Islam. The organizations are historically connected and distinct. Attribute evidence to the artist who spoke or the recording being studied. A recorded reference alone cannot establish the affiliations of every performer.</p>" }),
    ], archive([
        object("mahalia-jackson-amsterdam-1961.webp", "Mahalia Jackson · Amsterdam, 1961", "Mahalia Jackson · 암스테르담, 1961년", "This performance documents a Black American gospel artist in concert and provides historical context for the church sounds heard elsewhere in the collection.", "미국 흑인 가스펠 아티스트의 공연 기록으로, 이 전시에 수록한 교회 음악의 역사적 배경을 보여 준다."),
        record("Mahalia Jackson", "Trouble of the World", "Columbia recording", "Listen to the long phrases and the rise and fall of intensity in Jackson’s solo gospel interpretation.", "잭슨의 가스펠 독창에서 길게 이어지는 구절과 강약의 변화를 들을 수 있다.", "https://www.youtube.com/watch?v=-BXigKjIrIc"),
        record("Kanye West", "Jesus Walks · The College Dropout", "2004", "Choral timbre and marching percussion give the song’s religious appeal a public voice.", "합창 음색과 행진풍 타악기가 신앙에 관한 호소를 두드러지게 한다.", "https://www.youtube.com/watch?v=1fpkdSfPzio"),
        record("Chance the Rapper", "Coloring Book", "2016", "On “Blessings,” group voices and the recurring refrain bring a congregational quality to the recording.", "〈Blessings〉의 여러 목소리와 반복 후렴이 회중이 함께 부르는 듯한 소리를 낸다.", "https://music.apple.com/us/album/coloring-book/1113239004"),
        record("Kanye West", "Jesus Is King", "2019", "The Sunday Service Choir and overtly devotional material place Christian worship at the center of the project.", "Sunday Service Choir와 신앙을 직접 드러내는 곡들이 기독교 예배를 음반의 중심에 둔다.", "https://music.apple.com/us/album/jesus-is-king/1484936940"),
        object("rakim-hamburg-1998.webp", "Rakim · Hamburg, 1998", "Rakim · 함부르크, 1998년", "A live portrait of an artist who has spoken publicly about Five Percent Nation lessons and his writing.", "Five Percent Nation의 가르침과 자신의 작사를 공개적으로 설명한 아티스트의 공연 사진이다."),
        document("2018", "Rakim on writing and the lessons", "Rakim describes the importance of the 120 Lessons to his sense of self and craft.", "Rakim이 자기 인식과 창작에서 120 Lessons가 지닌 의미를 설명한다.", "https://www.northcountrypublicradio.org/news/npr/642400564/rakim-reflects-on-his-life-in-hip-hop-and-what-happened-with-eric-b"),
        object("wu-tang-yo-mtv-raps-1992-95.webp", "Wu-Tang Clan · Yo! MTV Raps era, 1992–1995", "Wu-Tang Clan · Yo! MTV Raps 시기, 1992–1995년", "The credit gives a date range. The image identifies the group associated with the music Miyakawa studies.", "촬영 연도는 범위로 확인된다. Miyakawa가 연구한 작품을 발표한 그룹의 사진이다."),
        document("2005", "Five Percenter Rap", "Felicia Miyakawa connects recorded vocabulary, performance and sampling with the Five Percent Nation.", "Felicia Miyakawa는 랩의 어휘·공연·샘플링에 나타난 Five Percent Nation의 영향을 분석한다.", "https://iupress.org/9780253217639/five-percenter-rap/"),
        document("Archival guide", "Nation of Islam", "The National Archives documents a movement associated with Black religious identity and racial independence; it is distinct from the Five Percent Nation.", "미국 국가기록원은 흑인의 종교적 정체성·인종적 자립을 강조한 운동을 기록한다. Five Percent Nation과는 구분한다.", "https://www.archives.gov/research/african-americans/black-power/nation-of-islam"),
      ])),
    notes: `<p>Mahalia Jackson’s 1961 Amsterdam photo stands for an earlier gospel performance tradition. The archive links a separate Jackson recording. Treat its phrasing and vocal intensity as historical listening context, without attributing that recording to the rap tracks under discussion. In “Jesus Walks” (2004), the choir-like timbre and marching beat help put questions of faith and moral conflict in the foreground of a mainstream rap single.</p>
      <p>Chance the Rapper’s <i>Coloring Book</i> (2016) brings group singing and repeated refrains into tracks such as “Blessings.” In Kanye West’s <i>Jesus Is King</i> (2019), overt devotional themes and the Sunday Service Choir are part of a project organized around Christian worship. Use these works to compare subject matter and musical vocabulary. The examples describe each recording’s language and sound.</p>
      <p>The Nation of Islam and Five Percent Nation are historically connected and organizationally distinct. Clarence 13X founded the latter after leaving the former. Rakim has spoken publicly about how the Five Percenter lessons inform his craft, and Miyakawa’s scholarship analyzes Five Percenter references in work by artists including Wu-Tang Clan. Attribute the evidence to the artist who spoke or the recording being studied. It leaves the affiliations of other group members and the beliefs of Muslims more broadly outside the claim.</p>`,
  },
  global: {
    title: "From Export to Exchange",
    pages: focusPages("APPENDIX · GLOBAL HIP-HOP", "부록 · 세계의 힙합", [
      topic("global", "j-hope and J. Cole", "j-hope와 J. Cole",
        "On “on the street” (2023), South Korea’s j-hope and American rapper J. Cole take turns in Korean and English over a repeating whistle figure.",
        "2023년 〈on the street〉에서 한국의 j-hope와 미국의 J. Cole은 반복되는 휘파람 선율 위로 한국어와 영어 벌스를 주고받는다."),
      topic("global-nujabes", "Nujabes and CYNE", "Nujabes와 CYNE",
        "The 2005 track “Feather” pairs a piano-led beat by Japan’s Nujabes with verses from Cise Starr and Akin of the U.S. group CYNE.",
        "2005년 〈Feather〉는 일본의 Nujabes가 만든 피아노 중심 비트에 미국 그룹 CYNE의 Cise Starr와 Akin의 벌스를 결합하였다.",
        { media: art("shing02-new-york-2011.webp", "Separate performance: Shing02 · New York, September 24, 2011", "별도의 공연 사례: Shing02 · 2011년 9월 24일 뉴욕", "portrait"),
          notes: "<p>“Feather” appeared on <i>Modal Soul</i>. Shing02’s 2011 New York performance photograph documents a separate example of Japanese hip-hop in the United States. Use the official recording credits to identify the collaborators on “Feather.”</p>" }),
      topic("global-iam", "IAM and Sunz of Man", "IAM과 Sunz of Man",
        "Marseille’s IAM and U.S. group Sunz of Man share a beat and take turns in French and English on 1997’s “La saga.”",
        "마르세유의 IAM과 미국 그룹 Sunz of Man은 1997년 〈La saga〉에서 하나의 비트 위로 프랑스어와 영어 벌스를 주고받았다.",
        { media: art("iam-fete-humanite-2014.webp", "IAM at Fête de l’Humanité · September 13, 2014", "Fête de l’Humanité 무대의 IAM · 2014년 9월 13일"),
          notes: "<p>The release credits document the collaboration. The 2014 concert photograph documents a later IAM performance in France. These are specific relationships within wider national scenes.</p>" }),
    ], archive([
        record("IAM feat. Sunz of Man", "La saga", "1997", "French and English verses share a beat on IAM’s album from Marseille.", "마르세유 그룹 IAM의 음반에서 프랑스어와 영어 벌스가 같은 비트 위에 놓인다.", "https://www.youtube.com/watch?v=oK2uRn_uUqg"),
        object("iam-fete-humanite-2014.webp", "IAM · Fête de l’Humanité, 2014", "IAM · Fête de l’Humanité, 2014년", "This later concert documents IAM’s live presence in France. The official recording supplies the collaboration credit.", "이후 프랑스에서 열린 IAM의 공연이다. 협업 참여진은 공식 음원에서 확인할 수 있다."),
        record("Nujabes feat. Cise Starr & Akin", "Feather · Modal Soul", "2005", "A piano-led groove from Japan meets verses by two members of U.S. group CYNE.", "일본에서 제작한 피아노 중심의 그루브에 미국 그룹 CYNE 두 멤버의 랩이 더해졌다.", "https://www.youtube.com/watch?v=hQ5x8pHoIPA"),
        object("shing02-new-york-2011.webp", "Shing02 · New York, 2011", "Shing02 · 뉴욕, 2011년", "This New York concert documents a separate Japanese–U.S. performance connection alongside the cross-border record examples.", "음반 협업과 함께 살펴볼 수 있는 별도의 일본·미국 공연 교류 사례다."),
        record("j-hope and J. Cole", "on the street", "2023", "A relaxed beat and repeating whistle figure hold together turns in Korean and English.", "여유로운 비트와 반복되는 휘파람 선율이 한국어와 영어 벌스를 잇는다.", "https://www.youtube.com/watch?v=r6WbbU_lLCA"),
        document("Field research", "Japanese hip-hop", "Ian Condry’s work studies practices in Japan’s clubs, scenes and communities.", "Ian Condry는 일본의 클럽, 음악계, 공동체 활동을 연구하였다.", "https://globalcipher.org/wp-content/uploads/ghhs/vol3/issue1-2/ghhs.3.1-2.89_Condry.pdf"),
        document("2019", "AXL Beats on making drill abroad", "The London producer discusses U.S. and Canadian collaborations and the paths of his beats.", "런던 프로듀서가 미국·캐나다 아티스트와 협업한 과정과 비트의 유통 경로를 설명한다.", "https://www.complex.com/music/a/eric-skelton/drake-war-drill-producer-axl-beats-interview"),
        document("August 2024", "Breaking at Paris 2024", "The World DanceSport Federation records the events and medalists at the senior Olympic debut.", "세계댄스스포츠연맹은 성인 올림픽 첫 브레이킹 경기와 메달리스트를 기록하였다.", "https://www.worlddancesport.org/News/breaking-debut-paris-2024-olympics-3468"),
      ])),
    notes: `<p>Use the recording credits to make exchange visible. On 2023’s “on the street,” South Korean j-hope and American J. Cole take turns over the shared whistle figure. Nujabes’s “Feather,” released on <i>Modal Soul</i> in 2005, uses a piano-led beat and verses from Cise Starr and Akin of the U.S. group CYNE. Shing02’s 2011 concert photo is a separate document of Japanese hip-hop performance in the United States.</p>
      <p>For France, the recording is “La saga,” by Marseille’s IAM with U.S. group Sunz of Man in 1997. Its French and English verses make the collaboration audible. The photograph shows IAM performing in France in 2014. As in the Japanese case, the release credits and the concert photo document different events.</p>
      <p>The three examples name collaborators and give listeners specific musical evidence. A national scene has many other artists and histories, and these works establish particular relationships. The supplemental scene follows drill production back toward North America and distinguishes that exchange from breaking’s route into an international sports institution.</p>`,
  },
  contradictions: {
    title: "Greater Influence, Unresolved Tensions",
    pages: focusPages("APPENDIX · HIP-HOP AND U.S. INSTITUTIONS", "부록 · 힙합과 미국의 제도", [
      topic("contradictions", "A Record That Challenges Misogyny", "여성혐오에 맞선 음반",
        "Queen Latifah used a commercial release, 1993’s “U.N.I.T.Y.,” to speak against misogyny and abuse within and beyond hip-hop.",
        "퀸 라티파는 1993년 상업적으로 발매한 〈U.N.I.T.Y.〉에서 힙합 안팎의 여성혐오와 폭력을 비판하였다.",
        { media: art("queen-latifah-kennedy-center-honors-2023.webp", "Queen Latifah · Kennedy Center Honors dinner, December 2, 2023", "케네디센터 공로상 만찬의 Queen Latifah · 2023년 12월 2일") }),
      topic("contradictions-beats", "The Limits of a Celebrity Deal", "유명인의 거래가 보여 주는 범위",
        "Brand ownership created value that Apple acquired in 2014. A single celebrity deal leaves industry-wide ownership and income distribution unanswered.",
        "브랜드 소유로 형성된 사업 가치를 Apple이 2014년 인수하였다. 유명인의 단일 거래만으로 산업 전반의 소유나 소득 분포를 알 수는 없다.",
        { media: art("beats-headphones-2019.webp", "Beats headphones · photograph from May 2, 2019", "Beats 헤드폰 · 2019년 5월 2일 촬영", "contain"),
          notes: "<p>Apple acquired two Beats businesses. The 2019 photo shows a later product. Ask who owns the assets and how a larger company enters the picture.</p>" }),
      topic("contradictions-country-chart", "A Hit Meets a Genre Boundary", "히트곡이 마주한 장르의 경계",
        "“Old Town Road” reached a broad public in 2019 while its removal from Hot Country Songs raised questions about who gets classified as country.",
        "2019년 〈Old Town Road〉는 넓은 청중에게 인기를 얻었고, Hot Country Songs 차트에서 제외되면서 누가 컨트리로 분류되는지가 쟁점이 되었다.",
        { media: art("lil-nas-x-vmas-2019.webp", "Lil Nas X · MTV VMAs, August 26, 2019", "MTV VMAs의 Lil Nas X · 2019년 8월 26일", "portrait"),
          notes: "<p>Separate Billboard’s stated criteria from the public debate over genre and access for Black artists. A decision about one chart gives limited evidence about the motives of a wider industry.</p>" }),
    ], archive([
        document("2024 · later institutional evidence", "Access and platform dependence", "SoundCloud’s transparency report describes personalized recommendations and some commercial considerations. Direct upload expands access while discovery still depends on platform rules.", "SoundCloud의 투명성 보고서는 맞춤형 추천과 일부 상업적 고려를 명시한다. 직접 업로드 기회와 추천 규칙에 대한 의존이 함께 존재한다.", "https://pages.soundcloud.com/en/transparency-reports/resources/Recommendations_on_SoundCloud_Report_2024.06.25_English.pdf"),
        document("2015", "“Alright” in Cleveland", "Protesters singing the song demonstrate how a commercial recording can become collective political speech.", "시위대의 〈Alright〉 합창은 상업 음원이 집단의 정치적 발언에 쓰인 사례다.", "https://www.youtube.com/watch?v=Z6bNTun3ZXg"),
        document("2020 / 2021", "Mental-health language in sampled lyrics", "The authors discuss potential openness and reduced stigma, alongside concerns about harmful imitation. The lyric study does not measure listener effects or prove either outcome.", "연구진은 대화·낙인 완화의 가능성과 위험한 행동의 모방 우려를 함께 논의한다. 가사 분석으로 어느 쪽의 청취 효과도 입증하지는 않는다.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7921905/#t2"),
        document("2022", "California AB 2799", "A criminal-evidence rule addresses possible bias when creative expression is offered in court.", "형사 증거에 관한 규정은 창작물 제출 과정에서 생길 수 있는 편향을 고려한다.", "https://legiscan.com/CA/text/AB2799/id/2609269"),
        record("Queen Latifah", "U.N.I.T.Y.", "1993", "The recurring call for respect carries the record’s criticism of misogyny and abuse.", "존중을 요구하는 반복구가 여성혐오와 폭력에 대한 비판을 전한다.", "https://artsandculture.google.com/asset/u-n-i-t-y-video-0100/JgE594ZZ5puzEA"),
        document("May 2014", "Apple’s Beats acquisition announcement", "The announcement describes the acquisition of Beats Music and Beats Electronics.", "Apple은 Beats Music과 Beats Electronics의 인수 내용을 발표하였다.", "https://www.apple.com/newsroom/2014/05/28Apple-to-Acquire-Beats-Music-Beats-Electronics/"),
        document("March 2019", "Lil Nas X on genre and the charts", "The artist discusses his classification of “Old Town Road” as country trap.", "Lil Nas X는 〈Old Town Road〉를 컨트리 트랩으로 분류한 이유를 설명한다.", "https://time.com/5561466/lil-nas-x-old-town-road-billboard/"),
      ])),
    notes: `<p>The three cases in this section place creative agency next to different forms of institutional power. Queen Latifah’s 1993 “U.N.I.T.Y.” uses a commercial record to criticize misogyny and abuse. The photo shows her at the 2023 Kennedy Center Honors dinner. Apple’s 2014 Beats deal shows the value built through hip-hop entrepreneurship and then acquired by a larger company. That deal cannot measure how ownership or earnings are distributed across the industry. The photograph shows headphones in 2019.</p>
      <p>“Old Town Road” reached a broad public while Billboard removed its initial version from Hot Country Songs. The debate concerned genre classification and access for Black artists. Billboard’s criteria and the public criticism document different positions. A change in one chart supplies limited evidence about the reasons people and institutions classify music the way they do.</p>
      <p>Three more cases in the archive locate the tensions elsewhere. Cleveland protesters repurposed “Alright” in 2015, an example of public action rather than a measure of policy change. The 125-song study records changes in mental-health expression within its sample, with effects on listeners outside its design. California’s AB 2799 treats possible bias as an evidentiary issue where creative work is offered in criminal court. These six cases place artists, audiences, companies, chart editors, researchers and courts in view, each with a different role.</p>`,
  },
  timeline: {
    title: "America and Hip-Hop: Parallel Histories",
    pages: focusPages("APPENDIX · PARALLEL TIMELINE", "부록 · 병렬 연표", [
      decade("timeline", "1970s", "1970년대",
        "Deindustrialization · segregation · New York City fiscal crisis",
        "탈산업화 · 주거 분리 · 뉴욕 재정 위기",
        "The 1973 party · breaks · “Rapper’s Delight” (1979)",
        "1973년 파티 · 브레이크 · 〈Rapper’s Delight〉(1979)"),
      decade("timeline-1980s", "1980s", "1980년대",
        "Reagan era · tough policing · racial conflict",
        "레이건 시대 · 강경한 치안 정책 · 인종적 갈등",
        "“The Message” · political hip-hop · early gangsta rap",
        "〈The Message〉 · 정치적 힙합 · 초기 갱스터 랩"),
      decade("timeline-1990s", "1990s", "1990년대",
        "1992 Los Angeles unrest · MTV · consumer culture",
        "1992년 로스앤젤레스 소요 · MTV와 소비문화",
        "Boom bap · G-funk · women’s voices",
        "붐뱁 · 지펑크 · 여성 음악가의 자기표현"),
      decade("timeline-2000s", "2000s", "2000년대",
        "Brand economy · voter mobilization",
        "브랜드 경제 · 투표 독려와 정치적 참여",
        "The South · crunk · early trap · pop rap",
        "남부의 부상 · 크렁크 · 초기 트랩 · 팝 랩"),
      decade("timeline-2010s", "2010s", "2010년대",
        "Streaming · Black Lives Matter · online communities",
        "스트리밍 · 흑인 생명도 소중하다 운동 · 온라인 공동체",
        "Trap · SoundCloud · emo rap · 2018 Pulitzer",
        "트랩 · 사운드클라우드 · 이모 랩 · 2018년 퓰리처상"),
      decade("timeline-2020s", "2020s", "2020년대",
        "Platform dependence · creative-evidence laws · exchange",
        "플랫폼 의존 · 창작물 증거 법제 · 국제 교류",
        "Rage · sample drill · Paris 2024 breaking",
        "레이지 · 샘플 드릴 · 파리 2024 브레이킹"),
    ]),
    notes: `<p>This timeline places social and musical changes alongside one another. The periods overlap, and genres develop at different speeds in different places. Sharing a decade does not establish a single cause-and-effect relationship. These pages help us connect the themes of the presentation while preserving those distinctions.</p>`,
  },
  'southern-records': {
    title: "Four Cities, Different Sounds",
    pages: focusPages("APPENDIX · 1990s–2000s · THE SOUTHERN RECORD SHELF", "부록 · 1990–2000년대 · 남부의 음반과 지역 문화", [
      topic("southern-records", "Atlanta: Funk, Crunk, and Trap", "애틀랜타의 펑크·크렁크·트랩",
        "OutKast layered funk and experimental vocals. Lil Jon used shouted hooks, while T.I., Jeezy and Gucci Mane developed distinct early trap narratives.",
        "OutKast는 펑크와 실험적인 보컬을 겹쳤다. Lil Jon은 외치는 후렴을 활용했고, T.I.·Jeezy·Gucci Mane은 저마다 다른 초기 트랩 서사를 만들었다.",
        { media: art("outkast-2001.webp", "OutKast · Area:One, July 11, 2001", "OutKast · 2001년 7월 11일 Area:One 공연") }),
      topic("southern-records-houston", "Houston: DJ Screw and Mixtapes", "휴스턴의 DJ Screw와 믹스테이프",
        "DJ Screw slowed records and repeated fragments. Houston’s mixtapes connected local artists and audiences while developing a distinctive sound.",
        "DJ Screw는 음반을 느리게 틀고 일부 구절을 반복하였다. 휴스턴의 믹스테이프는 지역 음악가와 청중을 연결하며 독자적인 소리를 만들었다.",
        { notes: "<p>DJ Screw’s slowed playback and repetition alter the time and texture of an existing recording. The University of Houston archive pairs the history of <i>June 27th</i> with listening material.</p>" }),
      topic("southern-records-memphis", "Memphis: Three 6 Mafia", "멤피스의 Three 6 Mafia",
        "On <i>Mystic Stylez</i>, dark loops, recurring chants and programmed drums create a distinct Memphis example that later artists drew on for samples.",
        "〈Mystic Stylez〉의 어두운 루프, 반복되는 구호와 전자 드럼은 멤피스 랩의 한 사례이며, 후대 음악가의 샘플 재료가 되었다.",
        { media: art("three-six-mafia-2007.webp", "Three 6 Mafia: DJ Paul and Juicy J · 2007", "Three 6 Mafia의 DJ Paul과 Juicy J · 2007년"),
          notes: "<p>The performance portrait dates to 2007. Listen to the 1995 recording for the interaction of looping motifs and collective vocal hooks.</p>" }),
      topic("southern-records-new-orleans", "New Orleans: Bounce", "뉴올리언스의 바운스",
        "In New Orleans bounce, repeated rhythmic patterns leave space for call and response and invite the audience to join the dance.",
        "뉴올리언스 바운스는 반복 리듬 위에 문답식 호응이 들어갈 여지를 만들고, 관객이 춤으로 참여하도록 이끈다.",
        { notes: "<p>Dance floors, local labels and tapes built audiences across Southern cities. Bounce provides one listening example of how audience participation shapes the sound.</p>" }),
    ], archive([
        record('OutKast','Stankonia','2000','Dense funk, electronic textures and melodic storytelling; hear “Ms. Jackson.”','펑크·전자음 질감과 멜로디 중심의 서사. 〈Ms. Jackson〉 비교.','https://music.apple.com/us/album/stankonia/255836651'),
        record('OutKast','Speakerboxxx/The Love Below','2003','A double album contrasts Big Boi’s Southern rap and André 3000’s pop, funk and sung experimentation.','Big Boi의 남부 랩과 André 3000의 팝·펑크·노래 중심 실험을 대비한 이중 음반.','https://music.apple.com/us/album/speakerboxxx-the-love-below/1774796485'),
        record('T.I.','Trap Muzik','2003','Southern street narratives and programmed low end; “trap” names a local context as well as a later production vocabulary.','남부 거리의 서사와 프로그래밍된 저음. 트랩은 지역적 맥락과 후대 제작 어휘를 함께 지칭한다.','https://music.apple.com/us/album/trap-muzik-deluxe-version/1260772249'),
        record('Jeezy','Let’s Get It: Thug Motivation 101','2005','Gravelly delivery, emphatic ad-libs and spacious beats make the vocal rhythm prominent.','거친 목소리·강한 애드리브·여백이 있는 비트로 보컬 리듬을 강조한다.','https://music.apple.com/us/album/lets-get-it-thug-motivation-101/1440743075'),
        record('Lil Jon & The East Side Boyz','Kings of Crunk / Get Low','2002 album / 2003 single','Repeated shouted phrases invite the crowd to perform with the record. The album precedes the single’s 2003 chart breakthrough.','반복되는 외침을 통해 관객의 참여를 유도한다. 2002년 음반과 2003년 싱글의 확산 시점은 구분한다.','https://music.apple.com/us/album/kings-of-crunk/311288074'),
        record('Three 6 Mafia','Mystic Stylez','1995','Listen for horror-like textures, looping motifs and group chants rather than equating all Southern rap with one drum pattern.','공포영화와 유사한 질감·반복 모티프·집단 구호를 비교한다. 남부 랩 전체를 하나의 리듬으로 설명하지 않는다.','https://music.apple.com/us/album/mystic-stylez/332165657'),
        document('1996','DJ Screw · June 27th','The University of Houston’s archive pairs the tape’s history with listening material. Slowed playback and phrase repetition reshape familiar recordings.','휴스턴대학교 아카이브의 테이프 역사·감상 자료. 느린 재생과 구절 반복으로 기존 녹음의 느낌을 재구성한다.','https://exhibits.lib.uh.edu/s/dj-screw-records/page/june-27th'),
        object('outkast-2001.webp','OutKast · Area:One, 2001','OutKast · 2001년 Area:One 공연','A performance from the Stankonia period: national touring carried an Atlanta-based group to audiences beyond its local scene.','Stankonia 시기의 공연. 애틀랜타 그룹의 활동이 지역을 넘어 투어 관객에게 전달된 사례이다.')
      ])),
    notes: `<p>Southern hip-hop developed through local institutions rather than a single style moving southward from New York. Atlanta’s Dungeon Family groups, Houston’s tape scene, Memphis independent recordings and New Orleans bounce connected performers with different audiences. Major labels and national distribution later amplified these scenes.</p><p>OutKast’s Stankonia in 2000 and Speakerboxxx/The Love Below in 2003 show that Southern rap included melodic and formal experimentation as well as club records. Lil Jon’s crunk favors shouted participation. T.I.’s Trap Muzik, Gucci Mane’s Trap House and Jeezy’s Thug Motivation 101 belong to the early-2000s expansion of trap, but their voices and arrangements differ.</p><p>DJ Screw’s slowdown and repeated fragments alter the time and texture of existing recordings. Memphis recordings such as Three 6 Mafia’s Mystic Stylez use dark loops and collective vocal hooks. New Orleans bounce builds around rhythmic patterns and audience response. These descriptions are listening guides, not exclusive genre rules or a claim that each city invented every technique independently.</p>`
  },
  'politics-chain': {
    title: "Different Ways to Enter Politics",
    pages: focusPages("APPENDIX · POLITICS · THREE KINDS OF EVIDENCE", "부록 · 정치 · 서로 다른 참여의 근거", [
      topic("politics-chain", "Political Rap in Public", "공론장에 들어선 정치적 랩",
        "In 1989, an FBI official objected to N.W.A. while Public Enemy’s “Fight the Power” appeared in Spike Lee’s film.",
        "1989년 FBI 공보 담당자가 N.W.A.의 곡에 항의 서한을 보냈다. 같은 해 퍼블릭 에너미의 〈Fight the Power〉가 스파이크 리의 영화에 쓰였다.",
        { media: art("nwa-fbi-letter-1989.webp", "FBI public-affairs correspondence · 1989", "FBI 공보 담당자의 서한 · 1989년", "contain") }),
      topic("politics-chain-organize", "Organization beyond a Song", "노래를 넘어선 조직 활동",
        "Political attacks on rap coexisted with voter registration drives. Vote or Die made youth participation the focus of a public campaign in 2004.",
        "랩에 대한 정치권의 비판과 유권자 등록 운동이 같은 시기에 이어졌다. 2004년 Vote or Die는 청년의 참여를 공개 캠페인의 중심에 두었다.",
        { notes: `<p>The Stop the Violence Movement’s 1989 record tied music to organized advocacy. Rock the Vote began in 1990, and the Hip-Hop Coalition for Political Power ran a voter drive in 1996. Vote or Die was one prominent campaign in this longer history.</p><p>${original("https://transcripts.cnn.com/show/acd/date/2004-09-02/segment/01", "2004 interview record", "2004년 인터뷰 기록")}</p>` }),
      topic("politics-chain-participate", "Campaigns and Street Protest", "선거운동과 거리 시위",
        "Artists endorsed candidates in 2008 and 2012. A crowd’s use of “Alright” in 2015 shows how political participation also took shape outside elections.",
        "음악가들은 2008년과 2012년에 후보를 지지하였다. 2015년 시위 참가자들이 〈Alright〉를 함께 부른 사례는 선거 밖의 정치 참여를 보여 준다.",
        { media: art("jayz-obama-rally-2008.webp", "Jay-Z · Philadelphia, 2008", "Jay-Z · 2008년 필라델피아"),
          notes: "<p>Campaign photographs show public endorsements. Footage from Cleveland shows what listeners did with a record. Estimating votes or changes in policy requires different evidence.</p>" }),
    ]),
    notes: `<p>The trajectory is not a simple story in which angry musicians became respectable political supporters. Protest, institution-building, commercial promotion and party politics continued at the same time. Public Enemy’s work and N.W.A.’s police narratives posed different arguments, while politicians’ attacks on rap in the 1990s also differed in their claims.</p><p>The Stop the Violence Movement’s 1989 record connected music with organized advocacy. Rock the Vote was founded in 1990; the Hip-Hop Coalition for Political Power’s 1996 voter drive linked popular culture to registration. Vote or Die was one prominent 2004 initiative, not the first instance of hip-hop civic action.</p><p>Use the 2008 and 2012 images to identify artists’ public support for a candidate. Use the Cleveland footage to identify what listeners did with a record. Neither kind of evidence establishes an election’s causal outcome or a specific policy change.</p>`
  },
  'mainstream-records': {
    title: "Six Albums, Different Digital Sounds",
    pages: focusPages("APPENDIX · 2012–2018 · A DIGITAL RECORD COLLECTION", "부록 · 2012–2018년 · 디지털 시대의 음반 컬렉션", [
      topic("mainstream-records", "Chief Keef: Finally Rich", "Chief Keef의 〈Finally Rich〉",
        "On 2012’s <i>Finally Rich</i>, blunt repeated hooks and forceful programmed beats offer one reference point for Chicago drill.",
        "2012년작 〈Finally Rich〉의 직설적인 반복 후렴과 강한 전자 비트는 시카고 드릴의 한 사례이다.",
        { media: art("tr808-phoenix-museum-2019.webp", "The TR-808 in a museum · Phoenix, 2019", "박물관의 TR-808 · 2019년 피닉스", "contain") }),
      topic("mainstream-records-good-kid", "good kid, m.A.A.d city", "〈good kid, m.A.A.d city〉",
        "On Kendrick Lamar’s 2012 album, scenes and shifting narrators build a story about a young person and his surroundings.",
        "켄드릭 라마의 2012년작은 장면을 이어 붙이고 화자의 시점을 바꾸며 한 청년과 그가 사는 환경을 이야기한다.",
        { notes: "<p>Listen for skit-like transitions and who speaks in each scene. These are choices in narrative form tied to this particular record.</p>" }),
      topic("mainstream-records-ds2", "Future: DS2", "Future의 〈DS2〉",
        "Future’s pitch-shaped, partly sung phrasing adds melody to the long low end of the trap arrangements on 2015’s <i>DS2</i>.",
        "Future는 2015년작 〈DS2〉에서 음정을 가공한 창법으로 트랩 편곡의 길게 이어지는 저음에 멜로디를 더한다.",
        { notes: "<p>Hear the voice as a musical texture. Contrast the phrasing with Migos’s exchanges and ad-libs, which use the low end and subdivisions differently.</p>" }),
      topic("mainstream-records-butterfly", "To Pimp a Butterfly", "〈To Pimp a Butterfly〉",
        "On Kendrick Lamar’s 2015 album, jazz and funk playing sit alongside layered voices and political reflection.",
        "켄드릭 라마의 2015년작에서는 재즈와 펑크 연주, 겹겹이 쌓인 목소리, 정치적 성찰이 함께 들린다.",
        { media: art("kendrick-2015.webp", "Kendrick Lamar · Hollywood Palladium, 2015", "켄드릭 라마 · 2015년 할리우드 팔라디움"),
          notes: "<p>The recorded jazz and funk textures work with layered voices and narrative. This is the album that includes “Alright.”</p>" }),
      topic("mainstream-records-culture", "Migos: Culture", "Migos의 〈Culture〉",
        "On 2017’s <i>Culture</i>, triplet phrasing, quick hi-hats, vocal exchanges and ad-libs lend trap arrangements a conversational rhythm.",
        "2017년작 〈Culture〉에서는 셋잇단음 플로와 빠른 하이햇, 교대하는 목소리와 애드리브가 트랩 비트에 대화 같은 리듬을 더한다.",
        { notes: "<p>Compare the interaction among voices with Future’s pitch-shaped melodic delivery. Both give the voice a strong rhythmic role.</p>" }),
      topic("mainstream-records-astroworld", "Travis Scott: ASTROWORLD", "Travis Scott의 〈ASTROWORLD〉",
        "Layered voices, beat switches and spacious effects on 2018’s <i>ASTROWORLD</i> place rap and melody in shifting electronic sound spaces.",
        "2018년작 〈ASTROWORLD〉는 겹쳐 쌓은 보컬과 비트 전환, 넓은 공간 효과를 이용해 랩과 멜로디가 들리는 음향을 바꾸어 간다.",
        { notes: "<p>The original album year identifies the release being discussed. Official album links may point to a later digital edition of the record.</p>" }),
    ], archive([
        record('Chief Keef','Finally Rich','2012','“Love Sosa”: listen for the repeated hook, large drum accents and Young Chop’s dense arrangement.','〈Love Sosa〉의 반복 후렴·강한 드럼 강세·Young Chop의 밀도 높은 편곡.','https://music.apple.com/us/album/finally-rich/1444005836'),
        record('Kendrick Lamar','good kid, m.A.A.d city','2012','Skit-like transitions and shifting voices organize a story about a young person’s environment and choices.','짧은 극과 유사한 전환·목소리 변화로 환경과 선택에 관한 청년의 이야기를 조직한다.','https://music.apple.com/us/album/good-kid-m-a-a-d-city/1471263898'),
        record('Kendrick Lamar','To Pimp a Butterfly','2015','Listen for bass, jazz and funk instruments, layered voices and a larger political narrative.','베이스·재즈와 펑크의 악기·중첩된 보컬·정치적 서사를 비교한다.','https://music.apple.com/us/album/to-pimp-a-butterfly/1440871877'),
        record('Future','DS2','2015','Pitch-processed, partly sung phrases make the voice another texture within a low-end-heavy trap beat.','음정을 가공한 노래와 랩의 중간적 구절이 저음 중심 트랩 비트의 한 음색으로 작동한다.','https://music.apple.com/us/album/ds2/1017069216'),
        record('Migos','Culture','2017','Triplet phrasing, alternating voices and ad-libs give a trap arrangement a conversational rhythm.','셋잇단음 구절·교대하는 목소리·애드리브로 트랩 편곡에 대화와 유사한 리듬을 형성한다.','https://music.apple.com/us/album/t-shirt/1615495955'),
        record('Travis Scott','ASTROWORLD','2018','Changes of beat and sonic space link rap, melody and electronic processing.','비트와 음향 공간의 변화로 랩·멜로디·전자음 가공을 연결한다.','https://music.apple.com/us/album/astroworld/1421658111')
      ])),
    notes: `<p>These six albums show that digital production did not produce a single sound. Chief Keef’s Finally Rich offers a Chicago drill reference. Repeated phrases, dark textures and forceful drum accents are audible choices, not evidence that every Chicago recording sounds alike. Future’s pitch-processed melodic phrasing and Migos’s vocal exchanges offer different uses of trap’s low end and rhythmic subdivisions.</p><p>Kendrick Lamar’s good kid, m.A.A.d city builds scenes and changes points of view. To Pimp a Butterfly uses jazz and funk playing alongside layered vocal and political narratives. Travis Scott’s ASTROWORLD places rap and melody inside highly processed, changing sound spaces. These are listening observations tied to specific releases, not six exclusive genre categories.</p><p>The photograph identifies the TR-808 as a historical instrument. Contemporary producers can use digital samples and software emulations without owning one. The official album links lead to the digital releases. A digital reissue page may differ from an original pressing, so the displayed year identifies the original album.</p>`
  },
  "culture-tools": {
    title: "Turntables, Drum Machines, and Samplers",
    pages: focusPages("APPENDIX · WORKSHOP · PRODUCTION TOOLS", "부록 · 제작실 · 힙합의 도구", [
      topic("culture-tools", "Two Turntables", "턴테이블 두 대",
        "The DJ plays a break on one deck and cues it on the other. Switching between decks keeps the break going.",
        "DJ는 한 턴테이블에서 브레이크를 재생하는 동안 다른 쪽에서 시작점을 맞춘다. 두 음반을 번갈아 틀며 브레이크를 이어 간다.",
        { media: `<div class="early-decks"><div>${b("Deck A · play the break", "턴테이블 A · 브레이크 재생")}</div><span aria-hidden="true">⇄</span><div>${b("Deck B · cue the break", "턴테이블 B · 브레이크 대기")}</div></div>` }),
      topic("culture-tools-tr808", "TR-808 Drum Machine", "TR-808 드럼 머신",
        "Released in 1980, the TR-808 generates percussion sounds and lets a producer program them into repeating drum patterns.",
        "1980년 출시된 TR-808은 타악기 소리를 합성한다. 제작자는 그 소리를 배열해 반복되는 드럼 패턴을 만들 수 있다.",
        { media: art("roland-tr808-photo-2005.webp", "TR-808 · May 15, 2005 · Place unrecorded", "TR-808 · 2005년 5월 15일 · 장소 미상"),
          notes: "<p>Producers also sampled or emulated the TR-808’s drum sounds. The pictured hardware was photographed in 2005.</p>" }),
      topic("culture-tools-mpc2000", "MPC2000 Sampler", "MPC2000 샘플러",
        "On this later sampler and sequencer, producers can assign pieces of recorded audio to pads and arrange them into a new rhythm.",
        "후대의 샘플러 겸 시퀀서인 MPC2000은 녹음에서 잘라 낸 소리를 패드에 배치하고 그 소리로 새 리듬을 만들 수 있게 한다.",
        { media: art("akai-mpc2000-photo-2005.webp", "MPC2000 · Feb. 6, 2005 · Place unrecorded", "MPC2000 · 2005년 2월 6일 · 장소 미상"),
          notes: "<p>Compare the use of recorded audio here with the synthesized percussion of the TR-808. The MPC2000 is an example of a later sampler and is pictured in 2005.</p>" }),
    ], archive([
        object("grandmaster-flash-1999.webp", "Grandmaster Flash · Mar. 9, 1999 · Place unrecorded", "그랜드마스터 플래시 · 1999년 3월 9일 · 장소 미상", "A later photograph of a DJ working at the turntables.", "DJ가 턴테이블을 조작하는 후대 사진이다."),
        object("tr808-phoenix-museum-2019.webp", "Roland TR-808 · Aug. 30, 2019 · Musical Instrument Museum, Phoenix, Arizona", "롤랜드 TR-808 · 2019년 8월 30일 · 애리조나주 피닉스 악기박물관", "The museum object displays the step controls used to program patterns.", "박물관 소장품에서 리듬 패턴을 입력하는 버튼을 볼 수 있다."),
        object("akai-mpc2000-photo-2005.webp", "Akai MPC2000 · Feb. 6, 2005 · Place unrecorded", "아카이 MPC2000 · 2005년 2월 6일 · 장소 미상", "The pads can play audio loaded into the sampler.", "패드를 눌러 샘플러에 불러온 녹음을 재생할 수 있다."),
        document("1980", "Roland’s TR-808 history", "The manufacturer describes the drum machine’s launch and later use of its sounds.", "제조사가 드럼머신의 출시와 이후 음색 활용을 설명한다.", "https://www.roland.com/uk/groovebox/hiphop/"),
      ])),
    notes: `<p>Imagine the drum break is playing on deck A. While the audience hears it, the DJ cues the start of a break on deck B. Switching to B gives the DJ time to cue A again. Two copies of a record allow the same passage to repeat in this manner. A beat is the rhythmic backing, and flow is how the rapper places syllables and pauses against it.</p>
      <p>The TR-808, launched in 1980, synthesizes percussion and lets a producer program a pattern. Producers can also sample or emulate those sounds. The pictured MPC2000 is a later sampler and sequencer. It illustrates how a producer can take pieces of recorded audio, assign them to pads and arrange a new rhythm. The photographs show those machines in 2005.</p>`,
  },
  "bronx-city": {
    title: "The Bronx Through Public Records",
    pages: focusPages("APPENDIX · CITY ARCHIVE · HOUSING AND TRANSPORT", "부록 · 도시 기록 · 주거와 교통", [
      topic("bronx-city", "Industrial Jobs Decline", "줄어드는 산업 일자리",
        "By the 1950s, industrial employment was already declining. Housing discrimination and disinvestment restricted choices for many South Bronx residents.",
        "1950년대에 산업 일자리는 이미 줄어들고 있었다. 주거 차별과 투자 감소로 사우스 브롱크스의 많은 주민은 주거 선택에 제약을 받았다.",
        { media: art("south-bronx-tenement-1973.webp", "Tenement incinerator in use · May 1973 · South Bronx", "가동 중인 공동주택 소각로 · 1973년 5월 · 사우스 브롱크스") }),
      topic("bronx-city-expressway", "The Cross Bronx Expressway", "크로스 브롱크스 고속도로",
        "Construction between 1948 and 1972 displaced thousands of people and divided parts of neighborhoods in the Bronx.",
        "1948년부터 1972년까지 이어진 공사로 수천 명이 살던 곳을 떠났고 브롱크스의 일부 동네가 나뉘었다.",
        { media: art("cross-bronx-interchange-1973.webp", "Cross Bronx Expressway interchange · May 1973 · New York City", "크로스 브롱크스 고속도로 교차로 · 1973년 5월 · 뉴욕"),
          notes: "<p>The interchange frames the borough as a transportation system. Use the city transportation department’s history for the evidence about construction and displacement.</p>" }),
      topic("bronx-city-fiscal-crisis", "New York’s Fiscal Crisis", "뉴욕시의 재정 위기",
        "In 1975, New York City cut spending under emergency oversight. The fiscal crisis came after the Sedgwick Avenue party of 1973.",
        "1975년 뉴욕시는 비상 재정 감독 아래 지출을 줄였다. 재정 위기는 1973년 세지윅 애비뉴 파티 이후에 일어났다.",
        { media: art("south-bronx-residents-1977.webp", "President Carter greets residents · Oct. 5, 1977 · South Bronx, New York City", "주민들과 만난 카터 대통령 · 1977년 10월 5일 · 뉴욕 사우스 브롱크스"),
          notes: "<p>The federal audit records the 1975 crisis. The photo shows President Carter’s later visit in 1977. Residents also formed organizations to defend and rebuild housing.</p>" }),
    ], archive([
        object("cross-bronx-1973-74.webp", "Third Avenue Elevated over the expressway · Nov. 1973–Jan. 1974 · Bronx, New York City", "고속도로 위의 서드 애비뉴 고가철도 · 1973년 11월–1974년 1월 · 뉴욕 브롱크스", "An engineering archive shows a highway and older rail infrastructure occupying the same corridor.", "공학 기록 사진에서 한 구간을 가로지르는 고속도로와 기존 철도 시설을 함께 볼 수 있다."),
        object("bronx-subway-harlem-river-1974.webp", "Subway crossing into the Bronx · May 1974 · Broadway Bridge, New York City", "브롱크스로 들어가는 지하철 · 1974년 5월 · 뉴욕 브로드웨이 브리지", "This transit photograph shows another route linking the Bronx with the rest of the city.", "브롱크스와 뉴욕의 다른 지역을 연결하는 교통로를 보여 준다."),
        object("south-bronx-tenement-1973.webp", "Tenement incinerator in use · May 1973 · South Bronx, New York City", "가동 중인 공동주택 소각로 · 1973년 5월 · 뉴욕 사우스 브롱크스", "The federal photographer recorded an operating building incinerator.", "연방정부 사진가가 가동 중인 건물 소각로를 기록하였다."),
        object("south-bronx-housing-1977.webp", "Officials tour housing conditions · Oct. 5, 1977 · South Bronx, New York City", "주거 현장을 둘러보는 공직자들 · 1977년 10월 5일 · 뉴욕 사우스 브롱크스", "HUD Secretary Patricia Harris, President Jimmy Carter and Mayor Abraham Beame toured the area.", "퍼트리샤 해리스 주택도시개발부 장관, 지미 카터 대통령, 에이브러햄 빔 시장이 지역을 둘러보았다."),
        document("1948–1972", "Cross Bronx Expressway history", "New York City’s transportation department documents construction, displacement and divided neighborhoods.", "뉴욕시 교통부가 공사와 주민 이주, 생활권 단절을 기록하였다.", "https://www.nyc.gov/html/dot/downloads/pdf/reimagine-cross-bronx-final-vision.pdf#page=6"),
        document("1975", "Federal audit of the city’s fiscal crisis", "The audit describes municipal spending cuts and New York State’s role in emergency financing and oversight.", "연방 감사보고서는 시 예산 삭감과 뉴욕주의 비상 자금 지원 및 감독을 기록하였다.", "https://www.gao.gov/assets/ggd-77-40.pdf#page=12"),
        document("Postwar decades", "South Bronx housing exhibition", "The Museum of the City of New York traces migration, housing abandonment and organizing by residents.", "뉴욕시립박물관은 인구 이주, 방치된 주택, 주민 조직의 활동을 다룬다.", "https://www.mcny.org/exhibition/south-bronx"),
      ])),
    notes: `<p>After World War II, many Puerto Rican migrants and Black migrants from the American South settled in the South Bronx. Discrimination and disinvestment restricted housing choices, and the city’s industrial employment declined. The Cross Bronx Expressway displaced thousands of people during construction and separated parts of neighborhoods. The 1975 fiscal emergency and the 1977 presidential visit were later episodes in this longer history.</p>
      <p>Look for the perspective of each photograph. The interchange frames the borough as a transportation system, while the presidential visit brings residents into view. The tenement image in the archive specifically records an operating incinerator. Residents also formed organizations to defend and rebuild housing. Their organizing helps explain the borough as a place where people made decisions about their own communities.</p>`,
  },
  "break-to-record": {
    title: "From the Break to the Record",
    pages: focusPages("APPENDIX · WORKSHOP · LIVE MIX AND STUDIO REPLAY", "부록 · 제작실 · 라이브 믹스와 스튜디오 재연주", [
      topic("break-to-record", "Live Break", "라이브 브레이크",
        "Switching between turntables lets a DJ repeat a passage in real time, keeping the same break available for dancers.",
        "DJ는 턴테이블을 번갈아 틀어 공연 중 같은 구절을 반복하고 댄서가 브레이크에 맞춰 계속 춤출 수 있도록 한다.",
        { media: loop(["A", "B", "A", "B"]) }),
      topic("break-to-record-sample", "Sample", "샘플",
        "A sampler captures part of an existing recording. A producer can repeat it or rearrange pieces of the recorded sound.",
        "샘플러는 기존 녹음의 일부를 가져온다. 제작자는 그 소리를 반복하거나 잘라 내어 새로 배열할 수 있다.",
        { media: loop(["●", "●", "●", "●"]), notes: "<p>The diagram is a schematic for audio reuse. Copying recorded audio can implicate both the recording and the underlying composition.</p>" }),
      topic("break-to-record-replay", "Replay", "재연주",
        "A replay records a musical phrase anew. For “Rapper’s Delight,” Chip Shearin replayed the bass line from Chic’s “Good Times.”",
        "재연주는 같은 음악 구절을 새로 연주해 녹음하는 방식이다. 칩 시어린은 〈Rapper’s Delight〉에서 시크의 〈Good Times〉 베이스 선율을 재연주하였다.",
        { media: loop(["♪", "♪", "♪", "♪"]), track: "delight",
          notes: "<p>Listen for the bass phrase as different MCs enter. The term interpolation can refer to re-performing a recognizable musical idea. The loop diagram contains no waveform or measurement from either recording.</p>" }),
    ], archive([
        document("1977 instrument", "Chip Shearin’s Fender Precision Bass", "The Rock & Roll Hall of Fame collection links this bass guitar to the studio replay.", "로큰롤 명예의 전당 소장품에서 스튜디오 재연주에 쓰인 베이스 기타를 확인할 수 있다.", "https://artsandculture.google.com/asset/chip-shearin-1977-fender-precision-bass-guitar-fender/owE4VasCEqU0Vg?hl=en"),
        document("1979 recording", "National Recording Registry essay", "The essay describes the single’s studio production and commercial reach.", "미국 의회도서관 해설에서 싱글의 스튜디오 제작과 상업적 확산을 다룬다.", "https://www.loc.gov/static/programs/national-recording-preservation-board/documents/RappersDelight.pdf"),
        record("The Sugarhill Gang", "Rapper’s Delight", "1979", "Follow the bass phrase as different MCs enter over the groove.", "MC가 바뀌는 동안 이어지는 베이스 구절에 주목한다.", "https://www.youtube.com/watch?v=mcCK99wHrk0"),
      ])),
    notes: `<p>These are three distinct operations. Alternating turntables extends a break during a live performance. A sampler captures audio from an existing recording and can repeat or rearrange it. A replay, often called an interpolation when a musical phrase is re-performed, makes fresh audio from a recognizable musical idea.</p>
      <p>Chip Shearin replayed Chic’s “Good Times” bass line in the session for “Rapper’s Delight.” The recurring phrase made room for shifting rhymes while preserving the feel of a dance groove. The loop diagram is an original teaching schematic and presents the operations conceptually. It contains no measurements or waveform from either song.</p>`,
  },
  "eighties-records": {
    title: "Rap on Stage, on Screen, and on Record",
    pages: focusPages("APPENDIX · RECORD ROOM · 1980s TO 1990", "부록 · 음반실 · 1980년대부터 1990년까지", [
      topic("eighties-records", "Run-DMC from Stage to MTV", "공연 무대에서 MTV로 진출한 Run-DMC",
        "A 1984 Oakland booking shows live rap traveling between cities. In 1986, “Walk This Way” with Aerosmith reached rock audiences through MTV.",
        "1984년 오클랜드 공연은 라이브 랩이 여러 도시를 오갔음을 보여 준다. 1986년 Aerosmith와 협업한 〈Walk This Way〉는 MTV를 통해 록 청중과 만났다.",
        { media: art("run-dmc-uncle-jams-army-ticket-1984.webp", "Concert ticket · Aug. 10, 1984 · Oakland Convention Center", "공연 표 · 1984년 8월 10일 · 오클랜드 컨벤션 센터", "contain") }),
      topic("eighties-records-public-enemy", "Public Enemy from Film to Album", "영화에서 음반으로 이어진 Public Enemy",
        "Public Enemy made “Fight the Power” for Spike Lee’s 1989 film <i>Do the Right Thing</i>. It appeared on their 1990 album <i>Fear of a Black Planet</i>.",
        "퍼블릭 에너미는 스파이크 리의 1989년 영화 〈Do the Right Thing〉을 위해 〈Fight the Power〉를 만들었다. 이 곡은 1990년 음반 〈Fear of a Black Planet〉에 실렸다.",
        { media: art("public-enemy-malmo-1991.webp", "Flavor Flav · 1991 · Slakthuset, Malmö, Sweden", "플레이버 플라브 · 1991년 · 스웨덴 말뫼 슬락트후세트"),
          notes: "<p>The song recurs throughout the film. Its subsequent album release and the 1991 performance photo from Malmö show other ways the group reached audiences.</p>" }),
    ], archive([
        object("run-dmc-music-express-1986.webp", "Run-D.M.C. · 1986 · Place unrecorded", "런 디엠씨 · 1986년 · 장소 미상", "This publicity-era portrait shows the group in the year of Raising Hell.", "〈Raising Hell〉을 발표한 해의 그룹 사진이다."),
        object("run-dmc-uncle-jams-army-ticket-1984.webp", "Concert ticket · Aug. 10, 1984 · Oakland Convention Center, California", "공연 표 · 1984년 8월 10일 · 캘리포니아주 오클랜드 컨벤션 센터", "Run-D.M.C. and Uncle Jam’s Army share the bill, an example of rap’s cross-regional live network.", "런 디엠씨와 엉클 잼스 아미가 함께 이름을 올린 표는 지역을 잇는 공연망의 사례이다."),
        object("adidas-superstar-2008.webp", "Adidas Superstar sneakers · Apr. 28, 2008 · Place unrecorded", "아디다스 슈퍼스타 운동화 · 2008년 4월 28일 · 장소 미상", "A later photograph illustrates the shoe style Run-DMC helped popularize.", "런 디엠씨가 알리는 데 기여한 운동화 스타일을 보여 주는 후대 사진이다."),
        record("Run-DMC", "Raising Hell", "1986", "Aerosmith’s official retrospective describes the “Walk This Way” collaboration and music video.", "에어로스미스의 공식 회고 자료에서 〈Walk This Way〉의 협업과 뮤직비디오를 소개한다.", "https://www.aerosmith.com/news/40-years-of-walk-this-way-with-run-dmc"),
        document("1986", "Run-DMC and adidas", "The brand’s retrospective recounts the relationship between the song “My Adidas” and the endorsement.", "브랜드의 회고 자료는 〈My Adidas〉와 후원 계약의 관계를 설명한다.", "https://company.adidas.com/en/magazine/innovation/the-history-of-adidas-a-background-of-collaboration-and-innovation"),
        record("N.W.A.", "Straight Outta Compton", "1988", "Compare this title-track video’s setting and presentation with the cross-genre staging of “Walk This Way.”", "타이틀곡 영상의 배경과 연출을 장르 간 협업을 보여 준 〈Walk This Way〉 영상과 비교한다.", "https://www.youtube.com/watch?v=TMZi25Pq3T8"),
        record("Public Enemy", "Fear of a Black Planet", "1990", "Hear the album version of “Fight the Power” after considering the song’s role in Spike Lee’s 1989 film.", "스파이크 리의 1989년 영화에서 곡의 역할을 살핀 뒤 〈Fight the Power〉 음반 버전을 듣는다.", "https://www.youtube.com/watch?v=jRJKjiCtVco"),
      ])),
    notes: `<p>The 1984 Oakland ticket shows that live rap was already traveling between cities. On Raising Hell in 1986, Run-DMC’s “Walk This Way” collaboration with Aerosmith carried rap into rock audiences through MTV. “My Adidas” and the shoe endorsement were a separate route into brand marketing. The group held a place in neighborhood style as well as national entertainment.</p>
      <p>Public Enemy’s “Fight the Power” served as a recurring musical presence in Spike Lee’s Do the Right Thing in 1989, then appeared on Fear of a Black Planet in 1990. The Malmö performance photo is from 1991. It shows how the group also reached a live audience abroad.</p>
      <p>In this period, producers worked with drum machines and increasingly with samples. The punch of kicks and snares and the textures of repeated samples later became familiar markers of boom bap. Listening for those choices helps distinguish musical production from the political labels applied to lyrics.</p>`,
  },
  "la-1992": {
    title: "Los Angeles in 1992",
    pages: focusPages("APPENDIX · CITY ARCHIVE · LOS ANGELES", "부록 · 도시 기록 · 로스앤젤레스", [
      topic("la-1992", "The Rodney King Video", "로드니 킹 구타 영상",
        "In March 1991, a bystander filmed police beating Rodney King. The video brought evidence of police violence to television audiences.",
        "1991년 3월, 한 시민이 경찰이 로드니 킹을 구타하는 장면을 촬영하였다. 방송을 통해 시청자에게 경찰 폭력의 증거가 공개되었다.",
        { notes: "<p>Compare the role of the bystander’s video with the written court and commission records in the archive. Each medium documents a different part of the history.</p>" }),
      topic("la-1992-state-verdict", "The April 1992 State Verdict", "1992년 4월 주 형사재판 평결",
        "The state trial ended with acquittals on most counts and a deadlock on one count. Unrest followed the verdict.",
        "주 형사재판에서는 대부분의 혐의에 무죄 평결이 나왔고, 한 혐의에 대해서는 배심원 합의가 이루어지지 않았다. 평결 이후 소요가 이어졌다.",
        { notes: "<p>The Supreme Court opinion in <i>Koon v. United States</i> distinguishes the state verdict from the subsequent federal civil-rights trial, which ended with two convictions and two acquittals.</p>" }),
      topic("la-1992-unrest", "The Los Angeles Unrest", "로스앤젤레스 소요",
        "The National Guard deployed during the unrest. A federal civil rights commission examined the longer context of racial discrimination, poverty and distrust over policing.",
        "소요 기간에 주방위군이 투입되었다. 연방 민권위원회는 인종차별, 빈곤, 치안에 대한 불신이 이어져 온 배경을 조사하였다.",
        { media: art("la-unrest-national-guard-1992.webp", "California Army National Guard · April 1992 · Los Angeles", "캘리포니아 육군 주방위군 · 1992년 4월 · 로스앤젤레스") }),
      topic("la-1992-the-chronic", "The Chronic in 1992", "1992년의 〈The Chronic〉",
        "Dr. Dre’s <i>The Chronic</i> documents production and performance choices from the Los Angeles music scene in the same year as the unrest.",
        "Dr. Dre의 〈The Chronic〉은 소요가 일어난 해에 로스앤젤레스 음악계에서 나온 음반으로, 당시의 제작과 공연 방식을 들려준다.",
        { notes: "<p>The album is evidence of the music and personas artists circulated. Historical and legal sources address the causes of the unrest.</p>" }),
    ], archive([
        object("la-unrest-national-guard-1992.webp", "California Army National Guard · April 1992 · Los Angeles, California", "캘리포니아 육군 주방위군 · 1992년 4월 · 캘리포니아주 로스앤젤레스", "The image documents Guard deployment on city streets during the unrest.", "소요 당시 로스앤젤레스 거리에 배치된 주방위군을 기록한 사진이다."),
        object("la-unrest-troop-airlift-1992.webp", "Troop airlift · May 1, 1992 · Aircraft en route from Fort Ord to MCAS El Toro, California", "병력 공수 · 1992년 5월 1일 · 캘리포니아주 포트 오드에서 엘 토로 해병대 항공기지로 향하는 항공기", "The photograph records a deployment in transit.", "병력을 항공기로 이동시키는 과정을 기록하였다."),
        object("rodney-king-verdict-doj-report-1992.webp", "Aftermath of the King verdict · Oct. 7, 1992 · U.S. Department of Justice, New England Regional Office", "킹 사건 평결 이후 상황 보고 · 1992년 10월 7일 · 미국 법무부 뉴잉글랜드 지역 사무소", "The Community Relations Service tracked responses in New England.", "미국 법무부 공동체관계국이 뉴잉글랜드 지역의 반응을 기록하였다."),
        document("1996 opinion", "Koon v. United States", "Pages 85–88 distinguish the beating, the state verdict and the subsequent federal civil-rights trial.", "판결문 85–88쪽은 구타 사건, 주 형사재판의 평결, 후속 연방 민권재판을 구분한다.", "https://tile.loc.gov/storage-services/service/ll/usrep/usrep518/usrep518081/usrep518081.pdf"),
        document("1999 report", "Federal civil rights commission review", "The commission discusses racial discrimination, poverty and the longer history of conflict over policing.", "연방 민권위원회가 인종 차별, 빈곤, 치안을 둘러싼 장기간의 갈등을 검토하였다.", "https://www.usccr.gov/files/historical/1999/99-014.pdf"),
        record("Dr. Dre", "The Chronic", "1992", "The album captures production and performance choices from the same metropolitan area and year.", "같은 도시권에서 같은 해에 이루어진 제작과 공연 양식을 들을 수 있다.", "https://music.apple.com/us/album/the-chronic/1668460963"),
      ])),
    notes: `<p>A bystander’s recording of the March 1991 beating made police violence visible to television audiences. In April 1992, the state trial ended with acquittals on most counts and a deadlock on one. Unrest followed. A separate federal civil-rights trial later ended with two officers convicted and two acquitted.</p>
      <p>The civil rights commission places the unrest in a longer context of racial discrimination, poverty and distrust over policing. The street photograph documents Guard deployment, while the separate federal report follows responses in New England. The documents show how a local event became a national political issue.</p>
      <p>Record circulation is another part of the media history of early-1990s Los Angeles. The Chronic is a contemporary cultural record of its music scene. Its grooves and personas are evidence about what artists put into circulation. Establishing the causes of unrest calls for historical and legal evidence of a different kind.</p>`,
  },
  women: {
    title: "Women’s Voices in 1990s Hip-Hop",
    pages: focusPages("APPENDIX · RECORD ROOM · VOICE AND PERSPECTIVE", "부록 · 음반실 · 목소리와 관점", [
      topic("women", "Queen Latifah: “U.N.I.T.Y.”", "퀸 라티파의 〈U.N.I.T.Y.〉",
        "In 1993’s “U.N.I.T.Y.,” Queen Latifah uses a recurring call for respect to confront harassment, misogyny and violence.",
        "퀸 라티파는 1993년 〈U.N.I.T.Y.〉에서 존중을 요구하는 구절을 반복하며 괴롭힘과 여성혐오, 폭력을 비판하였다.",
        { media: art("queen-latifah-kennedy-center-honors-2023.webp", "Queen Latifah · Dec. 2, 2023 · U.S. Department of State, Washington, D.C.", "퀸 라티파 · 2023년 12월 2일 · 워싱턴 D.C. 미국 국무부") }),
      topic("women-lauryn-hill", "Lauryn Hill: Singing and Rapping", "로린 힐의 노래와 랩",
        "On <i>The Miseducation of Lauryn Hill</i> (1998), Hill moves between singing and rapping. The record won Album of the Year in 1999.",
        "로린 힐은 1998년작 〈The Miseducation of Lauryn Hill〉에서 노래와 랩을 오간다. 이 음반은 1999년 그래미 올해의 앨범상을 받았다.",
        { media: art("lauryn-hill-central-park-2005.webp", "Lauryn Hill · Central Park, New York City · 2005", "로린 힐 · 2005년 · 뉴욕 센트럴파크"),
          notes: "<p>The photograph shows a later appearance. The official recording and the Recording Academy’s award record support different claims about the album’s sound and recognition.</p>" }),
      topic("women-salt-n-pepa", "Salt-N-Pepa: “Shoop”", "솔트 앤 페파의 〈Shoop〉",
        "Salt-N-Pepa use humor and a woman’s point of view to express desire. In the 1993 song, the performers take the initiative and switch voices.",
        "솔트 앤 페파는 1993년 〈Shoop〉에서 여성 화자의 유머로 욕망을 표현한다. 직접 이야기를 이끌며 번갈아 목소리를 내는 방식이 드러난다.",
        { notes: "<p>Compare who sets the terms of the story here and in “U.N.I.T.Y.” The recordings let us compare forms of self-expression. Assessing shifts in audience attitudes takes other evidence.</p>" }),
    ], archive([
        record("Queen Latifah", "U.N.I.T.Y. · Black Reign", "1993", "The Rock Hall’s video object accompanies a song that addresses harassment and abuse.", "로큰롤 명예의 전당의 영상 자료에서 괴롭힘과 폭력을 다룬 곡을 확인한다.", "https://artsandculture.google.com/asset/u-n-i-t-y-video-0100/JgE594ZZ5puzEA"),
        record("Salt-N-Pepa", "Shoop · Very Necessary", "1993", "Listen for how the performers take the initiative and switch voices.", "화자들이 주도권을 잡고 목소리를 교대하는 방식에 주목한다.", "https://www.youtube.com/watch?v=4vaN01VLYSQ"),
        record("Lauryn Hill", "The Miseducation of Lauryn Hill", "1998", "The official “Everything Is Everything” recording offers a way into the album’s mix of rap and melody.", "〈Everything Is Everything〉의 공식 음원에서 음반이 랩과 멜로디를 결합하는 방식을 들을 수 있다.", "https://www.youtube.com/watch?v=g_BMBFR-0nI"),
        document("1999", "Grammy Album of the Year", "The Recording Academy lists the award for Hill’s 1998 album.", "레코딩 아카데미는 힐의 1998년 음반을 올해의 앨범으로 기록하였다.", "https://www.grammy.com/albums/the-miseducation-of-lauryn-hill/"),
        object("lauryn-hill-central-park-2005.webp", "Lauryn Hill · 2005 · Central Park, Manhattan, New York City", "로린 힐 · 2005년 · 뉴욕 맨해튼 센트럴파크", "The later live photograph shows Hill performing after the album and award.", "음반 발표와 수상 이후 로린 힐의 공연을 담은 사진이다."),
        record("De La Soul", "3 Feet High and Rising", "1989", "A companion example of playful sample collage and humor in alternative rap.", "얼터너티브 랩의 유머와 샘플 콜라주를 보여 주는 비교 사례이다.", "https://store.wearedelasoul.com/products/3-feet-high-and-rising-cd"),
        record("A Tribe Called Quest", "The Low End Theory", "1991", "A companion example of jazz-inflected production and group interplay.", "재즈풍 제작과 멤버들의 랩 호흡을 들을 수 있는 비교 사례이다.", "https://atribecalledquest.com/blogs/discography/1991-the-low-end-theory"),
      ])),
    notes: `<p>Queen Latifah’s “U.N.I.T.Y.” directly confronts harassment, misogyny and violence. Salt-N-Pepa’s “Shoop,” also from 1993, uses humor and shifts of voice to put desire in the hands of the performers. The songs give us two different ways to listen for who is speaking and who sets the terms of the story.</p>
      <p>Lauryn Hill’s 1998 solo album combines rapping and singing. Winning Album of the Year in 1999 documents an industry award for that work. The Hill and Latifah photographs show later appearances. The contemporary songs and videos are the evidence for the listening comparison.</p>
      <p>De La Soul and A Tribe Called Quest supply complementary examples of a wider musical vocabulary through samples, humor and jazz-inflected production. These records show different choices about form and perspective. Claims about changes in audience attitudes would require evidence about audiences themselves.</p>`,
  },
  "emo-lineage": {
    title: "Melodic Precedents and Emo Rap",
    pages: focusPages("APPENDIX · LISTENING ARCHIVE", "부록 · 감상 자료", [
      topic("emo-lineage", "808s & Heartbreak", "〈808s & Heartbreak〉",
        "Kanye West’s 2008 album uses pitch-processed singing and spare drum-machine rhythms to give loss a stark sound.",
        "카니예 웨스트의 2008년작은 음정을 가공한 보컬과 간결한 드럼 머신 리듬으로 상실감을 표현한다."),
      topic("emo-lineage-kid-cudi", "Man on the Moon", "〈Man on the Moon〉",
        "On his 2009 debut, Kid Cudi moves between reflective verses and melodic refrains in songs about isolation and escape.",
        "키드 커디는 2009년 데뷔 음반에서 성찰적인 벌스와 멜로디 중심의 후렴을 오가며 고립과 현실에서 벗어나려는 마음을 표현한다.",
        { notes: "<p>Compare the way melody voices difficult feelings here with Kanye West’s use of vocal processing. The works establish earlier examples. A direct line of influence would require its own evidence.</p>" }),
      topic("emo-lineage-lil-peep", "Lil Peep’s Guitar Loop", "Lil Peep의 기타 반복",
        "An exposed vocal and a repeated guitar phrase give “Star Shopping” its spare texture. Peep carries the emotion in a subdued voice.",
        "〈Star Shopping〉에서는 전면에 놓인 보컬과 반복되는 기타 구절이 간결한 질감을 만든다. Peep은 절제된 목소리로 감정을 전한다.",
        { media: art("lil-peep-portrait-2016.webp", "Lil Peep · portrait, August 19, 2016", "Lil Peep의 초상 · 2016년 8월 19일", "portrait"),
          notes: "<p>Compare this 2015 recording with the guitar parts and programmed beats of Peep’s 2017 <i>Come Over When You’re Sober, Pt. 1</i>.</p>" }),
      topic("emo-lineage-xxxtentacion", "XXXTentacion’s Vocal Sample", "XXXTentacion의 보컬 샘플",
        "On “Jocelyn Flores,” a close lead voice sits against a soft sampled voice. The sparse arrangement leaves both voices exposed.",
        "〈Jocelyn Flores〉에서는 가까이 들리는 주 보컬과 잔잔한 보컬 샘플이 대비를 이룬다. 간결한 편곡으로 두 목소리가 선명하게 들린다.",
        { notes: "<p>Listen to this song from <i>17</i> alongside louder, more distorted tracks from the artist’s catalog. Each comparison belongs to a particular recording.</p>" }),
      topic("emo-lineage-juice-wrld", "Juice WRLD’s Sung Refrain", "Juice WRLD의 노래 후렴",
        "On “Lucid Dreams,” the guitar motif circles beneath the melodic chorus. The repeated phrases give the breakup account a recognizable shape.",
        "〈Lucid Dreams〉에서는 멜로디 중심의 후렴 아래로 기타 선율이 반복된다. 구절이 거듭 돌아오며 이별 이야기에 음악적 형태를 부여한다.",
        { notes: "<p>The official single-era recording offers one example of melodic rap. Compare its projecting hook with the quieter delivery in Peep’s work.</p>" }),
    ], archive([
        record("Lil Peep", "Come Over When You’re Sober, Pt. 1", "2017", "Guitar parts, sung hooks and programmed beats connect rock texture with rap production. The estate lists the musicians and recording credits.", "기타·노래 후렴·전자 비트로 록 질감과 랩 제작을 연결한다. 유족의 공식 제작진 기록을 함께 확인할 수 있다.", "https://lilpeep.com/pages/come-over-when-youre-sober-pt-1-credits"),
        record("XXXTentacion", "17", "2017", "Sparse arrangements and brief tracks place a close vocal in the foreground; includes Jocelyn Flores.", "간결한 편곡과 짧은 곡으로 보컬을 가까이 배치한다. Jocelyn Flores 수록 음반이다.", "https://music.apple.com/us/album/17/1274653476"),
        record("Juice WRLD", "Goodbye & Good Riddance", "2018", "Melodic refrains and repeated instrumental figures organize a breakup narrative; includes Lucid Dreams.", "멜로디 후렴과 반복되는 악기 구절로 이별 서사를 조직한다. Lucid Dreams 수록 음반이다.", "https://music.apple.com/us/album/goodbye-good-riddance/1445927022"),
        record("Kanye West", "808s & Heartbreak", "2008", "“Heartless” sets a pitch-processed melody against a spare drum-machine pulse.", "〈Heartless〉의 가공된 보컬 멜로디와 간결한 드럼 머신 리듬을 비교할 수 있다.", "https://music.apple.com/us/album/808s-heartbreak/1440895024"),
        record("Kid Cudi", "Man on the Moon: The End of Day", "2009", "“Pursuit of Happiness” combines a clear sung hook with uneasy verses over electronic production.", "〈Pursuit of Happiness〉는 전자음 위에 분명한 후렴과 불안한 정서의 벌스를 얹는다.", "https://www.youtube.com/watch?v=7xzU9Qqdqww"),
        record("Yung Lean", "Unknown Death 2002", "2013", "Spacious synth textures offer a nearby cloud rap example from Sweden.", "넓은 공간감의 신스는 참고할 만한 스웨덴 클라우드 랩 사례다.", "https://index.year0001.com/article/unknown-death-2002"),
        record("Lil Peep", "Star Shopping", "2015 · recording", "An exposed vocal and repeating guitar keep the production spare.", "가공을 덜한 듯 들리는 보컬과 반복되는 기타로 구성을 간결하게 유지한다.", "https://uk.lilpeep.com/products/star-shopping-7-lp"),
        record("XXXTentacion", "Jocelyn Flores", "2017", "A soft sampled voice and close vocal form a spare counterpoint to louder tracks in his catalog.", "잔잔한 샘플과 가까이 들리는 보컬은 같은 아티스트의 거친 곡들과 대비된다.", "https://www.youtube.com/watch?v=C1D3G2VGQ_8"),
        record("Juice WRLD", "Lucid Dreams", "2018 · single", "A repeating guitar motif loops beneath the melodic chorus.", "익숙한 기타 선율이 멜로디 중심의 후렴 아래에서 반복된다.", "https://www.youtube.com/watch?v=mzB1VGEGcSU"),
        object("lil-peep-portrait-2016.webp", "Lil Peep · 2016", "Lil Peep · 2016년", "A portrait from Peep’s active recording years between the 2015 recording and the 2017 live photograph in this exhibition.", "2015년 녹음과 2017년 공연 사진 사이에 촬영된 초상이다."),
      ])),
    notes: `<p>Begin with two precedents. In 2008 Kanye West built much of <i>808s &amp; Heartbreak</i> around Auto-Tuned vocals and stark drum-machine arrangement. Kid Cudi’s 2009 debut frames the search for escape and the experience of isolation through reflective verses and melodic refrains. In both cases melody is already part of how the work voices difficult feelings.</p>
      <p>Put these beside Peep, XXXTentacion and Juice WRLD. “Star Shopping” centers an exposed guitar loop. “Jocelyn Flores” sets a close lead voice against a sampled voice. “Lucid Dreams” makes a loop and a forward-sounding sung hook work together. Yung Lean’s <i>Unknown Death 2002</i> provides a related Swedish cloud rap example whose depth comes from blurred synth layers and space around the voice.</p>
      <p>Use the dates to organize comparisons. The collection establishes earlier recorded examples and a later range of approaches. A particular artist-to-artist line of influence would require its own evidence. Melodic rap covers a broader field than emo rap, and artists may use multiple sounds across one catalog.</p>`,
  },
  "digital-sounds": {
    title: "Digital Sounds and Production Choices",
    pages: focusPages("APPENDIX · LISTENING ARCHIVE", "부록 · 감상 자료", [
      topic("digital-sounds", "Yung Lean: Cloud Rap", "Yung Lean의 클라우드 랩",
        "Yung Lean’s <i>Unknown Death 2002</i> uses hazy synthesizers and a spacious mix to create an atmosphere around the voice.",
        "Yung Lean의 〈Unknown Death 2002〉는 흐릿한 신시사이저와 넓은 공간감의 믹스로 보컬 주변에 특유의 분위기를 만든다.",
        { media: art("yung-lean-brooklyn-2014.webp", "Yung Lean · Brooklyn, 2014", "Yung Lean · 브루클린, 2014년") }),
      topic("digital-sounds-emo", "Lil Peep: Emo Rap", "Lil Peep의 이모 랩",
        "On “Star Shopping,” Lil Peep’s intimate delivery and repeating guitar create a spare sound that foregrounds vulnerability.",
        "〈Star Shopping〉에서는 Lil Peep의 가까이 들리는 목소리와 반복되는 기타가 간결한 소리를 만들고 취약함을 드러낸다.",
        { media: art("lil-peep-portrait-2016.webp", "Lil Peep · portrait, 2016", "Lil Peep의 초상 · 2016년", "portrait"),
          notes: "<p>The same circulation channels could carry very different sounds. Compare Peep’s repeating guitar with the blurred synth atmosphere in Yung Lean’s work.</p>" }),
      topic("digital-sounds-look-at-me", "Distorted Trap on “Look At Me!”", "〈Look At Me!〉에 쓰인 왜곡음",
        "On “Look At Me!,” XXXTentacion uses shouts and clipped, overloaded bass. The sound is an example of distorted trap textures.",
        "XXXTentacion은 〈Look At Me!〉에서 외치는 보컬과 과부하로 찢어지는 저음을 사용한다. 왜곡음을 활용한 트랩의 한 사례이다.",
        { notes: "<p>Trap metal can describe a harder combination of trap production, harsh vocals and metal-like distortion. Compare the force of this recording with the sampled voice on “Jocelyn Flores.”</p>" }),
      topic("digital-sounds-stop-breathing", "Carti’s Vocal Attack", "Carti의 거친 발성",
        "On “Stop Breathing,” raspy delivery and short ad-libs cut through the forceful repeated beat on <i>Whole Lotta Red</i>.",
        "〈Whole Lotta Red〉의 〈Stop Breathing〉에서는 거친 발성과 짧은 애드리브가 강하게 반복되는 비트 사이에서 두드러진다.",
        { media: art("playboi-carti-toronto-2016.webp", "Playboi Carti in Toronto · November 28, 2016", "토론토 무대의 Playboi Carti · 2016년 11월 28일", "portrait"),
          notes: "<p>The Toronto photo dates to 2016. Listen to the contrast between the 2020 song’s raspy vocal and the bright synth sound of “Miss the Rage.”</p>" }),
      topic("digital-sounds-miss-the-rage", "The Synth Loop in “Miss the Rage”", "〈Miss the Rage〉의 신스 반복",
        "A bright, dense synth loop fills much of the space on Trippie Redd and Playboi Carti’s 2021 recording.",
        "Trippie Redd와 Playboi Carti의 2021년 음원에서는 밝고 촘촘한 신스 반복이 음향 공간의 큰 부분을 채운다.",
        { notes: "<p>“Stop Breathing” and this track share an artist and offer different rage-associated textures. Identify what the voice and the synthesizer each contribute.</p>" }),
      topic("digital-sounds-dior", "Sliding Bass in “Dior”", "〈Dior〉의 미끄러지는 저음",
        "Pop Smoke’s deep, rough voice sits against 808Melo’s sliding bass and shifting drum accents in the 2019 Brooklyn drill recording.",
        "2019년 브루클린 드릴 음원에서 Pop Smoke의 낮고 거친 목소리가 808Melo가 만든 미끄러지는 베이스, 강세가 바뀌는 드럼과 어우러진다.",
        { notes: "<p>The credits identify 808Melo as a U.K. producer. His beat provides a concrete example of a transatlantic collaboration in drill.</p>" }),
      topic("digital-sounds-my-everything", "An R&B Sample in “My Everything”", "〈My Everything〉의 R&B 샘플",
        "Cash Cobain recuts a Mary J. Blige sample, giving B-Lovee’s drill recording a familiar melody and a new rhythmic pattern.",
        "Cash Cobain은 메리 J. 블라이즈의 샘플을 다시 잘라 B-Lovee의 드릴 음원에 익숙한 멜로디와 새로운 리듬을 만들었다.",
        { notes: "<p>Listen for the sample as both a vocal melody and a rhythmic component of the beat. The archive pairs this 2021 example with other drill recordings.</p>" }),
      topic("digital-sounds-fisherrr", "A Melodic Turn on “fisherrr”", "〈fisherrr〉의 부드러운 멜로디",
        "Cash Cobain and Bay Swag use a soft melodic refrain on “fisherrr,” an example of another direction in New York drill.",
        "Cash Cobain과 Bay Swag는 〈fisherrr〉에서 부드러운 멜로디 후렴을 사용하였다. 뉴욕 드릴이 나아간 또 다른 방향의 한 사례이다.",
        { notes: "<p>Compare the 2024 track’s softer texture with the sliding bass on “Dior” and the R&amp;B sample on “My Everything.” Each belongs to a changing field with overlapping forms.</p>" }),
    ], archive([
        object("playboi-carti-toronto-2016.webp", "Playboi Carti · Toronto, 2016", "Playboi Carti · 토론토, 2016년", "This early performance predates the 2020 album and 2021 collaboration in this collection.", "여기에 수록한 2020년 음반과 2021년 협업보다 이른 공연 기록이다."),
        record("Yung Lean", "Unknown Death 2002", "2013", "The tape’s hazy synth tones and soft-edged mix exemplify cloud rap’s focus on atmosphere.", "흐릿한 신스와 부드럽게 번지는 믹스는 클라우드 랩의 공간감을 보여 준다.", "https://index.year0001.com/article/unknown-death-2002"),
        record("Lil Peep", "Star Shopping", "2015 · recording", "The repeating guitar leaves space for Peep’s quieter vocal.", "반복되는 기타 사이로 Peep의 절제된 보컬이 이어진다.", "https://uk.lilpeep.com/products/star-shopping-7-lp"),
        record("XXXTentacion", "Look At Me!", "2017 · official audio", "Overloaded bass and a shouted delivery make a useful comparison with the quieter “Jocelyn Flores.”", "과도하게 증폭된 저음과 외치는 창법은 차분한 〈Jocelyn Flores〉와 비교할 수 있다.", "https://www.youtube.com/watch?v=wJGcwEv7838"),
        record("Pop Smoke", "Dior", "2019", "The deep voice sits against sliding bass and shifting drum accents.", "낮은 목소리 뒤로 미끄러지는 베이스와 끊어지는 드럼 강세가 들린다.", "https://www.youtube.com/watch?v=oorVWW9ywG0"),
        record("Playboi Carti", "Stop Breathing · Whole Lotta Red", "2020", "Raspy vocals and terse ad-libs punctuate the repeated beat.", "거친 보컬과 짧은 애드리브가 반복되는 비트에 강세를 준다.", "https://www.youtube.com/watch?v=JRK_in-dkRY"),
        record("Trippie Redd feat. Playboi Carti", "Miss the Rage", "2021", "The big, bright synth loop competes for attention with the voices.", "크고 밝은 신스 반복구가 보컬만큼 두드러진다.", "https://www.youtube.com/watch?v=lqrVRKlVLXM"),
        record("B-Lovee", "My Everything", "2021", "Cash Cobain’s beat makes a recognizable R&amp;B vocal part of a drill arrangement.", "Cash Cobain은 알아볼 수 있는 R&B 보컬을 드릴 편곡의 일부로 삼는다.", "https://www.youtube.com/watch?v=_qQY0XdsqBk"),
        record("Cash Cobain & Bay Swag", "fisherrr", "2024", "A soft melodic refrain shows another texture within New York drill.", "부드러운 멜로디 후렴이 뉴욕 드릴의 또 다른 질감을 보여 준다.", "https://www.youtube.com/watch?v=KqXi4drGucY"),
      ])),
    notes: `<p>SoundCloud locates a scene by circulation. Cloud rap directs attention to atmosphere, and emo rap can direct attention to melodic delivery, vulnerability and influences such as emo or pop punk. Trap metal is another vocabulary for a harder combination of trap production, harsh vocals and metal-like distortion. “Look At Me!” is a comparison in distorted trap textures. Its clipped bass and shouts alongside the soft sample in “Jocelyn Flores” show why a single genre label cannot describe all of XXXTentacion’s recordings.</p>
      <p>Use Carti’s 2016 Toronto performance photograph as an earlier career document. Compare the raspy attack and abrupt ad-libs on “Stop Breathing” from <i>Whole Lotta Red</i> (2020) with the especially bright synth loop and dense arrangement of “Miss the Rage” (2021). The recordings share an artist and provide different ways of hearing rage-associated changes in vocal and synth texture.</p>
      <p>Pop Smoke’s 2019 “Dior” connects his low, rough voice with 808Melo’s sliding bass. “My Everything” turns the recognizable Mary J. Blige sample into a rhythmic and melodic part of B-Lovee’s drill recording. “fisherrr” offers a later, softer melodic comparison. Each title is an example from a changing field and can overlap with other forms.</p>`,
  },
  "global-exchange": {
    title: "Drill and Breaking across Borders",
    pages: focusPages("APPENDIX · PRODUCTION AND PERFORMANCE", "부록 · 제작과 공연", [
      topic("global-exchange", "Drill: Chicago, London, Brooklyn", "시카고·런던·브루클린을 잇는 드릴",
        "From a Chicago starting point, drill developed in the U.K. In 2019, U.K. producer 808Melo made the beat for Brooklyn rapper Pop Smoke’s “Dior.”",
        "시카고에서 출발한 드릴은 영국에서도 발전하였다. 2019년 영국 제작자 808Melo는 브루클린 래퍼 Pop Smoke의 〈Dior〉 비트를 만들었다."),
      topic("global-exchange-toronto", "Drill: London and Toronto", "런던과 토론토의 드릴 협업",
        "On “War” (2019), Toronto rapper Drake performs over a beat by London producer AXL Beats.",
        "토론토 래퍼 드레이크는 2019년 〈War〉에서 런던 제작자 AXL Beats가 만든 비트에 랩을 얹었다.",
        { notes: "<p>AXL Beats discusses his work with North American performers in the interview linked in the archive. Production credits identify collaborators in this particular exchange.</p>" }),
      topic("global-exchange-london-breaking", "Breaking in Covent Garden", "코번트가든의 브레이킹",
        "A 1987 photograph captures dancers and spectators sharing a public space in London, a record of breaking outside the United States.",
        "1987년 사진은 런던의 공공 공간에서 댄서와 관객이 함께하는 모습이다. 미국 밖에서 브레이킹이 자리 잡은 한 장면을 보여 준다.",
        { media: art("breaking-london-1987.webp", "Breaking at Covent Garden, London · 1987", "런던 코번트가든의 브레이킹 · 1987년"),
          notes: "<p>The photograph records one street performance. The Olympic results on the following page concern a separate kind of institutional recognition.</p>" }),
      topic("global-exchange-paris", "Breaking at Paris 2024", "파리 2024의 브레이킹",
        "Breaking made its senior Olympic debut at Paris 2024. Ami of Japan and Phil Wizard of Canada won the women’s and men’s golds.",
        "브레이킹은 파리 2024에서 성인 올림픽 정식 종목으로 처음 열렸다. 일본의 Ami와 캐나다의 Phil Wizard가 각각 여자부와 남자부 금메달을 획득하였다.",
        { media: art("paris-concorde-olympic-venue-2024.webp", "Place de la Concorde venue · July 16, 2024, before competition", "콩코르드 광장 경기장 · 경기 전인 2024년 7월 16일"),
          notes: "<p>The first senior Olympic breaking competition took place on August 9 and 10. The photo shows the venue before competition. The 2018 Youth Olympic event and the LA28 program decision are distinct records.</p>" }),
    ], archive([
        object("breaking-london-1987.webp", "Covent Garden · London, 1987", "코번트가든 · 런던, 1987년", "Street performance is a separate part of hip-hop’s transatlantic history. This photograph predates the drill production route discussed here.", "거리 공연은 대서양을 건넌 힙합사의 또 다른 부분이다. 이 사진은 여기서 다루는 드릴 제작 교류보다 앞선 기록이다."),
        document("2019", "AXL Beats on London, Brooklyn and Toronto", "AXL describes his musical starting points and collaborations with North American rappers.", "AXL이 제작 활동의 출발점과 북미 래퍼들과의 협업을 설명한다.", "https://www.complex.com/music/a/eric-skelton/drake-war-drill-producer-axl-beats-interview"),
        record("Pop Smoke", "Dior", "2019", "U.K. producer 808Melo’s sliding bass and drum accents frame the Brooklyn rapper’s deep voice.", "영국 프로듀서 808Melo의 미끄러지는 베이스와 드럼 강세 위에 브루클린 래퍼의 낮은 목소리가 놓인다.", "https://www.youtube.com/watch?v=wCi4G_MVJQc"),
        record("Drake", "War", "2019", "Toronto vocals and a beat by London’s AXL Beats extend the cross-border story.", "토론토 래퍼의 보컬과 런던 AXL Beats의 비트가 또 다른 국경 간 협업을 보여 준다.", "https://www.youtube.com/watch?v=lIlMtVGI5Pg"),
        object("paris-concorde-olympic-venue-2024.webp", "Concorde Olympic venue · July 16, 2024", "콩코르드 올림픽 경기장 · 2024년 7월 16일", "The photograph documents the site before the August competition.", "8월 경기에 앞서 촬영한 경기장 사진이다."),
        document("August 2024", "Olympic breaking results", "The World DanceSport Federation’s account lists Ami and Phil Wizard among the medalists.", "세계댄스스포츠연맹의 경기 기록에서 Ami와 Phil Wizard의 메달을 확인할 수 있다.", "https://www.worlddancesport.org/News/breaking-debut-paris-2024-olympics-3468"),
        document("2023", "LA28 and breaking", "The federation addresses the separate program decision for Los Angeles.", "연맹은 로스앤젤레스 올림픽 종목 채택에 관한 별도 결정을 설명한다.", "https://www.worlddancesport.org/News/Wdsf-statement-on-LA28-decision-not-to-include-Breaking-3367"),
      ])),
    notes: `<p>Chicago is a starting point in drill’s history. UK producers developed local approaches to its drum and bass programming and worked with Brooklyn rappers. Pop Smoke’s “Dior” (2019) gives the audience a Brooklyn vocal and a beat by the UK’s 808Melo. In an interview about his own production, London’s AXL Beats describes working with North American rappers. His beat for Drake’s “War” (2019) gives a Toronto example. These production credits document one set of exchanges within a larger history.</p>
      <p>Breaking gives a different kind of travel. Per Egevad’s photo captures dancing and spectators in London’s Covent Garden in 1987. The photo from the Place de la Concorde shows the Olympic venue shortly before competition. At Paris 2024, the first senior Olympic breaking competition took place on August 9 and 10. Ami of Japan and Phil Wizard of Canada won the women’s and men’s golds, respectively.</p>
      <p>Production credits and artist testimony support the drill examples. Photographs and official results support the separate account of street dance and Olympic recognition. The 2018 Youth Olympic event is a distinct earlier competition. The LA28 program decision is separate from the results of the Paris competition.</p>`,
  },
  "lyrics-law": {
    title: "Lyrics and the Law",
    pages: focusPages("APPENDIX · CREATIVE EXPRESSION IN COURT", "부록 · 재판과 창작 표현", [
      topic("lyrics-law", "California’s Rule on Creative Evidence", "캘리포니아의 창작물 증거 규정",
        "Since January 1, 2023, California Evidence Code §352.2 has required case-specific scrutiny of creative evidence in criminal proceedings. Judges may admit or exclude it after review.",
        "2023년 1월 1일부터 캘리포니아 증거법 제352.2조는 형사절차에 제출된 창작물을 사안별로 심사하도록 한다. 법원은 심사 후 증거를 받아들이거나 배제할 수 있다."),
      topic("lyrics-law-literal-truth", "Lyrics as Literal Evidence", "가사를 문자 그대로의 증거로 볼 때",
        "Creative expression has minimal value as literal truth by default. Exceptions concern proximity in time, sufficient similarity to the alleged conduct, or factual details unavailable to the public.",
        "창작 표현을 문자 그대로 사실로 볼 때의 증명력은 원칙적으로 미미하다. 예외를 판단하는 조건은 혐의 행위와의 시간적 근접성, 충분한 유사성, 비공개 사실의 포함 여부이다.",
        { notes: "<p>The three conditions are alternatives for departing from the default of minimal probative value for literal truth. The court must still make the broader admissibility judgment under California’s evidentiary rules.</p>" }),
      topic("lyrics-law-prejudice", "The Risk of Prejudice", "편견이 개입할 위험",
        "Judges consider racial bias and the risk of improperly inferring a criminal disposition. They rule on admissibility outside the jury’s presence.",
        "법원은 인종 편향과 범죄 성향을 부당하게 추론할 위험을 살핀다. 증거를 받아들일지는 배심원이 없는 자리에서 판단한다.",
        { notes: "<p>The court considers relevant material such as testimony about genre conventions, bias research and counterevidence when offered. The judge states the ruling and reasons on the record. <i>People v. Coneal</i> supplies an earlier example of a §352 balancing decision.</p>" }),
    ], archive([
        document("2022", "AB 2799 as enacted", "The chaptered law gives the required factors, the scope of covered works, and the hearing procedure.", "공포 법문에서 심사 요소, 창작물의 범위, 증거능력 심사 절차를 확인할 수 있다.", "https://legiscan.com/CA/text/AB2799/id/2609269"),
        document("January 2023", "Evidence Code §352.2", "The codified section addresses the probative value for literal truth and dangers of undue prejudice.", "성문 조항은 문자 그대로의 사실에 관한 증명력과 부당한 편견의 위험을 규정한다.", "https://law.justia.com/codes/california/code-evid/division-3/chapter-4/article-1/section-352-2/"),
        document("2022", "Judicial Council legislative summary", "The council describes how AB 2799 adds considerations to the existing §352 balancing inquiry.", "사법평의회는 AB 2799가 기존 §352 비교·검토에 어떤 고려 사항을 추가했는지 설명한다.", "https://courts.ca.gov/system/files/file/2022_summaryofcourt-relatedlegislation_123022.pdf#page=32"),
        document("September 30, 2022", "Governor’s signing announcement", "The announcement records the signing of AB 2799.", "주지사 발표에서 AB 2799 서명을 확인할 수 있다.", "https://www.gov.ca.gov/2022/09/30/free-books-for-children-support-for-student-athletes-and-creative-expression/"),
        document("2019", "People v. Coneal", "The California Court of Appeal found that admitting five videos was an abuse of discretion. This decision predates §352.2.", "캘리포니아 항소법원은 영상 5건의 증거 채택이 재량권 남용이라고 판단하였다. §352.2 시행 전 판결이다.", "https://law.justia.com/cases/california/court-of-appeal/2019/a152529.html"),
        object("nwa-fbi-letter-1989.webp", "FBI letter to Priority Records · August 1, 1989", "FBI가 Priority Records에 보낸 서한 · 1989년 8월 1일", "The letter shows official objections to a song in an earlier setting. Federal correspondence and California trial evidence are different institutions and procedures.", "이전 시기 한 곡에 대한 연방기관의 항의 서한이다. 캘리포니아 재판의 증거 심사와는 기관과 절차가 다르다."),
      ])),
    notes: `<p>California enacted AB 2799 in 2022 and added Evidence Code §352.2 effective January 1, 2023. It applies when a party offers a form of creative expression in a criminal proceeding. Under §352 the judge balances its probative value against the substantial danger of undue prejudice, with the additional considerations in §352.2. Music, film, poetry and other creative forms fall within its scope.</p>
      <p>The default value of creative expression as literal truth is minimal. The statute gives three alternative conditions for departing from that default. The work was created near the time of the charged conduct, it bears a sufficient similarity to that conduct, or it includes factual detail unavailable to the public. Meeting one condition leaves the broader admissibility judgment to the court. The statute also directs courts to consider the risk of racial bias and improper inference of general criminal disposition.</p>
      <p>If relevant and offered, the court considers credible testimony about genre conventions, research about the potential for racial bias, counterevidence and other relevant evidence. The judge hears the question outside the jury’s presence and states the ruling and reasons on the record. <i>People v. Coneal</i> supplies an earlier example of a §352 balancing decision. Read California’s law as a procedure for admitting or excluding evidence in context.</p>`,
  }
};

// Each stop has a spoken transition and a reason to look or listen.
export const chapters = [
  ["Opening question", "발표 질문"],
  ["Making a space", "우리 동네의 무대"],
  ["Speaking in public", "마이크와 발언권"],
  ["Finding a market", "누가 힙합을 소비하는가"],
  ["Different sounds", "다르게 들리는 힙합"],
  ["Being vulnerable", "약한 모습도 말할 수 있을까"],
  ["Who owns the meaning?", "해석을 둘러싼 갈등"],
  ["Making it local", "다른 언어로 다시 쓰기"],
  ["Why it keeps changing", "힙합이 계속 변하는 이유"],
];

const stop = (chapterNumber, id, title, titleKo, en, ko, notes, options = {}) => {
  const [chapter, chapterKo] = chapters[chapterNumber];
  const page = topic(id, title, titleKo, en, ko, options);
  const [entry] = focusPages(`0${chapterNumber} · ${chapter}`, `제${chapterNumber}장 · ${chapterKo}`, [page]);
  return { ...entry, chapterNumber, chapter, era: chapter, core: true, theme: "paper",
    notes: `<p>${notes}</p>` };
};

export const presentation = [
  { ...slideContent.intro, id: "intro", titleKo: "힙합, 경계를 넘는 문화", chapterNumber: 0,
    chapter: chapters[0][0], era: "THE BRONX → THE WORLD", core: true, theme: "cover" },
  stop(1, "neighborhood-party", "Who gets to throw the party?", "우리 동네 파티는 누가 여는가?",
    "In a Bronx losing jobs and housing, Black and Latino teenagers made places to gather. In 1973 Cindy Campbell booked her building’s recreation room. Her brother Herc brought the records.",
    "일자리와 주거 기반이 흔들리던 브롱크스에서 흑인과 라틴계 청소년들은 직접 모일 곳을 마련했다. 1973년 신디 캠벨은 자신이 살던 건물의 공동 공간을 빌렸고, 오빠 허크는 음반을 가져왔다.",
    "Cindy wanted to earn money for back-to-school clothes. A room, admission money and a DJ made sense on their own terms. A community room meant the teenagers could decide who played without booking a nightclub or persuading a record label. Many parties helped the scene grow. The pleasure of getting people together matters as much to this story as the resources the neighborhood lacked. What could the dancers do with a record they already knew?",
    {media: art("bronx-street-1973.webp","Children at play · Bronx, 1973", "브롱크스에서 노는 아이들 · 1973년")}),
  stop(1, "making-the-break", "The dancers changed the record", "춤추는 사람들이 음반을 바꾸었다",
    "DJs stretched the drum break dancers loved. MCs called to the room, breakers answered in movement, and graffiti writers made their names visible across the city.",
    "DJ는 사람들이 춤추기 좋아하는 드럼 구간을 길게 이었다. MC는 관객의 호응을 이끌고 댄서는 몸으로 답했다. 그래피티 작가들은 도시 곳곳에 자기 이름을 남겼다.",
    "Imagine the drummer briefly taking over a funk record. A dancer steps forward. By extending that moment, the DJ gives the dancer time to try something and the next dancer time to answer. These practices had distinct histories. What brought them together was an audience that could take a turn making the culture. What else could someone do with the microphone?",
    {media:art("kool-herc-james-brown-record-1999.webp","Herc holds a James Brown single · 1999","제임스 브라운 음반을 든 허크 · 1999년")}),
  stop(2, "street-narrator", "A dance beat could carry a witness", "춤추던 비트 위에서 동네를 증언하다",
    "In “The Message,” a steady beat keeps moving while the narrator describes a neighborhood under pressure. Listen for the moment the voice sounds close to breaking.",
    "〈The Message〉에서 비트는 일정하게 흐르지만, 동네의 일상을 들려주는 화자의 목소리는 금방이라도 무너질 듯하다. 둘의 온도 차이에 귀를 기울여 보자.",
    "First imagine hearing only the beat at a party. Play the excerpt, then ask which detail changes the listener’s position from dancer to witness. Housing neglect and fear become somebody’s ordinary day. On the West Coast, N.W.A later put Black residents’ encounters with racist policing at the center of a song. Its confrontational delivery drew an objection from the FBI, making the struggle over who could describe police conduct especially visible. Jokes, boasts and dance records kept flourishing alongside both. Once these voices could travel on records, who else would hear them?",
    {track:"message", }),
  stop(3, "selling-the-west", "California came through the speakers", "스피커를 타고 퍼진 캘리포니아",
    "Dr. Dre and Snoop Doggy Dogg sound at ease over a rolling funk groove. A listener far from Los Angeles could recognize that West Coast style and buy into its image.",
    "펑크 리듬 위에서 닥터 드레와 스눕 독은 여유롭게 랩을 주고받는다. 로스앤젤레스에서 먼 곳에 사는 청자도 그 소리로 서부를 떠올리고 그 이미지에 돈을 쓸 수 있었다.",
    "Play the excerpt. How much effort do the two voices seem to spend sounding cool? That ease is a performance. A record could let a teenager elsewhere enjoy the persona without sharing the artists’ relationship to the city or the police. A place gained a national voice, while record buyers and labels gained a say in which version of the place sold.",
    {track:"gfunk"}),
  stop(3, "listeners", "Who hears themselves in hip-hop?", "누가 힙합을 자기 음악으로 듣는가?",
    "From a neighborhood dance floor to listeners across race and income, the audience widened. In a 2023 U.S. poll, 20% of 18–29-year-olds listened to hip-hop/R&B daily, compared with 3% of people 65 and older.",
    "동네 파티에서 출발한 힙합은 인종과 소득이 다른 청자에게 퍼졌다. 2023년 미국 조사에서 힙합·R&B를 매일 듣는 사람은 18~29세의 20%, 65세 이상의 3%였다.",
    "The early audience could answer the MC in the same room. A teenager buying a record in another state, or streaming it alone today, joins on different terms. In this poll the daily figure was 44% among Black respondents, 17% among Hispanic respondents and 9% among white respondents. All three income brackets included daily listeners. Those are percentages within groups, and the poll combines hip-hop and R&B. They tell us who reported listening in 2023, not the racial makeup of a concert crowd."),
  stop(3, "wearing-the-music", "Fans could wear the music", "음악을 입고 다니는 팬들",
    "Run-DMC celebrated the Adidas shoes their fans wore. A brand deal followed. The crowd helped turn an everyday look into advertising, and artists could now bargain over its value.",
    "런디엠시는 팬들이 신던 아디다스 운동화를 노래했고 광고 계약도 맺었다. 팬들이 즐기던 차림새가 광고의 소재가 되자, 음악가는 그 가치에 대한 몫을 요구할 수 있었다.",
    "Ask what changes when a fan’s shoes appear on a billboard. The fan has helped create a style and can now be sold the same style. Later, Rocawear gave artists a stake in selling the clothes themselves. Wealth and self-made success could signal control over a business while making ownership look like something anyone could buy at the checkout. An accent, a catchphrase or a slang term can travel with that image, too.",
    {media:art("adidas-superstar-2008.webp","Adidas Superstar · photographed in 2008","아디다스 슈퍼스타 · 2008년 촬영")}),
  stop(4, "call-and-answer", "A borrowed groove leaves room to answer", "빌려 온 베이스 위에 청중의 자리가 생긴다",
    "Follow the looping bass in A Tribe Called Quest’s “Can I Kick It?” The MC leaves a gap after the question. Even a first-time listener can hear where to answer.",
    "어 트라이브 콜드 퀘스트의 〈Can I Kick It?〉에서 반복되는 베이스를 따라가 보자. MC가 질문 뒤에 틈을 두면 처음 듣는 사람도 어디서 대답할지 알 수 있다.",
    "Let the class answer on the next repeat. The group’s jazz rap grew from a wide record collection. The distinctive bass here comes from Lou Reed’s “Walk on the Wild Side.” Sampling lets the same recorded phrase do different social work. Now keep that question-and-answer pattern in your ear as we move to Atlanta.",
    {track:"tribe"}),
  stop(4, "atlanta-voices", "Even Atlanta has no single sound", "애틀랜타 한 도시에서도 소리는 갈린다",
    "OutKast sings a family apology. Migos trades clipped phrases over deep bass and quick hi-hats. Listen to how each group uses repetition to make a different kind of conversation.",
    "아웃캐스트는 가족에게 건네는 사과를 노래한다. 미고스는 깊은 저음과 빠른 하이햇 위에서 짧은 말을 주고받는다. 반복이 두 곡에서 얼마나 다른 대화를 만드는지 들어 보자.",
    "Play a little of each excerpt using the track selector. In “Ms. Jackson” the recurring melody holds together two sides of a family dispute. In the trap recording “Bad and Boujee,” the spaces around short phrases give the ad-libs a place to answer. Both come from the Atlanta area. Local networks gave artists a place to be heard, while individual taste and collaborators shaped what they made there. What if the first audience were people online?",
    {tracks:["outkast","migos"]}),
  stop(5, "bedroom-audience", "A bedroom could reach strangers", "침실에서 낯선 청자에게 닿기까지",
    "Lil Peep recorded “Star Shopping” in a bedroom. Over a circling guitar, he seems to address one person. Online, a listener could hear that intimate voice and pass it to a friend.",
    "릴 핍은 침실에서 〈Star Shopping〉을 녹음했다. 기타 선율이 맴도는 사이 한 사람에게만 말을 거는 듯하다. 온라인에서 이 목소리를 만난 청자는 친구에게 곡을 곧바로 건넬 수 있었다.",
    "Play Peep after the Migos excerpt. Notice how close the voice feels to the microphone. Direct uploads made it possible to find a first audience before a label signed you. Listeners sharing a track helped make a scene out of scattered bedrooms. An upload still had to be found, and platforms shaped whose songs surfaced. How did that intimacy change what a rapper could say?",
    {media:art("lil-peep-los-angeles-2017.webp","Lil Peep · Los Angeles, 2017","릴 핍 · 로스앤젤레스, 2017년"),track:"peep"}),
  stop(5, "hurt-in-public", "What does a strong voice sound like?", "강한 목소리만 무대에 설 수 있을까?",
    "On 808s & Heartbreak, Kanye West sang through loss. Juice WRLD’s “Lucid Dreams” makes heartbreak easy to sing along with. A young fan can hear a man admit hurt and borrow his tune to say it too.",
    "카녜 웨스트는 〈808s & Heartbreak〉에서 상실을 노래했다. 주스 월드의 〈Lucid Dreams〉에서는 이별의 고통이 따라 부를 수 있는 멜로디가 된다. 남성 래퍼의 고백은 청자가 자기 마음을 말하는 방식이 될 수도 있다.",
    "Listen to how the tune keeps returning even as the speaker struggles to move on. Emo rap made this kind of sung confession a recognizable style. Male vulnerability already had a history in rap. New recording styles and online communities made it particularly audible to a generation negotiating what strength should sound like. Recognition can be a comfort. It also raises a harder question when audiences or promoters treat a performer’s distress or drug use as part of the attraction.",
    {track:"lucid"}),
  stop(6, "refrain-in-the-street", "The crowd gave a chorus another job", "시위대가 후렴의 쓰임을 바꾸었다",
    "In Cleveland in 2015, protesters chanted the refrain from Kendrick Lamar’s “Alright.” On the record one voice leads. On the street the people answering become the speakers.",
    "2015년 클리블랜드의 시위대는 켄드릭 라마의 〈Alright〉 후렴을 함께 외쳤다. 음반에서는 한 목소리가 이끌지만, 거리에서는 따라 부르는 사람들이 발언의 주체가 된다.",
    "Play the refrain and ask the room to imagine singing it beside someone afraid of police violence. Its meaning shifts with the people, place and risk involved. For a comparison, the archive links the Cleveland footage. The same freedom to speak can also be used to demean someone. Queen Latifah used rap to challenge misogynistic language and harassment, contesting from inside the culture who gets addressed with respect.",
    {media:art("kendrick-2015.webp","Kendrick Lamar · 2015","켄드릭 라마 · 2015년"),track:"alright"}),
  stop(6, "who-gets-believed", "Who gets to decide what a lyric proves?", "가사의 뜻은 누가 결정하는가?",
    "A violent persona can sell records. A prosecutor may hear a confession in the same words. California’s 2022 evidence law asks judges to weigh that leap and the risk of racial bias.",
    "거친 화자의 이미지는 음반을 파는 데 도움이 될 수 있다. 검사는 같은 가사를 자백으로 읽기도 한다. 캘리포니아주는 2022년 법으로 판사가 그 해석의 근거와 인종 편견의 위험을 따지도록 했다.",
    "Think back to Dre and Snoop sounding cool. We recognized a crafted performance. What happens when a court treats a first-person character as the author? The California rule covers creative work generally and sets conditions for weighing evidence. In another setting, listeners may also hear a cry for help as a glamorous image of self-destruction. The stakes differ, but in both cases someone besides the artist helps decide what the words mean."),
  stop(7, "drill-travels", "A beat can travel in both directions", "비트는 미국으로 되돌아오기도 한다",
    "Chicago drill reached London. British producers reworked its rhythms, and London producer AXL Beats made beats for Brooklyn rappers. A listener abroad could become someone an American artist listened to.",
    "시카고 드릴을 접한 영국 프로듀서들은 리듬을 새로 짰다. 런던의 AXL Beats는 브루클린 래퍼들에게 비트를 공급했다. 해외의 청자가 미국 음악가의 협업 상대가 된 것이다.",
    "Online releases let a rapper and a producer hear each other across an ocean. AXL’s own account documents this route. It helps explain why simply tracing a line from America to every other country misses part of the story. In the Korean example, listen for what the rhythm makes possible in a different language. A similarity we can hear and a collaboration someone documents are different kinds of evidence."),
  stop(7, "korean-drill", "The rhythm travels. The accent changes.", "리듬은 국경을 넘고 말맛은 달라진다",
    "In “Faneto,” Chief Keef stretches syllables over a dark synth loop. In “Pop It,” BLASÉ fits short Korean and English phrases into the gaps. Tap the pulse through both hooks. Where does each voice put the stress?",
    "〈Faneto〉에서 치프 키프는 어두운 신시사이저 반복음 위로 음절을 길게 늘인다. 〈Pop It〉에서 블라세는 비트 사이에 짧은 한국어와 영어 구절을 끼워 넣는다. 두 후렴에서 박자를 짚어 보자. 각각 어디에 힘을 주는가?",
    "Play the two excerpts in order. Keef’s lines trail into ad-libs, while BLASÉ’s clipped repetitions use the space around the beat differently. BLASÉ described choosing drill and other UK sounds that suited his own expression. Compare his phrasing with Keef’s on its own terms. We can hear a family resemblance without claiming these two artists collaborated or one copied this track. The recordings contain explicit language. Next, listen to what changes when a Korean rapper addresses someone almost everyone here recognizes.",
    {tracks:["chiefKeefFaneto","blasePopIt"]}),
  stop(7, "behind-the-camera", "A Korean teenager asks who comforts the host", "국민 MC의 안부를 묻는 십 대 래퍼",
    "Juice WRLD sings to someone he misses. In the song “Yoo Jae Suk,” Korean rapper VINXEN asks a familiar TV host how he feels off camera. Vulnerability sounds different when the listener knows whom you mean.",
    "주스 월드는 그리운 사람을 향해 노래한다. 빈첸은 〈유재석〉에서 늘 웃음을 주는 국민 MC에게 카메라 뒤에서는 어떤 기분인지 묻는다. 청자와 공유하는 인물이 달라지면 약한 마음을 꺼내는 방식도 달라진다.",
    "Remember the melody of “Lucid Dreams.” Now imagine addressing someone most of this classroom grew up watching. VINXEN said that appearing on television himself made him think about the weight of the host’s role. One song turns a breakup into a shared refrain, the other turns a familiar public face into a question about private feelings. This comparison rests on the artists’ different choices of address, without assuming they heard each other’s songs."),
  stop(8, "conclusion", "The next audience can change the music", "다음 청중도 음악을 바꿀 수 있다",
    "Bronx dancers helped DJs remake a break. Protesters gave a chorus a public purpose. Korean rappers put their own words on a traveling rhythm. Hip-hop keeps changing because the people who hear it can answer in a form of their own.",
    "브롱크스의 댄서는 DJ가 브레이크를 바꾸게 했고, 시위대는 후렴을 구호로 삼았다. 한국 래퍼는 국경을 넘은 리듬에 자기 말을 얹는다. 힙합이 계속 달라지는 이유는 듣는 사람도 자신만의 방식으로 답할 수 있기 때문이다.",
    "Return to the opening question. American inequality shaped where people could gather, but it took choices, pleasure and skill to turn that room into a scene. Records, markets and the internet changed who could enter the conversation and who could profit from it. The common thread across the excerpts is permission that artists claimed for themselves: take something familiar, give it a local accent, and let someone else respond. Which excerpt made you want to answer?"),
];
