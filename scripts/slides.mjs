import { readFileSync } from "node:fs";
import { b, track, esc } from "./bilingual.mjs";
const eyebrow = (en, ko) => `<p class="eyebrow">${b(en, ko)}</p>`;
const heading = (en, ko) => `<h2>${b(en, ko)}</h2>`;
const credits = JSON.parse(readFileSync(new URL('../assets/images/credits.json', import.meta.url), 'utf8'));
const art = (file, en, ko, details = "") => {
  const c = credits.find(c => c.file === `assets/images/${file}`);
  if (!c) throw new Error(`Uncredited exhibition image: ${file}`);
  return `<figure class="ex-photo"><img src="${c.file}" alt="${esc(c.title)}" loading="lazy"><figcaption>${b(en, ko)}${details}</figcaption></figure>`;
};
const recordings = {
 delight:["Rapper’s Delight","래퍼의 기쁨","The Sugarhill Gang","1979","A party pressed on vinyl","음반으로 듣는 파티"],
 chiefKeefFaneto:["Faneto","파네토","Chief Keef","2014","Drawn-out syllables","길게 늘인 음절"],
 migos:['Bad and Boujee','거칠고 호화로운','Migos feat. Lil Uzi Vert','2016','Half-time pulse, fast hi-hats','하프타임과 빠른 하이햇'],
 peep:['Star Shopping','별을 바라보며','Lil Peep','2015','Guitar loop and a vulnerable voice','기타 반복과 취약함의 표현'],
 lucid:['Lucid Dreams','자각몽','Juice WRLD','2017 / 2018','Sung rap and a guitar loop','노래하는 랩과 기타 반복'],
 myAdidas:['My Adidas','마이 아디다스','Run-DMC','1986','Sneakers in the chorus','후렴에 등장하는 운동화'],
};
const listen = id => track(id, ...recordings[id]);

export const chapters = [
  ["Opening","도입"], ["The Birth of Hip-Hop","힙합의 탄생"], ["Hip-Hop Culture","힙합 문화"],
  ["From Party Music to Social Commentary","파티 음악에서 사회적 발언으로"],
  ["Gangsta Rap and America’s Contradictions","갱스터 랩과 미국 사회의 모순"],
  ["The Business of Hip-Hop","힙합의 상업화"], ["Hip-Hop in the Internet Era","인터넷 시대의 힙합"],
  ["Hip-Hop and Politics","힙합과 정치"], ["Conclusion","결론"],
];

const pic = (name, en, ko) => art(name + ".webp", en, ko);
const photos = (...items) => `<div class="evidence-photos" style="--columns:${items.length}">${items.join("")}</div>`;
const campaignPhotos = items => `<div class="evidence-photos campaign-photos" style="--columns:${items.length}">${items.map(
  ([file, name, appearance, photoContext]) => art(`${file}.webp`, ...name,
    `<p>${b(...appearance)}</p><small>${b(...photoContext)}</small>`),
).join("")}</div>`;
const steps = items => `<ol class="history-sequence" style="--columns:${items.length}">${items.map(([date,ko,text,translation]) =>
  `<li><strong>${b(date,ko)}</strong><span>${b(text,translation)}</span></li>`).join("")}</ol>`;
const wide = html => ({html});

function scene(chapterNumber, id, era, title, titleKo, en, ko, media, tracks, speech) {
  const [chapter, chapterKo] = chapters[chapterNumber];
  const copy = b(en, ko);
  let layout;
  if (Array.isArray(media)) {
    layout = `<div class="compare-recordings">${tracks.map((key,i) =>
      `<div class="recording-example"><div class="focus-media">${media[i]}</div>${listen(key)}</div>`).join("")}</div><p class="comparison-cue">${copy}</p>`;
  } else if (media.html) {
    layout = `<div class="wide-evidence">${media.html}</div><p class="comparison-cue">${copy}</p>`;
  } else {
    layout = `<div class="focus-layout"><div class="focus-media">${media}</div><div class="focus-copy"><div class="annotation"><p>${copy}</p></div>${tracks.map(listen).join("")}</div></div>`;
  }
  const body = `<div class="exhibition focus-exhibition"><header class="ex-heading">
    ${eyebrow(`${String(chapterNumber).padStart(2, "0")} · ${chapter}`, `제${chapterNumber}장 · ${chapterKo}`)}<span class="era-stamp">${esc(era)}</span>
    ${heading(esc(title),titleKo)}</header>${layout}</div>`;
  return { id, chapterNumber, chapter, era, title, titleKo, body, core: true, theme: "paper", notes: `<p>${esc(speech).replace(/\[Listen: ([^\]]+)\] /g,
    '</p><p class="music-cue"><em>Play · $1</em></p><p>')}</p>` };
}

function recordingScene(chapterNumber, id, trackId, title, titleKo, era, eraKo, speech) {
  return {
    id, chapterNumber, chapter: chapters[chapterNumber][0], title, titleKo, era, core: true, theme: "recording",
    body: `<div class="recording-slot" data-track="${trackId}"><div class="recording-intro">${eyebrow("Listening", "음악 감상")}${heading(esc(title), titleKo)}<p>${b(esc(era), eraKo)}</p></div></div>`,
    notes: `<p class="music-cue"><em>Play · ${esc(title)}</em></p><p>${esc(speech)}</p>`,
  };
}

const coverTitle = ["Hip-Hop: From the Streets to the Mainstream", "힙합: 거리에서 주류로"];

export const presentation = [
  {
    title: coverTitle[0],
    body: `<div class="cover-copy">${eyebrow("AMERICAN CULTURE & SOCIETY", "미국문화와사회")}
      <h1>${b(...coverTitle)}</h1>
      <div class="cover-bottom"><p class="cover-korean">${b("How did hip-hop grow from neighborhood parties in the Bronx into a national culture?", "브롱크스의 동네 파티에서 시작한 힙합은 어떻게 미국 전역에 퍼졌을까?")}</p></div></div>
      <figure class="cover-image"><img src="assets/images/bronx-street-1973.webp" alt="Children beside a graffiti-covered wall in the Bronx, April 1973" fetchpriority="high"><span class="image-date">${b("THE BRONX", "브롱크스")}<b>1973</b></span><figcaption>${b("Dan McCoy · Bronx, April 1973 · NARA 549865", "댄 매코이 촬영 · 브롱크스, 1973년 4월 · NARA 549865")}</figcaption></figure>`,
    notes: "<p>Hip-hop began at neighborhood parties in the Bronx. This talk follows how it reached a wider audience and how artists used it to talk about their lives.</p>",
    id: "intro", titleKo: coverTitle[1], chapterNumber: 0,
    chapter: chapters[0][0], era: "THE BRONX → THE INTERNET", core: true, theme: "cover",
  },
  scene(1, "america-in-the-seventies", "United States · 1970s",
    "Economic and social conditions in the 1970s", "1970년대 미국의 경제·사회 상황",
    "The United States faced economic difficulties and social conflict in the 1970s.",
    "1970년대 미국은 경제적 어려움과 사회 갈등을 겪었다.",
    wide(steps([
      ["Unemployment", "실업", "Factory jobs were disappearing in New York.", "뉴욕에서 제조업 일자리가 줄었다."],
      ["Housing discrimination", "주거 차별", "The Black community faced discrimination in renting and buying homes.", "흑인 공동체는 주택 임대와 구매에서 차별을 겪었다."],
    ])), [],
    "In the 1970s, the United States faced economic problems and social conflict. New York was losing jobs, and neighborhoods such as the South Bronx felt the effects."),
  scene(1, "neighborhood-party", "South Bronx · 1970s",
    "Job losses and housing discrimination", "일자리 감소와 주거 차별",
    "The South Bronx was losing factory jobs. Many white middle-class residents moved to the suburbs. The Black community faced housing discrimination.",
    "사우스 브롱크스에서는 제조업 일자리가 줄었다. 백인 중산층 주민 다수가 교외로 이주했고, 흑인 공동체는 주거 차별을 겪었다.",
    pic("bronx-street-1973", "Children on a Bronx street · April 1973", "브롱크스 거리의 아이들 · 1973년 4월"), [],
    "Unemployment and housing discrimination made life difficult in the South Bronx. Neighborhood parties gave young people a place to get together and dance."),
  scene(1, "bronx-city-services", "New York City · 1970s",
    "Highway construction and cuts to city services", "고속도로 건설과 공공서비스 축소",
    "The Cross Bronx Expressway displaced thousands of residents. Years later, New York City’s 1975 budget crisis led to cuts in public services.",
    "크로스 브롱크스 고속도로 건설로 수천 명의 주민이 살던 곳을 떠나야 했다. 그로부터 몇 년 뒤인 1975년, 뉴욕시는 재정 위기로 공공서비스를 줄였다.",
    wide(photos(pic("cross-bronx-interchange-1973", "Cross Bronx Expressway · 1973", "크로스 브롱크스 고속도로 · 1973년"), pic("south-bronx-residents-1977", "President Carter greets South Bronx residents · 1977", "사우스 브롱크스 주민들과 인사하는 카터 대통령 · 1977년"))), [],
    "Cuts to public services were another problem for South Bronx residents in the 1970s."),
  scene(1, "campbell-party", "August 11, 1973",
    "A party at 1520 Sedgwick Avenue", "세지윅 애비뉴 1520번지에서 열린 파티",
    "Cindy Campbell threw a party in her building’s recreation room. Her brother, DJ Kool Herc, played the records.",
    "신디 캠벨은 자신이 살던 아파트의 주민 모임방에서 파티를 열었다. 오빠인 DJ 쿨 허크가 음악을 틀었다.",
    pic("sedgwick-avenue-2009", "1520 Sedgwick Avenue in 2009", "세지윅 애비뉴 1520번지 · 2009년 촬영"), [],
    "On August 11, 1973, Cindy Campbell organized a neighborhood party. Her brother, DJ Kool Herc, played the music. The party is widely recognized as an important event in hip-hop’s early history."),
  scene(1, "making-the-break", "The Bronx · 1970s",
    "How Kool Herc kept the break going", "쿨 허크는 어떻게 브레이크를 늘렸을까?",
    "Dancers loved the breaks in funk and soul records, where the drums took center stage. Herc used two turntables to keep those breaks going.",
    "댄서들은 펑크와 소울 곡에서 드럼이 두드러지는 ‘브레이크’에 맞춰 춤추기를 좋아했다. 허크는 턴테이블 두 대로 브레이크를 길게 이어 틀었다.",
    pic("kool-herc-james-brown-record-1999", "Kool Herc with a James Brown record · 1999", "제임스 브라운 음반을 든 쿨 허크 · 1999년"), [],
    "Kool Herc used two turntables to repeat the instrumental break so people could dance longer. MCs spoke rhythmically over the beat to entertain the crowd."),
  scene(1, "party-on-vinyl", "1979",
    "“Rapper’s Delight” reaches a wider audience", "랩을 널리 알린 〈Rapper’s Delight〉",
    "The Sugarhill Gang’s “Rapper’s Delight” (1979) introduced rap to a wider audience. The rappers take turns over a repeating bass line.",
    "슈거힐 갱의 〈Rapper’s Delight〉(1979)는 랩을 더 많은 사람에게 알렸다. 반복되는 베이스 선율에 맞춰 래퍼들이 번갈아 랩을 한다.",
    wide(`<div class="break-groove" aria-hidden="true"><i></i><span>⇄</span><i></i></div>` + steps([["At the party","파티에서","The DJ keeps the break going","DJ가 브레이크를 이어 튼다"],["In the studio","스튜디오에서","A bassist repeats a riff","베이시스트가 같은 선율을 반복한다"],["At home","집에서","Listeners put on the record","청자가 음반을 틀어 듣는다"]])), [],
    "The Sugarhill Gang released “Rapper’s Delight” in 1979. The record brought rap to a much wider audience."),
  recordingScene(1, "rappers-delight", "delight", "Rapper’s Delight", "래퍼의 기쁨",
    "The Sugarhill Gang · 1979", "슈거힐 갱 · 1979년",
    "Listen to how the rappers take turns over the repeating bass line."),
  scene(2, "four-elements", "Hip-hop culture",
    "The four elements of hip-hop", "힙합의 네 가지 요소",
    "Graffiti writers painted their names in distinctive styles. Breakers took turns dancing in a circle. DJs mixed records, and MCs rapped.",
    "그래피티 작가들은 자기 이름을 개성 있는 글씨로 그렸다. 브레이커들은 사람들이 둘러선 원 안에서 번갈아 춤을 췄다. DJ는 음반을 이어 틀고, MC는 랩을 했다.",
    wide(photos(
      pic("nyc-subway-graffiti-1974", "Graffiti · New York, 1974", "그래피티 · 뉴욕, 1974년"),
      pic("breaking-london-1987", "Breaking · London, 1987", "브레이킹(비보잉) · 런던, 1987년"),
      pic("grandmaster-flash-1999", "DJing · Grandmaster Flash, 1999", "디제잉 · 그랜드마스터 플래시, 1999년"),
      pic("grandmaster-caz-2007", "MCing · Grandmaster Caz, 2007", "엠씨잉 · 그랜드마스터 캐즈, 2007년"),
    )), [],
    "Hip-hop developed around four practices: DJing, MCing, breaking, and graffiti. These photos show examples of all four."),
  scene(3, "party-to-social-commentary", "United States · 1980s",
    "From Party Music to Social Commentary", "파티 음악에서 사회적 발언으로",
    "Black rappers described life in their neighborhoods. “The Message” (1982) is an early example of social commentary in rap.",
    "흑인 래퍼들은 자신이 살던 지역의 일상을 전했다. 〈The Message〉(1982)는 사회 문제를 다룬 초기 랩의 사례다.",
    wide(steps([
      ["Jobs and income", "일자리와 소득", "Many Black communities continued to face unemployment and poverty.", "많은 흑인 거주 지역은 실업과 빈곤을 계속 겪었다."],
      ["Drugs and violence", "약물과 폭력", "Some neighborhoods faced problems related to illegal drugs and gang violence.", "일부 지역에서는 불법 약물과 갱단 폭력이 문제였다."],
    ])), [],
    "In the 1980s and 1990s, many Black communities continued to face unemployment and racial discrimination. Some also faced problems related to drugs, gang violence, and police brutality. Rap gave artists a way to describe these conditions from their own perspectives."),
  recordingScene(3, "the-message", "message", "The Message", "메시지",
    "Grandmaster Flash & The Furious Five · 1982", "그랜드마스터 플래시 앤 더 퓨리어스 파이브 · 1982년",
    "Grandmaster Flash and the Furious Five’s “The Message” describes the stress of living in a poor urban neighborhood. Listen to how the chorus expresses that pressure."),
  recordingScene(3, "fight-the-power", "fightThePower", "Fight the Power", "권력에 맞서라",
    "Public Enemy · 1989", "퍼블릭 에너미 · 1989년",
    "Public Enemy’s “Fight the Power” expresses opposition to racism. Listen to how the group repeats the title in the chorus."),
  scene(4, "gangsta-rap-and-policing", "United States · 1964–1988",
    "Civil rights and everyday life", "민권의 확대와 일상의 격차",
    "In 1988, N.W.A. used gangsta rap to criticize racial discrimination and police brutality.",
    "1988년 N.W.A.는 갱스터 랩으로 인종차별과 경찰 폭력을 비판하였다.",
    wide(steps([
      ["Civil rights laws", "민권 입법", "Civil rights laws expanded legal protections against racial discrimination.", "민권 입법으로 인종차별에 대한 법적 보호가 강화되었다."],
      ["Inequality after reform", "법 개정 이후의 불평등", "Many Black Americans continued to face poverty and racial discrimination.", "많은 흑인 미국인이 빈곤과 인종차별을 계속 겪었다."],
      ["Los Angeles in the 1980s", "1980년대 로스앤젤레스", "Some neighborhoods faced drug trafficking, gang violence, and discriminatory policing.", "일부 지역에서는 불법 약물 거래와 갱단 폭력, 경찰의 차별적 단속이 문제가 되었다."],
    ])), [],
    "Despite the gains of the civil rights movement, many Black Americans continued to face poverty and discrimination. In 1988, N.W.A. used “F*** tha Police” to criticize racial discrimination and police brutality."),
  recordingScene(4, "f-tha-police", "fThaPolice", "F*** tha Police", "F*** tha Police",
    "N.W.A. · Straight Outta Compton · 1988", "N.W.A. · Straight Outta Compton · 1988년",
    "In the opening, N.W.A. uses a fictional courtroom to present its criticism of the police. Dr. Dre plays the judge."),
  scene(4, "when-street-stories-sell", "United States · Late 1980s–1990s",
    "The commercial success of gangsta rap", "갱스터 랩의 상업적 성공",
    "As gangsta rap gained a wider audience, stories about social problems and aggressive images became part of a commercial market.",
    "갱스터 랩이 대중화되면서 사회 문제를 다룬 이야기와 공격적인 이미지가 음반 시장에서 소비되었다.",
    wide(steps([
      ["Social commentary", "사회 비판", "Rappers described poverty, discrimination, and policing from their own perspectives.", "래퍼들은 빈곤과 차별, 경찰 단속 경험을 자신의 관점에서 전했다."],
      ["Commercial appeal", "상업적 홍보", "Violence and aggressive public images became selling points.", "음반사는 폭력적인 소재와 공격적인 이미지를 홍보에 활용하였다."],
    ])), [],
    "Gangsta rap brought criticism of poverty and policing to a wider audience. As the music sold more records, violence and aggressive public images also became selling points."),
  scene(5, "wearing-the-music", "Queens · 1986",
    "How “My Adidas” led to a sponsorship", "〈My Adidas〉에서 후원 계약으로",
    "In 1986, Run-D.M.C. released a song about the Adidas sneakers they wore. Adidas signed the group to an endorsement deal that same year.",
    "런디엠시는 1986년 평소 신던 아디다스 운동화를 노래한 〈My Adidas〉를 발표하였다. 아디다스는 같은 해 그룹과 후원 계약을 맺었다.",
    photos(
      pic("run-dmc-music-express-1986","Run-D.M.C. · 1986","런디엠시 · 1986년"),
      pic("adidas-superstar-2008","Adidas Superstar · 2008 photo","아디다스 슈퍼스타 · 2008년 촬영"),
    ), ["myAdidas"],
    "Run-D.M.C. signed an endorsement deal with Adidas in 1986. [Listen: My Adidas] Listen for how the group describes the sneakers they wore."),
  scene(5, "hip-hop-fashion-brands", "Fashion · 1999–2016",
    "Jay-Z and Kanye West in fashion", "패션 사업에 진출한 제이지와 칸예 웨스트",
    "Jay-Z co-founded the clothing brand Rocawear in 1999. In 2016, Kanye West and Adidas announced an expanded Yeezy partnership covering shoes, clothing, and accessories.",
    "제이지는 1999년 의류 브랜드 로커웨어를 공동 창업하였다. 2016년 칸예 웨스트와 아디다스는 신발·의류·액세서리를 아우르는 이지 협업 확대를 발표하였다.",
    wide(photos(
      pic("jay-z-forty-forty-club","Jay-Z · Rocawear co-founder · 2009 photo","제이지 · 로커웨어 공동 창업자 · 2009년 촬영"),
      pic("yeezy-boost-350-sesame-2023","Kanye West × Adidas · Yeezy Boost 350 V2 · 2023 photo","칸예 웨스트 × 아디다스 · 이지 부스트 350 V2 · 2023년 촬영"),
    )), [],
    "Jay-Z co-founded the clothing brand Rocawear. Kanye West worked with Adidas to develop Yeezy products. Both artists expanded their work into fashion."),
  scene(5, "film-and-spirits", "Film and spirits · 2005–2016",
    "50 Cent in film and advertising", "영화와 주류 광고로 활동을 넓힌 50 센트",
    "In 2005, 50 Cent starred in Get Rich or Die Tryin’, a film inspired by his life. He later promoted EFFEN Vodka.",
    "50 센트는 2005년 자신의 삶을 바탕으로 각색한 영화 〈Get Rich or Die Tryin’〉에 주연으로 출연하였다. 이후에는 에펜 보드카를 홍보하였다.",
    pic("50-cent-ama-2009","50 Cent · American Music Awards, 2009","50 센트 · 아메리칸 뮤직 어워즈, 2009년"), [],
    "50 Cent also worked in film and advertising. He starred in a film based on his life and later promoted a vodka brand."),
  scene(5, "beats-by-dre", "Audio and streaming · 2008–2014",
    "Beats by Dr. Dre", "닥터 드레와 비츠",
    "Dr. Dre and Jimmy Iovine founded Beats Electronics. In 2014, Apple announced a $3 billion deal to buy Beats Electronics and the streaming service Beats Music.",
    "닥터 드레와 지미 아이오빈은 비츠 일렉트로닉스를 공동 창업하였다. 2014년 애플은 이 회사와 스트리밍 서비스 비츠 뮤직을 총 30억 달러에 인수하는 계약을 발표하였다.",
    pic("beats-headphones-2019","Beats headphones · photographed in 2019","비츠 헤드폰 · 2019년 촬영"), [],
    "Dr. Dre and Jimmy Iovine started Beats Electronics. In 2014, Apple agreed to acquire Beats Electronics and Beats Music for three billion dollars."),
  scene(5, "hip-hop-american-dream", "United States",
    "Hip-hop and the American Dream", "힙합과 아메리칸 드림",
    "Rappers’ business successes are examples of the American Dream. Their music also describes barriers to achieving it.",
    "래퍼들의 사업 성공은 아메리칸 드림의 사례다. 이들의 음악에는 성공의 기회를 제한하는 빈곤과 인종차별도 담겨 있다.",
    wide(steps([
      ["Business success", "사업 성공", "Going from poverty to fame and wealth became a familiar story in mainstream rap. Some artists went on to start companies of their own.", "가난에서 벗어나 명성과 부를 얻는 이야기는 주류 랩에서 반복해서 등장하였다. 일부 래퍼는 직접 회사를 세우기도 하였다."],
      ["Barriers to opportunity", "기회를 제한하는 요인", "Rap also told stories about poverty and racial discrimination. Those stories showed how unequal the chances of getting ahead could be.", "랩은 빈곤과 인종차별의 경험도 전하였다. 그런 이야기는 더 나은 삶을 살 기회가 얼마나 불평등한지 보여 주었다."],
    ])), [],
    "These businesses are examples of the American Dream. Rap also describes how poverty and discrimination can limit people’s opportunities."),
  scene(6, "distribution", "Late 2000s–2010s",
    "From record stores to streams", "음반 매장에서 스트리밍으로",
    "Rappers could build an audience on YouTube or SoundCloud before signing a record deal. Fans helped spread the music by sharing links, clips, and memes.",
    "래퍼들은 음반사와 계약하기 전에도 유튜브나 사운드클라우드에서 청중을 모을 수 있었다. 팬들은 링크, 영상, 밈을 공유하며 음악을 알렸다.",
    wide(steps([
      ["Record stores and radio", "음반 매장과 라디오", "Labels distributed albums and promoted singles to radio stations.", "음반사는 앨범을 유통하고 라디오 방송국에 싱글을 홍보하였다."],
      ["YouTube and SoundCloud", "유튜브와 사운드클라우드", "Artists could upload their own tracks and videos.", "음악가가 음원과 영상을 직접 올릴 수 있었다."],
    ])), [],
    "YouTube and SoundCloud gave artists a way to reach listeners without a major-label deal. Fans helped spread the music by sharing songs and videos."),
  scene(6, "atlanta-streams", "Atlanta · 2016–17",
    "Migos took Atlanta trap to No. 1", "트랩을 빌보드 1위에 올린 미고스",
    "Online memes helped spread Migos’s “Bad and Boujee.” The Atlanta trap song topped the Billboard Hot 100 in 2017.",
    "온라인 밈을 타고 퍼진 애틀랜타 트랩 곡 〈Bad and Boujee〉는 2017년 빌보드 핫 100 1위에 올랐다.",
    pic("migos","Migos · Veld Festival, 2017","미고스 · 벨드 페스티벌, 2017년"), ["migos"],
    "Online sharing and fan-made memes helped Atlanta trap reach more listeners. “Bad and Boujee” topped the Billboard Hot 100 in 2017. [Listen: Bad and Boujee] Listen for the fast hi-hats."),
  scene(6, "chicago-online", "Chicago · 2012–14",
    "Chicago drill reaches new listeners", "시카고 드릴의 확산",
    "Chief Keef’s 2012 video for “I Don’t Like” helped bring Chicago drill to a wider audience through YouTube.",
    "2012년 유튜브에 공개된 치프 키프의 〈I Don’t Like〉 영상은 시카고 드릴을 더 많은 청중에게 알렸다.",
    pic("chief-keef","Chief Keef onstage · 2019","무대 위 치프 키프 · 2019년"), ["chiefKeefFaneto"],
    "Chief Keef’s 2012 video for “I Don’t Like” helped bring Chicago drill to listeners outside the city. Young Chop produced the track, Lil Reese performed on it, and DGainz shot the video."),
  recordingScene(6, "i-dont-like", "chiefKeefDontLike", "I Don’t Like", "아이 돈트 라이크",
    "Chief Keef feat. Lil Reese · 2012", "치프 키프와 릴 리스 · 2012년",
    "This is the original video DGainz posted in 2012. Listen for the repeated lines in the opening."),
  scene(6, "eight-oh-eights", "2015–2018",
    "Emo rap finds an audience online", "온라인에서 청중을 만난 이모 랩",
    "Lil Peep, XXXTentacion, and Juice WRLD brought different sounds to emo rap. They sang and rapped about insecurity, grief, and heartbreak.",
    "릴 핍, XXXTentacion, 주스 월드는 서로 다른 음악으로 이모 랩을 알렸다. 이들의 노래와 랩에는 불안, 상실, 이별이 담겼다.",
    wide(steps([
      ["Lil Peep", "릴 핍", "“Star Shopping” (2015) · insecurity", "〈Star Shopping〉(2015) · 불안"],
      ["XXXTentacion", "XXXTentacion", "“Jocelyn Flores” (2017) · grief", "〈Jocelyn Flores〉(2017) · 상실"],
      ["Juice WRLD", "주스 월드", "“Lucid Dreams” (2017–18) · heartbreak", "〈Lucid Dreams〉(2017~18) · 이별"],
    ])), [],
    "Lil Peep, XXXTentacion, and Juice WRLD combined rap and melody with lyrics about difficult emotions. Their work showed how openly rappers could express vulnerability."),
  scene(6, "bedroom-audience", "2015",
    "Lil Peep’s “Star Shopping”", "릴 핍의 〈Star Shopping〉",
    "Lil Peep rapped about his insecurities over a looped guitar part. Online, the song could reach fans of emo and rap alike.",
    "릴 핍은 반복되는 기타 연주에 맞춰 자신의 불안을 랩으로 표현하였다. 온라인에서는 이모 음악과 랩을 좋아하는 청중 모두에게 곡이 닿을 수 있었다.",
    pic("lil-peep-los-angeles-2017","Lil Peep · Los Angeles, 2017","릴 핍 · 로스앤젤레스, 2017년"), ["peep"],
    "In “Star Shopping,” Lil Peep raps about insecurity. [Listen: Star Shopping] Listen for the repeating guitar part."),
  scene(6, "hurt-in-public", "2015–18",
    "Melody and heartbreak in “Lucid Dreams”", "〈Lucid Dreams〉의 멜로디와 이별",
    "Juice WRLD uses melody and rap to describe the feelings that follow a breakup.",
    "주스 월드는 멜로디와 랩으로 이별 뒤의 감정을 표현하였다.",
    [pic("juice-wrld-vmas-2018","Juice WRLD · 2018","주스 월드 · 2018년"),pic("lil-peep-portrait-2016","Lil Peep · 2016","릴 핍 · 2016년")], ["lucid", "peep"],
    "In “Lucid Dreams,” Juice WRLD sings about a breakup. [Listen: Lucid Dreams] Listen for the repeated melody."),
  scene(7, "rappers-for-harris", "United States · 2024",
    "On the campaign trail with Harris", "해리스 유세에 나선 래퍼들",
    "Eminem and Cardi B backed Democratic presidential candidate Kamala Harris.",
    "에미넴과 카디 비는 민주당 대선 후보 카멀라 해리스를 공개 지지했다.",
    wide(campaignPhotos([
      ["eminem-concert-for-valor-2014", ["Eminem · Detroit", "에미넴 · 디트로이트"], ["Urged people to vote and introduced Barack Obama at a Harris rally.", "해리스 유세에서 투표를 독려하고 버락 오바마를 소개했다."], ["Photo · Concert for Valor, 2014", "사진 · 콘서트 포 밸러 공연, 2014년"]],
      ["cardi-b-frauenfeld-2019", ["Cardi B · West Allis", "카디 비 · 웨스트앨리스"], ["Endorsed Harris in a speech at a Wisconsin rally.", "위스콘신 유세에서 연설하며 해리스 지지를 밝혔다."], ["Photo · Openair Frauenfeld, 2019", "사진 · 오픈에어 프라우엔펠트 공연, 2019년"]],
    ])), [],
    "In 2024, Eminem and Cardi B publicly supported Democratic presidential candidate Kamala Harris. Both spoke at campaign events."),
  scene(7, "rappers-for-trump", "United States · 2018–24",
    "Backing Republican Donald Trump", "공화당 도널드 트럼프 공개 지지",
    "The three artists publicly backed Trump in different years.",
    "세 래퍼는 서로 다른 해에 트럼프를 공개 지지하였다.",
    wide(campaignPhotos([
      ["kanye-trump-oval-office-2018", ["Kanye West · 2018", "칸예 웨스트 · 2018년"], ["Expressed support for Trump at a White House meeting.", "백악관 면담에서 트럼프 지지를 밝혔다."], ["Photo · Oval Office meeting, 2018", "사진 · 백악관 집무실 면담, 2018년"]],
      ["lil-pump-denver-2019", ["Lil Pump · 2020", "릴 펌 · 2020년"], ["Voiced support for Trump at a rally in Grand Rapids, Michigan.", "미시간주 그랜드래피즈 유세에서 트럼프 지지를 밝혔다."], ["Photo · Denver concert, 2019", "사진 · 덴버 공연, 2019년"]],
      ["sheff-g-flatbush-2020", ["Sheff G · 2024", "셰프 지 · 2024년"], ["Expressed support for Trump at a Bronx rally.", "브롱크스 유세에서 트럼프 지지를 밝혔다."], ["Photo · Flatbush, Brooklyn, 2020", "사진 · 브루클린 플랫부시, 2020년"]],
    ])), [],
    "Kanye West, Lil Pump, and Sheff G publicly supported Republican Donald Trump at different times. Hip-hop artists have different political views and can share them with the audiences they have built."),
  scene(8, "conclusion", "United States · 1970s–1980s",
    "From Bronx parties to social commentary", "브롱크스의 파티에서 사회적 발언으로",
    "DJing, MCing, breaking, and graffiti helped shape hip-hop. On records, rappers told their own stories about poverty, racism, and policing.",
    "디제잉·엠씨잉·브레이킹·그래피티가 힙합 문화를 이루었다. 래퍼들은 음반을 통해 빈곤과 인종차별, 경찰 단속을 자신들의 말로 이야기했다.",
    wide(photos(
      pic("bronx-street-1973", "The Bronx · 1973", "브롱크스 · 1973년"),
      pic("grandmaster-flash-1999", "Grandmaster Flash at the turntables · 1999", "턴테이블 앞의 그랜드마스터 플래시 · 1999년"),
    )), [],
    "Hip-hop grew out of neighborhood parties in the Bronx. As rap reached more listeners, artists used it to talk about everyday life, racism, and policing."),
  scene(8, "who-gets-heard", "United States · 1980s–2020s",
    "Business, the internet, and politics", "사업·인터넷·정치",
    "Artists reached new listeners online, started businesses, and publicly supported different political candidates.",
    "음악가들은 온라인에서 새 청중을 확보했다. 사업을 시작하거나 서로 다른 정치 후보를 공개 지지한 음악가도 있었다.",
    wide(photos(
      pic("beats-headphones-2019", "Beats headphones · 2019 photo", "비츠 헤드폰 · 2019년 촬영"),
      pic("migos", "Migos at Veld Festival · 2017", "벨드 페스티벌의 미고스 · 2017년"),
      pic("kanye-trump-oval-office-2018", "Kanye West in the Oval Office · 2018", "백악관 집무실의 칸예 웨스트 · 2018년"),
    )), [],
    "The internet helped more styles of rap reach listeners. Artists also started businesses and used their public profiles to support different political candidates."),
  {
    id: "why-i-like-hip-hop",
    chapterNumber: 8,
    chapter: chapters[8][0],
    title: "Why I Like Hip-Hop",
    titleKo: "내가 힙합을 좋아하는 이유",
    era: "Personal reflection",
    core: true,
    theme: "paper",
    body: `<div class="exhibition focus-exhibition personal-closing">
      <h2 lang="en">Honesty</h2>
    </div>`,
    notes: "<p>There have been times when I felt out of place and struggled to express how I felt. I started listening to hip-hop more because I related to artists who were open about difficult emotions. Their music helps me understand how other people deal with their own struggles.</p>",
  },
];
