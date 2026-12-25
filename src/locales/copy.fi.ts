import type { SectionCopy } from './types'

const fi: SectionCopy = {
  fishing: {
    chooser: { kicker: 'Valitse tapasi', ice: 'Pilkkiminen', iceSub: 'Ilmaista, ei lupaa. Kaira, lyhyt vapa ja jäätynyt järvi.', rivers: 'Lohi- ja harjusjoet', riversSub: 'Lupa tarvitaan. Tornionjoki auki, Teno kiinni 2026.', norway: 'Meri ja kuningasrapu', norwaySub: 'Norjan puolella merikalastus on vapaata, mutta rapua saa pyytää vain oppaan kanssa.' },
    metaTitle: 'Kalastus Lapissa ja Jäämerellä',
    metaDescription: 'Pilkkiminen on ilmaista, lohijokiin kuten Tornionjokeen tarvitset luvan ja kuningasrapua pyydetään Norjassa oppaan kanssa. Säännöt, maksut ja lupalinkit.',
    verifyBanner: 'Joki- ja lohitiedot ovat kaudelta 2026. Tornionjoen ja Tenon säännöt vuodelle 2027 päätetään keväällä 2027, joten tarkista virallisen luvan ehdot ennen kalastusta. Jokaisen alla olevan luvun lähde on kerrottu ja linkitetty.',
    readMore: "Lue lisää",
    hero: {
      eyebrow: "Suomen Lappi ja Jäämeren rannikko",
      title: 'Kalastus Lapissa ja Jäämerellä',
      sub: "Pilkkiminen on ilmaista eikä vaadi lupaa, lohijoille lupa tarvitaan, ja kuningasrapu haetaan Norjan puolelta. Kokosimme yhteen kauden 2026 avoimet vedet, maksut ja säännöt, jotka pitävät kalakannat elossa.",
      ctaBook: 'Varaa opastettu pilkkiretki',
      ctaRules: 'Luvat ja säännöt →',
      trustLine: "Tiedot on tarkistettu eräluvat.fi:n, maa- ja metsätalousministeriön ja Norjan fiskeridir.no:n sivuilta. Säännöt muuttuvat joka vuosi, joten tarkista oman kalastusalueesi ehdot ennen lähtöä.",
    },
    eyebrows: {
      eco: 'Luonto edellä',
      freshwater: 'Sisävedet',
      legal: 'Mitä laki vaatii',
      liability: "Säännöt 2026",
      explore: 'Tutustu myös',
    },
    imageAlts: {
      river: 'Leveä subarktinen lohijoki Lapissa sorasärkkineen ja mataline koskineen kultaisen keskiyön auringon alla',
      ice: 'Jäätynyt Lapin järvi, johon on kairattu pilkkireikä, ja jäähän pystytetty kaira matalan talviauringon alla',
      kingCrab: 'Luminen vuonon ranta Pohjois-Norjassa, rapumertoja pinottuna harmaantuneelle puulaiturille',
    },
    eco: {
      title: 'Kalat ensin',
      lead: 'Lapin kalakannat ovat ahtaalla, ja se näkyy säännöissä. Neljä lyhyttä tarinaa selittää, miksi jotkin joet ovat auki ja toiset kiinni ja miksi pyydä ja päästä toistuu lähes joka kortissa alla.',
      stories: [
        {
          title: 'Tenon lohikannan romahdus',
          body: 'Teno (Tenojoki / Tana) oli yksi maailman suurimmista atlantinlohijoista. Sen kannat vajosivat niin alas, että Suomi ja Norja kielsivät lohenkalastuksen pääuomassa vuodesta 2021, ja kielto on yhä voimassa 2026 aina 31. joulukuuta asti maiden välisen Tenon kalastussopimuksen mukaan. Harjusta ja siikaa saa kalastaa oikealla luvalla; lohta ei.',
        },
        {
          title: 'Kyttyrälohi, kutsumaton vieras',
          body: 'Kyttyrälohi (Oncorhynchus gorbuscha) kuuluu Tyynenmeren pohjoisosaan. Sitä istutettiin Luoteis-Venäjälle 1950-luvun lopulta alkaen, ja nyt se nousee sankoin joukoin Tenoon, Näätämöön ja Pohjois-Norjaan parittomina vuosina. Suomen vieraslajirekisteri (vieraslajit.fi) luokittelee sen haitalliseksi. Yksilömäärät vaihtelevat rajusti vuodesta toiseen, joten kalastajia pyydetään ottamaan talteen ja ilmoittamaan jokainen saatu kyttyrälohi sen sijaan, että päästäisi sen takaisin.',
        },
        {
          title: 'Kuningasrapu on haluttu vieraslaji',
          body: 'Punakuningasrapu siirrettiin Barentsinmereen Tyyneltämereltä, ja se levisi länteen Finnmarkin rannikkoa pitkin. Se on niin arvokas, että se elättää koko safarialan, mutta samalla niin haitallinen vieraslaji, että Norjassa on kaksi vyöhykettä. Idässä kalastus on säädelty kiintiöillä, lännessä on vapaa torjuntavyöhyke leviämisen hillitsemiseksi.',
        },
        {
          title: 'Tornionjoen hiljainen paluu',
          body: 'Tornion–Muonion vesistö ja Ruotsin Kalixjoki ovat Suomen ympäristöviranomaisen (ymparisto.fi) mukaan ainoat kaksi suurta säännöstelemätöntä jokijärjestelmää, jotka Suomessa ja EU:ssa ovat jäljellä. Tornionjoen villilohi on toipunut niin hyvin, että tiukasti rajoitettu kalastus, kaksi lohta kalastajaa kohti koko kaudella, on auki vuonna 2026. Se on Tenon peilikuva ja todiste siitä, että säännöt voivat toimia.',
        },
      ],
    },
    firstThings: {
      title: 'Hoida ensin nämä kaksi asiaa',
      body1: 'Suomessa on kaksitasoinen järjestelmä. Ensimmäinen taso on valtakunnallinen kalastonhoitomaksu. Sen maksaa jokainen 18–69-vuotias, joka kalastaa vieheellä, uistimella tai vetouistimella. Vuosina 2026 ja 2027 maksu on eräluvat.fi:n mukaan 47 € kalenterivuodelta, 16 € seitsemältä vuorokaudelta tai 6 € yhdeltä vuorokaudelta. Alle 18-vuotiaat ja kaikki 70 vuotta täyttäneet kalastavat ilman sitä. Toinen taso on vesialuekohtainen lupa. Tarvitset sen lohi- ja taimenjokien koskissa ja virtapaikoissa, erityiskohteissa ja aina, kun kalastat usealla vavalla.',
      body2: 'Iso poikkeus on, että onkia ja pilkkiä saa tavallisilla vesillä kuka tahansa iästä riippumatta, ilman maksua ja lupaa. Se on jokamiehenoikeus. Myös leveysasteella on väliä. Suurin osa Lapista on 67°N-linjan pohjoispuolella, missä useat alamitat ovat pienempiä. Tarkista aina tarkka paikkasi virallisesta rajoituskartasta ennen lähtöä.',
      feeLink: 'Valtakunnallinen maksu: eräluvat.fi',
      mapLink: 'Rajoituskartta: kalastusrajoitus.fi',
    },
    rivers: {
      title: 'Joet',
      lead: 'Kuusi ajomatkan arvoista vesialuetta ja niiden tilanne vuonna 2026. Kausi-, mitta- ja kiintiöluvut muuttuvat vuosittain. Jokaisessa kortissa on virallinen lähde, joten varmista tiedot ennen kalastusta.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Lohi auki 2026',
          body: 'Kun Teno on kiinni, lohimatka kannattaa suunnitella tämän joen ympärille. Ruotsin kanssa jaettu, vapaana virtaava rajavesistö, jonka tunnetuimmat apajat ovat Pellossa, Kolarissa, Muoniossa ja Enontekiöllä. Vuoden 2026 atlantinlohikausi kestää 8. kesäkuuta–15. elokuuta, ja rajoitukset ovat tiukat. Kaikki tiedot ovat alla olevassa laatikossa. Kausi- ja mittatiedot eräluvat.fi-alueelta 2502 ja valtioneuvosto.fi:stä.',
          crNote: 'Pyydä ja päästä. Kaikki taimenet on vapautettava (meritaimen on rauhoitettu), ja kun olet ottanut kaksi lohta, kautesi on siinä.',
          officialLabel: 'Lupa: eräluvat.fi alue 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Lohi kiinni 2026',
          body: 'Atlantinlohen kalastus Tenon pääuomassa on kielletty vuonna 2026. Kielto perustuu Suomen ja Norjan Tenon kalastussopimukseen ja on voimassa 31. joulukuuta asti. Älä suunnittele lohimatkaa tänne. Muita lajeja (harjus, siika, taimen) saa yhä kalastaa vain kevyillä perhovälineillä ja 20 €/vrk maksavalla "muiden lajien" luvalla, jota myydään ainoastaan virallisessa kaupassa tenonkalaluvat.fi. Tilanne valtioneuvosto.fi:n ja tenonkalatalousalue.fi:n mukaan.',
          crNote: 'Lohi ja rautu eivät sisälly muiden lajien lupaan. Vahingossa tarttuneen lohen vapauttaminen on pakollista, ei valinta.',
          officialLabel: 'Lupa: tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Harjus ja taimen',
          body: 'Noin 300 km pitkä suojeltu, vapaana virtaava Kemijoen sivujoki, joka virtaa Enontekiöltä alas Rovaniemelle. Lohennousua ei ole. Tämä on harjus- ja taimenjoki. Onkiminen ja pilkkiminen ovat vapaita tyynessä vedessä mutta kiellettyjä virtapaikoissa (vaelluskalasääntö), joten tarvitset Metsähallituksen vapaluvan valtakunnallisen maksun lisäksi. Luvat eräluvat.fi:n ja Ounasjoen kalastusalueen kautta.',
          crNote: 'Jokitaimen on rauhoitettu 1.9.–30.11.; harjuksen kevätrauhoitus (1.4.–31.5.) koskee 67°N eteläpuolta. Tarkista oma jokiosuutesi.',
          officialLabel: 'Lupa: eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Harjus ja taimen, maanantaisin kiinni',
          body: 'Kullanhuuhdontaseudun joki, joka laskee Inarijärveen ja on villin Inarin järvitaimenen tärkein kutujoki. Vuoden 2026 kausi Toloskoski–Appisjokisuu-osuudella kestää 17. kesäkuuta–31. elokuuta, ja kaikki kalastus on kiellettyä joka maanantai (00:00–23:59) 15. kesäkuuta alkaen. Päivämäärät eräluvat.fi-alueelta 1581.',
          crNote: 'Inarin kannan järvitaimen on rauhoitettu. Rasvaevällinen, alle 50 cm:n taimen (67°N pohjoispuolella) lasketaan heti takaisin, ja joki on taimenelle kiinni 1.9.–30.11.',
          officialLabel: 'Lupa: eräluvat.fi alue 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Lohi auki 2026',
          body: 'Villi atlantinlohijoki Lapin eteläreunalla, laskee Perämereen. Viralliset säännöt sallivat yhden lohen vuorokaudessa osana kolmen lohikalan vuorokausisaalista. Viikkorauhoitus on maanantaista klo 19:00 tiistaihin klo 19:00 (15.6.–31.8.) ja syysrauhoitus joessa 1.9.–30.11. Tarkista voimassa olevasta luvasta mahdollinen kausikohtainen kokonaiskiintiö. Säännöt simojoki.comin mukaan.',
          crNote: 'Kalasta vuorokausisaaliin verran äläkä enempää. Tämä on toipuva villilohijoki, joten vapauta kaikki mitä et aio syödä.',
          officialLabel: 'Säännöt: simojoki.com',
        },
        {
          name: 'Erämaan perhovedet',
          badge: 'Harjus ja taimen erämaassa',
          body: 'Näille vesille pitää kävellä. Lutto ja Suomujoki ovat Urho Kekkosen puiston alueella, Käkkälö ja Pöyris Ounasjoen latvoilla. Harjusta ja taimenta saa kalastaa vain perholla Metsähallituksen lupa-alueilla. Nämä ovat syrjäisiä ja vähän kalastettuja vesiä, ja tarkka lupa-alue kannattaa varmistaa eräluvat.fi:stä ennen lähtöä.',
          crNote: 'Erämaan kalakannat ovat pieniä ja kasvavat hitaasti. Ota vähän ja vapauta suurin osa saaliista, niin kalaa riittää jatkossakin.',
          officialLabel: 'Luvat: eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'Järvet',
      body: 'Inarijärvi on Suomen kolmanneksi suurin järvi, noin 1 040 km². Sieltä saa harjusta, ahventa ja siikaa sekä arvostettua nieriää (Inarissa 45 cm alamitta, harvinainen saalis). Järvi on suuri ja avoin, joten mene paikallisen tai oppaan kanssa. Pienemmistä vesistä, kuten Ounasjärvestä ja Levin alueen järvistä, saa helposti ahventa, siikaa ja harjusta. Peruspilkkiminen on niillä kaikilla ilmaista, ja opastettuja retkiä on paljon tarjolla. Alamitat ja luvat eräluvat.fi:n mukaan.',
    },
    tornioBox: {
      title: 'Tornionjoen lohi, ennen ensimmäistä heittoa',
      facts: [
        { value: "8.6.–15.8.", label: "Lohikausi 2026, alkaa klo 19.00" },
        { value: "1", label: "lohi vuorokaudessa (24 h)" },
        { value: "2", label: "lohta koko kaudella" },
        { value: "50 cm", label: "lohen alamitta" },
      ],
      items: [
        { label: "Kiintiö täynnä", text: "Toisen lohen jälkeen lohenkalastus loppuu tältä vuodelta." },
        { label: "Viikkorauha", text: "Sunnuntaista klo 19.00 maanantaihin klo 19.00, Suomen aikaa." },
        { label: "16.–25.8.", text: "Vain perho tai viehe ja väkäsetön koukku. Yli 65 cm:n lohi vapautetaan heti." },
        { label: "Taimen", text: "Jokainen taimen vapautetaan, elävä tai kuollut. Meritaimen on rauhoitettu." },
        { label: "Harjus", text: "Alamitta 30 cm 67°N:n pohjoispuolella, 35 cm eteläpuolella." },
        { label: "Veneestä", text: "Enintään 4 vapaa tai perhoa kerrallaan. Ei kalahakaa eikä väkäsellistä nostokoukkua." },
        { label: "Saalisilmoitus", text: "14 vuorokauden kuluessa, myös vapautetuista kaloista." },
        { label: "Luvat", text: "Eräluvat-alueen 2502 lupa ja valtakunnallinen kalastonhoitomaksu. Tarvitset molemmat." },
      ],
      verifyLine: 'Luvut on tarkistettu eräluvat.fi-alueen 2502 ja valtioneuvosto.fi:n vuoden 2026 tiedoista, mutta Tornionjoen lohisäännöt päätetään uudelleen joka kevät. Tarkista molemmat ennen matkaa.',
      ctaStay: 'Vertaile majoitusta Pellossa',
    },
    iceFishing: {
      title: 'Pilkkiminen on helpoin tapa aloittaa',
      body: 'Pilkkimiseen riittää lyhyt vapa ja pilkki, ja se on Lapin aloittelijaystävällisintä kalastusta. Se on ilmaista eikä vaadi lupaa, ja kaikenikäiset saavat pilkkiä tavallisilla järvillä Suomen jokamiehenoikeuksien nojalla (eräluvat.fi:n mukaan). Poikkeuksia ovat lohijokien kosket, kielletyt alueet ja tietyt erityiskohteet. Useampi vapa, verkot ja pitkäsiima vaativat aina maksun ja luvan. Parhaita vesiä ovat Inarijärvi, Ounasjärvi ja Levin alueen järvet, joista saa ahventa, siikaa ja harjusta.',
      safetyTitle: 'Jääturvallisuus',
      safetyBody: 'Järven jää on epäluotettavaa lähellä tulo- ja lasku-uomia, koskia ja tekojärvien säännöstelyvyöhykkeitä. Tarkista jään paksuus, pysy pois virtaavasta vedestä ja ota paikallinen opas suurille avoimille vesille, kuten Inarijärvelle. Tämä on turvallisuusohje, ei säännös, mutta heikko jää ei anna anteeksi.',
      cta: 'Varaa opastettu pilkkiretki',
    },
    licenses: {
      title: 'Luvat ja maksut',
      fee: 'Valtakunnallinen kalastonhoitomaksu (2026 ja 2027): 47 € kalenterivuodelta, 16 € seitsemältä vuorokaudelta tai 6 € yhdeltä vuorokaudelta, eräluvat.fi:n mukaan. Pakollinen viehe-, uistin- ja vetouistinkalastajille 18–69-vuotiaana; ilmainen alle 18-vuotiaille ja kaikille 70 vuotta täyttäneille (sekä niille, jotka täyttivät 65 vuotta 31. joulukuuta 2023 mennessä). Pidä kuitti mukana.',
      freeRights: 'Ilmaisia jokamiehenoikeuksia ovat onkiminen, pilkkiminen ja silakan litkaus. Niihin ei tarvita maksua eikä lupaa. Myös yhden vavan viehekalastus on jokamiehenoikeus, mutta 18–69-vuotiaiden on maksettava siitä valtakunnallinen kalastonhoitomaksu. Mikään tästä ei päde vaelluskalojen koskissa eikä kielletyillä alueilla tai erityiskohteissa.',
      waterPermits: 'Vesialuekohtaisen luvan tarvitset maksun lisäksi, kun kalastat lohi- tai taimenjoen koskessa tai virtapaikassa, erityiskohteessa tai usealla vavalla. Valtion vesille luvan saa Metsähallitukselta eräluvat.fi:n kautta, yhteisvesille paikalliselta osakaskunnalta tai kalastusalueelta, ja Tenolla ja Tornionjoella on omat rajajokiluvat. Lupakohtaiset ehdot ovat usein tiukempia kuin valtakunnalliset vähimmäisrajat.',
      sizesTitle: 'Valtakunnalliset alamitat (vähimmäisrajat; paikalliset säännöt voivat olla tiukempia)',
      sizes: [
        'Lohi: yleisesti 60 cm, 50 cm Perämerellä 63°30′N pohjoispuolella. Jokirauhoitus 1.9.–30.11.',
        'Taimen (rasvaevä tallella): 50 cm 67°N pohjoispuolella, 60 cm 64° ja 67°N välillä. Täysin rauhoitettu kaikilla merialueilla vuodesta 2019.',
        'Harjus: 30 cm 67°N pohjoispuolella, 35 cm eteläpuolella; kevätrauhoitus 1.4.–31.5. sisämaassa 67°N eteläpuolella.',
        'Kuha: 42 cm. Hauki ja ahven: ei valtakunnallista alamittaa.',
        'Nieriä: 45 cm Inarijärvessä. Siika: ei valtakunnallista alamittaa.',
        'Nämä ovat kalastusasetuksen (1360/2015) valtakunnallisia vähimmäisrajoja; elinvoimakeskukset voivat muuttaa niitä ±20 %, ja jokikohtaiset säännöt menevät edelle, eräluvat.fi:n ja mmm.fi:n mukaan.',
      ],
      alwaysCheck: 'Tarkista oman vesialueesi rajoitukset aina kalastusrajoitus.fi-palvelusta ennen kalastusta. Se näyttää kaikki kalastuslain mukaiset rajoitukset, elinvoimakeskusten päätökset ja suojelualueet.',
    },
    teno: {
      title: 'Teno tarkemmin',
      body: 'Teno (Tenojoki / Tana) on Suomen ja Norjan rajajoki, jolla on oma kahdenvälinen kiintiöjärjestelmä. Atlantinlohen kalastus on kielletty kaudella 2026, ja kielto on Tenon kalastussopimuksen pöytäkirjan mukaan voimassa 31. joulukuuta asti. Kielto on ollut voimassa vuodesta 2021, ja siitä päätetään joka vuosi uudelleen. (Vuoden 2026 sivuvesiasetus, 367/2026, koskee sivuvesiä 1. kesäkuuta alkaen.) Tilanne valtioneuvosto.fi:n ja tenonkalatalousalue.fi:n mukaan.',
      whatYouCan: 'Voit ostaa "muiden lajien kalastusluvan", joka maksaa aikuisille 20 €/vrk ja alle 18-vuotiaille 10 €/vrk. Sillä saa kalastaa harjusta, siikaa ja taimenta vain kevyillä perhovälineillä, ja se on voimassa 10. kesäkuuta–20. elokuuta 2026. Lisäksi tarvitset valtakunnallisen maksun. Lohi ja rautu eivät sisälly lupaan.',
      warnThirdParty: 'Osta se vain virallisesta kaupasta, tenonkalaluvat.fi. Älä osta lupaa muilta sivustoilta. Väärä tai virheellinen lupa rajajoella tarkoittaa laitonta kalastusta.',
    },
    norway: {
      title: 'Merikalastus ja kuningasrapu Norjan puolella',
      seaBody: 'Merikalastus Norjassa on ilmaista kaikille, mutta ulkomaalaiset saavat käyttää vain käsivälineitä eli vapaa, käsisiimaa tai pilkkiä. Verkot, merrat ja pitkäsiimat ovat kiellettyjä, ja juuri siksi et voi itse pyytää kuningasrapua. Saaliin myyminen on laitonta. Talvella Finnmarkin edustalle tullaan turskan takia, ja saaliiksi saa myös pallasta ja seitiä. Norjan alamitat ovat osoitteessa lovdata.no (Høstingsforskriften §47). Turskan alamitta on 44 cm ulkomerellä 62°N pohjoispuolella (55 cm lähellä rantaa), koljan 40 cm, pallaksen 84 cm ja 7,2 kg ja seitin 45 cm vavalla ja siimalla. Vapauta aina jokainen yli 2 metrin pallas. Pysy 100 m:n päässä kalankasvattamoista, käytä pelastusliiviä ja huomaa, että vuonna 1980 tai myöhemmin syntyneet tarvitsevat suuremmilla aluksilla veneilyluvan.',
      exportTitle: 'Kalan vienti Norjasta kotiin',
      exportBody: 'Paikan päällä saa syödä oman saaliinsa, ja päivän ilmainen kalastus on sallittua. Kalaa saa viedä rajan yli enintään 10 kiloa henkilöä kohti, kahdesti kalenterivuodessa (vuoden 2026 loppuun asti 15 kiloa). Vienti on sallittu vain, jos saalis tuli Kalastusdirektoraatille rekisteröidyn turistikalastusyrityksen kautta. Yrityksen on tehtävä päivittäiset saalisilmoitukset ja annettava sinulle vientiasiakirjat. Vähimmäisikä on 12 vuotta, eikä palkintokalaa saa viedä rajan lisäksi. Itse rannalta pyydettyä turskaa ei saa viedä maasta. Tiedot fiskeridir.no:n ja toll.no:n mukaan.',
      crabTitle: 'Kuningasrapua saa pyytää vain luvan saaneen yrityksen kanssa',
      crabBody: 'Turistit eivät saa pyytää kuningasrapua itse. Se on laillista vain sellaisen yrityksen kanssa, jolla on lupa ja oma turistikiintiö. Useimmat niistä toimivat Kirkenesin ja Varangin seudulla. Norjan kiintiöillä säädelty alue on 26°E itäpuolella (suunnilleen Nordkapp). Siellä kilven vähimmäisleveys on 13 cm ja vuoden 2026 turistikiintiö on 10 tonnia koirasrapuja. Siitä länteen on vapaa torjuntavyöhyke. Kysy yritykseltä voimassa olevista koko- ja sukupuolisäännöistä, sillä se tuntee lupansa ehdot. Tiedot fiskeridir.no:n mukaan.',
      cta: 'Varaa kuningasrapusafari',
      ribLabel: 'Kesän RIB-safari',
      carNote: 'Sinne pääsee ajamalla Norjan puolelle. Lue alta, mitä vuokra-autosta pitää tietää, sillä useimmat välittäjien autot vaativat ennakkoluvan ja rajanylitysmaksun, ennen kuin niillä saa ajaa rajan yli.',
    },
    gettingThere: {
      title: 'Perille pääsy ja auton vuokraus',
      body: 'Joet ovat kaukana lentokentistä, joten auto on käytännössä välttämätön. Rovaniemeltä (RVN) pääset läntisille joille, Kittilä (KTT) sopii Ylläkselle, Kolariin ja Muonioon, ja Ivalosta (IVL) ajat Inariin, Utsjoelle, Nuorgamiin ja edelleen Kirkenesiin. Muista, että monet välittäjien autot vaativat Norjaan ajamiseen ennakkoluvan ja rajanylitysmaksun (olemme nähneet noin 60 €). Ilmoita rajanylityksestä autoa noutaessasi, tai sopimus raukeaa. Joillakin paikallisilla vuokraamoilla pohjoismainen rajanylitysturva kuuluu aina hintaan.',
      cta: 'Vuokraa auto Rovaniemeltä',
    },
    gear: {
      title: 'Mitä pakata',
      body: 'Kesän joilla tarvitset hengittävät kahluuhousut, kerroksittain vaatetta ja hyttyssuojan. Vesi pysyy kylmänä keskiyön auringossakin. Talven pilkkimiseen tarvitset lämpöeristetyt varusteet, jääkairan ja lämpimän istuinalustan. Alkuun pääsee vähällä. Lyhyt vapa, kourallinen pilkkejä ja termospullo riittävät ensimmäiseen päivään jäällä. Osta tai vuokraa varusteet paikan päältä, jos saavut kevyin kantamuksin.',
    },
    season: {
      title: 'Kausi yhdellä silmäyksellä',
      rows: [
        { period: 'Tammi–huhti', what: 'Parasta pilkkiaikaa jäätyneillä järvillä. Ilmaista, perheystävällistä ja sopii kaikenikäisille.' },
        { period: 'Huhti–touko', what: 'Harjuksen kevätrauhoitus sisämaassa 67°N eteläpuolella (1.4.–31.5.).' },
        { period: 'Kesäkuu', what: 'Joet avautuvat. Tornionjoen lohikausi alkaa 8. kesäkuuta, Tenolla lohta ei saa kalastaa, ja Ivalojoki on kiinni joka maanantai 15. kesäkuuta alkaen.' },
        { period: 'Heinäkuu–elokuun puoliväli', what: 'Kesän lohihuippu Tornionjoella ja Simojoella.' },
        { period: '16.–25. elokuuta', what: 'Tornionjoen rajoitettu jakso. Vain perho tai viehe ja väkäsettömät koukut. Vapauta kaikki yli 65 cm:n lohet.' },
        { period: '1.9.–30.11.', what: 'Syysrauhoitus taimenelle ja lohelle joissa ja puroissa.' },
        { period: 'Lähteet', what: 'Päivämäärät eräluvat.fi:n, valtioneuvosto.fi:n ja simojoki.comin mukaan. Tarkista uudelleen joka kausi.' },
      ],
    },
    faq: {
      title: 'Usein kysyttyä kalastuksesta Lapissa',
      items: [
        {
          q: 'Tarvitsenko luvan pilkkimiseen?',
          a: 'Et. Peruspilkkiminen yhdellä pilkkivavalla on Suomessa jokamiehenoikeus, joka kuuluu kaikille iästä riippumatta. Tavallisilla järvillä et tarvitse maksua etkä lupaa. Poikkeuksia ovat lohijokien kosket, kielletyt alueet ja erityiskohteet. Myös iskukoukut, verkot ja pitkäsiima vaativat valtakunnallisen maksun ja vesialueluvan (eräluvat.fi).',
        },
        {
          q: 'Voinko kalastaa lohta Tenolla vuonna 2026?',
          a: 'Et. Atlantinlohen kalastus Tenon pääuomassa on kielletty vuonna 2026. Kielto perustuu Suomen ja Norjan Tenon kalastussopimukseen ja on voimassa 31. joulukuuta asti. Voit kalastaa muita lajeja (harjus, siika, taimen) 20 €/vrk maksavalla "muiden lajien" luvalla, jonka saa tenonkalaluvat.fi:stä. Lohi ei kuulu lupaan.',
        },
        {
          q: 'Kuinka monta lohta saan pitää Tornionjoella?',
          a: 'Vuonna 2026 enintään 1 lohi vuorokaudessa (24 tuntia) ja enintään 2 lohta koko kaudella. Molemmat rajat pätevät yhtä aikaa. Toisen lohen jälkeen sinun on lopetettava lohenkalastus loppuvuodeksi. Alamitta on 50 cm (eräluvat.fi-alueen 2502 ja valtioneuvosto.fi:n mukaan).',
        },
        {
          q: 'Voinko tuoda saaliini kotiin Norjasta?',
          a: 'Vain rekisteröidyn turistikalastusleirin kautta. Vientiraja on 10 kg henkilöä kohti, kahdesti kalenterivuodessa (vuoden 2026 loppuun asti 15 kg), saaliin on tultava Kalastusdirektoraatille rekisteröidyn yrityksen kautta, ja vähimmäisikä on 12 vuotta. Päivän ilmainen kalastus paikan päällä syötäväksi on sallittua; itse pyytämäsi kalan vieminen ei (fiskeridir.no).',
        },
        {
          q: 'Voinko pyytää kuningasrapua itse?',
          a: 'Et. Turistit eivät saa pyytää kuningasrapua itse. Se on laillista vain sellaisen yrityksen kanssa, jolla on lupa ja oma turistikiintiö. Useimmat niistä toimivat Kirkenesin ja Varangin seudulla. Oman rapumerran laskeminen on vierailijalle laitonta (fiskeridir.no).',
        },
        {
          q: 'Mikä on kalastonhoitomaksu ja kuka on siitä vapautettu?',
          a: 'Valtakunnallinen kalastonhoitomaksu vuosina 2026 ja 2027 on 47 € kalenterivuodelta, 16 € seitsemältä vuorokaudelta tai 6 € yhdeltä vuorokaudelta (eräluvat.fi). Se vaaditaan 18–69-vuotiailta viehe-, uistin- ja vetouistinkalastajilta; alle 18-vuotiaat ja kaikki 70 vuotta täyttäneet ovat vapautettuja, samoin ne, jotka täyttivät 65 vuotta 31. joulukuuta 2023 mennessä.',
        },
        {
          q: 'Missä Lapin joessa kannattaa kalastaa lohta vuonna 2026?',
          a: 'Tornion–Muonion vesistössä, jossa saa kalastaa atlantinlohta Tenon ollessa kiinni. Vuoden 2026 kausi on 8. kesäkuuta–15. elokuuta. Myös Simojoki eteläisessä Lapissa on auki. Molemmat ovat rajoitettuja ja tarkoin säädeltyjä, joten tarkista eräluvat.fi ennen lähtöä.',
        },
        {
          q: 'Muuttuvatko alamitat leveysasteen mukaan?',
          a: 'Kyllä. Suurin osa Lapista on 67°N pohjoispuolella, missä useat alamitat ovat pienempiä. Harjuksen alamitta on 30 cm linjan pohjoispuolella ja 35 cm eteläpuolella, ja rasvaevällisen taimenen 50 cm 67°N pohjoispuolella. Varmista aina tarkka jokiosuutesi, sillä lupakohtaiset säännöt voivat olla tiukempia (eräluvat.fi).',
        },
      ],
    },
    crossLinks: [
      {
        title: 'Kaikki kalastusretket',
        blurb: 'Opastettuja pilkki-, lohi- ja kuningasrapuelämyksiä varattavaksi.',
      },
      {
        title: 'Lapin sisävesiluonto',
        blurb: 'Kalavesien luonnosta kertoo LaplandNature.',
      },
      {
        title: 'Arktinen Norja',
        blurb: 'Rajan yli Kirkenesiin ja Varangin rannikolle. Lue lisää LaplandVisitistä.',
      },
    ],
  },
  nav: {
    home: 'Etusivu',
    destinations: 'Matkakohteet',
    categories: 'Kategoriat',
    about: 'Tietoja', fishing: 'Kalastusopas',
    bookCta: 'Selaa retkiä',
    bookCtaShort: 'Selaa retkiä',
    allDestinations: 'Kaikki matkakohteet →',
    allCategories: 'Kaikki kategoriat →',
  },
  hero: {
    h1: "Lapin aktiviteetit ja safarit.",
    sledLine: "Tartu rekeen, sinä ohjaat.",
    eyebrowWinter: "Suomen Lappi, revontulet ja talviset elämykset",
    leadWinter: "Huskyt, moottorikelkat, revontulet ja saunat. Retken järjestää paikallinen yritys.",
    eyebrow: 'Suomen Lappi, revontulet ja keskiyön aurinko',
    lead: "Huskyt, savusaunat ja koskenlasku keskiyön auringossa. Retken järjestää paikallinen yritys.",
    primaryCta: 'Selaa retkiä',
    secondaryCta: 'Valitse paikkakunta',
    stayNearby: 'Majoitus lähistöllä',
    stayNearbyDesc: 'Sembo, parhaat hinnat',
    rentCar: 'Vuokraa auto',
    rentCarDesc: 'Rovaniemen lentokentältä',
    auroraTours: 'Revontuliretket',
    auroraToursDesc: 'Luotettavat oppaat',
    allCategories: 'Kaikki kategoriat',
    allCategoriesDesc: 'Yhdeksän tapaa kokea Arktis',
    huskyReindeer: "Husky- ja porosafarit",
    huskyReindeerDesc: "Ajelut ja tilavierailut",
    snowmobileTours: "Moottori­kelkka­safarit",
    snowmobileToursDesc: "Opastetut safarit",
    summerAdventures: "Kesäretket",
    summerAdventuresDesc: "Vaellukset, joet, keskiyön aurinko",
    scrollAria: 'Vieritä kategorioihin',


  },
  summerBand: {
    eyebrow: "Kesäkausi, varattavissa nyt",
    h2: 'Lapin kesä on monelle vielä tuntematon.',
    lead: 'Aurinko ei laske yölläkään. Metsissä pääsee taas kulkemaan, lohi nousee, ja syyskuussa ruska punaa tunturit. Useimmilla yrityksillä on hyvin tilaa kesäkuun loppuun asti. Heinäkuussa parhaat ajat on jo varattu.',
    bookCta: 'Selaa retkiä',
    browseCta: 'Selaa kesäopasta',
    imageKicker: 'Kesäkategoria',
    imageH3: 'Näin koet keskiyön auringon',
    highlights: [
      { title: 'Tunturivaellus', body: 'Pallas-Yllästunturi, Karhunkierros, Hetta–Pallas. Pitkät päivät, ei ruuhkia.' },
      { title: 'Melonta & SUP', body: 'Inarin saaret ja keskiyön auringon järvet, vesi peilityyntä yhteen asti yöllä.' },
      { title: 'Lohen perhokalastus', body: 'Tornionjoen lohennousu huipussaan kesä- ja heinäkuussa.' },
      { title: 'Keskiyön auringon retket', body: 'Valokuvausta, marjojen ja sienten keräilyä ja tunturipyöräilyä, valoa ympäri vuorokauden.' },
    ],
    gygTitle: 'Lapin varatuimmat retket juuri nyt',
    gygEyebrow: 'Varattavissa nyt · Ilmainen peruutus',
  },
  destPicks: {
    kicker: "Meidän poimintamme",
    h2: (n, place) => `${['', '', '', 'Kolme', 'Neljä', 'Viisi', 'Kuusi'][n] || n} tarkistettua retkeä ${place}`,
    lede: (date) => `Jokainen näistä retkistä oli myynnissä ${date.replace('. ', '.\u00a0')}. Hinnan ja vapaat ajat näet kumppanin sivulta.`,
    cta: "Katso saatavuus",
    disclosure: "Linkit ovat kumppanilinkkejä. Varauksesta maksetaan meille palkkio, ja sinulle hinta on sama.",
  },
  hotelsStrip: {
    kicker: 'Missä yöpyä',
    h2: "Majoitus Lapissa",
    lead: "Lasi-iglut, hirsimökit ja hotellit ympäri Lappia. Vertaa vaihtoehtoja ja valitse oma yöpymispaikka.",
    compareCta: 'Vertaile Lapin hotelleja',
    lodging: [
      { name: 'Lasi-iglut', blurb: 'Nuku revontulien alla kaarevan lasikaton kautta.' },
      { name: 'Järvenrantamökit', blurb: 'Savusauna, puulämmitteinen palju, oma laituri. Ympärivuotinen.' },
      { name: 'Tunturikeskukset', blurb: 'Levi, Ylläs, Saariselkä ja Ruka (Kuusamo, aivan Lapin rajan eteläpuolella). Rinteet vieressä ja kesäaktiviteetit.' },
      { name: 'Boutique-kaupunkihotellit', blurb: 'Rovaniemi, Kemi, Ivalo. Design-hotelleja, joissa on keittiö, lähellä keskustaa.' },
      { name: 'Savusaunamökit', blurb: 'Savusauna on pieni, pimeä ja järjettömän kuuma.' },
    ],
    comparePrices: 'Vertaile hintoja',
  },
  bookingCta: {
    eyebrow: "Eri yritysten palvelut",
    heading: "Majoitus ja vuokra-auto Lapissa",
    blurb: "Mökin varaat Lomarenkaalta ja auton DiscoverCarsilta. LaplandVibes ei järjestä matkoja, vaan teet sopimuksen suoraan yrityksen kanssa.",
    activities: 'Aktiviteetit',
    activitiesDesc: 'Huskysafarit, moottorikelkka, revontuliretket ja pilkkiminen, vahvistus heti GetYourGuiden kautta.',
    browseTours: 'Selaa retkiä',
    stayNearby: 'Majoitus lähistöllä',
    stayNearbyDesc: "Lasi-iglut, hirsimökit, rinnehotellit.",
    compareHotels: "Vertaile majoituksia",
    rentCar: 'Vuokraa auto',
    rentCarDesc: 'Vertaile vuokraamoja Rovaniemen, Kittilän, Ivalon ja Kemin lentokentillä. Talvirenkaat sisältyvät.',
    findBestPrice: 'Etsi paras hinta',
    disclaimer: 'ⓘ Tämä sivu sisältää kumppanilinkkejä. LaplandVibes voi saada palkkion varauksestasi. Sinulle se ei maksa mitään ylimääräistä.',
  },
  newsletter: {
    eyebrow: '#LaplandVibes-uutiskirje',
    h2: 'Kerromme, milloin nopeimmin täyttyvät retket voi varata.',
    lead: 'Lyhyt sähköposti silloin, kun on jotain kerrottavaa. Kerromme, miltä revontulikausi näyttää, mitkä yritykset ovat auki myös välikaudella ja mitkä retket myydään ensimmäisenä loppuun.',
    benefits: [
      { title: 'Revontulikaudet', body: 'Milloin revontulikausi on parhaimmillaan, miten Kp-lukua luetaan ja mitkä kuukaudet ovat pimeimmät.' },
      { title: 'Mikä on auki nyt', body: 'Milloin huskysafarit, moottorikelkat ja saunat ovat auki.' },
      { title: 'Paikallisten vinkit', body: 'Kauden retket ja se, milloin niihin voi varata.' },
    ],
    emailPlaceholder: 'Sähköpostiosoitteesi',
    subscribeBtn: 'Tilaa',
    subscribingBtn: 'Tilataan…',
    successTitle: 'Melkein valmista.',
    successBody: 'Käy vahvistamassa tilaus sähköpostiisi tulleesta viestistä.',
    alreadyTitle: 'Olet jo listalla!',
    alreadyBody: 'Näyttää siltä, että olet jo tilannut. Pidetään yhteyttä.',
    footnote: 'Voit peruuttaa milloin tahansa.',
    errorFallback: 'Tilaus epäonnistui. Yritä uudelleen.',
  },
  activityCard: {
    findBook: 'Etsi ja varaa',
    browseTours: 'Selaa retkiä',
    planVisit: 'Suunnittele käynti',
  },
  home: {
    metaTitle: "Lapin aktiviteetit ja safarit",
    metaDescription: "Moottorikelkkasafarit, huskyajelut, revontuliretket ja savusaunat Rovaniemellä, Levillä, Ylläksellä, Saariselällä ja kuudessa muussa kohteessa.",
    ogTitle: 'LaplandActivities · käsin valitut arktiset elämykset',
    categoriesKicker: 'Mitä tehdä',
    categoriesH2: 'Valitse seikkailusi',
    categoriesLead: "Yhdeksän tapaa kokea arktinen Lappi. Valitse laji, niin näet, millaisia retket ovat ja mistä ne varataan.",
    activitiesLabel: 'aktiviteettia',
    viewAllCategories: 'Katso kaikki kategoriat',
    gygTitle: 'Tämän viikon parhaiten arvioidut Lapin retket',
    gygEyebrow: 'Varattavissa nyt',
    featuredKicker: 'Käsin valittu',
    featuredH2: 'Toimituksen poiminta',
    seeAllTours: 'Katso kaikki varattavat retket',
    seasonsKicker: 'Ympärivuotinen',
    seasonsH2: 'Neljä vuodenaikaa, neljä seikkailua',
    seasonsLead: 'Jokainen vuodenaika tekee Lapista aivan toisen maan.',
    seasons: [
      { name: 'Talvi', months: 'marras–maaliskuu', blurb: 'Paksu lumi, kaamos, parhaat revontulet. Moottorikelkat, huskyt, savusaunat.', temp: '−15…−5 °C' },
      { name: 'Kevät', months: 'huhti–toukokuu', blurb: 'Lunta ja päivänvaloa. Kevätlaskettelua, porojen vasonta-aika, revontulia huhtikuun puoliväliin.', temp: '−5…+5 °C' },
      { name: 'Kesä', months: 'kesä–elokuu', blurb: 'Keskiyön aurinko ei laske. Vaellus, melonta, lohenkalastus, maastopyöräily.', temp: '+10…+25 °C' },
      { name: 'Syksy', months: 'syys–lokakuu', blurb: 'Ruska värittää tunturit. Ensimmäiset revontulet palaavat. Sienien ja marjojen kausi.', temp: '+5…−5 °C' },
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
    kicker: 'Lisää #LaplandVibes-verkostosta',
    h2: 'Suunnittele loputkin Lapin-reissustasi',
    lead: 'Aktiviteetit ovat vain puolet matkasta. Lopusta kertovat verkostomme muut Lapin-oppaat.',
    links: [
      { pre: 'Kiinnostavatko koiravaljakot? Oma', anchor: "opas huskysafareihin", post: 'vertailee tarhoja, matkoja ja hintoja.' },
      { pre: 'Haluatko ajaa itse? Katso parhaat', anchor: 'moottorikelkkareitit ja hinnat', post: 'eri puolilta Lappia.' },
      { pre: 'Etsitkö tuoretta puuterilunta? Katso,', anchor: 'missä Lapissa kannattaa lasketella', post: '. Apuna on rinnekeskusten vertailu.' },
      { pre: 'Haluatko hiljaisempaa Lappia? Lue, mistä löydät', anchor: 'revontulet ja kansallispuistot', post: 'sekä pimeimmän taivaan.' },
      { pre: 'Ja ennen kuin varaat retket, päätä,', anchor: 'missä yöpyä Lapissa', post: '. Vertailussa ovat iglut, mökit ja tunturikeskukset.' },
    ],
  },
  faq: {
    kicker: 'Hyvä tietää',
    h2: 'Kysymyksiä ja vastauksia Lapin aktiviteeteista',
    lead: 'Kysymykset, joita matkailijat kysyvät useimmin ennen arktisen elämyksen varaamista.',
    items: [
      {
        q: 'Mitä aktiviteetteja Lapissa voi tehdä?',
        a: 'Talvella klassikoita ovat husky- ja poroajelut, moottorikelkkasafarit, revontuliretket, lumikenkäily, maastohiihto ja laskettelu, pilkkiminen ja avantokelluminen. Kesällä samassa erämaassa vaelletaan, melotaan, lasketaan koskia, maastopyöräillään, kalastetaan lohta ja huuhdotaan kultaa. Ympäri vuoden savusauna ja saamelaiskulttuurin elämykset näyttävät arktisen pohjolan hiljaisemman puolen.',
      },
      {
        q: 'Mitkä ovat parhaat talvi- ja kesäaktiviteetit?',
        a: 'Talvi (marraskuusta maaliskuuhun) on lumen ja pimeyden aikaa. Moottorikelkat ja koiravaljakot tarvitsevat lunta, revontuliretket pimeyttä. Kesällä (kesäkuusta elokuuhun) lumen tilalla on valo. Kesä- ja heinäkuussa paistaa keskiyön aurinko, ja vaellus, melonta ja kalastus onnistuvat lähes kellon ympäri. Keväällä on yhä lunta mutta paljon enemmän valoa, ja syksy tuo ruskan ja ensimmäiset revontulet. Kevät ja syksy ovat hiljaisempia väliaikoja.',
      },
      {
        q: 'Paljonko Lapin aktiviteetit maksavat?',
        a: 'Hinta vaihtelee paljon aktiviteetin, keston ja ryhmäkoon mukaan. Lyhyt ryhmäretki, kuten porokyyti tai revontuliretki bussilla, on edullisimmasta päästä. Usean tunnin tai yksityiset retket, kuten pitkä huskysafari tai opastettu moottorikelkkaretki, maksavat enemmän, osin koska niihin sisältyvät lämpöhaalarit, saappaat, turvavarusteet ja opas. Ajantasaisen hinnan näet, kun avaat retken varauskumppanimme sivulla. Hinta näkyy ennen vahvistusta.',
      },
      {
        q: 'Sopivatko Lapin aktiviteetit pienille lapsille?',
        a: 'Monet sopivat, kun valitsee oikein. Poroajelut, vierailut huskytiloilla, rauhalliset lumikenkäkävelyt, pulkkamäki ja Joulupukin tapaaminen toimivat hyvin pienille lapsille. Moottorikelkkailussa on yleensä ikäraja kuljettajalle (lapset matkustavat reessä tai kärryssä), ja myöhäiset revontuliretket voivat olla pitkiä ja kylmiä pienimmille. Useimmat järjestäjät ilmoittavat ikärajat ja perhevaihtoehdot retken sivulla, joten tarkista ennen varausta.',
      },
      {
        q: 'Pitääkö Lapin aktiviteetit varata etukäteen?',
        a: 'Kiireisimpinä viikkoina kyllä. Varaa hyvissä ajoin jouluksi ja uudeksivuodeksi sekä helmi–maaliskuun revontuli- ja hiihtosesonkiin, sillä suositut husky- ja moottorikelkkaretket täyttyvät. Hiljaisempina aikoina on enemmän joustoa, mutta parhaiten arvioidut järjestäjät ja pienryhmälähdöt myydään silti ensin loppuun. Etukäteen varaaminen jättää myös liikkumavaraa. Voit odottaa revontuliretkelle kirkasta yötä sen sijaan, että kilpailisit viimeisistä paikoista.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Lapin aktiviteetit lajeittain',
    metaDescription: 'Selaa arktisia aktiviteetteja kategorioittain. Seikkailu, eläinkokemukset, revontulet, talviurheilu, hyvinvointi, kulttuuri, kesäaktiviteetit ja ruoka.',
    kicker: 'Mitä tehdä',
    h1: 'Lapin aktiviteetit lajeittain',
    lead: "Yhdeksän tapaa kokea arktinen Lappi. Valitse laji, niin näet, millaisia retket ovat ja mistä ne varataan.",
    activitiesLabel: 'aktiviteettia',
    exploreAdventures: 'Tutustu seikkailuihin',
    explore: 'Tutustu',
    gygTitle: 'Selaa Lapin retkiä',
    gygEyebrow: 'Kaikissa kategorioissa',
  },
  categoryPage: {
    notFoundH1: 'Kategoriaa ei löydy',
    backCategories: '← Takaisin kategorioihin',
    allCategoriesNav: 'Kaikki kategoriat',
    activitiesCount: (n) => `${n} aktiviteettia`,
    comingSoon: 'Tämän kategorian aktiviteetit tulossa pian.',
    gygTitlePrefix: 'Varatuimmat',
    gygEyebrow: 'Luotettavat toimijat',
    browseOthers: 'Selaa muita kategorioita',
    allCategoriesLink: 'Kaikki kategoriat →',
  },
  destinationsIndex: {
    metaTitle: 'Lapin ja Kuusamon matkakohteet',
    metaDescription: 'Retket ja aktiviteetit kohteittain. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio ja Tornio. Valitse, mihin matkustat.',
    kicker: 'Minne mennä',
    h1: 'Matkakohteet',
    lead: 'Kymmenen matkakohdetta Lapissa ja Kuusamossa. Jokaisella on oma luonteensa ja omat retkensä.',
    activitiesLabel: 'aktiviteettia',
    explore: 'Tutustu',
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
    mustDoKicker: 'Älä jätä väliin',
    mustDoH2: "Toimituksen poiminta täältä",
    localKicker: 'Paikallistietoa',
    localH2: 'Sisäpiirivinkit',
    operatorsLabel: 'Luotettavat toimijat kohteessa',
    gygTitlePrefix: 'Luotettavat',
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
    moreSoon: 'Lisää aktiviteetteja tulossa kohteeseen',
    sleepInPrefix: 'Yövy',
    sleepInBlurb: 'Lasi-iglut, hirsimökit, rinnehotellit. Sembo kokoaa parhaat hinnat.',
    compareHotels: "Vertaile majoituksia",
    driveYourself: 'Aja itse',
    driveYourselfBlurb: 'Lappi on laaja ja vuokra-autot on jo varustettu talvirenkailla. Vertaile vuokraamoja lähimmällä lentokentällä.',
    findBestPrice: 'Etsi paras hinta',
    keepExploringKicker: 'Tutustu myös',
    otherDestinationsH2: 'Muita matkakohteita',
    allDestinations: 'Kaikki matkakohteet',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Mene Joulupukin Pajakylään heti aamusta, niin vältät bussiryhmien ruuhkat.', icon: '🎅' },
        { tip: 'Napapiirin viivan ylitys on ilmainen, mutta ylitystodistus on maksullinen matkamuisto Napapiirin matkailuneuvonnasta.', icon: '📜' },
      ],
      levi: [
        { tip: 'Hullu Poro on Lapin äänekkäin after ski -paikka. Mene perjantaina.', icon: '🍺' },
        { tip: 'Suurin osa Levin rinteistä on valaistu, joten laskea voi aamusta iltaan myös keskitalven pimeässä.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'Ylläksen revontulitaivas on Suomen pimeimpiä ja kirkkaimpia.', icon: '✨' },
        { tip: 'Äkäslompolon puoli on rauhallisempi; Ylläsjärvellä on baarit.', icon: '🏔️' },
        { tip: '300 km:n latuverkosto on Suomen parhaita, ja maaliskuun puoliväli on parasta aikaa.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'Kiilopään savusauna toimii ympäri vuoden. Varaa iltapäivävuoro.', icon: '🧖' },
        { tip: 'Tankavaarassa kaikki huuhtomasi kulta on sinun.', icon: '🥇' },
        { tip: 'UKK-puiston autiotuvat ovat ilmaisia, ja niihin majoitutaan saapumisjärjestyksessä.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Varaa Siida-museoon vähintään kolme tuntia. Lokakuusta toukokuuhun se on kiinni sunnuntaisin.', icon: '🏛️' },
        { tip: 'Inarijärven veneretket vain kesä–syyskuussa.', icon: '⛵' },
        { tip: 'Lakkasesonki huipussaan heinäkuun lopussa Pielpajärven polulla.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Karhunkatselukojut menevät täyteen kuukausia etukäteen.', icon: '🐻' },
        { tip: 'Pieni Karhunkierros on 12 km:n lenkki niille, jotka eivät halua usean päivän vaellusta.', icon: '🥾' },
        { tip: 'Ruka avaa laskettelukauden jo lokakuussa, Suomen varhaisimpana.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'Riisitunturin tykkylumipuut parhaimmillaan tammi–maaliskuussa.', icon: '🌲' },
        { tip: 'Korouoman jääputouksille pääsee 3 km:n metsäkävelyllä.', icon: '🧊' },
        { tip: 'Pentikin tehtaanmyymälässä alennus on 30–50 % ympäri vuoden.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'Jäänmurtaja Sampo kulkee vain joulu–huhtikuussa. Varaa heti kun varauskausi aukeaa.', icon: '🚢' },
        { tip: 'LumiLinnan talvipuisto rakennetaan joka talvi; SnowExperience365 on auki ympäri vuoden.', icon: '🏰' },
        { tip: 'Green Zone Golfin kierros ylittää Suomen ja Ruotsin rajan.', icon: '⛳' },
        { tip: 'Ruotsin kello on tunnin Suomea jäljessä, joten Haaparannan kaupat aukeavat ja sulkeutuvat Suomen ajassa "myöhään".', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'Ametistikaivoksen lumijuna kulkee talvisin; kesällä Lampivaaraan kävellään.', icon: '💎' },
        { tip: 'Isokurun portaat ovat auki vain sulan maan aikaan; talvella kierretään Uhriharjun kautta.', icon: '🥾' },
        { tip: 'Luosto on kylistä rauhallisempi; Pyhällä on isommat rinteet ja enemmän ravintoloita.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'Yksi Santa Claus Express -lähtö päivässä jatkaa Rovaniemeltä Kemijärvelle asti.', icon: '🚂' },
        { tip: 'Puunveistoviikon isot veistokset seisovat ympäri kaupunkia vuoden ympäri.', icon: '🪵' },
        { tip: 'Pyhä on 50 km päässä, joten tunturipäivän voi tehdä järvenrantatukikohdasta.', icon: '⛷️' },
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
    "toggle": "Faktat ja kenelle retki ei sovi",
    "operator": "Järjestäjä",
    "price": "Hinta",
    "duration": "Kesto",
    "age": "Ikäraja",
    "group": "Ryhmäkoko",
    "notFor": "Ei sovi",
    "notStated": "ei kerrottu",
    "priceAged": "katso ajantasainen hinta järjestäjän sivulta",
    "priceRead": "Hinta luettu {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} aikuiselta (13–99 v) lähdöille {from}–{to}", "range": "{price} aikuiselta (13–99 v) lähdöille {from}–{to}, päivästä riippuen" },
      "ruk-husky": { "one": "{price} henkilöltä lähdöille {from}–{to}", "range": "{price} henkilöltä lähdöille {from}–{to}, päivästä riippuen" },
      "yll-snowmobile": { "one": "{base} perushinta, 2 henkeä kelkassa; yksin ajaminen maksaa {extra} enemmän henkilöltä" },
      "yll-aurora-hunt": { "one": "{base} perushinta" }
    },
    "source": "Luettu {date} järjestäjän omalta sivulta {host}.",
    "bookingNote": "Varausnappi avaa GetYourGuiden, jossa hinta voi poiketa järjestäjän omasta hinnasta.",
    "methodLink": "Miten vertailemme",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 tuntia, josta moottorikelkalla noin 2 tuntia",
        "age": "6 vuotta. Kuljettajan on oltava vähintään 18-vuotias, ja hänellä on oltava henkilöauton ajokortti (B). Alle 15-vuotiaat istuvat oppaan vetämässä reessä, 15 vuotta täyttäneet ja vähintään 140 cm pitkät kelkan kyydissä.",
        "group": "Enintään 8 asiakasta, 4 kelkkaa opasta kohden ja 2 henkeä kelkassa",
        "notFor": [
          "Alle 6-vuotiaat",
          "Raskaana olevat ja ne, joilla on selkä-, niska- tai muita tuki- ja liikuntaelinvaivoja",
          "Kelkan ajaminen ilman henkilöauton ajokorttia (B) tai alle 18-vuotiaana",
          "Ne, jotka haluavat varmasti nähdä revontulet. Järjestäjä ei lupaa niitä",
          "Ne, jotka eivät halua vastata vahingoista. Kuljettajan omavastuu on enintään 950 € kelkkaa kohden (vapaaehtoinen lisäturva laskee sen nollaan)"
        ]
      },
      "lev-husky-safari": {
        "duration": "Noin 3 tuntia. Nouto Levin keskustasta (Hissitie 11) ja paluu samaan paikkaan",
        "age": "4 vuotta. Aikuisen hinta 13-vuotiaasta alkaen.",
        "group": null,
        "notFor": [
          "Alle 4-vuotiaat",
          "Ne, jotka haluavat oman valjakon jaetun reen hinnalla. Kaksi henkeä jakaa valjakon ja vaihtaa ohjastajaa puolivälissä, ja yksin ajaminen maksaa enemmän",
          "Ne, jotka haluavat varata samalle päivälle. Varaus on yleensä tehtävä ja vahvistettava edellisenä päivänä klo 18.00 mennessä"
        ]
      },
      "ruk-husky": {
        "duration": "2 tuntia, josta reessä noin tunti",
        "age": "Ohjastajan on oltava yli 15-vuotias, nuoremmat ovat kyydissä matkustajina (lapsilippu 1–14-vuotiaille)",
        "group": "4–10 henkeä",
        "notFor": [
          "Ne, jotka eivät pysty fyysisesti ohjaamaan ja hallitsemaan koiravaljakkoa ohjeiden mukaan",
          "Reen ohjastaminen, jos et ole yli 15-vuotias",
          "Ne, joille lähdön pitää olla varma. Jos edellisenä päivänä klo 16.00 mennessä varanneita on yhteensä alle 4, retki perutaan ja maksu palautetaan",
          "Ne, joilla ei ole talvivaatteita. Lämpimät talvivaatteet eivät sisälly hintaan"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 tuntia, josta ajoa noin 4–5 tuntia",
        "age": "13 vuotta. Kuljettajan on oltava vähintään 18-vuotias, ja hänellä on oltava henkilöauton ajokortti (B). Vähintään 140 cm pitkä matkustaja maksaa aikuisen hinnan.",
        "group": "Vähintään 2 täyttä hintaa maksavaa aikuista; enimmäismäärää ei kerrottu",
        "notFor": [
          "Alle 13-vuotiaat",
          "Raskaana olevat ja ne, joiden tuki- ja liikuntaelimistö on hauras (järjestäjä ei suosittele)",
          "Kelkan ajaminen ilman henkilöauton ajokorttia (B) tai alle 18-vuotiaana",
          "Ne, jotka eivät halua vastata vahingoista. Omavastuu on enintään 990 € henkilöä ja kelkkaa kohden, 20 euron vakuutuksella 150 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 tuntia, bussilla noin 200 km",
        "age": null,
        "group": null,
        "notFor": [
          "Ne, jotka haluavat varmasti nähdä revontulet. Järjestäjä ei voi luvata niitä",
          "Pienet lapset vanhempien harkinnan mukaan. Retkellä ollaan ulkona, ja se päättyy myöhään"
        ]
      }
    },
    "page": {
      "metaTitle": "Miten vertailemme Lapin retkiä, lähteet ja lukupäivät",
      "metaDescription": "Tarkistetun retken luvut on luettu järjestäjän omalta sivulta, ja lukupäivä näkyy. Mitä ”ei kerrottu” tarkoittaa, miten järjestys syntyy ja mistä saamme rahaa.",
      "breadcrumb": "Miten vertailemme",
      "eyebrow": "Menetelmä",
      "h1": "Miten vertailemme retkiä",
      "lead": "Luku, jota ei voi tarkistaa, on arvaus. Tarkistetuilla retkillä jokaisen luvun vieressä kerrotaan, mistä ja milloin se luettiin.",
      "sections": [
        {
          "q": "Mistä luvut tulevat?",
          "a": "Järjestäjän omalta sivulta, ja lukupäivä näkyy.",
          "body": [
            "Avaamme varausnapin takana olevan retken ja katsomme, kuka sen järjestää. Sitten etsimme saman retken järjestäjän omalta sivulta ja luemme sieltä hinnan, keston, ikärajat, ryhmäkoon ja järjestäjän omat ehdot.",
            "Sivuston osoite ja lukupäivä ovat lukujen vieressä. Emme täydennä puuttuvia tietoja varauspalveluista, arvosteluista emmekä muistista."
          ]
        },
        {
          "q": "Mitä ”ei kerrottu” tarkoittaa?",
          "a": "Järjestäjä ei kerro asiaa omalla sivullaan.",
          "body": [
            "Jos järjestäjän sivulla ei ole ryhmäkokoa, kortissa lukee ”ei kerrottu”. Emme arvaa tyypillistä lukua järjestäjän puolesta.",
            "Jos tieto on sinulle tärkeä, kysy sitä järjestäjältä ennen varausta."
          ]
        },
        {
          "q": "Miksi hinta joskus puuttuu?",
          "a": "Näytämme hinnan seitsemän päivää lukupäivästä.",
          "body": [
            "Hinnat vaihtuvat kauden ja päivän mukaan. Seitsemän päivän jälkeen hintarivi ohjaa järjestäjän sivulle vanhan luvun sijaan.",
            "Varausnappi avaa GetYourGuiden. Siellä hinta voi olla eri kuin järjestäjän omalla sivulla, ja maksat varaussivulla näkyvän hinnan."
          ]
        },
        {
          "q": "Miten päätämme, kenelle retki ei sovi?",
          "a": "Vain järjestäjän omien ehtojen perusteella.",
          "body": [
            "Ikärajat, ajokortit, raskaus, terveys ja ryhmän vähimmäiskoko tulevat siitä, mitä järjestäjä kirjoittaa. Jos järjestäjä vain neuvoo välttämään jotakin, kerromme sen neuvona emmekä kieltona.",
            "Emme lisää omia rajoituksia. Jos ehto puuttuu, järjestäjä ei ole kertonut sitä."
          ]
        },
        {
          "q": "Miten järjestys syntyy?",
          "a": "Ensin kausi, sitten toimituksen valinta. Ei koskaan provision mukaan.",
          "body": [
            "Kohdesivulla meneillään olevan kauden retket ovat ensin, ja niiden järjestyksen valitsee toimitus.",
            "Jos kohdesivulla on maksettu kumppanikortti, se on merkitty kumppaniksi, ja sillä on kiinteä paikka ensimmäisen retken jälkeen. Provisio ei siirrä yhtään retkeä listalla ylös eikä alas."
          ]
        },
        {
          "q": "Mistä saamme rahaa?",
          "a": "Provisiosta, kun varaat linkkimme kautta.",
          "body": [
            "Kun varaat linkkimme kautta, GetYourGuide maksaa meille provision. Sinä maksat saman hinnan kuin GetYourGuiden omalla sivulla.",
            "Provisio ei muuta näyttämiämme lukuja eikä sitä, mitä kirjoitamme kohtaan ”Ei sovi”."
          ]
        }
      ],
      "correctionH2": "Onko retkesi tiedoissa virhe?",
      "correctionA": "Kerro meille, niin tarkistamme sen omalta sivultasi.",
      "correctionPre": "Lähetä retken nimi, oikea tieto ja linkki sivullesi osoitteeseen ",
      "correctionPost": ". Luemme sivusi uudelleen ja päivitämme kortin uudella lukupäivällä.",
      "correctionForm": "Voit käyttää myös jokaisen sivun alalaidan ”Huomasitko virheen?” -lomaketta.",
      "checkedH2": "Retket, joiden tiedot on tarkistettu",
      "checkedLead": "Näissä korteissa luvut on luettu järjestäjän omalta sivulta, ja lukupäivä näkyy. Muissa korteissa on toimituksen kuvaus ilman lukukohtaista lähdettä.",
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
    metaDescription: 'Miten LaPeso Oy (LaplandActivities) käsittelee henkilötietoja: uutiskirjeen tilaukset, analytiikka ja kumppanuusevästeet. GDPR- ja ePrivacy-yhteensopiva.',
  },
  terms: {
    metaTitle: 'Käyttöehdot',
    metaDescription: 'Sivuston laplandactivities.fi käyttöehdot: sisältö ja käyttöoikeudet, kumppanuuslinkkien ilmoitus, vastuut ja toimitukselliset periaatteet. LaPeso Oy, Suomi.',
  },
  cookie: {
    metaTitle: 'Evästekäytäntö',
    metaDescription: 'Mitä evästeitä laplandactivities.fi asettaa, mihin niitä käytetään ja miten muutat suostumustasi. LaPeso Oy:n GDPR- ja ePrivacy-mukainen evästeseloste.',
  },
  notFound: {
    metaTitle: '404',
    h2: 'Eksyitkö tunturiin?',
    body: 'Tätä sivua ei ole olemassa. Ehkä revontulet siirsivät sen.',
    backCta: 'Takaisin etusivulle',
  },
};

// ---------- GERMAN ----------

export default fi
