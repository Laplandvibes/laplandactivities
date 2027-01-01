import type { SectionCopy } from './types'
import uusi from './kalastus/fi'

const fi: SectionCopy = {
  fishing: {
    uusi,
    chooser: { kicker: 'Valitse tapasi', ice: 'Pilkkiminen', iceSub: 'Ei maksa mitään, etkä tarvitse lupaa. Ota kaira ja lyhyt vapa.', rivers: 'Lohi- ja harjusjoet', riversSub: 'Tarvitset luvan. Tornionjoella sai kalastaa lohta kesällä 2026, Tenolla ei.', norway: 'Meri ja kuningasrapu', norwaySub: 'Merellä saat kalastaa itse. Kuningasrapuja pyydetään vain oppaan kanssa.' },
    metaTitle: 'Kalastus Lapissa ja Jäämerellä',
    metaDescription: 'Pilkkiminen on ilmaista, lohijokiin kuten Tornionjokeen tarvitset luvan ja kuningasrapua pyydetään Norjassa oppaan kanssa. Säännöt, maksut ja lupalinkit.',
    verifyBanner: 'Säännöt muuttuvat joka vuosi. Tarkista oman lupasi ehdot ennen kalastusta. Lähteet ovat tekstien vieressä.',
    readMore: "Lue lisää",
    hero: {
      eyebrow: "Suomen Lappi ja Jäämeren rannikko",
      title: 'Kalastus Lapissa ja Jäämerellä',
      sub: "Pilkkiä voi maksutta ja ilman lupaa. Lohijoille tarvitset luvan. Kuningasrapuja pyydetään Norjassa oppaan kanssa. Täältä näet joet, maksut ja säännöt.",
      ctaBook: 'Varaa opastettu pilkkiretki',
      ctaRules: 'Luvat ja säännöt →',
      trustLine: "Tiedot on luettu sivuilta eräluvat.fi ja fiskeridir.no sekä maa- ja metsätalousministeriöltä. Tarkista oman paikkasi säännöt ennen lähtöä.",
    },
    eyebrows: {
      eco: 'Kalakannat',
      freshwater: 'Joet ja järvet',
      legal: 'Luvat',
      liability: "Säännöt 2026",
      explore: 'Lue lisää',
    },
    imageAlts: {
      river: 'Leveä lohijoki Lapissa keskiyön auringossa',
      ice: 'Pilkkireikä ja kaira jäätyneellä järvellä Lapissa',
      kingCrab: 'Rapumertoja puulaiturilla lumisen vuonon rannalla Norjassa',
    },
    eco: {
      title: 'Kalat ensin',
      lead: 'Osassa joista lohta on liian vähän. Siksi kalastus on niissä kielletty tai tarkasti rajattu.',
      stories: [
        {
          title: 'Tenossa lohta on liian vähän',
          body: 'Teno oli aiemmin yksi maailman suurimmista lohijoista. Lohi väheni niin paljon, että Suomi ja Norja kielsivät lohen kalastuksen vuonna 2021. Kielto jatkui kesällä 2026. Kesän 2027 säännöistä ei ole vielä päätetty. Harjusta ja siikaa sai kesällä 2026 kalastaa luvalla.',
        },
        {
          title: 'Kyttyrälohi ei kuulu tänne',
          body: 'Kyttyrälohi on Tyynenmeren kala. Se tuotiin Venäjälle 1950-luvulla ja nousee nyt Tenoon ja Näätämöön parittomina vuosina. Suomessa se on vieraslaji. Jos saat kyttyrälohen, älä päästä sitä takaisin. Ilmoita saaliista.',
        },
        {
          title: 'Kuningasrapu levisi Norjaan',
          body: 'Kuningasrapu tuotiin Barentsinmereen Tyyneltämereltä, ja se levisi Norjan rannikolle. Idässä sen pyyntiä rajoitetaan kiintiöllä. Lännessä sitä saa pyytää vapaasti, jotta se ei leviä lisää.',
        },
        {
          title: 'Tornionjoessa lohta on taas',
          body: 'Tornionjoki virtaa vapaana ilman patoja. Siksi lohikanta on toipunut. Kesällä 2026 yksi kalastaja sai pitää enintään kaksi lohta koko kaudella.',
        },
      ],
    },
    firstThings: {
      title: 'Hoida ensin nämä kaksi asiaa',
      body1: 'Jos kalastat vieheellä, olet täyttänyt 18 vuotta ja syntynyt vuonna 1959 tai myöhemmin, maksat kalastonhoitomaksun. Vuosina 2026 ja 2027 se on 47 € vuodessa, 16 € viikossa tai 6 € päivässä. Muut eivät maksa sitä. Maksulla saat kalastaa vieheellä yhdellä vavalla. Koskiin, erityiskohteisiin ja usealle vavalle tarvitset lisäksi luvan.',
      body2: 'Onkia ja pilkkiä saa ilman maksua ja lupaa. Tämä ei koske lohijokien koskia eikä kiellettyjä paikkoja. Alamitat ovat erilaiset Lapin eteläosassa ja pohjoisosassa. Tarkista oma paikkasi kartalta.',
      feeLink: 'Maksa kalastonhoitomaksu, eräluvat.fi',
      mapLink: 'Katso rajoitukset kartalta, kalastusrajoitus.fi',
    },
    rivers: {
      title: 'Joet',
      lead: 'Tässä on kuusi paikkaa. Luvut ovat kesältä 2026, ja ne päätetään joka vuosi uudelleen. Tarkista ne ennen kalastusta kortin linkistä.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Vuoden 2027 säännöt tulossa',
          body: 'Täällä sai kesällä 2026 kalastaa lohta, kun Tenolla se oli kielletty. Joki on Suomen ja Ruotsin rajalla. Hyviä paikkoja on Pellossa, Kolarissa, Muoniossa ja Enontekiöllä. Kesällä 2026 lohta sai kalastaa 8.6.–25.8. Säännöt olivat tiukemmat 16.–25.8.',
          crNote: 'Päästä jokainen taimen takaisin. Kun olet saanut kaksi lohta, lopeta lohen kalastus.',
          officialLabel: 'Osta lupa, eräluvat.fi alue 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Vuoden 2027 säännöt tulossa',
          body: 'Kesän 2027 säännöistä ei ole vielä päätetty. Kesällä 2026 lohen kalastus oli kielletty, mutta harjusta, siikaa ja taimenta sai kalastaa perholla. Lupa maksoi 20 € päivässä. Osta se vain sivulta tenonkalaluvat.fi.',
          crNote: 'Lohta ja rautua ei saa pitää. Jos saat lohen vahingossa, päästä se heti.',
          officialLabel: 'Osta lupa, tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Harjus ja taimen',
          body: 'Joki virtaa noin 300 kilometriä Enontekiöltä Rovaniemelle. Täältä saat harjusta ja taimenta, mutta et lohta. Koskessa ei saa onkia eikä pilkkiä ilman lupaa. Tarvitset kalastonhoitomaksun ja Metsähallituksen luvan.',
          crNote: 'Taimen on rauhoitettu 1.9.–30.11. Harjus on rauhoitettu 1.4.–31.5. joen eteläosassa, 67. leveyspiirin eteläpuolella.',
          officialLabel: 'Osta lupa, eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Harjus ja taimen, maanantaisin kiinni',
          body: 'Joki laskee Inarijärveen, ja täällä huuhdotaan myös kultaa. Kesällä 2026 Toloskosken ja Appisjokisuun välillä sai kalastaa 17.6.–31.8. Maanantaisin kalastus oli kielletty.',
          crNote: 'Jos taimenella on rasvaevä ja se on alle 50 cm, päästä se takaisin. Taimen on rauhoitettu 1.9.–30.11.',
          officialLabel: 'Osta lupa, eräluvat.fi alue 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Lohi ja taimen',
          body: 'Lohijoki Lapin eteläosassa. Saat pitää yhden lohen päivässä ja yhteensä enintään kolme lohikalaa. Kesällä kalastus on kielletty maanantaista klo 19 tiistaihin klo 19. Syksyllä joki on kiinni 1.9.–30.11.',
          crNote: 'Ota vain se, minkä syöt. Päästä muut takaisin.',
          officialLabel: 'Lue säännöt, simojoki.com',
        },
        {
          name: 'Erämaan joet',
          badge: 'Harjus ja taimen',
          body: 'Lutto ja Suomujoki ovat Urho Kekkosen kansallispuiston alueella. Käkkälö ja Pöyris ovat Ounasjoen yläosassa. Perille on kuljettava kävellen. Kalastaa saa vain perholla ja Metsähallituksen luvalla. Tarkista lupa-alue ennen lähtöä.',
          crNote: 'Kaloja on vähän, ja ne kasvavat hitaasti. Päästä useimmat takaisin.',
          officialLabel: 'Osta lupa, eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'Järvet',
      body: 'Inarijärvi on Suomen kolmanneksi suurin järvi. Sieltä saat harjusta, ahventa ja siikaa. Nieriän on oltava vähintään 45 cm. Järvi on iso ja tuulinen, joten mene oppaan kanssa. Helpompia paikkoja ovat Ounasjärvi ja Levin järvet. Kaikilla näillä saa pilkkiä maksutta.',
    },
    tornioBox: {
      title: 'Tornionjoen lohi, ennen ensimmäistä heittoa',
      facts: [
        { value: "8.6.–25.8.", label: "Lohta sai kalastaa kesällä 2026, alku klo 19" },
        { value: "1", label: "lohi päivässä" },
        { value: "2", label: "lohta koko kesänä" },
        { value: "50 cm", label: "lohen alamitta" },
      ],
      items: [
        { label: "Kaksi lohta saatu", text: "Lohen kalastus loppuu tältä vuodelta." },
        { label: "Viikkorauha", text: "Sunnuntaista klo 19 maanantaihin klo 19." },
        { label: "16.–25.8.", text: "Käytä vain perhoa tai viehettä ja väkäsetöntä koukkua. Päästä yli 65 cm:n lohi heti." },
        { label: "Taimen", text: "Päästä jokainen taimen, elävä tai kuollut." },
        { label: "Harjus", text: "Vähintään 35 cm koko joella. Rauhoitettu 1.4.–31.5." },
        { label: "Veneestä", text: "Enintään neljä vapaa. Kalahakaa ei saa käyttää." },
        { label: "Saalisilmoitus", text: "Tee ilmoitus 14 päivän kuluessa. Ilmoita myös kalat, jotka päästit." },
        { label: "Luvat", text: "Tarvitset alueen 2502 luvan ja kalastonhoitomaksun." },
      ],
      verifyLine: 'Nämä säännöt tehtiin kesälle 2026, ja ne ovat voimassa 31.5.2027 asti. Kesän 2027 säännöt päätetään keväällä. Tarkista ne sivulta eräluvat.fi ennen matkaa.',
      ctaStay: 'Katso majoitukset Pellossa',
    },
    iceFishing: {
      title: 'Pilkkiminen on helpoin tapa aloittaa',
      body: 'Pilkkiminen on helppoa. Tarvitset yhden lyhyen vavan, etkä maksa mitään. Se sopii kaikenikäisille. Koskessa ja kielletyillä alueilla ei saa pilkkiä. Jos käytät monta vapaa tai verkkoa, tarvitset luvan. Inarijärveltä, Ounasjärveltä ja Levin järviltä saat ahventa, siikaa ja harjusta.',
      safetyTitle: 'Onko jää turvallinen',
      safetyBody: 'Jää on heikkoa jokien suulla, koskien lähellä ja tekojärvillä. Mittaa jään paksuus ennen kuin kävelet. Isolle järvelle mene oppaan kanssa. Älä mene jäälle yksin.',
      cta: 'Varaa opastettu pilkkiretki',
    },
    licenses: {
      title: 'Luvat ja maksut',
      fee: 'Vuosina 2026 ja 2027 kalastonhoitomaksu on 47 € vuodessa, 16 € viikossa tai 6 € päivässä. Sen maksaa 18 vuotta täyttänyt, joka kalastaa vieheellä. Vuonna 1958 tai aiemmin syntyneet eivät maksa. Pidä kuitti mukana.',
      freeRights: 'Onkiminen, pilkkiminen ja silakan litkaaminen ovat maksuttomia kaikille. Koskissa ja kielletyissä paikoissa niitä ei saa tehdä ilman lupaa.',
      waterPermits: 'Kalastonhoitomaksulla saat kalastaa vieheellä yhdellä vavalla. Koskiin, erityiskohteisiin ja usealle vavalle tarvitset oman luvan. Valtion vesien luvat ovat sivulla eräluvat.fi. Muualla luvan myy paikallinen osakaskunta. Tenolla ja Tornionjoella on oma lupa.',
      sizesTitle: 'Kuinka iso kalan pitää olla',
      sizes: [
        'Lohi 60 cm, Perämeren pohjoisosassa 50 cm. Joissa rauhoitettu 1.9.–30.11.',
        'Taimen, jolla on rasvaevä, 50 cm 67. leveyspiirin pohjoispuolella ja 60 cm sen eteläpuolella. Merellä kokonaan rauhoitettu.',
        'Harjus 30 cm 67. leveyspiirin pohjoispuolella ja 35 cm eteläpuolella. Etelässä rauhoitettu 1.4.–31.5.',
        'Kuha 42 cm. Hauella ja ahvenella ei ole alamittaa.',
        'Nieriä 45 cm Inarijärvellä. Siialla ei ole alamittaa.',
        'Elinvoimakeskus voi määrätä joelle tai järvelle tiukemman rajan. Silloin se on voimassa.',
      ],
      alwaysCheck: 'Katso kaikki rajoitukset ja elinvoimakeskusten päätökset kartalta sivulta kalastusrajoitus.fi.',
    },
    teno: {
      title: 'Teno tarkemmin',
      body: 'Teno on Suomen ja Norjan raja. Lohen kalastus on ollut kielletty vuodesta 2021, ja asiasta päätetään joka vuosi. Kesän 2027 päätöstä ei ole vielä tehty. Katso se ennen matkaa sivulta tenonkalatalousalue.fi.',
      whatYouCan: 'Kesällä 2026 harjusta, siikaa ja taimenta sai kalastaa perholla 10.6.–10.8. ja erikseen merkityillä alueilla 20.8. asti. Lupa maksoi aikuiselta 20 € ja alle 18-vuotiaalta 10 € päivässä. Lisäksi tarvittiin kalastonhoitomaksu.',
      warnThirdParty: 'Osta lupa vain sivulta tenonkalaluvat.fi. Muualta ostettu lupa ei kelpaa.',
    },
    norway: {
      title: 'Merikalastus ja kuningasrapu Norjan puolella',
      seaBody: 'Norjassa saat kalastaa merellä maksutta vavalla tai käsisiimalla. Verkkoja ja mertoja et saa käyttää. Saalista ei saa myydä. Turskan on oltava vähintään 44 cm avomerellä ja 55 cm lähellä rantaa. Pallaksen on oltava vähintään 84 cm, ja yli 2 metrin pallas on päästettävä. Pysy 100 metrin päässä kalankasvattamoista ja käytä pelastusliiviä.',
      exportTitle: 'Saako kalan viedä kotiin',
      exportBody: 'Saat syödä kalan Norjassa. Kotiin saat viedä sen vain, jos kalastit rekisteröidyn yrityksen kanssa. Raja on 10 kg kaksi kertaa vuodessa. Palkintokalaa ei saa viedä rajan lisäksi. Yritys antaa sinulle paperin rajaa varten. Kalastajan on oltava vähintään 12-vuotias.',
      crabTitle: 'Kuningasrapuja vain oppaan kanssa',
      crabBody: 'Matkailija ei saa pyytää kuningasrapua itse. Varaa retki yritykseltä, jolla on lupa. Niitä on Kirkkoniemessä ja Varangissa. Opas kertoo, minkä kokoisia rapuja saa ottaa.',
      cta: 'Katso kuningasrapuretket',
      ribLabel: 'Veneretki kesällä',
      carNote: 'Jos ajat Norjaan vuokra-autolla, pyydä siihen lupa vuokraamosta etukäteen. Siitä voi joutua maksamaan.',
    },
    gettingThere: {
      title: 'Perille pääsy ja auton vuokraus',
      body: 'Tarvitset auton, sillä joet ovat kaukana lentoasemista. Lennä Rovaniemelle, jos menet Tornionjoelle. Lennä Kittilään, jos menet Kolariin tai Muonioon. Ivalosta ajat Inariin, Utsjoelle ja Kirkkoniemeen. Kerro vuokraamolle, jos ajat Norjaan.',
      cta: 'Vuokraa auto Rovaniemeltä',
    },
    gear: {
      title: 'Mitä pakata',
      body: 'Kesällä tarvitset kahluuhousut ja hyttyskarkotetta, sillä vesi on kylmää koko kesän. Talvella tarvitset lämpimät vaatteet, kairan ja alustan, jolla istut. Pilkkimiseen riittää lyhyt vapa, muutama pilkki ja termospullo.',
    },
    season: {
      title: 'Kausi yhdellä silmäyksellä',
      rows: [
        { period: 'Tammi–huhti', what: 'Paras aika pilkkiä.' },
        { period: 'Huhti–touko', what: 'Harjus on rauhoitettu Lapin eteläosassa 1.4.–31.5.' },
        { period: 'Kesäkuu', what: 'Joet avautuvat. Vuonna 2026 lohen kalastus alkoi Tornionjoella 8.6. Tenolla lohen kalastus pysyi kiellettynä.' },
        { period: 'Heinäkuu–elokuun puoliväli', what: 'Paras aika lohelle Tornionjoella ja Simojoella.' },
        { period: '16.–25. elokuuta', what: 'Tornionjoella vain perho tai viehe ja väkäsetön koukku. Yli 65 cm:n lohi päästetään.' },
        { period: '1.9.–30.11.', what: 'Taimen ja lohi ovat rauhoitettuja joissa.' },
        { period: 'Lähteet', what: 'Päivät ovat kesältä 2026 sivuilta eräluvat.fi, valtioneuvosto.fi ja simojoki.com.' },
      ],
    },
    faq: {
      title: 'Usein kysyttyä kalastuksesta Lapissa',
      items: [
        {
          q: 'Tarvitsenko luvan pilkkimiseen?',
          a: 'Et tarvitse, jos pilkit yhdellä vavalla tavallisella järvellä. Koskessa ja kielletyillä alueilla et saa pilkkiä. Verkkoon ja moneen vapaan tarvitset luvan.',
        },
        {
          q: 'Voinko kalastaa lohta Tenolla vuonna 2027?',
          a: 'Sitä ei ole vielä päätetty. Kesällä 2026 lohen kalastus oli kielletty, ja silloin Suomi ja Norja tekivät päätöksen keväällä. Katso vuoden 2027 säännöt sivulta tenonkalatalousalue.fi ennen matkaa.',
        },
        {
          q: 'Kuinka monta lohta saan pitää Tornionjoella?',
          a: 'Kesällä 2026 sait pitää yhden lohen päivässä ja kaksi koko kesänä. Lohen piti olla vähintään 50 cm. Tarkista vuoden 2027 säännöt sivulta eräluvat.fi.',
        },
        {
          q: 'Voinko tuoda saaliini kotiin Norjasta?',
          a: 'Voit, jos kalastit rekisteröidyn yrityksen kanssa. Raja on 10 kg kaksi kertaa vuodessa. Omin päin pyydettyä merikalaa ei saa viedä rajan yli.',
        },
        {
          q: 'Voinko pyytää kuningasrapua itse?',
          a: 'Et voi. Varaa retki yritykseltä, jolla on lupa. Niitä on Kirkkoniemessä ja Varangissa.',
        },
        {
          q: 'Kuka maksaa kalastonhoitomaksun?',
          a: '18 vuotta täyttänyt, joka kalastaa vieheellä. Vuosina 2026 ja 2027 maksu on 47 € vuodessa, 16 € viikossa tai 6 € päivässä. Vuonna 1958 tai aiemmin syntyneet eivät maksa.',
        },
        {
          q: 'Missä voin kalastaa lohta Lapissa?',
          a: 'Tornionjoella ja Simojoella. Kesällä 2026 Tornionjoella sai kalastaa lohta 8.6.–25.8. Säännöt olivat tiukemmat 16.–25.8. Tenolla lohen kalastus oli silloin kielletty. Tarkista uudet säännöt ennen matkaa.',
        },
        {
          q: 'Miksi alamitta on eri paikoissa eri?',
          a: 'Pohjoisessa kalat kasvavat hitaammin. Harjuksen on oltava 67. leveyspiirin pohjoispuolella 30 cm ja eteläpuolella 35 cm. Taimenen, jolla on rasvaevä, on oltava pohjoisessa 50 cm.',
        },
      ],
    },
    crossLinks: [
      {
        title: 'Kaikki kalastusretket',
        blurb: 'Retkiä pilkille, lohelle ja kuningasravuille.',
      },
      {
        title: 'Lapin joet ja järvet',
        blurb: 'Lue luonnosta LaplandNaturessa.',
      },
      {
        title: 'Pohjois-Norja',
        blurb: 'Miten Kirkkoniemeen pääsee.',
      },
    ],
  },
  nav: {
    home: 'Etusivu',
    destinations: 'Matkakohteet',
    categories: 'Kategoriat',
    about: 'Tietoja', fishing: 'Kalastus',
    bookCta: 'Selaa retkiä',
    bookCtaShort: 'Selaa retkiä',
    allDestinations: 'Kaikki matkakohteet →',
    allCategories: 'Kaikki kategoriat →',
  },
  hero: {
    h1: "Lapin aktiviteetit ja safarit.",
    sledLine: "Aja rekeä itse.",
    eyebrowWinter: "Talvi Suomen Lapissa",
    leadWinter: "Huskyjä, moottorikelkkoja, revontulia ja saunoja. Retken järjestää paikallinen yritys.",
    eyebrow: 'Kesä Suomen Lapissa',
    lead: "Vaella, melo ja käy savusaunassa, kun aurinko ei laske. Retken järjestää paikallinen yritys.",
    primaryCta: 'Selaa retkiä',
    secondaryCta: 'Valitse paikkakunta',
    stayNearby: 'Majoitus lähistöllä',
    stayNearbyDesc: 'Hotellit ja mökit',
    rentCar: 'Vuokraa auto',
    rentCarDesc: 'Rovaniemen lentokentältä',
    auroraTours: 'Revontuliretket',
    auroraToursDesc: 'Bussilla, kelkalla tai kävellen',
    allCategories: 'Kaikki kategoriat',
    allCategoriesDesc: 'Yhdeksän aihetta',
    huskyReindeer: "Husky- ja porosafarit",
    huskyReindeerDesc: "Ajele reellä tai käy tilalla",
    snowmobileTours: "Moottori­kelkka­safarit",
    snowmobileToursDesc: "Opas ajaa edellä",
    summerAdventures: "Kesäretket",
    summerAdventuresDesc: "Vaellusta, melontaa ja kalastusta",
    scrollAria: 'Vieritä kategorioihin',


  },
  summerBand: {
    eyebrow: "Kesän retket",
    h2: 'Mitä Lapissa voi tehdä kesällä',
    lead: 'Kesäkuussa ja heinäkuussa on valoisaa koko yön. Voit vaeltaa, meloa ja kalastaa. Syyskuussa on ruska. Varaa heinäkuun retket ajoissa.',
    bookCta: 'Selaa retkiä',
    browseCta: 'Lue kesäopas',
    imageKicker: 'Kesä',
    imageH3: 'Katso kesän retket',
    highlights: [
      { title: 'Tunturivaellus', body: 'Pallas-Yllästunturi, Karhunkierros ja Hetan ja Pallaksen reitti.' },
      { title: 'Melonta', body: 'Inarijärvellä voit meloa myös yöllä.' },
      { title: 'Lohen kalastus', body: 'Tornionjoella kesä- ja heinäkuussa. Tarvitset luvan.' },
      { title: 'Retket yöllä', body: 'Valokuvaa, kävele tai pyöräile, kun aurinko ei laske.' },
    ],
    gygTitle: 'Suosittuja retkiä nyt',
    gygEyebrow: 'Voit varata heti',
  },
  destPicks: {
    kicker: "Valitsimme nämä",
    h2: (n, place) => `${['', '', '', 'Kolme', 'Neljä', 'Viisi', 'Kuusi'][n] || n} tarkistettua retkeä ${place}`,
    lede: (date) => `Jokainen näistä retkistä oli myynnissä ${date.replace('. ', '.\u00a0')}. Hinnan ja vapaat ajat näet kumppanin sivulta.`,
    cta: "Katso saatavuus",
    disclosure: "Saamme palkkion, jos varaat linkistä. Hinta on sinulle sama.",
  },
  hotelsStrip: {
    kicker: 'Missä yöpyä',
    h2: "Majoitus Lapissa",
    lead: "Katso lasi-igluja, mökkejä ja hotelleja. Vertaa hintoja omille päivillesi.",
    compareCta: 'Vertaile Lapin hotelleja',
    lodging: [
      { name: 'Lasi-iglut', blurb: 'Näet taivaan sängystä.' },
      { name: 'Mökit järven rannalla', blurb: 'Monessa on oma sauna ja laituri.' },
      { name: 'Rinteiden vieressä', blurb: 'Levi, Ylläs, Saariselkä, Pyhä ja Ruka.' },
      { name: 'Hotellit kaupungissa', blurb: 'Rovaniemellä, Kemissä ja Ivalossa.' },
      { name: 'Mökit, joissa on savusauna', blurb: 'Sauna on pimeä ja kuuma, ja löyly on pehmeä.' },
    ],
    comparePrices: 'Vertaile hintoja',
  },
  bookingCta: {
    eyebrow: "Eri yritysten palvelut",
    heading: "Majoitus ja vuokra-auto Lapissa",
    blurb: "Varaat mökin Lomarenkaalta ja auton DiscoverCarsilta. LaplandVibes ei järjestä matkoja. Teet sopimuksen suoraan yrityksen kanssa.",
    activities: 'Aktiviteetit',
    activitiesDesc: 'Huskyjä, kelkkoja, revontulia ja pilkkimistä. Saat vahvistuksen heti GetYourGuidesta.',
    browseTours: 'Selaa retkiä',
    stayNearby: 'Majoitus lähistöllä',
    stayNearbyDesc: "Lasi-igluja, mökkejä ja hotelleja.",
    compareHotels: "Vertaile majoituksia",
    rentCar: 'Vuokraa auto',
    rentCarDesc: 'Rovaniemen, Kittilän, Ivalon ja Kemin lentoasemilta. Talvirenkaat kuuluvat hintaan.',
    findBestPrice: 'Vertaa hintoja',
    disclaimer: 'Tällä sivulla on kumppanilinkkejä. Saamme palkkion, jos varaat niistä. Hinta on sinulle sama.',
  },
  newsletter: {
    eyebrow: '#LaplandVibes-uutiskirje',
    h2: 'Saat tiedon, milloin retket kannattaa varata',
    lead: 'Kerromme, milloin revontulia näkyy ja mitkä retket täyttyvät ensin. Lähetämme kirjeen, kun on kerrottavaa.',
    benefits: [
      { title: 'Revontulet', body: 'Mitkä kuukaudet ovat hyviä ja miten ennustetta luetaan.' },
      { title: 'Mikä on auki nyt', body: 'Milloin huskyt, kelkat ja saunat ovat auki.' },
      { title: 'Uudet retket', body: 'Mitä uutta on ja milloin sen voi varata.' },
    ],
    emailPlaceholder: 'Sähköpostiosoitteesi',
    subscribeBtn: 'Tilaa',
    subscribingBtn: 'Tilataan…',
    successTitle: 'Vahvista vielä tilaus.',
    successBody: 'Lähetimme sinulle viestin. Avaa se ja paina linkkiä.',
    alreadyTitle: 'Olet jo tilaaja',
    alreadyBody: 'Saat kirjeen, kun on kerrottavaa.',
    footnote: 'Voit perua tilauksen milloin vain.',
    errorFallback: 'Tilaus ei onnistunut. Yritä uudelleen.',
  },
  activityCard: {
    findBook: 'Katso ja varaa',
    browseTours: 'Selaa retkiä',
    planVisit: 'Lue lisää',
  },
  home: {
    metaTitle: "Lapin aktiviteetit ja safarit",
    metaDescription: "Moottorikelkkasafarit, huskyajelut, revontuliretket ja savusaunat Rovaniemellä, Levillä, Ylläksellä, Saariselällä ja kuudessa muussa kohteessa.",
    ogTitle: 'LaplandActivities · käsin valitut arktiset elämykset',
    categoriesKicker: 'Mitä tehdä',
    categoriesH2: 'Valitse seikkailusi',
    categoriesLead: "Valitse aihe, niin näet retket ja vinkit.",
    activitiesLabel: 'aktiviteettia',
    viewAllCategories: 'Katso kaikki kategoriat',
    gygTitle: 'Hyvin arvioituja retkiä',
    gygEyebrow: 'Varattavissa nyt',
    featuredKicker: 'Suosittelemme',
    featuredH2: 'Toimituksen poiminta',
    seeAllTours: 'Katso kaikki retket',
    seasonsKicker: 'Vuodenajat',
    seasonsH2: 'Neljä vuodenaikaa, neljä seikkailua',
    seasonsLead: 'Eri kuukausina voit tehdä eri asioita.',
    seasons: [
      { name: 'Talvi', months: 'marras–maaliskuu', blurb: 'Paljon lunta ja pimeät illat. Ajele kelkalla ja huskyilla ja katso revontulia.', temp: '−15…−5 °C' },
      { name: 'Kevät', months: 'huhti–toukokuu', blurb: 'Vielä lunta, mutta valoisat päivät. Laskettele, hiihdä ja katso poronvasoja toukokuussa.', temp: '−5…+5 °C' },
      { name: 'Kesä', months: 'kesä–elokuu', blurb: 'Aurinko ei laske. Vaella, melo, kalasta ja pyöräile.', temp: '+10…+25 °C' },
      { name: 'Syksy', months: 'syys–lokakuu', blurb: 'Ruska syyskuussa. Kerää marjoja ja sieniä ja katso ensimmäisiä revontulia.', temp: '+5…−5 °C' },
    ],
    destinationsKicker: 'Minne mennä',
    // Otsikko renderöityy "{lukumäärä} {tämä}" → partitiivi, ei "10 Matkakohteet"
    // (sama vikaperhe kuin "8 tekemistä kohteessa X", Vesa 2026-08-03).
    // 20.9.2026: "kohde" → "matkakohde" navigoinnissa ja otsikoissa (Vesa: "toi kohteet voi
    // vähän sekoittaa" — sana tarkoittaa suomessa myös maalia ja esinettä). Lauseen sisällä
    // "kohteessa/kohteita" jää ennalleen: siellä se on luonteva eikä monitulkintainen.
    destinationsH2: 'matkakohdetta',
    viewAll: 'Katso kaikki',
    activitiesShort: 'aktiviteettia',
  },
  relatedSites: {
    kicker: 'Muut sivustomme',
    h2: 'Mitä muuta matkalle?',
    lead: 'Näiltä sivustoilta löydät majoituksen ja lisää tietoa.',
    links: [
      { pre: 'Jos haluat ajaa huskyilla, lue', anchor: "opas huskysafareihin", post: '. Siinä vertaillaan tiloja ja hintoja.' },
      { pre: 'Jos haluat ajaa kelkalla, katso', anchor: 'moottorikelkkareitit ja hinnat', post: 'Lapissa.' },
      { pre: 'Jos haluat lasketella, katso', anchor: 'missä Lapissa kannattaa lasketella', post: '.' },
      { pre: 'Jos haluat luontoon, lue', anchor: 'revontulet ja kansallispuistot', post: '.' },
      { pre: 'Ennen retkiä katso', anchor: 'missä yöpyä Lapissa', post: '. Vaihtoehtoja ovat iglut, mökit ja hotellit.' },
    ],
  },
  faq: {
    kicker: 'Hyvä tietää',
    h2: 'Kysymyksiä ja vastauksia Lapin aktiviteeteista',
    lead: 'Tässä ovat matkailijoiden tavallisimmat kysymykset.',
    items: [
      {
        q: 'Mitä aktiviteetteja Lapissa voi tehdä?',
        a: 'Talvella voit ajaa huskyilla, poroilla ja moottorikelkalla, lasketella, pilkkiä ja katsoa revontulia. Kesällä voit vaeltaa, meloa, kalastaa ja huuhtoa kultaa. Saunaan ja museoihin pääset ympäri vuoden.',
      },
      {
        q: 'Milloin Lappiin kannattaa tulla?',
        a: 'Tule marraskuusta maaliskuuhun, jos haluat lunta ja revontulia. Tule kesäkuusta elokuuhun, jos haluat vaeltaa ja meloa. Huhtikuussa on lunta ja paljon valoa. Syyskuussa on ruska ja revontulia.',
      },
      {
        q: 'Paljonko Lapin aktiviteetit maksavat?',
        a: 'Se riippuu retkestä ja sen pituudesta. Lyhyt poroajelu tai bussiretki on halvin. Pitkä husky- tai kelkkaretki maksaa enemmän, mutta hintaan kuuluvat usein haalarit, saappaat ja opas. Näet hinnan ennen kuin maksat.',
      },
      {
        q: 'Sopivatko Lapin aktiviteetit pienille lapsille?',
        a: 'Monet sopivat. Pienille sopivat lyhyt poroajelu, huskytila, pulkkamäki ja Joulupukki. Kelkkaretkellä lapset istuvat reessä, ja kuljettajalla on ikäraja. Revontuliretki voi olla pitkä ja kylmä. Tarkista ikäraja ennen varausta.',
      },
      {
        q: 'Pitääkö Lapin aktiviteetit varata etukäteen?',
        a: 'Kannattaa. Jouluna, uutena vuotena ja helmi- ja maaliskuussa husky- ja kelkkaretket täyttyvät. Muina aikoina löydät usein paikan muutamaa päivää ennen.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Lapin aktiviteetit lajeittain',
    metaDescription: 'Selaa arktisia aktiviteetteja kategorioittain. Seikkailu, eläinkokemukset, revontulet, talviurheilu, hyvinvointi, kulttuuri, kesäaktiviteetit ja ruoka.',
    kicker: 'Mitä tehdä',
    h1: 'Lapin aktiviteetit lajeittain',
    lead: "Valitse aihe, niin näet retket ja vinkit.",
    activitiesLabel: 'aktiviteettia',
    exploreAdventures: 'Katso retket',
    explore: 'Katso',
    gygTitle: 'Selaa Lapin retkiä',
    gygEyebrow: 'Kaikissa kategorioissa',
  },
  categoryPage: {
    notFoundH1: 'Kategoriaa ei löydy',
    backCategories: '← Takaisin kategorioihin',
    allCategoriesNav: 'Kaikki kategoriat',
    activitiesCount: (n) => `${n} aktiviteettia`,
    comingSoon: 'Tässä aiheessa ei ole vielä retkiä.',
    gygTitlePrefix: 'Suosittuja retkiä,',
    gygEyebrow: 'Varaa GetYourGuidesta',
    browseOthers: 'Selaa muita kategorioita',
    allCategoriesLink: 'Kaikki kategoriat →',
  },
  destinationsIndex: {
    metaTitle: 'Lapin ja Kuusamon matkakohteet',
    metaDescription: 'Retket ja aktiviteetit kohteittain. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio ja Tornio. Valitse, mihin matkustat.',
    kicker: 'Minne mennä',
    h1: 'Matkakohteet',
    lead: 'Valitse paikka, niin näet, mitä siellä voi tehdä ja miten sinne pääsee.',
    activitiesLabel: 'aktiviteettia',
    explore: 'Katso',
    gygTitle: 'Varattavat retket eri puolilla Lappia',
    gygEyebrow: 'Kaikissa kohteissa',
  },
  destinationPage: {
    notFoundH1: 'Matkakohdetta ei löydy',
    backDestinations: '← Takaisin matkakohteisiin',
    allDestinationsNav: 'Kaikki matkakohteet',
    bookActivitiesIn: 'Selaa retkiä',
    stayIn: 'Yövy',
    activitiesShort: 'aktiviteettia',
    mustDoKicker: 'Suosittelemme',
    mustDoH2: "Toimituksen poiminta täältä",
    localKicker: 'Hyvä tietää',
    localH2: 'Sisäpiirivinkit',
    operatorsLabel: 'Yritykset, jotka järjestävät retkiä',
    gygTitlePrefix: 'Varattavat',
    gygTitleSuffix: 'retket',
    gygEyebrow: 'Varattavissa nyt',
    allActivitiesKicker: 'Kaikki aktiviteetit',
    thingsToDoIn: 'Tekemistä',
    // Paikallissijat, jotta otsikot ovat suomea: "Tekemistä Rukalla ja
    // Kuusamossa", ei "Tekemistä kohteessa Ruka ja Kuusamo" (Vesa 2026-08-03).
    destLocative: {
      rovaniemi: 'Rovaniemellä',
      levi: 'Levillä',
      yllas: 'Ylläksellä',
      saariselka: 'Saariselällä',
      inari: 'Inarissa',
      ruka: 'Rukalla ja Kuusamossa',
      posio: 'Posiolla',
      tornio: 'Torniossa',
      'pyha-luosto': 'Pyhä-Luostolla',
      kemijarvi: 'Kemijärvellä',
    },
    moreSoon: 'Lisää retkiä tulossa,',
    sleepInPrefix: 'Yövy',
    sleepInBlurb: 'Lasi-igluja, mökkejä ja hotelleja. Vertaa hintoja Sembossa.',
    compareHotels: "Vertaile majoituksia",
    driveYourself: 'Vuokraa auto',
    driveYourselfBlurb: 'Matkat ovat pitkiä, ja autolla pääset helpoimmin. Vertaa vuokraamoja lähimmällä lentoasemalla.',
    findBestPrice: 'Vertaa hintoja',
    keepExploringKicker: 'Lue lisää',
    otherDestinationsH2: 'Muita matkakohteita',
    allDestinations: 'Kaikki matkakohteet',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Mene Joulupukin pajakylään aamulla. Silloin jonot ovat lyhyempiä.', icon: '🎅' },
        { tip: 'Napapiirin voit ylittää maksutta. Todistus maksaa muutaman euron matkailuneuvonnassa.', icon: '📜' },
      ],
      levi: [
        { tip: 'Hullussa Porossa on konsertteja ja paljon väkeä viikonloppuisin.', icon: '🍺' },
        { tip: 'Moni rinne on valaistu, joten voit lasketella myös illalla.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'Kylät ovat pieniä, joten taivas on pimeä. Revontulet näkyvät hyvin.', icon: '✨' },
        { tip: 'Valitse Äkäslompolo, jos haluat rauhaa. Ylläsjärvellä on enemmän iltaelämää.', icon: '🏔️' },
        { tip: 'Latuja on noin 300 km. Maaliskuussa on hyvä hiihtää, sillä päivä on pitkä.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'Kiilopään savusauna on auki tiettyinä aikoina. Tarkista ne ennen lähtöä.', icon: '🧖' },
        { tip: 'Tankavaarassa voit huuhtoa kultaa. Saat pitää kaiken, minkä löydät.', icon: '🥇' },
        { tip: 'Kansallispuiston autiotuvat ovat maksuttomia. Niitä ei voi varata.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Varaa saamelaismuseo Siidaan puoli päivää.', icon: '🏛️' },
        { tip: 'Inarijärven veneretkiä on vain kesäkuusta syyskuuhun.', icon: '⛵' },
        { tip: 'Hillat kypsyvät heinäkuun lopussa. Niitä on Pielpajärven polun varrella.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Varaa karhukoju kuukausia ennen.', icon: '🐻' },
        { tip: 'Pieni Karhunkierros on 12 km pitkä. Kävelet sen yhdessä päivässä.', icon: '🥾' },
        { tip: 'Rukalla voi lasketella jo lokakuussa.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'Riisitunturin puut ovat paksun lumen peitossa tammikuusta maaliskuuhun.', icon: '🌲' },
        { tip: 'Korouoman jääputouksille kävelet noin 3 km.', icon: '🧊' },
        { tip: 'Pentikin tehtaanmyymälästä saat astioita halvemmalla.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'Jäänmurtaja Sampo risteilee vain joulukuusta huhtikuuhun. Varaa ajoissa.', icon: '🚢' },
        { tip: 'LumiLinnan alueella on talvella lumipuisto. Lumihalli on auki koko vuoden.', icon: '❄️' },
        { tip: 'Green Zone Golfissa pelaat Suomessa ja Ruotsissa saman kierroksen aikana.', icon: '⛳' },
        { tip: 'Ruotsissa kello on tunnin vähemmän kuin Suomessa. Tarkista kauppojen aukioloajat.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'Talvella lumijuna vie ametistikaivokselle. Kesällä sinne kävellään.', icon: '💎' },
        { tip: 'Isokurun portaat ovat auki vain kesällä. Talvella reitti kiertää Uhriharjun kautta.', icon: '🥾' },
        { tip: 'Pyhällä on isommat rinteet ja enemmän ravintoloita. Luosto on rauhallisempi.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'Yksi yöjuna päivässä ajaa Kemijärvelle asti.', icon: '🚂' },
        { tip: 'Kaduilla on isoja puuveistoksia ympäri vuoden.', icon: '🪵' },
        { tip: 'Pyhän rinteille on 50 km.', icon: '⛷️' },
      ],
    },
  },
  // Vesa 18.12.2026: "vanhentunutta tietoa täälläkin osiossa ja puhutaan meistä mutta ainoastaan minun kuvani". Kuva on Vesasta, joten
  // teksti on minä-muodossa (SAANNOT.md kohta 61). Lähde: Sisältöstrategin tarkistettu luonnos, Shared/korjaukset-20261218/tietoa-sivu.
  about: {
    metaTitle: "Kuka olen ja miten valitsen Lapin retket",
    metaDescription: "Olen Vesa Pesola ja teen LaplandActivitiesia. Kerron, miten Lapin retket päätyvät sivustolle, miten ne varataan ja mistä saan palkkion.",
    eyebrow: "Tietoa sivustosta",
    h1: "Kuka tekee LaplandActivitiesin",
    lead: "Tältä sivustolta näet, mitä Lapissa voi tehdä ja keneltä retken voi varata.",
    whoH2: "Kuka olen",
    whoBody: "Olen Vesa Pesola. Lappi ansaitsee, että se myydään maailmalle yhtä hyvin kuin siellä kannattaa käydä, ja siksi teen tätä sivustoa. Matkustan pohjoiseen katsomaan paikkoja omin silmin, viimeksi heinäkuussa ja lokakuussa. Sivuston julkaisee perustamani yritys LaPeso Oy.",
    howH2: "Miten retki päätyy sivustolle",
    howItems: [
      "Retkellä on nimetty järjestäjä, ja sen voi varata. Lisäksi näytän ilmaisia julkisia kohteita, kuten kansallispuistoja.",
      "Tarkistan jokaisen retken kauden, keston ja sisällön järjestäjän tai GetYourGuiden sivulta, ennen kuin lisään sen tänne.",
    ],
    earnH2: "Mistä saan rahaa",
    earnBody: "Kun varaat linkkini kautta GetYourGuidesta, Sembosta, Lomarenkaalta, Trip.comista tai DiscoverCarsista, saan palkkion. Hinta on sinulle sama kuin kumppanin omalla sivulla. Yritys voi myös ostaa mainospaikan, ja mainokset on merkitty. Palkkio ei määrää retkien järjestystä.",
    earnLocal: "Kun varaat paikallisen yrityksen retken sivustoni kautta, yritys maksaa minulle palkkion.",
    notH2: "Mitä en tee",
    notItems: [
      "En järjestä enkä myy retkiä. Varaus- ja peruutusehdot tulevat järjestäjältä tai varauspalvelulta.",
      "En päätä muutoksista enkä hyvityksistä. Ota yhteys siihen, jolta varasit.",
      "En myy sähköpostiosoitettasi. Uutiskirjeen voit lopettaa yhdellä klikkauksella.",
    ],
    factsH2: "Yritystiedot",
    facts: [
      { label: "Julkaisija", value: "LaPeso Oy" },
      { label: "Y-tunnus", value: "3309136-7" },
      { label: "Kotimaa", value: "Suomi" },
      { label: "Sähköposti", value: "info@laplandvibes.com" },
    ],
    contactH2: "Ota yhteyttä",
    contactBody: "Olitpa matkailija, retken järjestäjä tai kumppani, kirjoita osoitteeseen info@laplandvibes.com. Vastaan suomeksi tai englanniksi.",
    termsLead: "Täysi kumppanilinkkiseloste ja toimitukselliset periaatteet löytyvät",
    termsLink: "käyttöehdoista",
    termsAfter: ".",
    backHome: "Takaisin etusivulle",
    methodLink: "Näin vertailen retkiä",
  },
  trust: {
    "toggle": "Tiedot ja kenelle retki ei sovi",
    "operator": "Järjestäjä",
    "price": "Hinta",
    "duration": "Kesto",
    "age": "Ikäraja",
    "group": "Ryhmäkoko",
    "notFor": "Ei sovi",
    "notStated": "ei kerrottu",
    "priceAged": "katso hinta järjestäjän sivulta",
    "priceRead": "Hinta luettu {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} aikuiselta (13–99 v) lähdöille {from}–{to}", "range": "{price} aikuiselta (13–99 v) lähdöille {from}–{to}, päivästä riippuen" },
      "ruk-husky": { "one": "{price} henkilöltä lähdöille {from}–{to}", "range": "{price} henkilöltä lähdöille {from}–{to}, päivästä riippuen" },
      "yll-snowmobile": { "one": "{base}, kun kelkassa on kaksi. Yksin ajaminen maksaa {extra} enemmän" },
      "yll-aurora-hunt": { "one": "{base} perushinta" }
    },
    "source": "Luettu {date} järjestäjän omalta sivulta {host}.",
    "bookingNote": "Napista avautuu GetYourGuide. Siellä hinta voi olla eri kuin järjestäjän sivulla.",
    "methodLink": "Miten vertailemme",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 tuntia, josta moottorikelkalla noin 2 tuntia",
        "age": "Vähintään 6 vuotta. Kuljettajan on oltava 18-vuotias, ja hänellä on oltava B-ajokortti. Alle 15-vuotiaat istuvat oppaan reessä. 15 vuotta täyttänyt saa istua kelkan kyydissä, jos hän on vähintään 140 cm pitkä. Alle 18-vuotiaan mukana pitää olla aikuinen.",
        "group": "Enintään 8 asiakasta. Yhdessä kelkassa on kaksi",
        "notFor": [
          "Alle 6-vuotiaat",
          "Raskaana olevat ja ne, joilla on kipuja selässä tai niskassa",
          "Kelkan ajaminen ilman henkilöauton ajokorttia (B) tai alle 18-vuotiaana",
          "Sinulle, jos haluat varmasti nähdä revontulia. Järjestäjä ei lupaa niitä",
          "Sinulle, jos et halua maksaa vahingoista. Kuljettaja maksaa enintään 950 € kelkasta. Lisäturva poistaa maksun"
        ]
      },
      "lev-husky-safari": {
        "duration": "Noin 3 tuntia. Kyyti lähtee Levin keskustasta, Hissitie 11, ja palaa sinne",
        "age": "Vähintään 4 vuotta. 13-vuotias maksaa aikuisen hinnan.",
        "group": null,
        "notFor": [
          "Alle 4-vuotiaat",
          "Sinulle, jos haluat oman reen samaan hintaan. Kaksi jakaa reen ja vaihtaa paikkaa. Yksin ajaminen maksaa enemmän",
          "Sinulle, jos haluat varata samalle päivälle. Varaa viimeistään edellisenä päivänä klo 18"
        ]
      },
      "ruk-husky": {
        "duration": "2 tuntia, josta reessä noin tunti",
        "age": "Aikuinen ohjaa valjakkoa. Lapset ja nuoret istuvat kyydissä. Lapsen lippu on 1–14-vuotiaille",
        "group": "4–10 henkeä",
        "notFor": [
          "Ne, jotka eivät jaksa ohjata koiria",
          "Lapset ja nuoret, jotka haluavat ohjata itse",
          "Sinulle, jos retken pitää varmasti toteutua. Jos lähtijöitä on alle 4, retki perutaan ja saat rahat takaisin",
          "Ne, joilla ei ole talvivaatteita. Vaatteet eivät kuulu hintaan"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 tuntia, josta ajoa noin 4–5 tuntia",
        "age": "Vähintään 13 vuotta. Kuljettajan on oltava 18-vuotias, ja hänellä on oltava B-ajokortti. Vähintään 140 cm pitkä maksaa aikuisen hinnan.",
        "group": "Vähintään 2 aikuista. Enimmäismäärää ei kerrota",
        "notFor": [
          "Alle 13-vuotiaat",
          "Raskaana olevat ja ne, joilla on heikko selkä tai heikot nivelet",
          "Kelkan ajaminen ilman henkilöauton ajokorttia (B) tai alle 18-vuotiaana",
          "Sinulle, jos et halua maksaa vahingoista. Maksat enintään 990 € kelkasta. 20 euron vakuutuksella maksat enintään 150 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 tuntia, bussilla noin 200 km",
        "age": null,
        "group": null,
        "notFor": [
          "Sinulle, jos haluat varmasti nähdä revontulia. Järjestäjä ei lupaa niitä",
          "Pienille lapsille, sillä ulkona ollaan pitkään ja retki päättyy myöhään. Vanhemmat päättävät"
        ]
      }
    },
    "page": {
      "metaTitle": "Miten vertailemme Lapin retkiä, lähteet ja lukupäivät",
      "metaDescription": "Tarkistetun retken luvut on luettu järjestäjän omalta sivulta, ja lukupäivä näkyy. Mitä ”ei kerrottu” tarkoittaa, miten järjestys syntyy ja mistä saamme rahaa.",
      "breadcrumb": "Miten vertailemme",
      "eyebrow": "Näin teemme sen",
      "h1": "Miten vertailemme retkiä",
      "lead": "Kerromme jokaisen luvun vieressä, mistä ja milloin luimme sen.",
      "sections": [
        {
          "q": "Mistä luvut tulevat?",
          "a": "Järjestäjän omalta sivulta, ja lukupäivä näkyy.",
          "body": [
            "Katsomme, kuka retken järjestää. Luemme yrityksen omalta sivulta hinnan, keston, ikärajan ja ryhmän koon.",
            "Osoite ja päivä ovat lukujen vieressä. Jos tietoa ei löydy yrityksen sivulta, jätämme sen pois."
          ]
        },
        {
          "q": "Mitä ”ei kerrottu” tarkoittaa?",
          "a": "Järjestäjä ei kerro asiaa omalla sivullaan.",
          "body": [
            "Kortissa lukee silloin ”ei kerrottu”. Emme arvaa.",
            "Kysy asiaa yritykseltä ennen varausta."
          ]
        },
        {
          "q": "Miksi hinta joskus puuttuu?",
          "a": "Näytämme hinnan vain seitsemän päivää.",
          "body": [
            "Hinnat muuttuvat usein. Viikon jälkeen poistamme luvun ja ohjaamme sinut yrityksen sivulle.",
            "Maksat sen hinnan, jonka näet GetYourGuidessa. Se voi olla eri kuin yrityksen omalla sivulla."
          ]
        },
        {
          "q": "Miten päätämme, kenelle retki ei sovi?",
          "a": "Luemme sen järjestäjän ehdoista.",
          "body": [
            "Ehdoissa kerrotaan ikärajat, ajokortti, terveys ja ryhmän koko. Jos järjestäjä vain neuvoo, kerromme sen neuvona.",
            "Emme lisää omia rajoja."
          ]
        },
        {
          "q": "Miten järjestys syntyy?",
          "a": "Ensin tulevat tämän kauden retket. Palkkio ei vaikuta järjestykseen.",
          "body": [
            "Toimitus päättää, missä järjestyksessä retket näkyvät.",
            "Maksettu kortti on merkitty kumppaniksi. Sen paikka on aina ensimmäisen retken jälkeen."
          ]
        },
        {
          "q": "Mistä saamme rahaa?",
          "a": "Saamme palkkion, kun varaat linkistämme.",
          "body": [
            "Palkkion maksaa GetYourGuide. Sinä maksat saman hinnan kuin muutkin.",
            "Palkkio ei muuta lukuja eikä sitä, mitä kirjoitamme."
          ]
        }
      ],
      "correctionH2": "Onko retkesi tiedoissa virhe?",
      "correctionA": "Kerro meille, niin tarkistamme sen omalta sivultasi.",
      "correctionPre": "Lähetä retken nimi, oikea tieto ja linkki sivullesi osoitteeseen ",
      "correctionPost": ". Tarkistamme sen ja korjaamme kortin.",
      "correctionForm": "Voit käyttää myös sivun alaosan lomaketta ”Huomasitko virheen?”.",
      "checkedH2": "Retket, joiden tiedot on tarkistettu",
      "checkedLead": "Näiden retkien luvut on luettu järjestäjän omalta sivulta.",
      "backHome": "Takaisin etusivulle"
    }
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo, eettistä karhunkatselua Lapin rajalla",
    metaDescription: "Bear Kuusamo vie kojuille katselemaan villejä ruskeakarhuja Kuusamon rajametsissä, aivan Lapin rajalla. Ilta- ja yöretket 1.5.–30.9.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Kaupallinen yhteistyö: Bear Kuusamo",
    anchorWatching: "karhunkatselua Suomessa",
    anchorTour: "karhuretkeä Suomessa",
    hero: {
      eyebrow: "Luonto, Lapin rajalla",
      title: "Bear Kuusamo, karhunkatselua Suomessa aivan Lapin rajalla",
    },
    intro: {
      para1: "Kuusamon itäpuolisissa rajametsissä, missä havumetsä jatkuu katkeamattomana kohti rajaa, ruskeakarhut astuvat esiin metsänreunasta pohjoisen pitkässä hämärässä. Bear Kuusamo on opastanut matkaajia tähän hiljaisuuteen yli kahdenkymmenen vuoden ajan. Yritys kertoo olevansa Ruka–Kuusamon alueen vanhin karhunkatselupaikka ja koko maan pohjoisin.",
      para2Pre: "Tämä on ",
      para2Post: ", ei eläintarha eikä esitys. Kojut sijaitsevat suojellulla metsäalueella, joka rajautuu Paanajärven kansallispuistoon aivan Venäjän rajan takana. Perustaja Pekka Veteläinen ja hänen oppaansa tekevät yhteistyötä Metsähallituksen ja tutkijoiden kanssa ja kätkevät ruoan vaihtuviin paikkoihin, jotta karhut etsivät ravintonsa luontaiseen tapaan. Karhut pysyvät villeinä eivätkä kesynny; sinä saat vain rauhallisen, hyvin sijoitetun paikan katsella niitä.",
    },
    hide: {
      title: "Yö kojussa",
      body: "Metsänreunassa on seitsemän hirsikojua, jotka on rakennettu pitämään ihmisen äänet ja hajut sisällään. Panoraamaikkunoista katselijoilla on selkeä näkymä aukealle, ja valokuvaajilla on omat kamera-aukkonsa, hernepussituet ja videopäät, joten kenenkään ei tarvitse kuvata lasin läpi. Pääkoju on esteetön, ja käymälät ovat omissa erillisissä tiloissaan. Ikkunoista voit nähdä ruskeakarhuja, keväisin ohi livahtavan ahman, merikotkia yläpuolella ja korppeja, joiden huudot kertovat oppaille karhun olevan lähellä.",
    },
    treeCaption: "Nuori ruskeakarhu kiipeää mäntyyn kojujen lähellä.",
    ways: {
      title: "Kaksi tapaa lähteä",
      eveningLabel: "Iltaretki (noin 4 tuntia, klo 18–22)",
      eveningBody: "Opastettu kävely kojulle ja pohjoisen illan valoisimmat tunnit.",
      overnightLabel: "Yöretki",
      overnightBody: "Ilta jatkuu aamuun, ja usein nähtävää on enemmän. Yötunteina liikkeellä on yleensä huomattavasti enemmän karhuja, suurista uroksista pentujensa kanssa liikkuviin emoihin, joita näkee jopa keskikesällä. Kesäöinä karhut menevät myös uimaan.",
      season: "Opastus ja vakuutus sisältyvät hintaan, ja kausi kestää 1.5.–30.9. Kevät tuo emot pentuineen, ja keskikesällä aurinko ei laske täällä lainkaan, joten karhuja voi katsella ja kuvata läpi valoisan yön. Jos karhuja ei näy, karhutakuulla pääset uudelleen toiseksi illaksi veloituksetta.",
      bookingPre: "Ajantasaiset hinnat, päivämäärät ja saatavuus löytyvät ",
      bookingLink: "Bear Kuusamon omalta varaussivulta",
      bookingPost: ".",
    },
    where: {
      title: "Missä se sijaitsee",
      pre: "Kuusamo sijaitsee Suomen koillisosassa, aivan Lapin rajan tuntumassa, Oulangan kansallispuistoa ympäröivien tuntureiden ja vanhojen metsien keskellä. Se on luonteva tukikohta, kun suunnittelet omaa ",
      post: ". Lennä Kuusamoon tai aja Rukalta, niin olet kojuilla tunnin sisällä.",
    },
    cta: "Varaa suoraan Bear Kuusamolta",
    imageAlts: {
      hero: "Villi ruskeakarhuemo kahden pennun kanssa metsänreunassa Kuusamon lähellä. Kuva: Piritta Paija / Bear Kuusamo",
      tree: "Nuori villi ruskeakarhu kiipeää mäntyyn Bear Kuusamon kojujen lähellä. Kuva: Piritta Paija / Bear Kuusamo",
    },
    logoAlt: "Bear Kuusamo",
    activityCardCta: "Lue lisää Bear Kuusamosta",
    photoCredit: "Kuvat: Piritta Paija / Bear Kuusamo",
    card: {
      eyebrow: "Kaupallinen yhteistyö",
      title: "Villien karhujen katselua Bear Kuusamon kanssa",
      blurb: "Ruka–Kuusamon alueen vanhimmat karhukojut, aivan Lapin rajalla. Ilta- ja yöretket 1.5.–30.9.",
      cta: "Lue opas",
    },
  },
  privacy: {
    metaTitle: 'Tietosuojakäytäntö',
    metaDescription: 'Miten LaPeso Oy (LaplandActivities) käsittelee henkilötietoja uutiskirjeen tilauksissa, analytiikassa ja kumppanievästeissä. GDPR- ja ePrivacy-yhteensopiva.',
  },
  terms: {
    metaTitle: 'Käyttöehdot',
    metaDescription: 'Sivuston laplandactivities.fi käyttöehdot. Sisältö ja käyttöoikeudet, kumppanilinkit, vastuut ja toimitukselliset periaatteet. LaPeso Oy, Suomi.',
  },
  cookie: {
    metaTitle: 'Evästekäytäntö',
    metaDescription: 'Mitä evästeitä laplandactivities.fi asettaa, mihin niitä käytetään ja miten muutat suostumustasi. LaPeso Oy:n GDPR- ja ePrivacy-mukainen evästeseloste.',
  },
  notFound: {
    metaTitle: '404',
    h2: 'Sivua ei löytynyt',
    body: 'Osoite on väärä tai sivu on poistettu. Etsi retkiä etusivulta.',
    backCta: 'Takaisin etusivulle',
  },
};

// ---------- GERMAN ----------

export default fi
