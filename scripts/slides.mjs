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
const bars = (en, ko, rows, max, unit) => `<figure class="listening-survey"><figcaption>${b(en,ko)}</figcaption>${rows.map(([label,translation,value]) =>
  `<div><span>${b(label,translation)}</span><strong>${value}${unit}</strong><meter aria-label="${esc(label)}" min="0" max="${max}" value="${value}">${value}</meter></div>`).join("")}</figure>`;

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

const coverTitle = ["From street to mainstream", "거리에서 주류로"];

export const presentation = [
  {
    title: coverTitle[0],
    body: `<div class="cover-copy">${eyebrow("AMERICAN CULTURE & SOCIETY", "미국문화와사회")}
      <h1>${b(...coverTitle)}</h1>
      <div class="cover-bottom"><p class="cover-korean">${b("How did hip-hop grow from neighborhood parties in the Bronx into a national culture?", "브롱크스의 동네 파티에서 시작한 힙합은 어떻게 미국 전역에 퍼졌을까?")}</p></div></div>
      <figure class="cover-image"><img src="assets/images/bronx-street-1973.webp" alt="Children beside a graffiti-covered wall in the Bronx, April 1973" fetchpriority="high"><span class="image-date">${b("THE BRONX", "브롱크스")}<b>1973</b></span><figcaption>${b("Dan McCoy · Bronx, April 1973 · NARA 549865", "댄 매코이 촬영 · 브롱크스, 1973년 4월 · NARA 549865")}</figcaption></figure>`,
    notes: "<p>Dan McCoy took this photo in the Bronx in April 1973. Four months later, a teenager named Cindy Campbell threw a party in her apartment building. Her brother, DJ Kool Herc, was on the turntables. We’ll start in their neighborhood and follow hip-hop from local parties to records that reached listeners far beyond New York.</p>",
    id: "intro", titleKo: coverTitle[1], chapterNumber: 0,
    chapter: chapters[0][0], era: "THE BRONX → THE INTERNET", core: true, theme: "cover",
  },
  scene(1, "america-in-the-seventies", "United States · 1970s",
    "Life in 1970s America", "1970년대 미국의 일상",
    "Factory jobs were disappearing in cities like New York, and rising gas prices squeezed household budgets.",
    "뉴욕 같은 도시에서 공장 일자리가 줄었고, 기름값이 오르면서 가계 부담도 커졌다.",
    wide(steps([["Civil rights","민권운동","Activists kept pressing for equal rights.","활동가들은 평등한 권리를 계속 요구했다."],["Vietnam War","베트남 전쟁","The war divided Americans.","전쟁을 두고 미국인들의 의견이 갈렸다."],["Oil crisis","석유 파동","Gas prices rose after the 1973 oil embargo.","1973년 석유 금수 조치 이후 기름값이 올랐다."]])), [],
    "To understand the neighborhood in this photo, let’s start with what was happening across the country. People were still fighting for civil rights, and the Vietnam War had divided Americans. Then an oil embargo in October 1973 sent gas prices up. Meanwhile, cities like New York were losing factory jobs. We’ll look at what those job losses meant for families in the South Bronx."),
  scene(1, "neighborhood-party", "South Bronx · 1970s",
    "Job losses and housing discrimination", "일자리 감소와 주거 차별",
    "The South Bronx was losing factory jobs. Many white middle-class families moved to the suburbs, while Black families faced discrimination when trying to rent or buy a home.",
    "사우스 브롱크스에서는 공장 일자리가 줄었다. 많은 백인 중산층 가정이 교외로 옮긴 반면, 흑인 가정은 집을 빌리거나 살 때 차별을 겪었다.",
    pic("bronx-street-1973", "Children on a Bronx street · April 1973", "브롱크스 거리의 아이들 · 1973년 4월"), [],
    "The South Bronx had been losing factory jobs for years. If you lived there and wanted to move, your options could depend on your race. Many white middle-class families moved to the suburbs. Black families could be turned away by landlords or denied a mortgage because of their race."),
  scene(1, "bronx-city-services", "New York City · 1970s",
    "Highway construction and cuts to city services", "고속도로 건설과 공공서비스 축소",
    "The Cross Bronx Expressway displaced thousands of residents. Years later, New York City’s 1975 budget crisis led to cuts in public services.",
    "크로스 브롱크스 고속도로 건설로 수천 명의 주민이 살던 곳을 떠나야 했다. 그로부터 몇 년 뒤인 1975년, 뉴욕시는 재정 위기로 공공서비스를 줄였다.",
    wide(photos(pic("cross-bronx-interchange-1973", "Cross Bronx Expressway · 1973", "크로스 브롱크스 고속도로 · 1973년"), pic("south-bronx-residents-1977", "President Carter greets South Bronx residents · 1977", "사우스 브롱크스 주민들과 인사하는 카터 대통령 · 1977년"))), [],
    "On the left is the Cross Bronx Expressway. Building it meant tearing down homes and forcing thousands of people to move. On the right, President Carter greets residents in 1977, after the city had cut public services. Let’s go back to the summer of 1973, two years before the budget crisis, and see what happened at one neighborhood party."),
  scene(1, "campbell-party", "August 11, 1973",
    "A party at 1520 Sedgwick Avenue", "세지윅 애비뉴 1520번지에서 열린 파티",
    "Cindy Campbell threw a party in her building’s recreation room. Her brother, DJ Kool Herc, played the records.",
    "신디 캠벨은 자신이 살던 아파트의 주민 모임방에서 파티를 열었다. 오빠인 DJ 쿨 허크가 음악을 틀었다.",
    pic("sedgwick-avenue-2009", "1520 Sedgwick Avenue in 2009", "세지윅 애비뉴 1520번지 · 2009년 촬영"), [],
    "Cindy Campbell wanted to buy new clothes for school, so she rented the recreation room in the building you see here and threw a party to raise the money. That was on August 11, 1973. Her brother Clive, better known as DJ Kool Herc, played the records. People often point to that party as a milestone in hip-hop’s early history."),
  scene(1, "making-the-break", "The Bronx · 1970s",
    "How Kool Herc kept the break going", "쿨 허크는 어떻게 브레이크를 늘렸을까?",
    "Dancers loved the breaks in funk and soul records, where the drums took center stage. Herc used two turntables to keep those breaks going.",
    "댄서들은 펑크와 소울 곡에서 드럼이 두드러지는 ‘브레이크’에 맞춰 춤추기를 좋아했다. 허크는 턴테이블 두 대로 브레이크를 길게 이어 틀었다.",
    pic("kool-herc-james-brown-record-1999", "Kool Herc with a James Brown record · 1999", "제임스 브라운 음반을 든 쿨 허크 · 1999년"), [],
    "Herc noticed that dancers got especially excited when the drums took over. The break might last only a few seconds, so he put a copy of the same record on each turntable. When the break ended on one, he switched to the other and started it again. That way, the dancers could stay with the same groove."),
  scene(1, "party-on-vinyl", "1979",
    "From Bronx parties to living rooms", "브롱크스 파티에서 각자의 집으로",
    "In 1979, “Rapper’s Delight” brought the sound of a hip-hop party to people’s homes. The rappers trade verses over a repeating bass line.",
    "1979년, 〈Rapper’s Delight〉가 나오면서 집에서도 힙합 파티의 소리를 들을 수 있게 됐다. 같은 베이스 선율 위에서 래퍼들이 번갈아 랩을 한다.",
    `<div class="break-groove" aria-hidden="true"><i></i><span>⇄</span><i></i></div>` + steps([["At the party","파티에서","The DJ keeps the break going","DJ가 브레이크를 이어 튼다"],["In the studio","스튜디오에서","A bassist repeats a riff","베이시스트가 같은 선율을 반복한다"],["At home","집에서","Listeners put on the record","청자가 음반을 틀어 듣는다"]]), [],
    "You could put on this record and hear the Sugarhill Gang wherever you lived. As we listen, pay attention to what stays the same when the voices change."),
  recordingScene(1, "rappers-delight", "delight", "Rapper’s Delight", "래퍼의 기쁨",
    "The Sugarhill Gang · 1979", "슈거힐 갱 · 1979년",
    "That’s the bass line from Chic’s “Good Times.” For this recording, a bassist named Chip Shearin played it in the studio. We’ve heard what DJs and rappers brought to hip-hop. Next we’ll look at how dancers and graffiti writers helped shape the culture, too."),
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
    "Start with the lettering on the subway car, then look at the circle around the dancer. That’s graffiti and breaking. In the last two photos, you can see Grandmaster Flash at the turntables and Grandmaster Caz on the mic. Those four practices are often called the four elements of hip-hop. Now let’s hear how rappers began using the mic to talk about life in their neighborhoods."),
  scene(3, "party-to-social-commentary", "United States · 1980s",
    "From Party Music to Social Commentary", "파티 음악에서 사회적 발언으로",
    "Black rappers told their own stories about life in neighborhoods often seen through crime headlines. “The Message” made social commentary a part of hit rap records.",
    "범죄 뉴스에 자주 등장하던 동네의 일상을 흑인 래퍼들은 자기 말로 전했다. 〈The Message〉의 성공은 사회 비판적 랩을 널리 알렸다.",
    wide(steps([
      ["Reagan takes office · 1981", "1981년 레이건 취임", "Tax cuts and deregulation aimed to spur private-sector growth.", "감세와 규제 완화로 민간 경제 성장을 추진했다."],
      ["A widening income gap", "커지는 소득 격차", "Federal cuts reduced some aid for low-income families. Income inequality grew during the decade.", "연방정부는 저소득층 지원 일부를 줄였다. 1980년대에 소득 불평등이 심해졌다."],
      ["Life in Black neighborhoods", "흑인 거주 지역의 일상", "As factory jobs disappeared, some low-income neighborhoods also faced the spread of crack cocaine and rising violence later in the decade.", "제조업 일자리가 줄어드는 가운데, 1980년대 후반에는 일부 저소득 지역에서 크랙 코카인이 확산되고 폭력 범죄가 늘었다."],
    ])), [],
    "Ronald Reagan took office in 1981 and pushed tax cuts and deregulation to encourage business growth. Some federal aid for low-income families was cut, and income inequality grew during the decade. Factory jobs had already been disappearing. Later in the decade, some low-income Black neighborhoods also faced a growing crack market and more violence. The news covered crime and drugs, but residents rarely got to tell the story in their own words. Rap gave them a public voice. In 1982, “The Message” became a landmark for this kind of social commentary."),
  recordingScene(3, "the-message", "message", "The Message", "메시지",
    "Grandmaster Flash & The Furious Five · 1982", "그랜드마스터 플래시 앤 더 퓨리어스 파이브 · 1982년",
    "Listen to the pressure in that first chorus. The rapper describes what it feels like to get through another day when everything is closing in. Seven years later, Public Enemy made a chorus that sounded like a crowd calling for change."),
  recordingScene(3, "fight-the-power", "fightThePower", "Fight the Power", "권력에 맞서라",
    "Public Enemy · 1989", "퍼블릭 에너미 · 1989년",
    "Spike Lee asked Public Enemy for a song for Do the Right Thing, his 1989 film about a Brooklyn neighborhood. Listen to how the repeated title turns the chorus into a chant against racism. The film brought that chant to movie audiences. Around the same time, rappers on the West Coast were taking aim at the way their neighborhoods were policed."),
  scene(4, "gangsta-rap-and-policing", "United States · 1964–1988",
    "Civil rights and everyday life", "민권의 확대와 일상의 격차",
    "In 1988, N.W.A. used gangsta rap to tell listeners what it felt like to be on the receiving end of police power.",
    "1988년 N.W.A.는 경찰의 단속을 받는 쪽에서 겪는 일을 갱스터 랩으로 들려주었다.",
    wide(steps([
      ["Civil rights laws", "민권 입법", "The 1964 Civil Rights Act outlawed segregation in public accommodations. The 1965 Voting Rights Act strengthened federal protection against racial discrimination in voting.", "1964년 민권법은 식당 등 공중이용시설의 인종 분리를 금지하였다. 1965년 투표권법은 투표 과정의 인종차별에 대한 연방 차원의 보호를 강화하였다."],
      ["Inequality after reform", "법 개정 이후의 불평등", "Black and white households still faced a wide income gap. In many cities, they continued to live in separate neighborhoods.", "흑인 가구와 백인 가구의 소득 격차는 여전히 컸다. 여러 도시에서 흑인과 백인의 거주 지역도 계속 분리되어 있었다."],
      ["Los Angeles in the 1980s", "1980년대 로스앤젤레스", "In some neighborhoods, illicit drug markets grew and gang violence was a serious concern. Residents also faced discriminatory policing and excessive force.", "일부 지역에서는 불법 약물 거래가 늘고 갱단 폭력도 문제가 되었다. 주민들은 경찰의 차별적 단속과 과잉 물리력 행사도 겪었다."],
    ])), [],
    "The Civil Rights Act of 1964 outlawed segregation in places like restaurants and hotels and barred employment discrimination on the basis of race. The Voting Rights Act of 1965 gave the federal government stronger tools to defend Black voting rights. Those were major gains. But by the 1980s, many cities were still divided along racial lines, and the income gap was still wide. In parts of Los Angeles, residents were dealing with both gang violence and growing illicit drug markets. They could also face discrimination and excessive force from officers sent to protect them. N.W.A. made that contradiction audible. On the next slide, listen to how they use a courtroom to tell the story from the other side of the badge."),
  recordingScene(4, "f-tha-police", "fThaPolice", "F*** tha Police", "F*** tha Police",
    "N.W.A. · Straight Outta Compton · 1988", "N.W.A. · Straight Outta Compton · 1988년",
    "Listen to who gets to speak in the opening. Dr. Dre plays the judge, and the rappers take the stand against the police. The courtroom is fiction, but the reversal is the point. The people who are usually questioned get to ask the audience to judge the police. That is how N.W.A. turned encounters with law enforcement into a story they could tell in their own voices."),
  scene(4, "when-street-stories-sell", "United States · Late 1980s–1990s",
    "When street stories sell", "거리의 현실이 팔릴 때",
    "Gangsta rap gave artists a way to criticize the conditions they came from. Telling those stories could also make them rich.",
    "갱스터 랩은 래퍼들이 자신이 자란 환경을 비판하는 수단이었다. 그곳의 이야기를 담은 음반은 래퍼들에게 큰돈을 벌어 주기도 하였다.",
    wide(steps([
      ["Success worth boasting about", "과시할 만한 성공", "In “Juicy” (1994), the Notorious B.I.G. looks back on poverty and proudly describes what success in rap lets him buy and do for his family.", "노토리어스 B.I.G.는 〈Juicy〉(1994)에서 가난했던 시절을 돌아보며, 랩으로 번 돈으로 무엇을 사고 가족에게 무엇을 해 줄 수 있게 되었는지 자랑한다."],
      ["A tough image that sold", "시장에서 통했던 폭력적 이미지", "Record labels could sell a menacing image. As that image became familiar, exaggerated threats could sound like part of the formula.", "음반사는 위협적인 이미지를 홍보에 활용하였다. 그 이미지가 익숙해지면서 과장된 위협도 장르의 정형화된 표현처럼 들리곤 하였다."],
    ])), [],
    "We just heard N.W.A. use an imagined courtroom to put the police on trial. Now think about what happens when records about those conditions sell. In “Juicy,” the Notorious B.I.G. remembers being poor and takes pride in what rap money lets him buy and how it lets him provide for his family. That pride makes sense. The tension is that the industry could profit from selling a familiar picture of the very conditions artists wanted to escape. And once a menacing persona became a selling point, there was a reason to play it up. A threat could start to sound like something a record was expected to deliver. That tension takes us into the next chapter, where we look at what companies and audiences bought into."),
  scene(5, "wearing-the-music", "Queens · 1986",
    "How “My Adidas” led to a sponsorship", "〈My Adidas〉에서 후원 계약으로",
    "In 1986, Run-D.M.C. released a song about the Adidas sneakers they wore. Adidas signed the group to an endorsement deal that same year.",
    "런디엠시는 1986년 평소 신던 아디다스 운동화를 노래한 〈My Adidas〉를 발표하였다. 아디다스는 같은 해 그룹과 후원 계약을 맺었다.",
    photos(
      pic("run-dmc-music-express-1986","Run-D.M.C. · 1986","런디엠시 · 1986년"),
      pic("adidas-superstar-2008","Adidas Superstar · 2008 photo","아디다스 슈퍼스타 · 2008년 촬영"),
    ), ["myAdidas"],
    "Run-D.M.C. wore Adidas before the company paid them to. They even wrote a song about the sneakers they wore onstage. [Listen: My Adidas] At a concert in 1986, fans held up their own Adidas sneakers. Adidas could see firsthand how much the group already influenced what fans wore. The company signed them that year."),
  scene(5, "listeners", "U.S. record market · 1997–99",
    "How big did the rap market get?", "미국 랩 음반 시장은 얼마나 커졌나",
    "U.S. rap album sales rose by 26 million between 1997 and 1999. In 2017, R&B and hip-hop made up 24.5% of U.S. music consumption in Nielsen’s album-equivalent tally.",
    "미국 랩 음반 판매량은 1997년부터 1999년까지 2,600만 장 늘었다. 2017년에는 닐슨의 미국 음반 환산 집계에서 R&B와 힙합이 합계 24.5%를 차지하였다.",
    bars("U.S. rap albums sold · millions","미국 랩 음반 판매량 · 백만 장",[["1997","1997년",61.7],["1998","1998년",81.3],["1999","1999년",87.7]],100,""), [],
    "Run-D.M.C. reached rock fans on MTV when they recorded with Aerosmith. By the late nineties, rap albums were selling in much larger numbers. SoundScan put U.S. sales at about sixty-two million in 1997 and nearly eighty-eight million in 1999. The 2017 figure measures a different market. Nielsen combines album sales, downloads, and streams by converting them into album equivalents. On that measure, R&B and hip-hop accounted for nearly a quarter of the U.S. total. To see who was listening regularly, we can turn to a survey."),
  scene(5, "age-survey", "U.S. adults · 2023",
    "Who listens every day?", "매일 듣는 사람은 누구인가",
    "In YouGov’s 2023 survey, adults ages 30 to 44 were the most likely to listen to hip-hop or R&B daily. People in every income bracket reported listening daily.",
    "2023년 유고브 조사에서 힙합이나 R&B를 매일 듣는 비율은 30~44세에서 가장 높았다. 모든 소득 구간에 매일 듣는 응답자가 있었다.",
    bars("Adults who listen to hip-hop or R&B daily, by age","연령대별 힙합·R&B 매일 청취 비율",[["Ages 18–29","18~29세",20],["Ages 30–44","30~44세",23],["Ages 45–64","45~64세",13],["Ages 65+","65세 이상",3]],100,"%"), [],
    "YouGov asked adult U.S. citizens how often they listened to hip-hop or R&B. In 2023, twenty-three percent of respondents ages thirty to forty-four said they listened at least once a day, compared with three percent of those sixty-five and older. The rates were forty-four percent among Black respondents, seventeen percent among Hispanic respondents, and nine percent among white respondents. People in every income bracket reported listening daily."),
  scene(5, "hip-hop-fashion-brands", "Fashion · 1999–2016",
    "Jay-Z and Kanye West in fashion", "패션 사업에 진출한 제이지와 칸예 웨스트",
    "Jay-Z co-founded the clothing brand Rocawear in 1999. In 2016, Kanye West and Adidas announced an expanded Yeezy partnership covering shoes, clothing, and accessories.",
    "제이지는 1999년 의류 브랜드 로커웨어를 공동 창업하였다. 2016년 칸예 웨스트와 아디다스는 신발·의류·액세서리를 아우르는 이지 협업 확대를 발표하였다.",
    wide(photos(
      pic("jay-z-forty-forty-club","Jay-Z · Rocawear co-founder · 2009 photo","제이지 · 로커웨어 공동 창업자 · 2009년 촬영"),
      pic("yeezy-boost-350-sesame-2023","Kanye West × Adidas · Yeezy Boost 350 V2 · 2023 photo","칸예 웨스트 × 아디다스 · 이지 부스트 350 V2 · 2023년 촬영"),
    )), [],
    "Think back to Run-D.M.C. They helped Adidas sell shoes the company already made. Jay-Z and his partners started Rocawear around a style fans already knew from hip-hop. Kanye West took another route. He worked directly with Adidas to develop Yeezy products. A rapper could now help design a new line as well as promote it."),
  scene(5, "film-and-spirits", "Film and spirits · 2005–2016",
    "50 Cent in film and advertising", "영화와 주류 광고로 활동을 넓힌 50 센트",
    "In 2005, 50 Cent starred in Get Rich or Die Tryin’, a film inspired by his life. He later promoted EFFEN Vodka.",
    "50 센트는 2005년 자신의 삶을 바탕으로 각색한 영화 〈Get Rich or Die Tryin’〉에 주연으로 출연하였다. 이후에는 에펜 보드카를 홍보하였다.",
    pic("50-cent-ama-2009","50 Cent · American Music Awards, 2009","50 센트 · 아메리칸 뮤직 어워즈, 2009년"), [],
    "Fans had already heard parts of 50 Cent’s story in his music. Get Rich or Die Tryin’ put a dramatized version on screen with 50 Cent himself in the lead. A decade later, he started promoting EFFEN Vodka. In 2016, the brand put his signature and logo on a limited-edition bottle. A movie studio and a vodka brand both wanted to reach his fans."),
  scene(5, "beats-by-dre", "Audio and streaming · 2008–2014",
    "Beats by Dr. Dre", "닥터 드레와 비츠",
    "Dr. Dre and Jimmy Iovine founded Beats Electronics. In 2014, Apple announced a $3 billion deal to buy Beats Electronics and the streaming service Beats Music.",
    "닥터 드레와 지미 아이오빈은 비츠 일렉트로닉스를 공동 창업하였다. 2014년 애플은 이 회사와 스트리밍 서비스 비츠 뮤직을 총 30억 달러에 인수하는 계약을 발표하였다.",
    pic("beats-headphones-2019","Beats headphones · photographed in 2019","비츠 헤드폰 · 2019년 촬영"), [],
    "Dr. Dre was already a well-known producer when he started Beats with record executive Jimmy Iovine. Now his name was on the headphones people used to listen to music. In 2014, Apple agreed to pay three billion dollars for the headphone company and Beats Music, a streaming service."),
  scene(5, "hip-hop-american-dream", "United States",
    "Hip-hop and the American Dream", "힙합과 아메리칸 드림",
    "Hip-hop tells some of the most vivid stories about the American Dream. It also asks who gets a fair shot at it.",
    "힙합은 아메리칸 드림을 가장 생생하게 보여 주는 이야기들을 들려주었다. 동시에 그 꿈을 이룰 기회가 누구에게 주어지는지 물었다.",
    wide(steps([
      ["Making it", "성공을 이루는 이야기", "Going from poverty to fame and wealth became a familiar story in mainstream rap. Some artists went on to start companies of their own.", "가난에서 벗어나 명성과 부를 얻는 이야기는 주류 랩에서 반복해서 등장하였다. 일부 래퍼는 직접 회사를 세우기도 하였다."],
      ["Who gets a fair shot?", "누구에게 공평한 기회가 주어지는가", "Rap also told stories about poverty and racial discrimination. Those stories showed how unequal the chances of getting ahead could be.", "랩은 빈곤과 인종차별의 경험도 전하였다. 그런 이야기는 더 나은 삶을 살 기회가 얼마나 불평등한지 보여 주었다."],
    ])), [],
    "The American Dream promises you a fair chance to build a better life, wherever you start. In “Juicy,” Biggie remembers being broke and celebrates what he can do for his family now that he’s made it. 50 Cent took a similar story to Hollywood. That rise from poverty to success became a familiar story in mainstream rap. Rap also takes us back to the places where many of those artists started. Their songs describe what it’s like to be poor, to face discrimination, and to look for a way forward when you have few options. The success is real. So are the barriers the songs describe."),
  scene(6, "distribution", "Late 2000s–2010s",
    "From record stores to streams", "음반 매장에서 스트리밍으로",
    "Rappers could build an audience on YouTube or SoundCloud before signing a record deal. Fans helped spread the music by sharing links, clips, and memes.",
    "래퍼들은 음반사와 계약하기 전에도 유튜브나 사운드클라우드에서 청중을 모을 수 있었다. 팬들은 링크, 영상, 밈을 공유하며 음악을 알렸다.",
    wide(steps([
      ["Record stores and radio", "음반 매장과 라디오", "Labels distributed albums and promoted singles to radio stations.", "음반사는 앨범을 유통하고 라디오 방송국에 싱글을 홍보하였다."],
      ["YouTube and SoundCloud", "유튜브와 사운드클라우드", "Artists could upload their own tracks and videos.", "음악가가 음원과 영상을 직접 올릴 수 있었다."],
      ["Streaming takes the lead", "스트리밍 중심의 시장", "By 2019, streaming made up about 80% of U.S. recorded music revenue.", "2019년 미국의 녹음 음악 매출에서 스트리밍이 약 80%를 차지하였다."],
    ])), [],
    "If you wanted a national audience in the CD era, a label could get your records into stores and pitch a single to radio stations. YouTube and SoundCloud gave artists another way to find their first listeners. A track could be shared widely before its artist signed a deal. Labels and radio still mattered, and streaming changed how the business made money. In 2019, streaming accounted for about eighty percent of U.S. recorded music revenue across all genres. Trap, drill, and emo rap show different ways artists and fans used that new system."),
  scene(6, "atlanta-streams", "Atlanta · 2016–17",
    "Migos took Atlanta trap to No. 1", "트랩을 빌보드 1위에 올린 미고스",
    "Atlanta trap was already well established when Migos released “Bad and Boujee.” Fans turned its opening lines into memes, and the song topped the Billboard Hot 100 in 2017.",
    "미고스가 〈Bad and Boujee〉를 발표할 무렵 애틀랜타 트랩은 이미 자리 잡고 있었다. 팬들은 도입부를 밈으로 만들었고, 곡은 2017년 빌보드 핫 100 1위에 올랐다.",
    pic("migos","Migos · Veld Festival, 2017","미고스 · 벨드 페스티벌, 2017년"), ["migos"],
    "Atlanta artists were making trap records back in the 2000s. T.I.’s Trap Muzik came out in 2003. Migos released “Bad and Boujee” on SoundCloud in 2016. Listen for the quick hi-hats and the ad-libs that answer the lead vocal. [Listen: Bad and Boujee] On Twitter, people used the opening lines as a template for jokes. The song reached number one on the Billboard Hot 100 in early 2017. By then, Atlanta trap could reach pop audiences through streams and fan-made memes as well as radio."),
  scene(6, "chicago-online", "Chicago · 2012–14",
    "Chicago drill goes viral", "유튜브로 퍼진 시카고 드릴",
    "Chief Keef’s 2012 video for “I Don’t Like” spread on YouTube before his major-label debut. Young Chop produced the track, Lil Reese joined him on it, and DGainz shot the video.",
    "치프 키프는 메이저 음반사에서 데뷔 음반을 내기 전, 2012년 유튜브에 공개된 〈I Don’t Like〉로 알려졌다. 영 촙이 곡을 제작하고 릴 리스가 참여했으며 디게인즈가 영상을 촬영하였다.",
    pic("chief-keef","Chief Keef onstage · 2019","무대 위 치프 키프 · 2019년"), ["chiefKeefFaneto"],
    "Chicago drill found an audience online a few years before “Bad and Boujee” topped the charts. In the video for “I Don’t Like,” Chief Keef and his friends rap in a room. DGainz uploaded it to YouTube in 2012, and it reached viewers well beyond Chicago. Kanye West and other rappers put out a remix that year. The video brought national attention to a scene that was already active in the city. Keef’s later track “Faneto” gives us another example of how he uses repetition."),
  recordingScene(6, "i-dont-like", "chiefKeefDontLike", "I Don’t Like", "아이 돈트 라이크",
    "Chief Keef feat. Lil Reese · 2012", "치프 키프와 릴 리스 · 2012년",
    "This is the video DGainz uploaded in 2012. Listen for the opening chant and the way Chief Keef repeats short lines over Young Chop’s beat. The clip gives you a sense of how that sound first reached people outside Chicago."),
  scene(6, "eight-oh-eights", "2008–2018",
    "Emo rap finds an audience online", "온라인에서 청중을 만난 이모 랩",
    "Lil Peep, XXXTentacion, and Juice WRLD brought different sounds to emo rap. They sang and rapped about insecurity, grief, and heartbreak.",
    "릴 핍, XXXTentacion, 주스 월드는 서로 다른 음악으로 이모 랩을 알렸다. 이들의 노래와 랩에는 불안, 상실, 이별이 담겼다.",
    wide(steps([
      ["Lil Peep", "릴 핍", "“Star Shopping” (2015) · insecurity", "〈Star Shopping〉(2015) · 불안"],
      ["XXXTentacion", "XXXTentacion", "“Jocelyn Flores” (2017) · grief", "〈Jocelyn Flores〉(2017) · 상실"],
      ["Juice WRLD", "주스 월드", "“Lucid Dreams” (2017–18) · heartbreak", "〈Lucid Dreams〉(2017~18) · 이별"],
    ])), [],
    "Rap was already making room for sung melodies and songs about loss. Kanye West’s 808s & Heartbreak is one example from 2008. In the next decade, online platforms helped artists reach listeners who wanted to hear more of that side of rap. Lil Peep mixed rap with emo guitars. XXXTentacion took a quieter approach to grief on “Jocelyn Flores.” Juice WRLD turned a breakup into a melody listeners could sing back to him."),
  scene(6, "bedroom-audience", "2015",
    "Lil Peep recorded “Star Shopping” in a bedroom", "릴 핍이 침실에서 녹음한 〈Star Shopping〉",
    "Lil Peep rapped about his insecurities over a looped guitar part. Online, the song could reach fans of emo and rap alike.",
    "릴 핍은 반복되는 기타 연주에 맞춰 자신의 불안을 랩으로 표현하였다. 온라인에서는 이모 음악과 랩을 좋아하는 청중 모두에게 곡이 닿을 수 있었다.",
    pic("lil-peep-los-angeles-2017","Lil Peep · Los Angeles, 2017","릴 핍 · 로스앤젤레스, 2017년"), ["peep"],
    "Lil Peep recorded this song in a bedroom in 2015. Listen to the guitar loop and the way he asks someone to be patient with him. [Listen: Star Shopping] The guitar might sound familiar to an emo fan. A rap fan might pick up on the way Peep phrases his lines. Online, both could find the same track and share it."),
  scene(6, "hurt-in-public", "2015–18",
    "From SoundCloud to the charts", "사운드클라우드에서 빌보드 차트로",
    "Juice WRLD’s “Lucid Dreams” found listeners on SoundCloud and reached the Billboard Hot 100’s top ten in 2018.",
    "주스 월드의 〈Lucid Dreams〉는 사운드클라우드에서 청중을 얻었고, 2018년 빌보드 핫 100 10위권에 진입하였다.",
    [pic("juice-wrld-vmas-2018","Juice WRLD · 2018","주스 월드 · 2018년"),pic("lil-peep-portrait-2016","Lil Peep · 2016","릴 핍 · 2016년")], ["lucid", "peep"],
    "Juice WRLD takes a breakup and gives it a melody that keeps coming back. [Listen: Lucid Dreams] The song found listeners on SoundCloud before it reached the top ten in 2018. A track that people shared online was now a pop hit. That brings us back to a question we’ve followed from the start. How does the way music travels change who gets heard?"),
  scene(7, "rappers-for-harris", "United States · 2024",
    "On the campaign trail with Harris", "해리스 유세에 나선 래퍼들",
    "Eminem and Cardi B backed Democratic presidential candidate Kamala Harris.",
    "에미넴과 카디 비는 민주당 대선 후보 카멀라 해리스를 공개 지지했다.",
    wide(campaignPhotos([
      ["eminem-concert-for-valor-2014", ["Eminem · Detroit", "에미넴 · 디트로이트"], ["Urged people to vote and introduced Barack Obama at a Harris rally.", "해리스 유세에서 투표를 독려하고 버락 오바마를 소개했다."], ["Photo · Concert for Valor, 2014", "사진 · 콘서트 포 밸러 공연, 2014년"]],
      ["cardi-b-frauenfeld-2019", ["Cardi B · West Allis", "카디 비 · 웨스트앨리스"], ["Endorsed Harris in a speech at a Wisconsin rally.", "위스콘신 유세에서 연설하며 해리스 지지를 밝혔다."], ["Photo · Openair Frauenfeld, 2019", "사진 · 오픈에어 프라우엔펠트 공연, 2019년"]],
    ])), [],
    "By 2024, rappers were showing up on presidential campaign stages. In Detroit, Eminem urged people to vote and introduced Barack Obama at a rally for Kamala Harris. In West Allis, Wisconsin, Cardi B gave a speech backing Harris. She said Harris entering the race made her want to vote. Other rappers put their fame behind Donald Trump."),
  scene(7, "rappers-for-trump", "United States · 2018–24",
    "Backing Republican Donald Trump", "공화당 도널드 트럼프 공개 지지",
    "Rappers can back whoever suits their interests and use their fame to shape politics.",
    "래퍼들은 각자의 이해관계에 따라 원하는 후보를 지지하고, 유명세를 활용해 정치에 목소리를 낼 수 있다.",
    wide(campaignPhotos([
      ["kanye-trump-oval-office-2018", ["Kanye West · 2018", "칸예 웨스트 · 2018년"], ["Praised Trump in the Oval Office wearing a MAGA hat.", "백악관 집무실에서 MAGA 모자를 쓰고 트럼프를 치켜세웠다."], ["Photo · Oval Office meeting, 2018", "사진 · 백악관 집무실 면담, 2018년"]],
      ["lil-pump-denver-2019", ["Lil Pump · 2020", "릴 펌 · 2020년"], ["Voiced support for Trump at a rally in Grand Rapids, Michigan.", "미시간주 그랜드래피즈 유세에서 트럼프 지지를 밝혔다."], ["Photo · Denver concert, 2019", "사진 · 덴버 공연, 2019년"]],
      ["sheff-g-flatbush-2020", ["Sheff G · 2024", "셰프 지 · 2024년"], ["Praised Trump at a rally in the Bronx.", "브롱크스 유세에서 트럼프를 치켜세웠다."], ["Photo · Flatbush, Brooklyn, 2020", "사진 · 브루클린 플랫부시, 2020년"]],
    ])), [],
    "In 2018, Kanye West wore a Make America Great Again hat and praised Republican President Donald Trump in the Oval Office. Lil Pump took the microphone at Trump’s 2020 campaign rally in Grand Rapids, Michigan. In 2024, Brooklyn drill rapper Sheff G praised Trump onstage at a rally in the Bronx. So here’s my takeaway. In hip-hop, artists can use the audience they’ve built to speak up in politics, and each can decide where to put their support based on what matters to them."),
  scene(8, "conclusion", "United States · 1970s–1980s",
    "From Bronx parties to social commentary", "브롱크스의 파티에서 사회적 발언으로",
    "DJing, MCing, breaking, and graffiti helped shape hip-hop. On records, rappers told their own stories about poverty, racism, and policing.",
    "디제잉·엠씨잉·브레이킹·그래피티가 힙합 문화를 이루었다. 래퍼들은 음반을 통해 빈곤과 인종차별, 경찰 단속을 자신들의 말로 이야기했다.",
    wide(photos(
      pic("bronx-street-1973", "The Bronx · 1973", "브롱크스 · 1973년"),
      pic("grandmaster-flash-1999", "Grandmaster Flash at the turntables · 1999", "턴테이블 앞의 그랜드마스터 플래시 · 1999년"),
    )), [],
    "Think back to Cindy Campbell’s party in the Bronx. DJs, MCs, dancers, and graffiti writers were all part of the culture that grew around those early parties. Records brought the sound of the parties into people’s homes. On “The Message,” listeners heard what it felt like to live under economic pressure. N.W.A. used an imagined courtroom to put the police on trial. Rap let people tell those stories in their own words."),
  scene(8, "who-gets-heard", "United States · 1980s–2020s",
    "Who gets heard?", "누구의 목소리가 들리는가",
    "Hip-hop became a business. The internet helped new artists find listeners directly. Rappers also used their fame to speak up in politics.",
    "힙합은 사업으로도 성장했다. 인터넷에서 신인들은 청중을 직접 만날 수 있었다. 래퍼들은 유명세를 활용해 정치에도 목소리를 냈다.",
    wide(photos(
      pic("beats-headphones-2019", "Beats headphones · 2019 photo", "비츠 헤드폰 · 2019년 촬영"),
      pic("migos", "Migos at Veld Festival · 2017", "벨드 페스티벌의 미고스 · 2017년"),
      pic("kanye-trump-oval-office-2018", "Kanye West in the Oval Office · 2018", "백악관 집무실의 칸예 웨스트 · 2018년"),
    )), [],
    "Artists built businesses around clothes, sneakers, and headphones. Their successes became new stories about the American Dream, even as labels profited from selling tough images. Online, fans shared trap, drill, and emo rap, helping new artists find their first audiences. We also saw rappers back different candidates in the same election. From a neighborhood party to a presidential rally, the question running through this talk is who gets heard and how far their words can reach."),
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
      <header class="ex-heading">${heading("Why I Like Hip-Hop", "내가 힙합을 좋아하는 이유")}</header>
      <ul class="closing-keywords">
        <li>${b("Honesty", "솔직함")}</li>
        <li>${b("Defiance", "삐딱함")}</li>
      </ul>
    </div>`,
    notes: "<p>Free talk.</p>",
  },
];
