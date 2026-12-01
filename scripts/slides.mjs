import { readFileSync } from "node:fs";
import { b, track, photo, cause, esc } from "./bilingual.mjs";
const eyebrow = (en, ko) => `<p class="eyebrow">${b(en, ko)}</p>`;
const heading = (en, ko) => `<h2>${b(en, ko)}</h2>`;
const lead = (en, ko) => `<p class="lede">${b(en, ko)}</p>`;
const credits = JSON.parse(readFileSync(new URL('../assets/images/credits.json', import.meta.url), 'utf8'));
const art = (file, en, ko, cls = '') => {
  const c = credits.find(c => c.file === `assets/images/${file}`);
  if (!c) throw new Error(`Uncredited exhibition image: ${file}`);
  return `<figure class="ex-photo ${cls}"><img src="${c.file}" alt="${esc(c.title)}" loading="lazy"><figcaption>${b(en, ko)}</figcaption></figure>`;
};
const original = (url, en = 'View original record', ko = '원자료 열람') => `<a class="record-link" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${b(en,ko)}</a>`;
const annotation = (label, labelKo, en, ko) => `<div class="annotation"><h3>${b(label,labelKo)}</h3><p>${b(en,ko)}</p></div>`;
const jump = (id,en,ko) => `<button class="ex-jump" data-goto="${id}">${b(en,ko)}</button>`;
const archive = (items, links = '') => `<div class="ex-actions"><button class="outline" data-exhibit>${b('Explore the archive','사진·음반·기록 열람')}</button>${links}</div><template class="exhibit-template"><div class="exhibit-grid">${items.join('')}</div></template>`;
const object = (file, en, ko, text, textKo) => {
  const c=credits.find(c=>c.file===`assets/images/${file}`);
  if(!c) throw Error(`Missing archive credit: ${file}`);
  return `<article class="exhibit-object">${art(file,en,ko)}<p>${b(text,textKo)}</p><p class="object-credit">${esc(c.author)} · ${esc(c.date)} · ${esc(c.license)}</p>${original(c.source)}</article>`;
};
const record = (artist, title, year, en, ko, url) => `<article class="record-entry exhibit-object"><span class="record-year">${year}</span><h3>${esc(title)}</h3><p class="record-artist">${esc(artist)}</p><p>${b(en,ko)}</p>${url.startsWith('https://music.apple.com/') ? `<button data-album="${esc(url.replace('https://music.apple.com/','https://embed.music.apple.com/'))}" data-album-title="${esc(title+' — '+artist)}" aria-expanded="false">${b('View album','음반 열람')}</button><div class="album-player" data-keep-scene></div>` : ''}${original(url,'Official music / artwork','공식 음원·음반 자료')}</article>`;
const document = (date,title,en,ko,url) => `<article class="document-entry exhibit-object"><span class="document-date">${date}</span><h3>${title}</h3><p>${b(en,ko)}</p>${original(url)}</article>`;
const exhibit = (kicker, kickerKo, title, titleKo, body, bottom = '') => `<div class="exhibition"><header class="ex-heading">${eyebrow(kicker,kickerKo)}${heading(title,titleKo)}</header>${body}${bottom}</div>`;
const listen = (id) => {
 const rows = {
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
    body: exhibit("01 · FOUR ELEMENTS", "01 · 힙합의 네 가지 요소", "A culture beyond music", "음악을 넘어선 문화",
      `<div class="element-gallery early-elements">${[
        ["grandmaster-flash-1999.webp", "Grandmaster Flash · Mar. 9, 1999 · Place unrecorded", "그랜드마스터 플래시 · 1999년 3월 9일 · 장소 미상", "DJing", "디제잉", "Cue records and extend a percussion break.", "음반을 큐잉해 타악기 중심의 브레이크를 늘린다."],
        ["grandmaster-caz-2007.webp", "Grandmaster Caz · Apr. 10, 2007 · New York City", "그랜드마스터 캐즈 · 2007년 4월 10일 · 뉴욕", "MCing", "엠시잉", "Host the party and trade rhymes with the crowd.", "파티를 진행하고 관객과 라임을 주고받는다."],
        ["breaking-london-1987.webp", "Breaking · 1987 · Covent Garden, London", "브레이킹 · 1987년 · 런던 코번트가든", "Breaking", "브레이킹", "Answer the beat with movement and footwork.", "몸짓과 발동작으로 비트에 응답한다."],
        ["nyc-subway-graffiti-1974.webp", "Subway writing · July 1974 · Lexington Avenue Line, NYC", "지하철 그래피티 · 1974년 7월 · 뉴욕 렉싱턴 애비뉴선", "Graffiti", "그래피티", "Put names and styles into public view.", "이름과 글자 양식을 도시 공간에 드러낸다."],
      ].map(([file, caption, captionKo, name, nameKo, description, descriptionKo]) =>
        `<article>${art(file, caption, captionKo)}<h3>${b(name, nameKo)}</h3><p>${b(description, descriptionKo)}</p></article>`
      ).join("")}</div>`,
      archive([
        object("nyc-subway-graffiti-1974.webp", "Subway writing · July 1974 · Lexington Avenue Line, NYC", "지하철 그래피티 · 1974년 7월 · 뉴욕 렉싱턴 애비뉴선", "Moving trains carried writers’ lettering across the city.", "운행하는 열차를 따라 그래피티 글자가 도시 곳곳에 노출되었다."),
        object("grandmaster-flash-1999.webp", "Grandmaster Flash · Mar. 9, 1999 · Place unrecorded", "그랜드마스터 플래시 · 1999년 3월 9일 · 장소 미상", "A later photograph shows an early innovator at the decks.", "초기 디제잉의 개척자가 턴테이블을 다루는 후대 사진이다."),
        object("grandmaster-caz-2007.webp", "Grandmaster Caz · Apr. 10, 2007 · New York City", "그랜드마스터 캐즈 · 2007년 4월 10일 · 뉴욕", "This later portrait introduces an MC associated with the Cold Crush Brothers.", "콜드 크러시 브라더스의 MC를 소개하는 후대 인물 사진이다."),
        object("breaking-london-1987.webp", "Breaking · 1987 · Covent Garden, London", "브레이킹 · 1987년 · 런던 코번트가든", "Dancers and spectators share a public space in a later London scene.", "후대 런던의 공공 공간에서 댄서와 관객이 함께한 모습이다."),
        object("nyc-subway-graffiti-1978.webp", "Painted subway car · 1978 · New York City", "그래피티가 그려진 지하철 차량 · 1978년 · 뉴욕", "Compare the lettering and scale with the 1974 Lexington Avenue Line photograph.", "1974년 렉싱턴 애비뉴선 사진과 글자의 모양과 크기를 비교한다."),
        document("Dec. 8, 1979", "Buddy Esquire’s P.A.L. flyer", "A hand-designed notice for a Brothers Disco event at P.A.L. on Webster Avenue in the Bronx.", "브롱크스 웹스터 애비뉴 P.A.L.에서 열린 브라더스 디스코 행사의 수제 전단이다.", "https://digital.library.cornell.edu/catalog/ss%3A1333903"),
        document("1976–1984", "Joe Conzo Jr. Archive", "A Bronx photographer documents early crews, parties and neighborhood life.", "브롱크스 사진가가 초기 크루와 파티, 지역의 일상을 기록하였다.", "https://digital.library.cornell.edu/collections/conzo"),
      ], `${jump("culture-tools", "See the production tools", "제작 도구 보기")}<button class="ex-jump" data-lab>${b("Rhythm Lab", "리듬 비교실")}</button>`)),
    notes: `<p>DJing, MCing, breaking and graffiti are a common way of introducing hip-hop. These practices had their own histories and often met at the same events or through shared networks. DJing shapes the beat, while MCing includes hosting as well as rapping. Breaking answers the music in movement. Graffiti writers made names visible on surfaces that could carry them across a city.</p>
      <p>The 1974 subway image is a period photograph. The Flash, Caz and London photographs illustrate the practices at later dates. Cornell’s event flyers give a different kind of evidence: they preserve the names of crews and performers, venues and details of how live events were organized.</p>`,
  },
  bronx: {
    title: "Urban Crisis, Community Creation",
    body: exhibit("02 · THE BRONX, 1970s", "02 · 1970년대 브롱크스", "Making room for hip-hop", "힙합이 자란 공간",
      `<div class="ex-columns early-bronx">
        ${art("bronx-aerial-1973.webp", "Lower Bronx from above · May 1973 · New York City", "로어 브롱크스 항공 사진 · 1973년 5월 · 뉴욕", "early-scene-photo")}
        <div class="ex-stack">
          ${annotation("Aug. 11, 1973 · 1520 Sedgwick Avenue", "1973년 8월 11일 · 세지윅 애비뉴 1520번지", "Cindy Campbell organized a back-to-school party. Her brother, DJ Kool Herc, played the records.", "신디 캠벨이 개학 파티를 열고 DJ 쿨 허크가 음악을 틀었다.")}
          ${annotation("A sound built at parties", "파티에서 만들어진 소리", "Funk and soul breaks gave dancers room to move. MCs worked the crowd.", "펑크와 소울의 브레이크에 맞춰 춤을 추고 MC는 관객의 호응을 이끌었다.")}
          ${listen("delight")}
        </div>
      </div>`,
      archive([
        document("Aug. 11, 1973", "Campbell family collection", "The family collection places the back-to-school party in the recreation room at 1520 Sedgwick Avenue in the Bronx.", "캠벨 가족 소장품으로 브롱크스 세지윅 애비뉴 1520번지의 공동 공간에서 열린 개학 파티를 확인한다.", "https://press.christies.com/christies-presents-dj-kool-herc-amp-the-birth-of-hip-hop/"),
        object("sedgwick-community-room-2023.webp", "50th anniversary · Aug. 11, 2023 · 1520 Sedgwick Avenue, West Bronx, New York City", "50주년 행사 · 2023년 8월 11일 · 뉴욕 웨스트 브롱크스 세지윅 애비뉴 1520번지", "A later gathering marks the party’s place in public memory.", "후대의 기념 행사는 초기 파티가 어떻게 기억되는지 보여 준다."),
        object("sedgwick-avenue-2009.webp", "1520 Sedgwick Avenue · July 21, 2009 · West Bronx, New York City", "세지윅 애비뉴 1520번지 · 2009년 7월 21일 · 뉴욕 웨스트 브롱크스", "The building’s later facade locates the address associated with the party.", "후대 건물 외관 사진에서 파티가 열린 주소를 확인할 수 있다."),
        object("bronx-aerial-1973.webp", "Lower Bronx from above · May 1973 · New York City", "로어 브롱크스 항공 사진 · 1973년 5월 · 뉴욕", "A federal documentary photograph places the neighborhood in its wider built environment.", "연방정부의 기록 사진으로 지역의 도시 구조를 살펴볼 수 있다."),
        object("bronx-street-1973.webp", "Children at play · April 1973 · Bronx, New York City", "보도에서 노는 어린이들 · 1973년 4월 · 뉴욕 브롱크스", "Children turn a sidewalk into a play space, an example of ordinary neighborhood life.", "어린이들이 보도를 놀이 공간으로 쓰는 지역의 일상이다."),
        object("kool-herc-james-brown-record-1999.webp", "DJ Kool Herc holds a James Brown single · 1999 · Place unrecorded", "제임스 브라운 싱글을 든 DJ 쿨 허크 · 1999년 · 장소 미상", "In this later photograph, the record points to the importance of Black American funk in early sets.", "후대 사진 속 음반은 초기 디제잉에서 미국 흑인 펑크 음악이 중요했음을 보여 준다."),
        document("Dec. 8, 1979", "P.A.L. event flyer", "Buddy Esquire’s Bronx flyer for Brothers Disco shows how organizers publicized events at other venues.", "브롱크스의 다른 공연장에서 열린 행사를 버디 에스콰이어가 어떻게 알렸는지 보여 주는 전단이다.", "https://digital.library.cornell.edu/catalog/ss%3A1333903"),
        record("The Sugarhill Gang", "Rapper’s Delight", "1979", "A studio replay of Chic’s bass line supported party rhymes on a record that traveled far beyond the Bronx.", "시크의 베이스 선율을 재연주한 반주에 파티 랩을 얹은 음반이 브롱크스 밖으로 퍼졌다.", "https://www.youtube.com/watch?v=mcCK99wHrk0"),
      ], `${jump("bronx-city", "See the city records", "도시 기록 보기")}${jump("break-to-record", "Follow the beat into the studio", "파티의 비트에서 스튜디오 녹음으로")}`)),
    notes: `<p>The August 1973 party is a landmark in a culture that formed across many gatherings. Cindy Campbell organized it and her Jamaican-born brother Kool Herc DJed. Jamaican sound-system practice was part of Herc’s background. Black American funk and soul records supplied breaks, and Black American, Caribbean, Puerto Rican and other Latino youth took part in early hip-hop. Those identities and activities often overlapped.</p>
      <p>Manufacturing job losses, housing discrimination and disinvestment, and highway displacement shaped neighborhood life. The citywide 1975 fiscal crisis came after the Sedgwick party. The evidence of cultural formation lies in what people did: they organized rooms and crowds, worked with the records and equipment they had, and developed ways to dance and perform together.</p>
      <p>The Sugarhill Gang’s “Rapper’s Delight” carried party rhymes to a record-buying audience in 1979. In the excerpt, listen for the recurring bass line under the changing voices. Session bassist Chip Shearin played that line anew from Chic’s “Good Times.”</p>`,
  },
  resistance: {
    title: "Voices of Resistance",
    body: exhibit("03 · RAP IN PUBLIC, 1980s", "03 · 공적 발언이 된 랩, 1980년대", "From daily life to public debate", "일상의 묘사에서 공적 논쟁으로",
      `<div class="news-ledger early-news">
        <div>
          ${art("nwa-fbi-letter-1989.webp", "FBI letter to Priority Records · Aug. 1, 1989 · FBI Headquarters, Washington, D.C.", "프라이어리티 레코드에 보낸 FBI 서한 · 1989년 8월 1일 · 워싱턴 D.C. FBI 본부", "contain early-letter")}
        </div>
        <div class="ex-stack">
          ${annotation("1982 · The Message", "1982년 · The Message", "Rap describes housing conditions and daily stress in a city neighborhood.", "랩으로 도시 주거 환경과 일상의 압박을 묘사하였다.")}
          ${annotation("1988–1989 · Straight Outta Compton", "1988–1989년 · Straight Outta Compton", "N.W.A. criticized policing. An FBI official objected in a letter to its distributor.", "N.W.A.가 경찰을 비판하자 FBI 공보 담당자가 유통사에 항의 서한을 보냈다.")}
          ${listen("message")}
        </div>
      </div>`,
      archive([
        document("1982", "The Message · National Recording Registry", "The Library of Congress describes the record’s attention to urban social conditions.", "미국 의회도서관은 이 음반이 도시의 사회적 현실에 주목하였다고 설명한다.", "https://www.loc.gov/static/programs/national-recording-preservation-board/documents/TheMessage.pdf"),
        document("Sept. 14, 1986", "Reagan’s national address on drug abuse", "The address presents prevention, treatment and enforcement within a national response.", "레이건 부부의 연설은 예방·치료·단속을 국가 차원의 대응으로 제시하였다.", "https://www.reaganlibrary.gov/archives/speech/address-nation-campaign-against-drug-abuse"),
        document("Oct. 27, 1986", "Anti-Drug Abuse Act · §1002", "The same five-year federal mandatory minimum applied at 5 g of cocaine base or 500 g of powder cocaine under the specified trafficking provision.", "해당 연방 유통 범죄 조항은 코카인 베이스 5g과 분말 코카인 500g에 같은 5년 의무최저형을 적용하였다.", "https://www.govinfo.gov/content/pkg/STATUTE-100/pdf/STATUTE-100-Pg3207.pdf#page=3"),
        record("N.W.A.", "Straight Outta Compton", "1988", "The official title-track video places the record’s public image in Southern California.", "공식 타이틀곡 영상에서 남부 캘리포니아를 배경으로 한 음반의 이미지를 살펴본다.", "https://www.youtube.com/watch?v=TMZi25Pq3T8"),
        object("nwa-fbi-letter-1989.webp", "FBI letter to Priority Records · Aug. 1, 1989 · FBI Headquarters, Washington, D.C.", "프라이어리티 레코드에 보낸 FBI 서한 · 1989년 8월 1일 · 워싱턴 D.C. FBI 본부", "FBI public-affairs official Milt Ahlerich sent his objections to Gui Manganiello at the distributor.", "FBI 공보 담당 밀트 앨러리치는 유통사 담당 기 망가니엘로에게 항의 서한을 보냈다."),
        record("Public Enemy", "Fight the Power", "1989 film", "Spike Lee commissioned the song for Do the Right Thing. It later appeared on the 1990 album Fear of a Black Planet.", "스파이크 리의 영화 〈Do the Right Thing〉을 위해 만든 곡이 1990년 음반 〈Fear of a Black Planet〉에도 실렸다.", "https://www.youtube.com/watch?v=mmo3HFa2vjg"),
        object("public-enemy-malmo-1991.webp", "Flavor Flav · 1991 · Slakthuset, Malmö, Sweden", "플레이버 플라브 · 1991년 · 스웨덴 말뫼 슬락트후세트", "A subsequent Public Enemy concert shows the group’s reach beyond the United States.", "후속 공연 사진은 퍼블릭 에너미의 활동이 미국 밖으로 이어졌음을 보여 준다."),
        object("run-dmc-uncle-jams-army-ticket-1984.webp", "Run-D.M.C. and Uncle Jam’s Army ticket · Aug. 10, 1984 · Oakland Convention Center, California", "런 디엠씨와 엉클 잼스 아미 공연 표 · 1984년 8월 10일 · 캘리포니아주 오클랜드 컨벤션 센터", "The billing documents a New York group sharing an Oakland stage with a California crew.", "뉴욕 그룹과 캘리포니아 크루가 오클랜드에서 한 무대에 올랐음을 보여 준다."),
      ], jump("eighties-records", "Compare records, film and MTV", "음반·영화·MTV 비교"))),
    notes: `<p>“The Message” from 1982 brought housing conditions, economic stress and anxiety into a rap narrative. Its repeating beat gives the voices a steady frame. The song precedes the 1986 federal Anti-Drug Abuse Act. The Reagan address and statute in the archive show how prevention, treatment and enforcement entered national debate, and how federal trafficking law treated cocaine base and powder cocaine differently.</p>
      <p>N.W.A.’s 1988 album staged anger about policing and racism. In August 1989 an FBI public-affairs official sent Priority Records an objection about one track. The document records official correspondence rather than a court order. Spike Lee’s 1989 commission of Public Enemy’s “Fight the Power” brought a different political address into a film, and the song appeared on a Public Enemy album in 1990.</p>
      <p>Political, conscious and gangsta rap overlap as descriptions of themes, approaches and personas. Each record deserves attention to the voice speaking, the production and the way the work reached its audience. The same decade supported entertainment, dance, film and advertising as well as social commentary.</p>`,
  },
  industry: {
    title: "Rebellion Becomes an Industry",
    body: exhibit("04 · REGIONAL SOUNDS, NATIONAL MARKET", "04 · 지역의 사운드와 전국 시장", "Two cities, a growing industry", "두 도시와 커지는 힙합 산업",
      `<div class="album-spread early-albums">
        <article>
          ${art("wu-tang-yo-mtv-raps-1992-95.webp", "Wu-Tang · Yo! MTV Raps, ca. 1992–95", "우탱 클랜 · 1992–95년경 Yo! MTV Raps")}
          <div class="early-album-caption"><h3>${b("<i>The Low End Theory</i>", "〈The Low End Theory〉")}</h3><p>${b("New York · 1991 · Jazz bass and crisp drums", "뉴욕 · 1991년 · 재즈 베이스와 선명한 드럼")}</p></div>
        </article>
        <article>
          ${art("la-unrest-national-guard-1992.webp", "National Guard · Los Angeles, April 1992", "주방위군 · 1992년 4월 로스앤젤레스")}
          <div class="early-album-caption"><h3>${b("<i>The Chronic</i>", "〈The Chronic〉")}</h3><p>${b("Los Angeles · 1992 · Funk bass and high synth leads", "로스앤젤레스 · 1992년 · 펑크 베이스와 고음 신시사이저 선율")}</p></div>
        </article>
      </div><div class="listening-pair">${listen("tribe")}${listen("gfunk")}</div>`,
      archive([
        record("A Tribe Called Quest", "The Low End Theory", "1991", "A featured New York album. Listen for the space bass and drums leave for the MCs.", "뉴욕 대표 전시 음반이다. 베이스와 드럼이 MC의 목소리에 남겨 주는 여백을 들어 본다.", "https://atribecalledquest.com/blogs/discography/1991-the-low-end-theory"),
        record("Dr. Dre", "The Chronic", "1992", "A featured Los Angeles album. Follow the contrast between deep funk bass, a high synthesizer lead and relaxed voices.", "LA 대표 전시 음반이다. 낮은 펑크 베이스, 높은 신시사이저 선율, 느긋한 목소리의 대비를 들어 본다.", "https://music.apple.com/us/album/the-chronic/1668460963"),
        record("Wu-Tang Clan", "Enter the Wu-Tang (36 Chambers)", "1993", "The ensemble changes voices over spare, rough-edged loops.", "거친 질감의 간결한 루프 위에서 여러 멤버의 목소리가 바뀐다.", "https://music.apple.com/us/album/enter-the-wu-tang-36-chambers/1746566237"),
        record("Nas", "Illmatic", "1994", "Dense rhymes and scene-setting detail evoke life in Queensbridge.", "촘촘한 라임과 구체적인 장면 묘사가 퀸스브리지의 생활을 그린다.", "https://music.apple.com/us/album/illmatic/662324135"),
        record("The Notorious B.I.G.", "Ready to Die", "1994", "Hear the shifts between expansive hooks and close-up storytelling.", "귀에 남는 후렴과 세밀한 이야기 사이의 전환을 들어 본다.", "https://music.apple.com/us/album/ready-to-die-the-remaster/204669415"),
        record("Snoop Dogg", "Doggystyle", "1993", "The album extends G-funk’s melodic hooks and slack vocal timing.", "지펑크의 선율적인 후렴과 여유 있는 랩 타이밍을 이어 간다.", "https://music.apple.com/us/album/doggystyle/1676306182"),
        record("2Pac", "All Eyez on Me", "1996", "A Death Row album that places bravado and vulnerability alongside each other.", "과시와 취약함이 함께 나타나는 데스 로 레코드 음반이다.", "https://music.apple.com/us/album/all-eyez-on-me/1588480719"),
        object("wu-tang-yo-mtv-raps-1992-95.webp", "Wu-Tang Clan on Yo! MTV Raps · ca. 1992–1995 · Place unrecorded", "〈Yo! MTV Raps〉에 출연한 우탱 클랜 · 1992–1995년경 · 장소 미상", "This television still points to national music-video circulation in the 1990s.", "이 방송 장면은 1990년대 음악 전문 방송의 전국 유통을 보여 준다."),
        object("phife-dawg-cologne-1999.webp", "Phife Dawg · 1999 · Cologne, Germany", "파이프 도그 · 1999년 · 독일 쾰른", "A concert image records an A Tribe Called Quest member performing abroad.", "어 트라이브 콜드 퀘스트 멤버의 해외 공연을 기록한 사진이다."),
        object("nas-hamburg-2003.webp", "Nas · Mar. 22, 2003 · Hamburg, Germany", "나스 · 2003년 3월 22일 · 독일 함부르크", "This later concert photo follows the New York artist beyond the decade of Illmatic.", "〈Illmatic〉 발표 이후 나스의 활동을 보여 주는 후대 해외 공연 사진이다."),
      ], `${jump("la-1992", "See the 1992 Los Angeles records", "1992년 로스앤젤레스 기록 보기")}${jump("women", "Hear women’s voices", "여성 음악가의 목소리 듣기")}${jump("fair-use", "Read the parody case", "패러디 판결 보기")}`)),
    notes: `<p>Record labels, national retail distribution and programs such as Yo! MTV Raps carried local records to new audiences. The broadcast still shows Wu-Tang Clan in that media context. The photograph from Los Angeles documents the 1992 unrest, a separate history of policing and racial inequality. Both archives help place the records in the cities where artists worked.</p>
      <p>These coasts contained many sounds. New York boom bap often emphasized the kick and snare, while jazz rap explored jazz-derived bass lines and other textures. Dr. Dre’s G-funk used a combination of funk-derived grooves, synthesizers and voice. “Nuthin’ but a ‘G’ Thang” is from The Chronic. The second listening example, “Can I Kick It?”, is from A Tribe Called Quest’s 1990 debut, before The Low End Theory.</p>
      <p>Major-label circulation brought attention and rewarded some marketable images of masculinity. Listen across the archive and the companion scene on women’s voices for a wider range of approaches, including jazz rap, humor and melodic storytelling. The records show a broader cultural and commercial geography than the publicity around a coastal rivalry suggests.</p>`,
  },
  "fair-use": {
    title: "Parody and Fair Use",
    body: exhibit("COURT RECORD · MARCH 7, 1994", "법원 기록 · 1994년 3월 7일", "Can a commercial parody be fair use?", "상업적 패러디도 공정 이용이 될 수 있는가?",
      `<div class="court-spread early-court">
        ${art("campbell-opinion-1994.webp", "First page of the opinion, printed p. 571 · Mar. 7, 1994 · U.S. Supreme Court, Washington, D.C.", "다수의견 첫 페이지, 인쇄본 571쪽 · 1994년 3월 7일 · 워싱턴 D.C. 미국 연방대법원")}
        <div class="early-court-text">
          ${annotation("Campbell v. Acuff-Rose Music", "캠벨 대 어커프 로즈 뮤직", "2 Live Crew parodied the composition “Oh, Pretty Woman.” The Court reversed and remanded.", "2 라이브 크루가 〈Oh, Pretty Woman〉의 곡 자체를 패러디하였다. 대법원은 원심을 파기·환송하였다.")}
          <ol class="early-factors">
            <li>${b("Purpose and character of the use", "이용의 목적과 성격")}</li>
            <li>${b("Nature of the copyrighted work", "저작물의 성격")}</li>
            <li>${b("Amount and substantiality used", "이용한 부분의 양과 중요성")}</li>
            <li>${b("Effect on the work’s potential market or value", "저작물의 잠재 시장 또는 가치에 미치는 영향")}</li>
          </ol>
          <p>${b("Commercial parody can qualify. Each use calls for its own four-factor review.", "상업적 패러디도 공정 이용이 될 수 있다. 개별 이용마다 네 요소를 따져야 한다.")}</p>
        </div>
      </div>`,
      archive([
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
    body: exhibit('2000s · THE AMERICAN DREAM, REMIXED','2000년대 · 재구성된 아메리칸 드림','THE NAME. <em>THE BUSINESS.</em>','음악가의 이름과 브랜드 사업.',
      `<div class="brand-ledger"><article>${art('adidas-superstar-2008.webp','Superstar sneakers · product photo, 2008','슈퍼스타 신발 · 2008년 제품 사진','contain')}<p class="deal">1986</p><h3>Run-DMC × adidas</h3><p>${b('A 1980s precedent: music and streetwear became an endorsement deal.','음악·거리 패션을 후원 계약으로 연결한 1980년대의 선례.')}</p></article><article class="brand-document"><span class="document-date">SEC · 2007</span><p class="deal">$204 MILLION</p><h3>Rocawear</h3><p>${b('Iconix bought brand and licensing assets: cultural recognition became a business asset.','Iconix가 브랜드·라이선스 자산을 인수하였다. 문화적 인지도의 사업 자산화 사례이다.')}</p><p class="brand-foundation">${b('Roc-A-Fella Records → Rocawear (1999)','Roc-A-Fella Records에서 1999년 Rocawear로 사업 확장')}</p></article><article>${art('beats-headphones-2019.webp','Beats headphones · later product, 2019','Beats 헤드폰 · 2019년 후대 제품','contain')}<p class="deal">2008 / 2014</p><h3>Beats → Apple</h3><p>${b('Launched in 2008; a $3 billion Apple acquisition announced in 2014.','2008년 출범, 2014년 Apple의 30억 달러 인수 발표.')}</p></article></div><p class="ex-caption">${b('Ownership can increase bargaining power; celebrity success does not measure a community’s opportunity.','사업 소유는 협상력을 높일 수 있다. 유명인의 성공과 공동체 전체의 기회는 구분한다.')}</p>`,
      archive([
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
    body: exhibit('1990s–2000s · A NEW MUSICAL GEOGRAPHY','1990–2000년대 · 확장된 음악 지도','THE SOUTH <em>HAS A SAY.</em>','남부의 독자적인 음악적 표현.',
      `<div class="ex-columns southern-map"><div class="ex-stack">${art('outkast-2001.webp','OutKast · Area:One, July 11, 2001','OutKast · 2001년 7월 11일 Area:One 공연')}<div class="city-detail" id="city-detail" aria-live="polite"><h3>${b('Atlanta','애틀랜타')}</h3><p>${b('OutKast’s experimentation · Lil Jon’s crunk<br>T.I., Jeezy and Gucci Mane’s early trap','OutKast의 실험 · Lil Jon의 크렁크 · T.I.·Jeezy·Gucci Mane의 초기 트랩')}</p></div></div><figure class="city-map"><svg viewBox="0 0 680 420" role="img" aria-label="Schematic map of major US hip-hop cities"><path class="land" d="M70 60 L250 86 405 84 485 66 525 102 564 96 594 122 568 153 547 203 514 237 521 289 540 342 526 347 502 304 482 278 451 282 419 272 391 291 361 283 338 295 318 327 296 312 276 271 232 260 215 229 173 220 148 199 113 193 90 162 78 121Z"/><text x="334" y="169" class="map-watermark">UNITED STATES</text></svg><div class="map-cities">${[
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
        )}</div><figcaption>${b("Schematic positions. Select a city to compare sounds.", "위치를 단순화한 지도이다. 도시를 선택하면 음악적 특징을 비교할 수 있다.")}</figcaption></figure></div>`,
      archive([
        object('outkast-2001.webp','OutKast on tour · 2001','투어 무대의 OutKast · 2001년','The Stankonia-era photograph puts Atlanta’s experimentation in a national touring context.','Stankonia 시기의 공연 사진으로 애틀랜타의 음악적 실험과 전국 투어의 연결을 보여준다.'),
        object('three-six-mafia-2007.webp','Three 6 Mafia · 2007','Three 6 Mafia · 2007년','DJ Paul and Juicy J represent one part of Memphis music. Their 1995 Mystic Stylez recording provides a dated listening example.','DJ Paul과 Juicy J는 멤피스 음악의 한 흐름을 보여준다. 1995년 Mystic Stylez로 당시 소리를 비교할 수 있다.'),
        record('OutKast','Stankonia','2000','Compare melodic hooks with dense funk and electronic arrangements.','멜로디 중심 후렴과 펑크·전자음 편곡을 비교한다.','https://music.apple.com/us/album/stankonia/255836651'),
        record('Gucci Mane','Trap House','2005','An early Atlanta trap example, alongside the distinct deliveries of T.I. and Jeezy.','T.I.·Jeezy와 함께 비교할 수 있는 애틀랜타 초기 트랩 사례이다.','https://music.apple.com/vc/album/trap-house/577629542'),
        document('HOUSTON','DJ Screw’s records and tapes','The University of Houston’s collection documents slowed records, local collaboration and mixtape circulation.','휴스턴대학교 소장 자료에서 느린 재생·지역 협업·믹스테이프 유통을 확인할 수 있다.','https://exhibits.lib.uh.edu/s/dj-screw-records/page/june-27th'),
        document('1997–2007','Local scenes, national markets','Matt Miller’s Southern Spaces essay traces regional institutions and national distribution. The South is a geography of different musical practices.','Matt Miller의 Southern Spaces 연구에 지역 기반과 전국 유통의 관계가 제시되어 있다. 남부는 서로 다른 음악적 실천의 집합이다.','https://southernspaces.org/2008/dirty-decade-rap-music-and-us-south-1997-2007/')
      ],jump('southern-records','Four cities: a record collection','남부 네 도시의 음반 컬렉션'))),
    notes: `<p>Select a city on this schematic map to compare sounds. The positions are simplified and the map does not claim a single historical migration route. New York and Los Angeles remained active while Atlanta, Houston, Memphis and New Orleans became increasingly visible nationally.</p><p>Local labels, clubs, tape networks and audiences developed distinctive musical practices. OutKast’s stylistic range differs from Lil Jon’s shouted crunk, and both differ from the early trap records of T.I., Jeezy and Gucci Mane. In Houston, DJ Screw slowed and repeated recordings. Memphis rap’s darker loop textures and New Orleans bounce’s call and response reflect other local histories.</p><p>The archive and the four-city collection provide specific albums and original sources. OutKast’s Ms. Jackson offers a melodic Southern listening example rather than a substitute for every scene on the map.</p>${listen('outkast')}`
  },
  politics: {
    title: "From Protest to Participation",
    body: exhibit('1989–2015 · PROTEST & PARTICIPATION','1989–2015년 · 저항과 정치 참여','A RECORD. <em>A PUBLIC ACTION.</em>','음악에서 공적 참여로.',
      `<div class="ex-columns"><div class="ex-stack">${art('obama-jayz-springsteen-2012.webp','Columbus, Ohio · November 5, 2012','오하이오주 콜럼버스 · 2012년 11월 5일')}<p class="ex-caption">${b('Jay-Z, Barack Obama and Bruce Springsteen at a campaign rally.','선거 유세에 참여한 Jay-Z·버락 오바마·브루스 스프링스틴.')}</p>${listen('alright')}</div><div class="ex-stack">${annotation('2004 · Vote or Die','2004년 · Vote or Die','Celebrity visibility was directed toward voter registration and turnout.','유명인의 인지도를 유권자 등록·투표 독려에 활용하였다.')}${annotation('2008 / 2012 · Campaigns','2008·2012년 · 선거운동','Artists endorsed candidates and performed at rallies; the effect on votes is a separate question.','음악가들이 후보 지지와 유세 공연에 참여하였다. 득표 효과는 별도의 검증 대상이다.')}${annotation('2015 · Alright in Cleveland','2015년 · 클리블랜드의 Alright','Protesters sang the refrain: listeners turned a record into collective speech.','시위대가 후렴을 합창하며 노래를 집단적 발언으로 활용하였다.')}</div></div>`,
      archive([
        object('jayz-obama-rally-2008.webp','Jay-Z · Philadelphia, November 3, 2008','Jay-Z · 2008년 11월 3일 필라델피아','This image belongs to the 2008 campaign, separately from the Columbus photograph of 2012.','2008년 선거운동 사진이며 2012년 콜럼버스 사진과 구분한다.'),
        object('obama-jayz-springsteen-2012.webp','Columbus campaign appearance · 2012','콜럼버스 선거 유세 · 2012년','Campaign participation connects performance, celebrity and electoral organization. The photograph does not measure persuasion or votes.','공연·인지도·선거 조직의 연결 사례이다. 사진으로 설득 효과나 득표수를 측정할 수는 없다.'),
        document('2004','Vote or Die: a participant’s account','Sean Combs explains the campaign in a contemporary CNN interview. Read the original statements alongside the later campaign imagery.','당시 CNN 인터뷰에 기록된 Sean Combs의 캠페인 설명. 활동 당사자의 발언으로 검토한다.','https://transcripts.cnn.com/show/acd/date/2004-09-02/segment/01'),
        document('2015','Cleveland: the chorus in a crowd','REVOLT’s on-site footage documents people singing “Alright.” This event supplies the evidence for the specific claim about protest use.','REVOLT의 현장 영상에서 〈Alright〉를 함께 부르는 모습을 확인할 수 있다. 노래의 시위 활용에 대한 구체적 근거이다.','https://www.youtube.com/watch?v=Z6bNTun3ZXg'),
        object('blm-san-jose-2020.webp','Black Lives Matter · San Jose, June 7, 2020','Black Lives Matter · 2020년 6월 7일 산호세','A later protest shows the public scale of the movement. It is not the 2015 Cleveland event and does not document this crowd singing “Alright.”','후대의 집회 규모를 보여주는 사진이다. 2015년 클리블랜드 현장이나 이 군중의 〈Alright〉 합창을 입증하는 사진은 아니다.'),
        object('kendrick-2015.webp','Kendrick Lamar · Hollywood Palladium, 2015','Kendrick Lamar · 2015년 할리우드 팔라디움','A performance portrait from the year of To Pimp a Butterfly, distinct from an image of political mobilization.','To Pimp a Butterfly 발매 연도의 공연 모습이며 정치적 동원 현장과는 구분한다.')
      ],jump('politics-chain','From public objection to civic participation','공적 논쟁과 시민 참여의 흐름'))),
    notes: `<p>Political participation takes several forms. Public Enemy’s criticism of power is not the same activity as registering a voter, endorsing a candidate or singing at a demonstration. The 1989 Stop the Violence Movement record, later hip-hop voter organizations and 2004 Vote or Die illustrate an expansion beyond the political content of songs.</p><p>Jay-Z appeared at events supporting Barack Obama in 2008 and 2012. The two photographs have different locations and dates. They demonstrate participation, not how many people were persuaded or whether hip-hop caused Obama’s victories. Artists, organizers and listeners did not share one political position.</p><p>In Cleveland in 2015, a crowd protesting police violence sang Kendrick Lamar’s Alright. The footage is more directly relevant to that claim than a portrait of Lamar. The local BLM image in the archive instead shows San Jose in 2020. It helps visualize public assembly but must not be used as photographic evidence of the Cleveland performance.</p>`
  },
  mainstream: {
    title: "Market Leadership and Artistic Recognition",
    body: exhibit('2010s · MARKET SHARE & INSTITUTIONAL RECOGNITION','2010년대 · 시장 점유율과 제도적 인정','THE CHARTS. <em>THE PRIZE.</em>','음악시장의 중심과 예술적 인정.',
      `<div class="ex-columns"><figure class="market-chart"><h3>${b('2017 U.S. total music consumption','2017년 미국 전체 음악 소비량')}</h3><div class="market-row"><b>R&B / HIP-HOP</b><div><i style="--share:81.6667%">24.5%</i></div></div><div class="market-row rock"><b>ROCK</b><div><i style="--share:69.3333%">20.8%</i></div></div><p class="chart-note">${b('Scale: 0–30% · Two categories shown, not the whole market.<br>Nielsen: albums + track-equivalent + on-demand streaming-equivalent albums.','축 범위 0–30% · 전체 시장 중 두 범주만 표시. 음반 판매·트랙 환산·주문형 스트리밍 환산 음반을 합산한 Nielsen 지표.')}</p><figcaption>${b('R&B and hip-hop are a combined category. This is not album-sales share or hip-hop alone.','R&B와 힙합의 합산 범주이다. 음반 판매량 점유율이나 힙합 단독 수치가 아니다.')}</figcaption></figure><div class="ex-stack"><div class="award-record"><p>${b('2018 · PULITZER PRIZE FOR MUSIC','2018년 · 퓰리처상 음악 부문')}</p><p class="award-title">DAMN.</p><h3>Kendrick Lamar</h3><p>${b('2017 album · A landmark beyond the prize’s classical and jazz tradition.','2017년 발매 음반. 클래식·재즈 중심 수상 역사 밖의 중요한 인정 사례.')}</p>${original('https://www.pulitzer.org/winners/kendrick-lamar','Read the award record','공식 수상 기록')}</div>${listen('migos')}</div></div>`,
      archive([
        document('2017 · p. 31','The original Nielsen genre table','Total Volume: R&B/Hip-Hop 24.5%, Rock 20.8%. These are shares of album-equivalent consumption, not a listener survey or two categories adding to 100%.','Total Volume 기준 R&B/Hip-Hop 24.5%, Rock 20.8%. 환산 소비량의 점유율이며 청취자 설문이나 두 범주의 합계 100%를 뜻하지 않는다.','https://strivesponsorship.com/wp-content/uploads/2018/02/Nielsen-US-year-end-music-report-2017.pdf#page=31'),
        document('2017 · p. 4','What the denominator contains','636.6 million album-equivalent units across genres. Ten digital track purchases or 1,500 on-demand audio/video streams equal one album in this report.','전체 장르 합계 6억 3,660만 환산 음반 단위. 해당 보고서는 디지털 트랙 구매 10회 또는 주문형 오디오·비디오 스트리밍 1,500회를 음반 1장으로 환산한다.','https://strivesponsorship.com/wp-content/uploads/2018/02/Nielsen-US-year-end-music-report-2017.pdf#page=4'),
        document('2017 / 2016','72% is growth, not market share','The combined category’s on-demand audio streams rose 72% over 2016. Streaming growth helped shape consumption; the measure differs from the 24.5% total-volume share.','합산 범주의 주문형 오디오 스트리밍이 2016년 대비 72% 증가하였다. 전체 소비량 점유율 24.5%와 다른 지표이다.','https://www.nielsen.com/insights/2018/2017-music-us-year-end-report/'),
        object('tr808-phoenix-museum-2019.webp','Roland TR-808 · museum photograph, 2019','Roland TR-808 · 2019년 박물관 사진','The machine was released in 1980. Trap often uses sampled or emulated descendants of its long kick, rather than a physical vintage machine.','기기 출시는 1980년이다. 트랩에서는 실물 빈티지 기기뿐 아니라 그 킥을 샘플링·모방한 저음을 널리 활용한다.'),
        object('kendrick-2015.webp','Kendrick Lamar · 2015 performance','Kendrick Lamar · 2015년 공연','This is a performance portrait, not a photograph of the 2018 Pulitzer ceremony. The official award record identifies the winning album.','2018년 퓰리처 시상식 사진이 아닌 공연 모습이다. 수상 음반은 공식 수상 기록으로 확인한다.'),
        record('Kendrick Lamar','To Pimp a Butterfly','2015','Live jazz and funk textures, layered voices and political reflection; compare “Alright” with the market chart’s very different kind of evidence.','재즈·펑크 질감, 중첩된 목소리와 정치적 성찰. 음악적 내용과 산업 통계는 서로 다른 근거이다.','https://www.youtube.com/watch?v=Z-48u_uWMHY')
      ],jump('mainstream-records','Hear the different digital sounds','디지털 시대의 서로 다른 소리'))),
    notes: `<p>Nielsen’s 2017 report measures U.S. Total Volume as albums plus track-equivalent albums and on-demand audio/video streaming-equivalent albums. Page 31 gives the combined R&B/Hip-Hop category 24.5 percent and Rock 20.8 percent. Page 4 gives the overall total of 636.6 million equivalent units. The report equates ten digital tracks or 1,500 on-demand streams with an album. The chart shows two categories on the same zero-to-thirty-percent scale, not the entire genre distribution.</p><p>The official summary separately reports 72 percent growth in R&B/Hip-Hop on-demand audio streams from 2016. A growth rate and a market share answer different questions. The combined category cannot be relabeled as hip-hop alone, and streaming-equivalent consumption cannot be relabeled as physical or digital album sales.</p><p>Kendrick Lamar’s 2017 album DAMN. received the 2018 Pulitzer Prize for Music. It was the first winning work outside classical music or jazz, a different kind of recognition from commercial chart success. To Pimp a Butterfly in 2015 and DAMN. in 2017 are separate albums. The existing Migos excerpt demonstrates fast hi-hat subdivisions against a slower-feeling pulse; the accompanying digital-sounds collection supplies contrasting drill, melodic and experimental examples.</p>`
  },
  internet: {
    title: "Music from the Bedroom",
    body: exhibit("08 · INTERNET DISTRIBUTION", "08 · 인터넷 유통", "Music from the bedroom", "침실에서 시작된 음악",
      `<div class="ex-columns late-exhibit late-distribution">
        ${art("lil-peep-los-angeles-2017.webp", "Lil Peep onstage in Los Angeles · May 10, 2017", "로스앤젤레스 무대의 Lil Peep · 2017년 5월 10일", "late-peep")}
        <div class="ex-stack late-routes">
          ${annotation("Before an upload", "업로드 이전", "Lil Peep made “Star Shopping” in his bedroom in 2015.", "Lil Peep은 2015년 침실에서 〈Star Shopping〉을 만들었다.")}
          ${annotation("Record distribution", "음반 유통", "Artist → label → retail or broadcast → listeners", "아티스트 → 레이블 → 판매점·방송 → 청중")}
          ${annotation("One online route", "인터넷 유통 경로의 예", "Artist → platform → listeners who share and respond", "아티스트 → 플랫폼 → 곡을 공유하고 반응을 전하는 청중")}
          <p class="ex-caption">${b("An upload opens access; recommendation systems and revenue rules still shape who is heard and paid.", "업로드 기회는 확대되었지만 추천 구조와 수익 배분은 여전히 노출과 소득에 영향을 미친다.")}</p>
        </div>
      </div>`,
      archive([
        object("lil-peep-los-angeles-2017.webp", "Lil Peep · Los Angeles, 2017", "Lil Peep · 로스앤젤레스, 2017년", "The concert photograph documents Peep performing two years after he made “Star Shopping.”", "〈Star Shopping〉을 만든 지 2년 뒤의 공연이다."),
        object("yung-lean-brooklyn-2014.webp", "Yung Lean · Brooklyn, 2014", "Yung Lean · 브루클린, 2014년", "The Swedish artist’s Brooklyn appearance places the online scene within a touring circuit.", "스웨덴 아티스트의 브루클린 공연은 온라인에서 형성된 음악이 공연장에서도 유통된 사례다."),
        record("Lil Peep", "Star Shopping", "2015 · recording", "A guitar loop and an intimate delivery carry the song. The estate describes its bedroom recording.", "기타 반복과 친밀한 보컬이 중심이다. 유족 자료에 침실에서의 녹음 경위가 실려 있다.", "https://uk.lilpeep.com/products/star-shopping-7-lp"),
        record("Yung Lean", "Unknown Death 2002", "2013", "Hazy synthesized space and a detached delivery give the tape a different texture from Peep’s guitar-led track.", "흐릿한 신스 공간감과 무심한 창법이 Peep의 기타 중심 곡과 다른 질감을 형성한다.", "https://index.year0001.com/article/unknown-death-2002"),
        record("Juice WRLD", "Lucid Dreams", "2018 · single", "The official video documents the single’s wider release. Listen for the sung hook circling the guitar figure.", "공식 영상은 싱글이 널리 유통된 시기의 기록이다. 기타 선율 위에 반복되는 노래 후렴이 특징이다.", "https://www.youtube.com/watch?v=mzB1VGEGcSU"),
        document("2019", "SoundCloud and the music business", "Alphonse Pierre recounts how artists used the platform for discovery and built industry relationships.", "Alphonse Pierre가 새 음악의 발견 경로와 아티스트의 업계 진입 과정을 설명한다.", "https://pitchfork.com/thepitch/how-raps-soundcloud-generation-changed-the-music-business-forever/"),
      ], jump("digital-sounds", "Compare the sounds", "음악 양식 비교"))),
    notes: `<p>Start with a traceable production story. Lil Peep’s estate places the making of “Star Shopping” in a bedroom in the summer of 2015. The 2017 Los Angeles photograph shows the artist onstage. The recording story and the later image document two different settings in one career, from an inexpensive place to work to a live audience.</p>
      <p>The arrows are schematics for two possible routes. An artist could post a track to SoundCloud, where comments, reposts and fan circulation could help it travel. By making public release possible before a record deal, platforms changed when labels might enter the process. Managers, digital distributors and labels could still enter later, and the ability to put a track online gave artists no guarantee of visibility or steady revenue.</p>
      <p>Compare Peep’s quiet guitar with the synthetic atmosphere of Yung Lean’s 2013 tape. The same online channels could carry both, so treat “SoundCloud rap” as a name for a scene and its routes of discovery. For a musical comparison, use the recordings in the archive and name the audible traits separately.</p>`,
  },
  "inner-voice": {
    title: "Strength and Vulnerability",
    body: exhibit("08 · THE INNER VOICE", "08 · 내면의 목소리", "Strength and vulnerability", "강인함과 취약함의 공존",
      `<div class="ex-columns late-exhibit">
        <div class="photo-diptych late-listening-photos">
          ${art("lil-peep-portrait-2016.webp", "Lil Peep · portrait, August 19, 2016", "Lil Peep의 초상 · 2016년 8월 19일", "portrait")}
          ${art("juice-wrld-vmas-2018.webp", "Juice WRLD · MTV VMAs, August 20, 2018", "Juice WRLD · MTV VMAs, 2018년 8월 20일", "portrait")}
        </div>
        <div class="ex-stack">
          ${annotation("A different performance of strength", "강인함을 표현하는 또 다른 방식", "Peep and Juice WRLD voice insecurity and loss through melody, repetition and different vocal intensities.", "Peep과 Juice WRLD는 멜로디, 반복, 서로 다른 보컬 강도로 불안과 상실을 표현한다.")}
          <div class="listening-pair late-listen">${listen("peep")}${listen("lucid")}</div>
        </div>
      </div>`,
      archive([
        object("lil-peep-portrait-2016.webp", "Lil Peep · 2016", "Lil Peep · 2016년", "Pretty Puke’s portrait dates from the year after Peep made “Star Shopping.”", "Pretty Puke가 〈Star Shopping〉 녹음 이듬해에 촬영한 초상이다."),
        object("juice-wrld-vmas-2018.webp", "Juice WRLD · 2018 MTV VMAs", "Juice WRLD · 2018년 MTV VMAs", "The awards appearance documents one public setting for the artist in the year of the single’s wider release.", "싱글이 널리 유통된 해에 시상식에 참석한 모습이다."),
        record("Lil Peep", "Star Shopping", "2015 · recording", "Peep’s restrained delivery leaves room for the repeating guitar figure.", "절제된 보컬 사이로 반복되는 기타 선율이 들린다.", "https://uk.lilpeep.com/products/star-shopping-7-lp"),
        record("Juice WRLD", "Lucid Dreams", "2018 · single", "The looping guitar and full-voiced hook make the narrator’s recurring thoughts audible.", "반복되는 기타와 힘 있는 후렴이 화자의 되풀이되는 생각을 표현한다.", "https://www.youtube.com/watch?v=mzB1VGEGcSU"),
        record("XXXTentacion", "Jocelyn Flores", "2017", "A hushed vocal loop and sparse beat frame an account of grief.", "낮게 반복되는 목소리와 간결한 비트 위로 슬픔의 서사가 전개된다.", "https://www.youtube.com/watch?v=C1D3G2VGQ_8"),
        document("2020 / 2021", "Mental health in popular rap lyrics", "Kresovich and colleagues coded lyrics. The following scene shows selected results from their sample.", "Kresovich 외는 가사의 표현을 분류하였다. 다음 장면에서 표본 분석 결과를 확인할 수 있다.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7921905/#t2"),
      ], jump("emo-lineage", "Melodic precedents", "멜로디 중심의 선행 작품") + jump("mental-health", "Lyric study", "가사 연구"))),
    notes: `<p>In “Star Shopping,” attend to the space left by the repeating guitar and the relatively subdued voice. Juice WRLD’s “Lucid Dreams” returns to a guitar phrase too, but the much more projecting, sung hook gives thoughts about a breakup a different shape. XXXTentacion’s “Jocelyn Flores,” from <i>17</i> (2017), is another comparison. It sets grief against a soft recurring vocal fragment and a spare beat.</p>
      <p>These records make insecurity, grief and loneliness part of public performance. The voices in the songs tell us about how the lyrics and production express those experiences. Keep the discussion on the works and the narratives they construct. In classroom listening, take the pain seriously without treating self-destruction as an artistic prerequisite.</p>
      <p>The dates refer to different evidence. The Peep estate describes a 2015 recording, and the Juice WRLD official video documents the 2018 single period. For a separate question about changes in the frequency of these subjects, use the next scene’s five-year sample of popular rap lyrics. It measures language in songs and leaves clinical diagnoses and listener outcomes outside its scope.</p>`,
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
    body: exhibit("09 · CROSS-GENRE RECORDS", "09 · 장르를 넘나드는 음반", "Genre boundaries", "장르의 경계",
      `<div class="ex-columns reverse late-exhibit late-reverse">
        ${art("lil-nas-x-vmas-2019.webp", "Lil Nas X backstage at the MTV VMAs · August 26, 2019", "MTV VMAs 무대 뒤의 Lil Nas X · 2019년 8월 26일", "portrait")}
        <div class="ex-stack">
          ${annotation("2019 · The “Old Town Road” chart dispute", "2019년 · 〈Old Town Road〉 차트 논쟁", "Banjo-like plucking and trap drums share the track. Billboard cited its musical criteria when it removed the song from Hot Country Songs.", "밴조를 닮은 발현음과 트랩 드럼이 한 곡에 공존한다. Billboard는 음악적 기준을 들어 컨트리 차트에서 제외하였다.")}
          ${annotation("2020–2021 · New textures", "2020–2021년 · 새로운 음향 질감", "<i>Whole Lotta Red</i> emphasizes rasp and abrupt ad-libs. “My Everything” sets a familiar R&amp;B sample against drill drums.", "〈Whole Lotta Red〉는 거친 발성과 짧은 애드리브를 강조한다. 〈My Everything〉은 친숙한 R&B 샘플에 드릴 리듬을 얹는다.")}
        </div>
      </div>`,
      archive([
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
      ], jump("digital-sounds", "Compare production choices", "제작 방식 비교"))),
    notes: `<p>The original version appeared in late 2018. Its banjo-like plucked figure, country imagery and trap drums invite different judgments about the track. In March 2019 Billboard removed the original version from its Hot Country Songs chart. Billboard described a review of its genre fit, citing the track’s musical elements. Lil Nas X defended his own description of the song as country trap. In public debate, critics asked how race and the history of Black artists’ access to country music shaped genre classification. The fact of removal and the stated criteria can be established separately from claims about the decision-makers’ motives.</p>
      <p>The Billy Ray Cyrus remix followed. It adds a country performer’s voice to an already hybrid record. Compare the two versions as arrangements and ask what genres the listeners, rights holders and chart editors heard. A trade chart’s eligibility decision is one institutional classification with consequences for where the song appears.</p>
      <p>Other cases show musicians reshaping the sound itself. Pop Smoke’s “Dior” (2019) supplies a late-2010s Brooklyn drill comparison for B-Lovee’s “My Everything” (2021), which reworks a Mary J. Blige sample. Carti’s <i>Whole Lotta Red</i> (2020) and the dense synth loop of “Miss the Rage” (2021) give two reference points for the early-2020s rage sound. These are selected listening cases, with different producers and histories behind them.</p>`,
  },
  faith: {
    title: "Faith, Doubt, and Identity",
    body: exhibit("10 · FAITH, IDENTITY & HIP-HOP", "10 · 신앙, 정체성과 힙합", "Faith, doubt, and identity", "신앙, 의심, 정체성",
      `<div class="album-spread late-exhibit late-faith">
        <article>
          ${art("mahalia-jackson-amsterdam-1961.webp", "Mahalia Jackson at the Concertgebouw · April 23, 1961", "콘세르트헤바우 무대의 Mahalia Jackson · 1961년 4월 23일")}
          <h3>${b("Gospel in rap", "랩에서 들리는 가스펠")}</h3>
          <p>${b("“Jesus Walks”: choir, marching beat, sin and salvation.", "〈Jesus Walks〉의 합창·행진 비트와 죄·구원의 주제.")}</p>
          ${listen("jesus")}
        </article>
        <article>
          ${art("rakim-hamburg-1998.webp", "Rakim in Hamburg · June 3, 1998", "함부르크 무대의 Rakim · 1998년 6월 3일")}
          <h3>${b("Five Percenter ideas", "Five Percent Nation의 사상")}</h3>
          <p>${b("Rakim describes the influence of its lessons. Five Percenter language also appears in Wu-Tang’s work.", "Rakim은 이 운동의 가르침이 준 영향을 설명하였다. Wu-Tang의 작품에도 관련 어휘가 등장한다.")}</p>
        </article>
      </div>`,
      archive([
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
    body: exhibit("11 · GLOBAL HIP-HOP", "11 · 세계의 힙합", "From export to exchange", "수출에서 상호 교류로",
      `<div class="ex-columns late-exhibit">
        <div class="photo-diptych late-global-photos">
          ${art("shing02-new-york-2011.webp", "Japanese rapper Shing02 in New York · September 24, 2011", "뉴욕 무대의 일본 래퍼 Shing02 · 2011년 9월 24일", "portrait")}
          ${art("iam-fete-humanite-2014.webp", "IAM at Fête de l’Humanité · September 13, 2014", "Fête de l’Humanité 무대의 IAM · 2014년 9월 13일")}
        </div>
        <div class="ex-stack">
          ${annotation("Korea ↔ United States", "한국 ↔ 미국", "j-hope and J. Cole share a track with Korean and English verses on “on the street” (2023).", "j-hope와 J. Cole의 〈on the street〉(2023)에 한국어와 영어 벌스가 담겼다.")}
          ${annotation("Japan ↔ United States", "일본 ↔ 미국", "Nujabes and CYNE members Cise Starr and Akin make “Feather” (2005).", "Nujabes가 미국 그룹 CYNE의 Cise Starr·Akin과 〈Feather〉(2005)를 만들었다.")}
          ${annotation("France ↔ United States", "프랑스 ↔ 미국", "Marseille’s IAM and Sunz of Man share “La saga” (1997).", "마르세유의 IAM과 Sunz of Man이 〈La saga〉(1997)에서 협업하였다.")}
        </div>
      </div>`,
      archive([
        record("IAM feat. Sunz of Man", "La saga", "1997", "French and English verses share a beat on IAM’s album from Marseille.", "마르세유 그룹 IAM의 음반에서 프랑스어와 영어 벌스가 같은 비트 위에 놓인다.", "https://www.youtube.com/watch?v=oK2uRn_uUqg"),
        object("iam-fete-humanite-2014.webp", "IAM · Fête de l’Humanité, 2014", "IAM · Fête de l’Humanité, 2014년", "This later concert documents IAM’s live presence in France. The official recording supplies the collaboration credit.", "이후 프랑스에서 열린 IAM의 공연이다. 협업 참여진은 공식 음원에서 확인할 수 있다."),
        record("Nujabes feat. Cise Starr & Akin", "Feather · Modal Soul", "2005", "A piano-led groove from Japan meets verses by two members of U.S. group CYNE.", "일본에서 제작한 피아노 중심의 그루브에 미국 그룹 CYNE 두 멤버의 랩이 더해졌다.", "https://www.youtube.com/watch?v=hQ5x8pHoIPA"),
        object("shing02-new-york-2011.webp", "Shing02 · New York, 2011", "Shing02 · 뉴욕, 2011년", "This New York concert documents a separate Japanese–U.S. performance connection alongside the cross-border record examples.", "음반 협업과 함께 살펴볼 수 있는 별도의 일본·미국 공연 교류 사례다."),
        record("j-hope and J. Cole", "on the street", "2023", "A relaxed beat and repeating whistle figure hold together turns in Korean and English.", "여유로운 비트와 반복되는 휘파람 선율이 한국어와 영어 벌스를 잇는다.", "https://www.youtube.com/watch?v=r6WbbU_lLCA"),
        document("Field research", "Japanese hip-hop", "Ian Condry’s work studies practices in Japan’s clubs, scenes and communities.", "Ian Condry는 일본의 클럽, 음악계, 공동체 활동을 연구하였다.", "https://globalcipher.org/wp-content/uploads/ghhs/vol3/issue1-2/ghhs.3.1-2.89_Condry.pdf"),
        document("2019", "AXL Beats on making drill abroad", "The London producer discusses U.S. and Canadian collaborations and the paths of his beats.", "런던 프로듀서가 미국·캐나다 아티스트와 협업한 과정과 비트의 유통 경로를 설명한다.", "https://www.complex.com/music/a/eric-skelton/drake-war-drill-producer-axl-beats-interview"),
        document("August 2024", "Breaking at Paris 2024", "The World DanceSport Federation records the events and medalists at the senior Olympic debut.", "세계댄스스포츠연맹은 성인 올림픽 첫 브레이킹 경기와 메달리스트를 기록하였다.", "https://www.worlddancesport.org/News/breaking-debut-paris-2024-olympics-3468"),
      ], jump("global-exchange", "Drill and Olympic breaking", "드릴과 올림픽 브레이킹"))),
    notes: `<p>Use the recording credits to make exchange visible. On 2023’s “on the street,” South Korean j-hope and American J. Cole take turns over the shared whistle figure. Nujabes’s “Feather,” released on <i>Modal Soul</i> in 2005, uses a piano-led beat and verses from Cise Starr and Akin of the U.S. group CYNE. Shing02’s 2011 concert photo is a separate document of Japanese hip-hop performance in the United States.</p>
      <p>For France, the recording is “La saga,” by Marseille’s IAM with U.S. group Sunz of Man in 1997. Its French and English verses make the collaboration audible. The photograph shows IAM performing in France in 2014. As in the Japanese case, the release credits and the concert photo document different events.</p>
      <p>The three examples name collaborators and give listeners specific musical evidence. A national scene has many other artists and histories, and these works establish particular relationships. The supplemental scene follows drill production back toward North America and distinguishes that exchange from breaking’s route into an international sports institution.</p>`,
  },
  contradictions: {
    title: "Greater Influence, Unresolved Tensions",
    body: exhibit("12 · HIP-HOP AND U.S. INSTITUTIONS", "12 · 힙합과 미국의 제도", "Greater influence, unresolved tensions", "영향력의 확대와 남은 모순",
      `<div class="case-synthesis late-exhibit late-cases">
        <article>
          ${art("queen-latifah-kennedy-center-honors-2023.webp", "Queen Latifah · Kennedy Center Honors dinner, December 2, 2023", "케네디센터 공로상 만찬의 Queen Latifah · 2023년 12월 2일")}
          <h3>${b("1993 · “U.N.I.T.Y.”", "1993년 · 〈U.N.I.T.Y.〉")}</h3>
          <p>${b("A commercially released record speaks against misogyny and abuse.", "상업적으로 발매한 음반에서 여성혐오와 폭력을 비판하였다.")}</p>
          ${jump("women", "Women’s voices", "여성의 발언")}
        </article>
        <article>
          ${art("beats-headphones-2019.webp", "Beats headphones · photograph from May 2, 2019", "Beats 헤드폰 · 2019년 5월 2일 촬영", "contain")}
          <h3>${b("2014 · Apple and Beats", "2014년 · Apple과 Beats")}</h3>
          <p>${b("Brand ownership created value. A celebrity deal does not establish equality across the industry.", "브랜드 소유를 통해 사업 가치를 형성하였다. 유명인의 거래가 산업 전체의 평등을 입증하지는 않는다.")}</p>
          ${jump("dream", "Brand ownership", "브랜드 소유")}
        </article>
        <article>
          ${art("lil-nas-x-vmas-2019.webp", "Lil Nas X · MTV VMAs, August 26, 2019", "MTV VMAs의 Lil Nas X · 2019년 8월 26일", "portrait")}
          <h3>${b("2019 · “Old Town Road”", "2019년 · 〈Old Town Road〉")}</h3>
          <p>${b("A genre-crossing hit tests the criteria for a country chart.", "두 장르를 넘나든 히트곡이 컨트리 차트의 분류 기준을 쟁점으로 만들었다.")}</p>
          ${jump("fusion", "Chart decisions", "차트 분류")}
        </article>
      </div>`,
      archive([
        document("2024 · later institutional evidence", "Access and platform dependence", "SoundCloud’s transparency report describes personalized recommendations and some commercial considerations. Direct upload expands access while discovery still depends on platform rules.", "SoundCloud의 투명성 보고서는 맞춤형 추천과 일부 상업적 고려를 명시한다. 직접 업로드 기회와 추천 규칙에 대한 의존이 함께 존재한다.", "https://pages.soundcloud.com/en/transparency-reports/resources/Recommendations_on_SoundCloud_Report_2024.06.25_English.pdf"),
        document("2015", "“Alright” in Cleveland", "Protesters singing the song demonstrate how a commercial recording can become collective political speech.", "시위대의 〈Alright〉 합창은 상업 음원이 집단의 정치적 발언에 쓰인 사례다.", "https://www.youtube.com/watch?v=Z6bNTun3ZXg"),
        document("2020 / 2021", "Mental-health language in sampled lyrics", "The authors discuss potential openness and reduced stigma, alongside concerns about harmful imitation. The lyric study does not measure listener effects or prove either outcome.", "연구진은 대화·낙인 완화의 가능성과 위험한 행동의 모방 우려를 함께 논의한다. 가사 분석으로 어느 쪽의 청취 효과도 입증하지는 않는다.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7921905/#t2"),
        document("2022", "California AB 2799", "A criminal-evidence rule addresses possible bias when creative expression is offered in court.", "형사 증거에 관한 규정은 창작물 제출 과정에서 생길 수 있는 편향을 고려한다.", "https://legiscan.com/CA/text/AB2799/id/2609269"),
        record("Queen Latifah", "U.N.I.T.Y.", "1993", "The recurring call for respect carries the record’s criticism of misogyny and abuse.", "존중을 요구하는 반복구가 여성혐오와 폭력에 대한 비판을 전한다.", "https://artsandculture.google.com/asset/u-n-i-t-y-video-0100/JgE594ZZ5puzEA"),
        document("May 2014", "Apple’s Beats acquisition announcement", "The announcement describes the acquisition of Beats Music and Beats Electronics.", "Apple은 Beats Music과 Beats Electronics의 인수 내용을 발표하였다.", "https://www.apple.com/newsroom/2014/05/28Apple-to-Acquire-Beats-Music-Beats-Electronics/"),
        document("March 2019", "Lil Nas X on genre and the charts", "The artist discusses his classification of “Old Town Road” as country trap.", "Lil Nas X는 〈Old Town Road〉를 컨트리 트랩으로 분류한 이유를 설명한다.", "https://time.com/5561466/lil-nas-x-old-town-road-billboard/"),
      ], jump("politics", "Protest", "시위") + jump("mental-health", "Lyric evidence", "가사 연구") + jump("lyrics-law", "Creative work in court", "재판과 창작물"))),
    notes: `<p>The three cases on screen place creative agency next to different forms of institutional power. Queen Latifah’s 1993 “U.N.I.T.Y.” uses a commercial record to criticize misogyny and abuse. The photo shows her at the 2023 Kennedy Center Honors dinner. Apple’s 2014 Beats deal shows the value built through hip-hop entrepreneurship and then acquired by a larger company. That deal cannot measure how ownership or earnings are distributed across the industry. The photograph shows headphones in 2019.</p>
      <p>“Old Town Road” reached a broad public while Billboard removed its initial version from Hot Country Songs. The debate concerned genre classification and access for Black artists. Billboard’s criteria and the public criticism document different positions. A change in one chart supplies limited evidence about the reasons people and institutions classify music the way they do.</p>
      <p>Three more cases in the archive locate the tensions elsewhere. Cleveland protesters repurposed “Alright” in 2015, an example of public action rather than a measure of policy change. The 125-song study records changes in mental-health expression within its sample, with effects on listeners outside its design. California’s AB 2799 treats possible bias as an evidentiary issue where creative work is offered in criminal court. These six cases place artists, audiences, companies, chart editors, researchers and courts in view, each with a different role.</p>`,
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
  'southern-records': {
    title: "Four Cities, Different Sounds",
    body: exhibit('1990s–2000s · THE SOUTHERN RECORD SHELF','1990–2000년대 · 남부의 음반과 지역 문화','FOUR CITIES. <em>DIFFERENT SOUNDS.</em>','네 도시, 서로 다른 남부의 소리.',
      `<div class="ex-columns"><div class="ex-stack">${art('three-six-mafia-2007.webp','Three 6 Mafia: DJ Paul & Juicy J · 2007','Three 6 Mafia의 DJ Paul·Juicy J · 2007년')}<p class="ex-caption">${b('Independent labels, local tapes and dance floors built audiences before a single “Southern sound” could be defined.','독립 레이블·지역 테이프·클럽을 통해 서로 다른 청중과 소리가 형성되었다.')}</p></div><div class="genre-ledger">${annotation('ATLANTA','애틀랜타','OutKast: layered funk and unusual voices. Lil Jon: shouted hooks and crunk. T.I., Jeezy and Gucci Mane: early trap narratives.','OutKast의 펑크·보컬 실험, Lil Jon의 크렁크, T.I.·Jeezy·Gucci Mane의 초기 트랩 서사.')}${annotation('HOUSTON','휴스턴','DJ Screw slowed records and repeated fragments. The mixtape was a local social network as well as a sound.','DJ Screw의 느린 재생과 구절 반복. 믹스테이프는 소리이자 지역적 교류의 매체였다.')}${annotation('MEMPHIS','멤피스','Three 6 Mafia: dark loops, insistent chants and programmed drums; an important later sample source.','Three 6 Mafia의 어두운 반복음·구호·전자 드럼. 후대에 재사용된 음악적 재료.')}${annotation('NEW ORLEANS','뉴올리언스','Bounce: repeated rhythmic cells, call and response, and dance participation.','바운스의 반복 리듬·문답식 호응·참여형 춤 문화.')}</div></div>`,
      archive([
        record('OutKast','Stankonia','2000','Dense funk, electronic textures and melodic storytelling; hear “Ms. Jackson.”','펑크·전자음 질감과 멜로디 중심의 서사. 〈Ms. Jackson〉 비교.','https://music.apple.com/us/album/stankonia/255836651'),
        record('OutKast','Speakerboxxx/The Love Below','2003','A double album contrasts Big Boi’s Southern rap and André 3000’s pop, funk and sung experimentation.','Big Boi의 남부 랩과 André 3000의 팝·펑크·노래 중심 실험을 대비한 이중 음반.','https://music.apple.com/us/album/speakerboxxx-the-love-below/1774796485'),
        record('T.I.','Trap Muzik','2003','Southern street narratives and programmed low end; “trap” names a local context as well as a later production vocabulary.','남부 거리의 서사와 프로그래밍된 저음. 트랩은 지역적 맥락과 후대 제작 어휘를 함께 지칭한다.','https://music.apple.com/us/album/trap-muzik-deluxe-version/1260772249'),
        record('Jeezy','Let’s Get It: Thug Motivation 101','2005','Gravelly delivery, emphatic ad-libs and spacious beats make the vocal rhythm prominent.','거친 목소리·강한 애드리브·여백이 있는 비트로 보컬 리듬을 강조한다.','https://music.apple.com/us/album/lets-get-it-thug-motivation-101/1440743075'),
        record('Lil Jon & The East Side Boyz','Kings of Crunk / Get Low','2002 album / 2003 single','Repeated shouted phrases invite the crowd to perform with the record. The album precedes the single’s 2003 chart breakthrough.','반복되는 외침을 통해 관객의 참여를 유도한다. 2002년 음반과 2003년 싱글의 확산 시점은 구분한다.','https://music.apple.com/us/album/kings-of-crunk/311288074'),
        record('Three 6 Mafia','Mystic Stylez','1995','Listen for horror-like textures, looping motifs and group chants rather than equating all Southern rap with one drum pattern.','공포영화와 유사한 질감·반복 모티프·집단 구호를 비교한다. 남부 랩 전체를 하나의 리듬으로 설명하지 않는다.','https://music.apple.com/us/album/mystic-stylez/332165657'),
        document('1996','DJ Screw · June 27th','The University of Houston’s archive pairs the tape’s history with listening material. Slowed playback and phrase repetition reshape familiar recordings.','휴스턴대학교 아카이브의 테이프 역사·감상 자료. 느린 재생과 구절 반복으로 기존 녹음의 느낌을 재구성한다.','https://exhibits.lib.uh.edu/s/dj-screw-records/page/june-27th'),
        object('outkast-2001.webp','OutKast · Area:One, 2001','OutKast · 2001년 Area:One 공연','A performance from the Stankonia period: national touring carried an Atlanta-based group to audiences beyond its local scene.','Stankonia 시기의 공연. 애틀랜타 그룹의 활동이 지역을 넘어 투어 관객에게 전달된 사례이다.')
      ],jump('south','Return to the listening map','지역별 음악 지도로'))),
    notes: `<p>Southern hip-hop developed through local institutions rather than a single style moving southward from New York. Atlanta’s Dungeon Family groups, Houston’s tape scene, Memphis independent recordings and New Orleans bounce connected performers with different audiences. Major labels and national distribution later amplified these scenes.</p><p>OutKast’s Stankonia in 2000 and Speakerboxxx/The Love Below in 2003 show that Southern rap included melodic and formal experimentation as well as club records. Lil Jon’s crunk favors shouted participation. T.I.’s Trap Muzik, Gucci Mane’s Trap House and Jeezy’s Thug Motivation 101 belong to the early-2000s expansion of trap, but their voices and arrangements differ.</p><p>DJ Screw’s slowdown and repeated fragments alter the time and texture of existing recordings. Memphis recordings such as Three 6 Mafia’s Mystic Stylez use dark loops and collective vocal hooks. New Orleans bounce builds around rhythmic patterns and audience response. These descriptions are listening guides, not exclusive genre rules or a claim that each city invented every technique independently.</p>`
  },
  'politics-chain': {
    title: "Different Ways to Enter Politics",
    body: exhibit('POLITICS · THREE KINDS OF EVIDENCE','정치 · 서로 다른 참여의 근거','CRITICIZE. <em>ORGANIZE. PARTICIPATE.</em>','비판·조직·참여의 서로 다른 방식.',
      `<div class="relay"><article>${art('nwa-fbi-letter-1989.webp','FBI public-affairs correspondence · 1989','FBI 공보 담당자의 서한 · 1989년','small contain')}<h3>1989</h3><p>${b('An FBI objection to N.W.A.; Public Enemy’s political rap in Spike Lee’s film.','N.W.A.에 대한 FBI의 항의, Spike Lee 영화에 삽입된 Public Enemy의 정치적 랩.')}</p></article><article><span class="ex-big-date">1990s / 2004</span>${annotation('Organization beyond a song','노래를 넘어선 조직 활동','Political attacks on rap coexisted with voter registration campaigns. Vote or Die made youth participation a public campaign.','랩에 대한 정치권의 비판과 유권자 등록 운동이 공존하였다. Vote or Die는 청년 참여를 공개 캠페인으로 제시하였다.')}${original('https://transcripts.cnn.com/show/acd/date/2004-09-02/segment/01','2004 interview record','2004년 인터뷰 기록')}</article><article>${art('jayz-obama-rally-2008.webp','Jay-Z · Philadelphia, 2008','Jay-Z · 2008년 필라델피아','small')}<h3>2008 / 2012 / 2015</h3><p>${b('Artists endorsed candidates. Protesters later used songs beyond electoral politics.','후보 지지와 선거 유세에 이어 제도 밖의 시위에서도 노래가 활용되었다.')}</p></article></div>`,
      `<div class="ex-actions">${jump('resistance','Music and official objection','음악과 공적 항의')}${jump('politics','Campaigns and protest footage','캠페인과 시위 영상')}</div>`),
    notes: `<p>The trajectory is not a simple story in which angry musicians became respectable political supporters. Protest, institution-building, commercial promotion and party politics continued at the same time. Public Enemy’s work and N.W.A.’s police narratives posed different arguments, while politicians’ attacks on rap in the 1990s also differed in their claims.</p><p>The Stop the Violence Movement’s 1989 record connected music with organized advocacy. Rock the Vote was founded in 1990; the Hip-Hop Coalition for Political Power’s 1996 voter drive linked popular culture to registration. Vote or Die was one prominent 2004 initiative, not the first instance of hip-hop civic action.</p><p>Use the 2008 and 2012 images to identify artists’ public support for a candidate. Use the Cleveland footage to identify what listeners did with a record. Neither kind of evidence establishes an election’s causal outcome or a specific policy change.</p>`
  },
  'mainstream-records': {
    title: "Six Albums, Different Digital Sounds",
    body: exhibit('2012–2018 · A DIGITAL RECORD COLLECTION','2012–2018년 · 디지털 시대의 음반 컬렉션','SAME DECADE. <em>DIFFERENT SOUNDS.</em>','같은 시대, 서로 다른 소리.',
      `<div class="ex-columns"><div class="ex-stack">${art('tr808-phoenix-museum-2019.webp','The TR-808 in a museum · Phoenix, 2019','박물관의 TR-808 · 2019년 피닉스','contain')}<p class="ex-caption">${b('A drum machine from 1980; its sampled and emulated bass sounds outlived the hardware.','1980년 출시 기기. 샘플링·모방된 저음은 실물 기기의 시대를 넘어 확산되었다.')}</p></div><div class="genre-ledger">${annotation('CHICAGO DRILL','시카고 드릴','Chief Keef · Finally Rich (2012): blunt repeated hooks and forceful, dark programmed beats.','Chief Keef · Finally Rich(2012): 직접적인 반복 후렴과 강하고 어두운 전자 비트.')}${annotation('TRAP & MELODIC RAP','트랩과 멜로딕 랩','Future · DS2 (2015), Migos · Culture (2017): pitch-shaped melody, triplet flow, quick hi-hats and long low end.','Future · DS2(2015), Migos · Culture(2017): 가공된 멜로디·셋잇단음 플로·빠른 하이햇·긴 저음.')}${annotation('NARRATIVE & LIVE TEXTURE','서사와 연주 질감','Kendrick Lamar · good kid (2012), Butterfly (2015): scenes, shifting perspectives, jazz and funk.','Kendrick Lamar · good kid(2012), Butterfly(2015): 장면별 서사·시점 변화·재즈와 펑크.')}${annotation('PSYCHEDELIC ARRANGEMENT','몽환적인 편곡','Travis Scott · ASTROWORLD (2018): layered voices, beat switches and spacious effects.','Travis Scott · ASTROWORLD(2018): 중첩된 보컬·비트 전환·넓은 공간 효과.')}</div></div>`,
      archive([
        record('Chief Keef','Finally Rich','2012','“Love Sosa”: listen for the repeated hook, large drum accents and Young Chop’s dense arrangement.','〈Love Sosa〉의 반복 후렴·강한 드럼 강세·Young Chop의 밀도 높은 편곡.','https://music.apple.com/us/album/finally-rich/1444005836'),
        record('Kendrick Lamar','good kid, m.A.A.d city','2012','Skit-like transitions and shifting voices organize a story about a young person’s environment and choices.','짧은 극과 유사한 전환·목소리 변화로 환경과 선택에 관한 청년의 이야기를 조직한다.','https://music.apple.com/us/album/good-kid-m-a-a-d-city/1471263898'),
        record('Kendrick Lamar','To Pimp a Butterfly','2015','Listen for bass, jazz and funk instruments, layered voices and a larger political narrative.','베이스·재즈와 펑크의 악기·중첩된 보컬·정치적 서사를 비교한다.','https://music.apple.com/us/album/to-pimp-a-butterfly/1440871877'),
        record('Future','DS2','2015','Pitch-processed, partly sung phrases make the voice another texture within a low-end-heavy trap beat.','음정을 가공한 노래와 랩의 중간적 구절이 저음 중심 트랩 비트의 한 음색으로 작동한다.','https://music.apple.com/us/album/ds2/1017069216'),
        record('Migos','Culture','2017','Triplet phrasing, alternating voices and ad-libs give a trap arrangement a conversational rhythm.','셋잇단음 구절·교대하는 목소리·애드리브로 트랩 편곡에 대화와 유사한 리듬을 형성한다.','https://music.apple.com/us/album/t-shirt/1615495955'),
        record('Travis Scott','ASTROWORLD','2018','Changes of beat and sonic space link rap, melody and electronic processing.','비트와 음향 공간의 변화로 랩·멜로디·전자음 가공을 연결한다.','https://music.apple.com/us/album/astroworld/1421658111')
      ],jump('mainstream','Market share and the Pulitzer','시장 점유율과 퓰리처상'))),
    notes: `<p>These six albums show that digital production did not produce a single sound. Chief Keef’s Finally Rich offers a Chicago drill reference. Repeated phrases, dark textures and forceful drum accents are audible choices, not evidence that every Chicago recording sounds alike. Future’s pitch-processed melodic phrasing and Migos’s vocal exchanges offer different uses of trap’s low end and rhythmic subdivisions.</p><p>Kendrick Lamar’s good kid, m.A.A.d city builds scenes and changes points of view. To Pimp a Butterfly uses jazz and funk playing alongside layered vocal and political narratives. Travis Scott’s ASTROWORLD places rap and melody inside highly processed, changing sound spaces. These are listening observations tied to specific releases, not six exclusive genre categories.</p><p>The photograph identifies the TR-808 as a historical instrument. Contemporary producers can use digital samples and software emulations without owning one. The official album embeds provide artwork and previews when opened. A digital reissue page may differ from an original pressing, so the displayed year identifies the original album.</p>`
  },
  "culture-tools": {
    title: "Turntables, Drum Machines, and Samplers",
    body: exhibit("WORKSHOP · PRODUCTION TOOLS", "제작실 · 힙합의 도구", "How a beat is built", "비트를 만드는 방법",
      `<div class="early-tool-grid">
        <article class="early-tool">
          <div class="early-decks"><div>${b("Deck A · play the break", "턴테이블 A · 브레이크 재생")}</div><span aria-hidden="true">⇄</span><div>${b("Deck B · cue the break", "턴테이블 B · 브레이크 대기")}</div></div>
          ${annotation("Two turntables", "턴테이블 두 대", "Alternate records to keep the break going.", "두 음반의 재생을 번갈아 브레이크를 이어 간다.")}
        </article>
        <article class="early-tool">${art("roland-tr808-photo-2005.webp", "TR-808 · May 15, 2005 · Place unrecorded", "TR-808 · 2005년 5월 15일 · 장소 미상", "early-equipment")}${annotation("TR-808 · drum machine", "TR-808 · 드럼머신", "The 1980 model generates drum sounds and sequences them.", "1980년 출시 모델로, 드럼 소리를 합성하고 패턴을 배열한다.")}</article>
        <article class="early-tool">${art("akai-mpc2000-photo-2005.webp", "MPC2000 · Feb. 6, 2005 · Place unrecorded", "MPC2000 · 2005년 2월 6일 · 장소 미상", "early-equipment")}${annotation("MPC2000 · later sampler", "MPC2000 · 후대 샘플러", "Trigger and sequence pieces of recorded audio.", "녹음에서 잘라 낸 소리를 재생하고 배열한다.")}</article>
      </div>`,
      archive([
        object("grandmaster-flash-1999.webp", "Grandmaster Flash · Mar. 9, 1999 · Place unrecorded", "그랜드마스터 플래시 · 1999년 3월 9일 · 장소 미상", "A later photograph of a DJ working at the turntables.", "DJ가 턴테이블을 조작하는 후대 사진이다."),
        object("tr808-phoenix-museum-2019.webp", "Roland TR-808 · Aug. 30, 2019 · Musical Instrument Museum, Phoenix, Arizona", "롤랜드 TR-808 · 2019년 8월 30일 · 애리조나주 피닉스 악기박물관", "The museum object displays the step controls used to program patterns.", "박물관 소장품에서 리듬 패턴을 입력하는 버튼을 볼 수 있다."),
        object("akai-mpc2000-photo-2005.webp", "Akai MPC2000 · Feb. 6, 2005 · Place unrecorded", "아카이 MPC2000 · 2005년 2월 6일 · 장소 미상", "The pads can play audio loaded into the sampler.", "패드를 눌러 샘플러에 불러온 녹음을 재생할 수 있다."),
        document("1980", "Roland’s TR-808 history", "The manufacturer describes the drum machine’s launch and later use of its sounds.", "제조사가 드럼머신의 출시와 이후 음색 활용을 설명한다.", "https://www.roland.com/uk/groovebox/hiphop/"),
      ], jump("break-to-record", "Compare a sample and a replay", "샘플과 재연주 비교"))),
    notes: `<p>Imagine the drum break is playing on deck A. While the audience hears it, the DJ cues the start of a break on deck B. Switching to B gives the DJ time to cue A again. Two copies of a record allow the same passage to repeat in this manner. A beat is the rhythmic backing, and flow is how the rapper places syllables and pauses against it.</p>
      <p>The TR-808, launched in 1980, synthesizes percussion and lets a producer program a pattern. Producers can also sample or emulate those sounds. The pictured MPC2000 is a later sampler and sequencer. It illustrates how a producer can take pieces of recorded audio, assign them to pads and arrange a new rhythm. The photographs show those machines in 2005.</p>`,
  },
  "bronx-city": {
    title: "The Bronx Through Public Records",
    body: exhibit("CITY ARCHIVE · HOUSING AND TRANSPORT", "도시 기록 · 주거와 교통", "A borough under pressure", "변화의 압력을 받은 브롱크스",
      `<div class="photo-diptych early-city-photos">
        ${art("cross-bronx-interchange-1973.webp", "Cross Bronx Expressway interchange · May 1973 · Bronx, New York City", "크로스 브롱크스 고속도로 교차로 · 1973년 5월 · 뉴욕 브롱크스")}
        ${art("south-bronx-residents-1977.webp", "President Carter greets residents · Oct. 5, 1977 · South Bronx, New York City", "주민들과 만난 카터 대통령 · 1977년 10월 5일 · 뉴욕 사우스 브롱크스")}
      </div><div class="evidence-ribbon">
        ${annotation("1950s · Jobs", "1950년대 · 일자리", "Industrial employment was already declining.", "산업 일자리는 이미 감소하고 있었다.")}
        ${annotation("1948–1972 · Expressway", "1948–1972년 · 고속도로", "Construction displaced thousands of people.", "공사 과정에서 수천 명이 살던 곳을 떠났다.")}
        ${annotation("1975 · City budget", "1975년 · 시 예산", "New York City cut spending under emergency oversight.", "뉴욕시는 비상 재정 감독 아래 지출을 줄였다.")}
      </div>`,
      archive([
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
    body: exhibit("WORKSHOP · LIVE MIX AND STUDIO REPLAY", "제작실 · 라이브 믹스와 스튜디오 재연주", "Three ways to reuse a sound", "소리를 다시 쓰는 세 가지 방식",
      `<figure class="early-loop">
        <div class="early-loop-steps">
          <div>${annotation("Live break", "라이브 브레이크", "Switch decks to repeat a passage.", "턴테이블을 번갈아 같은 구간을 반복한다.")}<div class="early-loop-blocks" aria-hidden="true"><span>A</span><span>B</span><span>A</span><span>B</span></div></div>
          <div>${annotation("Sample", "샘플", "Copy part of a recorded waveform and sequence it.", "녹음 파형의 일부를 복제해 배열한다.")}<div class="early-loop-blocks" aria-hidden="true"><span>●</span><span>●</span><span>●</span><span>●</span></div></div>
          <div>${annotation("Replay", "재연주", "Play the phrase again and make a new recording.", "같은 구절을 새로 연주해 녹음한다.")}<div class="early-loop-blocks" aria-hidden="true"><span>♪</span><span>♪</span><span>♪</span><span>♪</span></div></div>
        </div>
        <figcaption>${b("Conceptual loop diagram · blocks represent repeated phrases.", "반복 방식 개념도 · 각 칸은 반복되는 구절을 나타낸다.")}</figcaption>
      </figure>
      <div class="early-replay">${annotation("1979 · Rapper’s Delight", "1979년 · Rapper’s Delight", "Chip Shearin replayed the bass line from Chic’s “Good Times.”", "칩 시어린이 시크의 〈Good Times〉 베이스 선율을 재연주하였다.")}${listen("delight")}</div>`,
      archive([
        document("1977 instrument", "Chip Shearin’s Fender Precision Bass", "The Rock & Roll Hall of Fame collection links this bass guitar to the studio replay.", "로큰롤 명예의 전당 소장품에서 스튜디오 재연주에 쓰인 베이스 기타를 확인할 수 있다.", "https://artsandculture.google.com/asset/chip-shearin-1977-fender-precision-bass-guitar-fender/owE4VasCEqU0Vg?hl=en"),
        document("1979 recording", "National Recording Registry essay", "The essay describes the single’s studio production and commercial reach.", "미국 의회도서관 해설에서 싱글의 스튜디오 제작과 상업적 확산을 다룬다.", "https://www.loc.gov/static/programs/national-recording-preservation-board/documents/RappersDelight.pdf"),
        record("The Sugarhill Gang", "Rapper’s Delight", "1979", "Follow the bass phrase as different MCs enter over the groove.", "MC가 바뀌는 동안 이어지는 베이스 구절에 주목한다.", "https://www.youtube.com/watch?v=mcCK99wHrk0"),
      ])),
    notes: `<p>These are three distinct operations. Alternating turntables extends a break during a live performance. A sampler captures audio from an existing recording and can repeat or rearrange it. A replay, often called an interpolation when a musical phrase is re-performed, makes fresh audio from a recognizable musical idea.</p>
      <p>Chip Shearin replayed Chic’s “Good Times” bass line in the session for “Rapper’s Delight.” The recurring phrase made room for shifting rhymes while preserving the feel of a dance groove. The loop diagram is an original teaching schematic and presents the operations conceptually. It contains no measurements or waveform from either song.</p>`,
  },
  "eighties-records": {
    title: "Rap on Stage, on Screen, and on Record",
    body: exhibit("RECORD ROOM · 1980s TO 1990", "음반실 · 1980년대부터 1990년까지", "A stage, a screen, a market", "무대와 화면, 그리고 시장",
      `<div class="photo-diptych early-eighties">
        <div>${art("run-dmc-uncle-jams-army-ticket-1984.webp", "Concert ticket · Aug. 10, 1984 · Oakland Convention Center, California", "공연 표 · 1984년 8월 10일 · 캘리포니아주 오클랜드 컨벤션 센터", "contain")}${annotation("Run-DMC · stage to MTV", "런 디엠씨 · 공연 무대에서 MTV로", "An Oakland booking, then a rock crossover and an adidas endorsement.", "오클랜드 공연에 이어 록과의 협업과 아디다스 후원으로 활동이 넓어졌다.")}</div>
        <div>${art("public-enemy-malmo-1991.webp", "Flavor Flav · 1991 · Slakthuset, Malmö, Sweden", "플레이버 플라브 · 1991년 · 스웨덴 말뫼 슬락트후세트")}${annotation("Public Enemy · film to album", "퍼블릭 에너미 · 영화에서 음반으로", "“Fight the Power” was made for a 1989 film and appeared on the group’s 1990 album.", "1989년 영화를 위해 만든 〈Fight the Power〉가 그룹의 1990년 음반에도 실렸다.")}</div>
      </div>`,
      archive([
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
    body: exhibit("CITY ARCHIVE · LOS ANGELES", "도시 기록 · 로스앤젤레스", "Policing, television and records", "치안과 텔레비전, 음반",
      `<div class="ex-columns early-la">
        ${art("la-unrest-national-guard-1992.webp", "California Army National Guard · April 1992 · Los Angeles, California", "캘리포니아 육군 주방위군 · 1992년 4월 · 캘리포니아주 로스앤젤레스", "early-scene-photo")}
        <div class="ex-stack">
          ${annotation("March 1991 · The beating is filmed", "1991년 3월 · 구타 장면이 촬영되다", "Police beat Rodney King. A bystander’s video reached television.", "로드니 킹 구타 장면을 시민이 촬영하였고 영상이 방송되었다.")}
          ${annotation("April 1992 · State verdict", "1992년 4월 · 주 형사재판 평결", "Most counts ended in acquittal; one count deadlocked. Unrest followed the verdict.", "대부분 혐의는 무죄, 한 혐의는 배심원 합의 불발이었다. 평결 후 소요가 이어졌다.")}
          ${annotation("1992 · The Chronic", "1992년 · The Chronic", "A contemporary record from the Los Angeles music scene.", "당시 로스앤젤레스 음악계에서 나온 음반이다.")}
        </div>
      </div>`,
      archive([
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
    body: exhibit("RECORD ROOM · VOICE AND PERSPECTIVE", "음반실 · 목소리와 관점", "Who gets to tell the story?", "누가 이야기를 하는가?",
      `<div class="early-voices">
        <article>${art("queen-latifah-kennedy-center-honors-2023.webp", "Queen Latifah · Dec. 2, 2023 · U.S. Department of State, Washington, D.C.", "퀸 라티파 · 2023년 12월 2일 · 워싱턴 D.C. 미국 국무부")}${annotation("Queen Latifah · U.N.I.T.Y.", "퀸 라티파 · U.N.I.T.Y.", "The 1993 song confronts misogyny and violence.", "1993년 곡에서 여성혐오와 폭력을 비판한다.")}</article>
        <article>${art("lauryn-hill-central-park-2005.webp", "Lauryn Hill · 2005 · Central Park, Manhattan, New York City", "로린 힐 · 2005년 · 뉴욕 맨해튼 센트럴파크")}${annotation("Lauryn Hill · 1998", "로린 힐 · 1998년", "The Miseducation moves between singing and rap.", "〈The Miseducation〉에서 노래와 랩을 오간다.")}</article>
        <article>${annotation("Salt-N-Pepa · Shoop", "솔트 앤 페파 · Shoop", "In 1993 the rappers used humor and a woman’s point of view to express desire.", "1993년 곡에서 여성 화자의 유머를 통해 욕망을 표현한다.")}${original("https://www.youtube.com/watch?v=4vaN01VLYSQ", "Watch the official video", "공식 영상 보기")}</article>
      </div>`,
      archive([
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
    body: exhibit("08 · LISTENING ARCHIVE", "08 · 감상 자료", "Before and alongside emo rap", "이모 랩의 선행·동시대 사례",
      `<div class="generation-line late-exhibit late-lineage">
        <article><h3>${b("2008 · <i>808s &amp; Heartbreak</i>", "2008년 · 〈808s & Heartbreak〉")}</h3><p>${b("Kanye West uses pitch-processed singing and the drum-machine pulse to give loss a stark sound.", "카니예 웨스트는 음정을 가공한 보컬과 드럼 머신 리듬으로 상실감을 표현한다.")}</p></article>
        <article><h3>${b("2009 · <i>Man on the Moon</i>", "2009년 · 〈Man on the Moon〉")}</h3><p>${b("Kid Cudi moves between rap and melody in songs about isolation and escape.", "키드 커디는 랩과 멜로디를 오가며 고립과 현실에서 벗어나려는 마음을 표현한다.")}</p></article>
        <article>${art("lil-peep-portrait-2016.webp", "Lil Peep · portrait, August 19, 2016", "Lil Peep의 초상 · 2016년 8월 19일", "portrait")}<h3>${b("2015–2018 · Peep, X, Juice", "2015–2018년 · Peep, X, Juice")}</h3><p>${b("Guitar loops, hushed samples and sung hooks offer different ways to voice distress.", "기타 반복, 잔잔한 샘플, 노래 후렴은 고통을 표현하는 서로 다른 방식이다.")}</p></article>
      </div>`,
      archive([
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
      ], jump("inner-voice", "Return to Strength and Vulnerability", "강인함과 취약함의 공존으로"))),
    notes: `<p>Begin with two precedents. In 2008 Kanye West built much of <i>808s &amp; Heartbreak</i> around Auto-Tuned vocals and stark drum-machine arrangement. Kid Cudi’s 2009 debut frames the search for escape and the experience of isolation through reflective verses and melodic refrains. In both cases melody is already part of how the work voices difficult feelings.</p>
      <p>Put these beside Peep, XXXTentacion and Juice WRLD. “Star Shopping” centers an exposed guitar loop. “Jocelyn Flores” sets a close lead voice against a sampled voice. “Lucid Dreams” makes a loop and a forward-sounding sung hook work together. Yung Lean’s <i>Unknown Death 2002</i> provides a related Swedish cloud rap example whose depth comes from blurred synth layers and space around the voice.</p>
      <p>Use the dates to organize comparisons. The collection establishes earlier recorded examples and a later range of approaches. A particular artist-to-artist line of influence would require its own evidence. Melodic rap covers a broader field than emo rap, and artists may use multiple sounds across one catalog.</p>`,
  },
  "digital-sounds": {
    title: "Digital Sounds and Production Choices",
    body: exhibit("09 · LISTENING ARCHIVE", "09 · 감상 자료", "From cloud rap to sample drill", "클라우드 랩에서 샘플 드릴까지",
      `<div class="ex-columns reverse late-exhibit late-reverse">
        ${art("playboi-carti-toronto-2016.webp", "Playboi Carti in Toronto · November 28, 2016", "토론토 무대의 Playboi Carti · 2016년 11월 28일", "portrait")}
        <div class="genre-ledger">
          ${annotation("Cloud rap", "클라우드 랩", "Yung Lean’s hazy synths and spacious mix.", "Yung Lean의 흐릿한 신스와 넓은 공간감.")}
          ${annotation("Emo rap", "이모 랩", "Peep’s repeating guitar and intimate vocal.", "Peep의 반복되는 기타와 친밀한 보컬.")}
          ${annotation("Distorted trap and rage", "왜곡음을 활용한 트랩과 레이지", "Clipping and shouts in “Look At Me!” Bright synths in “Miss the Rage.”", "〈Look At Me!〉의 찢어지는 소리와 외침, 〈Miss the Rage〉의 밝은 신스.")}
          ${annotation("Drill and sample drill", "드릴과 샘플 드릴", "Sliding bass in “Dior” and recut R&amp;B in “My Everything.”", "〈Dior〉의 미끄러지는 저음과 〈My Everything〉의 재편집한 R&B.")}
        </div>
      </div>`,
      archive([
        object("playboi-carti-toronto-2016.webp", "Playboi Carti · Toronto, 2016", "Playboi Carti · 토론토, 2016년", "This early performance predates the 2020 album and 2021 collaboration in this collection.", "여기에 수록한 2020년 음반과 2021년 협업보다 이른 공연 기록이다."),
        record("Yung Lean", "Unknown Death 2002", "2013", "The tape’s hazy synth tones and soft-edged mix exemplify cloud rap’s focus on atmosphere.", "흐릿한 신스와 부드럽게 번지는 믹스는 클라우드 랩의 공간감을 보여 준다.", "https://index.year0001.com/article/unknown-death-2002"),
        record("Lil Peep", "Star Shopping", "2015 · recording", "The repeating guitar leaves space for Peep’s quieter vocal.", "반복되는 기타 사이로 Peep의 절제된 보컬이 이어진다.", "https://uk.lilpeep.com/products/star-shopping-7-lp"),
        record("XXXTentacion", "Look At Me!", "2017 · official audio", "Overloaded bass and a shouted delivery make a useful comparison with the quieter “Jocelyn Flores.”", "과도하게 증폭된 저음과 외치는 창법은 차분한 〈Jocelyn Flores〉와 비교할 수 있다.", "https://www.youtube.com/watch?v=wJGcwEv7838"),
        record("Pop Smoke", "Dior", "2019", "The deep voice sits against sliding bass and shifting drum accents.", "낮은 목소리 뒤로 미끄러지는 베이스와 끊어지는 드럼 강세가 들린다.", "https://www.youtube.com/watch?v=oorVWW9ywG0"),
        record("Playboi Carti", "Stop Breathing · Whole Lotta Red", "2020", "Raspy vocals and terse ad-libs punctuate the repeated beat.", "거친 보컬과 짧은 애드리브가 반복되는 비트에 강세를 준다.", "https://www.youtube.com/watch?v=JRK_in-dkRY"),
        record("Trippie Redd feat. Playboi Carti", "Miss the Rage", "2021", "The big, bright synth loop competes for attention with the voices.", "크고 밝은 신스 반복구가 보컬만큼 두드러진다.", "https://www.youtube.com/watch?v=lqrVRKlVLXM"),
        record("B-Lovee", "My Everything", "2021", "Cash Cobain’s beat makes a recognizable R&amp;B vocal part of a drill arrangement.", "Cash Cobain은 알아볼 수 있는 R&B 보컬을 드릴 편곡의 일부로 삼는다.", "https://www.youtube.com/watch?v=_qQY0XdsqBk"),
        record("Cash Cobain & Bay Swag", "fisherrr", "2024", "A soft melodic refrain shows another texture within New York drill.", "부드러운 멜로디 후렴이 뉴욕 드릴의 또 다른 질감을 보여 준다.", "https://www.youtube.com/watch?v=KqXi4drGucY"),
      ], jump("internet", "Internet distribution", "인터넷 유통") + jump("fusion", "Genre boundaries", "장르의 경계"))),
    notes: `<p>SoundCloud locates a scene by circulation. Cloud rap directs attention to atmosphere, and emo rap can direct attention to melodic delivery, vulnerability and influences such as emo or pop punk. Trap metal is another vocabulary for a harder combination of trap production, harsh vocals and metal-like distortion. “Look At Me!” is a comparison in distorted trap textures. Its clipped bass and shouts alongside the soft sample in “Jocelyn Flores” show why a single genre label cannot describe all of XXXTentacion’s recordings.</p>
      <p>Use Carti’s 2016 Toronto performance photograph as an earlier career document. Compare the raspy attack and abrupt ad-libs on “Stop Breathing” from <i>Whole Lotta Red</i> (2020) with the especially bright synth loop and dense arrangement of “Miss the Rage” (2021). The recordings share an artist and provide different ways of hearing rage-associated changes in vocal and synth texture.</p>
      <p>Pop Smoke’s 2019 “Dior” connects his low, rough voice with 808Melo’s sliding bass. “My Everything” turns the recognizable Mary J. Blige sample into a rhythmic and melodic part of B-Lovee’s drill recording. “fisherrr” offers a later, softer melodic comparison. Each title is an example from a changing field and can overlap with other forms.</p>`,
  },
  "global-exchange": {
    title: "Drill and Breaking across Borders",
    body: exhibit("11 · PRODUCTION AND PERFORMANCE", "11 · 제작과 공연", "Drill and breaking across borders", "국경을 넘은 드릴과 브레이킹",
      `<div class="ex-columns late-exhibit late-exchange">
        <div class="ex-stack">
          ${annotation("Drill production", "드릴의 제작 교류", "Chicago → London → Brooklyn. London producer AXL Beats also worked with Toronto’s Drake.", "시카고 → 런던 → 브루클린. 런던의 AXL Beats는 토론토의 드레이크와도 작업하였다.")}
          ${annotation("Breaking at Paris 2024", "파리 2024의 브레이킹", "Breaking made its senior Olympic debut. Japan’s Ami and Canada’s Phil Wizard won gold.", "브레이킹은 성인 올림픽에 처음 채택되었다. 일본의 Ami와 캐나다의 Phil Wizard가 금메달을 획득하였다.")}
        </div>
        <div class="photo-diptych late-exchange-photos">
          ${art("breaking-london-1987.webp", "Breaking at Covent Garden, London · 1987", "런던 코번트가든의 브레이킹 · 1987년")}
          ${art("paris-concorde-olympic-venue-2024.webp", "Place de la Concorde venue · July 16, 2024, before competition", "콩코르드 광장 경기장 · 경기 전인 2024년 7월 16일")}
        </div>
      </div>`,
      archive([
        object("breaking-london-1987.webp", "Covent Garden · London, 1987", "코번트가든 · 런던, 1987년", "Street performance is a separate part of hip-hop’s transatlantic history. This photograph predates the drill production route discussed here.", "거리 공연은 대서양을 건넌 힙합사의 또 다른 부분이다. 이 사진은 여기서 다루는 드릴 제작 교류보다 앞선 기록이다."),
        document("2019", "AXL Beats on London, Brooklyn and Toronto", "AXL describes his musical starting points and collaborations with North American rappers.", "AXL이 제작 활동의 출발점과 북미 래퍼들과의 협업을 설명한다.", "https://www.complex.com/music/a/eric-skelton/drake-war-drill-producer-axl-beats-interview"),
        record("Pop Smoke", "Dior", "2019", "U.K. producer 808Melo’s sliding bass and drum accents frame the Brooklyn rapper’s deep voice.", "영국 프로듀서 808Melo의 미끄러지는 베이스와 드럼 강세 위에 브루클린 래퍼의 낮은 목소리가 놓인다.", "https://www.youtube.com/watch?v=wCi4G_MVJQc"),
        record("Drake", "War", "2019", "Toronto vocals and a beat by London’s AXL Beats extend the cross-border story.", "토론토 래퍼의 보컬과 런던 AXL Beats의 비트가 또 다른 국경 간 협업을 보여 준다.", "https://www.youtube.com/watch?v=lIlMtVGI5Pg"),
        object("paris-concorde-olympic-venue-2024.webp", "Concorde Olympic venue · July 16, 2024", "콩코르드 올림픽 경기장 · 2024년 7월 16일", "The photograph documents the site before the August competition.", "8월 경기에 앞서 촬영한 경기장 사진이다."),
        document("August 2024", "Olympic breaking results", "The World DanceSport Federation’s account lists Ami and Phil Wizard among the medalists.", "세계댄스스포츠연맹의 경기 기록에서 Ami와 Phil Wizard의 메달을 확인할 수 있다.", "https://www.worlddancesport.org/News/breaking-debut-paris-2024-olympics-3468"),
        document("2023", "LA28 and breaking", "The federation addresses the separate program decision for Los Angeles.", "연맹은 로스앤젤레스 올림픽 종목 채택에 관한 별도 결정을 설명한다.", "https://www.worlddancesport.org/News/Wdsf-statement-on-LA28-decision-not-to-include-Breaking-3367"),
      ], jump("global", "Cross-border recordings", "국경 간 협업 음원"))),
    notes: `<p>Chicago is a starting point in drill’s history. UK producers developed local approaches to its drum and bass programming and worked with Brooklyn rappers. Pop Smoke’s “Dior” (2019) gives the audience a Brooklyn vocal and a beat by the UK’s 808Melo. In an interview about his own production, London’s AXL Beats describes working with North American rappers. His beat for Drake’s “War” (2019) gives a Toronto example. The arrows denote one set of documented exchanges within a larger history.</p>
      <p>Breaking gives a different kind of travel. Per Egevad’s photo captures dancing and spectators in London’s Covent Garden in 1987. The photo from the Place de la Concorde shows the Olympic venue shortly before competition. At Paris 2024, the first senior Olympic breaking competition took place on August 9 and 10. Ami of Japan and Phil Wizard of Canada won the women’s and men’s golds, respectively.</p>
      <p>Production credits and artist testimony support the drill examples. Photographs and official results support the separate account of street dance and Olympic recognition. The 2018 Youth Olympic event is a distinct earlier competition. The LA28 program decision is separate from the results of the Paris competition.</p>`,
  },
  "lyrics-law": {
    title: "Lyrics and the Law",
    body: exhibit("12 · CREATIVE EXPRESSION IN COURT", "12 · 재판과 창작 표현", "When lyrics become evidence", "가사가 증거로 제출될 때",
      `<div class="ex-columns late-exhibit late-law">
        <div class="late-statute">
          <p class="ex-caption">${b("California · Effective January 1, 2023", "캘리포니아 · 2023년 1월 1일 시행")}</p>
          <p class="late-statute-number">§352.2</p>
          <p class="ex-caption">${b("AB 2799 requires case-specific scrutiny of creative work as evidence, including racial bias. It does not prohibit all use of lyrics.", "AB 2799는 창작물의 증거 사용에 인종적 편견 등을 고려한 개별 심사를 요구한다. 모든 가사 증거를 금지하는 법은 아니다.")}</p>
        </div>
        <div class="ex-stack">
          ${annotation("Reading for literal truth", "문자 그대로의 사실로 읽는 경우", "Consider timing, similarity to the charge, or factual details unavailable to the public.", "창작 시점, 공소사실과의 유사성, 비공개 사실의 포함 여부를 고려한다.")}
          ${annotation("Risk of prejudice", "편견이 개입할 위험", "Consider racial bias and improper inferences of criminal disposition. Judges rule outside the jury’s presence.", "인종 편향과 범죄 성향을 부당하게 추론할 위험을 고려한다. 법원은 배심원 없이 증거능력을 심사한다.")}
        </div>
      </div>`,
      archive([
        document("2022", "AB 2799 as enacted", "The chaptered law gives the required factors, the scope of covered works, and the hearing procedure.", "공포 법문에서 심사 요소, 창작물의 범위, 증거능력 심사 절차를 확인할 수 있다.", "https://legiscan.com/CA/text/AB2799/id/2609269"),
        document("January 2023", "Evidence Code §352.2", "The codified section addresses the probative value for literal truth and dangers of undue prejudice.", "성문 조항은 문자 그대로의 사실에 관한 증명력과 부당한 편견의 위험을 규정한다.", "https://law.justia.com/codes/california/code-evid/division-3/chapter-4/article-1/section-352-2/"),
        document("2022", "Judicial Council legislative summary", "The council describes how AB 2799 adds considerations to the existing §352 balancing inquiry.", "사법평의회는 AB 2799가 기존 §352 비교·검토에 어떤 고려 사항을 추가했는지 설명한다.", "https://courts.ca.gov/system/files/file/2022_summaryofcourt-relatedlegislation_123022.pdf#page=32"),
        document("September 30, 2022", "Governor’s signing announcement", "The announcement records the signing of AB 2799.", "주지사 발표에서 AB 2799 서명을 확인할 수 있다.", "https://www.gov.ca.gov/2022/09/30/free-books-for-children-support-for-student-athletes-and-creative-expression/"),
        document("2019", "People v. Coneal", "The California Court of Appeal found that admitting five videos was an abuse of discretion. This decision predates §352.2.", "캘리포니아 항소법원은 영상 5건의 증거 채택이 재량권 남용이라고 판단하였다. §352.2 시행 전 판결이다.", "https://law.justia.com/cases/california/court-of-appeal/2019/a152529.html"),
        object("nwa-fbi-letter-1989.webp", "FBI letter to Priority Records · August 1, 1989", "FBI가 Priority Records에 보낸 서한 · 1989년 8월 1일", "The letter shows official objections to a song in an earlier setting. Federal correspondence and California trial evidence are different institutions and procedures.", "이전 시기 한 곡에 대한 연방기관의 항의 서한이다. 캘리포니아 재판의 증거 심사와는 기관과 절차가 다르다."),
      ], jump("contradictions", "Return to the case comparison", "사례 비교로") + jump("resistance", "Earlier official responses", "이전 시기의 당국 반응"))),
    notes: `<p>California enacted AB 2799 in 2022 and added Evidence Code §352.2 effective January 1, 2023. It applies when a party offers a form of creative expression in a criminal proceeding. Under §352 the judge balances its probative value against the substantial danger of undue prejudice, with the additional considerations in §352.2. Music, film, poetry and other creative forms fall within its scope.</p>
      <p>The default value of creative expression as literal truth is minimal. The statute gives three alternative conditions for departing from that default. The work was created near the time of the charged conduct, it bears a sufficient similarity to that conduct, or it includes factual detail unavailable to the public. Meeting one condition leaves the broader admissibility judgment to the court. The statute also directs courts to consider the risk of racial bias and improper inference of general criminal disposition.</p>
      <p>If relevant and offered, the court considers credible testimony about genre conventions, research about the potential for racial bias, counterevidence and other relevant evidence. The judge hears the question outside the jury’s presence and states the ruling and reasons on the record. <i>People v. Coneal</i> supplies an earlier example of a §352 balancing decision. Read California’s law as a procedure for admitting or excluding evidence in context.</p>`,
  }
};
