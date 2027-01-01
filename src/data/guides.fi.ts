// Suomenkielinen kausi- ja suunnitteluopas kohde- ja kategoriasivuille.
// Kirjoitettu suomeksi, ei käännetty konekielisesti englannista: samat faktat,
// suomalaisen lukijan sanajärjestys ja mittayksiköt. Faktapohja on
// src/data/destinations.ts, categories.ts ja activities.ts — ei keksittyjä
// hintoja, kävijämääriä eikä lämpötiloja.

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi kausi kerrallaan',
      seasonWinter: "Marraskuusta maaliskuuhun voit ajaa moottorikelkalla, huskyilla ja poroilla, pilkkiä ja lähteä katsomaan revontulia. Joulukuussa päivä on hyvin lyhyt, joten pimeää on paljon. Joulu ja uusivuosi ovat vuoden vilkkaimmat viikot.",
      seasonSummer: 'Kesällä on valoisaa koko yön. Huskytarhoilla voit tavata koiria ja pentuja. Arktikum on auki ympäri vuoden. SantaPark on kesällä auki heinäkuun alusta elokuun puoliväliin. Syyskuussa on ruska, ja revontulia voi taas nähdä.',
      planTitle: 'Suunnittele matka Rovaniemelle',
      planGetting: "Lento Helsingistä kestää reilun tunnin. Yöjuna on perillä aamulla. Moni husky- ja poroyritys on noin 20 minuutin ajomatkan päässä ja hakee sinut hotellilta. Autoa et siis välttämättä tarvitse.",
      planStay: "Kaksi tai kolme yötä riittää. Ehdit käydä Joulupukin pajakylässä, tehdä yhden pitkän retken ja lähteä illalla katsomaan revontulia. Varaa joulukuun ja helmi- ja maaliskuun retket ajoissa. Napapiirin voi ylittää maksutta. Todistus siitä maksaa muutaman euron.",
    },
    levi: {
      seasonsTitle: 'Levi kausi kerrallaan',
      seasonWinter: "Levillä on 44 rinnettä ja 26 hissiä. Niistä kaksi on gondoleita. Marraskuussa täällä ajetaan pujottelun maailmancup. Voit myös ajaa huskyilla ja kelkalla, käydä porotilalla ja lähteä katsomaan revontulia.",
      seasonSummer: "Kesällä gondoli vie pyöräilijät ja vaeltajat tunturiin. Golfia voi pelata keskellä yötä, sillä aurinko ei laske. Talven ladut ovat kesällä kävely- ja juoksureittejä.",
      planTitle: 'Suunnittele matka Leville',
      planGetting: 'Kittilän lentoasemalta on Leville noin 15 minuuttia. Kylässä voit kävellä joka paikkaan. Autoa tarvitset vain, jos haluat käydä esimerkiksi Ylläksellä.',
      planStay: "Varaa kolmesta viiteen yötä, jos haluat lasketella ja lähteä retkelle. Rinteen vieressä olevat huoneet ja huskyretket täyttyvät ensin jouluna ja maaliskuun hiihtolomilla. Hissilipun ja sukset saat helposti paikan päältä.",
    },
    yllas: {
      seasonsTitle: 'Ylläs kausi kerrallaan',
      seasonWinter: 'Ylläksellä on 63 rinnettä, ja pisin on kolme kilometriä. Latuja on noin 300 kilometriä. Kylät ovat pieniä, joten taivas on pimeä ja revontulet näkyvät hyvin.',
      seasonSummer: "Kesällä voit vaeltaa Pallas-Yllästunturin kansallispuistossa. Reitit kulkevat tunturissa, metsässä ja pitkospuilla suon yli. Loppukesällä metsässä on marjoja ja sieniä, ja syyskuussa on ruska.",
      planTitle: 'Suunnittele matka Ylläkselle',
      planGetting: "Kittilän lentoasemalta on noin 35 minuuttia Ylläsjärvelle ja 50 minuuttia Äkäslompoloon. Kylät ovat tunturin eri puolilla, joten valitse kylä ennen varausta. Äkäslompolo on rauhallisempi. Auto helpottaa liikkumista.",
      planStay: 'Valitse Ylläs, jos haluat rauhaa, pimeän taivaan ja pitkiä latuja. Varaa vähintään kolme yötä. Maaliskuussa on paljon lunta ja valoisa päivä.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä kausi kerrallaan',
      seasonWinter: "Revontulia voi nähdä syyskuusta huhtikuuhun. Keskitalvella päivä on lyhyt. Voit ajaa kelkalla erämaassa, lasketella ja käydä Kiilopään savusaunassa. Saunan vieressä on avanto.",
      seasonSummer: 'Urho Kekkosen kansallispuisto alkaa kylän reunalta. Reitit ja autiotuvat ovat maksuttomia. Tankavaarassa voit huuhtoa kultaa ja pitää löytämäsi hiput. Kirkkoniemestä Norjasta pääset pyytämään kuningasrapuja.',
      planTitle: 'Suunnittele matka Saariselälle',
      planGetting: 'Lennä Ivaloon. Sieltä on 25 kilometriä. Kylässä voit kävellä joka paikkaan. Tankavaaraan ja Kiilopäälle tarvitset auton tai retken, johon kuuluu kyyti. Inariin voit tehdä päiväretken.',
      planStay: 'Kolmessa yössä ehdit tehdä pitkän vaelluksen tai kelkkaretken, katsoa revontulia ja käydä savusaunassa. Varaa kuningasrapuretkeen koko päivä. Autiotupaa ei voi varata. Se, joka tulee ensin, saa paikan.',
    },
    inari: {
      seasonsTitle: 'Inari kausi kerrallaan',
      seasonWinter: "Talvella on hiljaista ja pimeää, joten revontulet näkyvät hyvin. Saamelaismuseo Siidassa menee puoli päivää. Voit käydä poroperheen luona ja kuulla heidän työstään.",
      seasonSummer: "Kesällä voit lähteä veneellä Inarijärvelle ja nähdä Ukonsaaren, joka on saamelaisten pyhä paikka. Voit myös meloa yöllä, sillä aurinko ei laske. Pielpajärven erämaakirkolle kävelet vanhan metsän läpi. Hilla kypsyy heinäkuun lopussa.",
      planTitle: 'Suunnittele matka Inariin',
      planGetting: 'Ivalon lentoasemalta on noin 45 minuuttia. Kylässä voit kävellä, mutta moni paikka on kauempana järven rannalla. Autosta on hyötyä. Moni käy samalla matkalla myös Saariselällä.',
      planStay: 'Varaa Siidaan vähintään puoli päivää. Loka–toukokuussa se on sunnuntaisin kiinni. Veneretkiä on vain kesäkuusta syyskuuhun. Inari sopii sinulle, jos haluat tutustua saamelaiskulttuuriin ja olla rauhassa. Hiihtokeskusta täällä ei ole.',
    },
    ruka: {
      seasonsTitle: 'Ruka kausi kerrallaan',
      seasonWinter: 'Rukalla voi lasketella lokakuusta toukokuuhun, sillä lunta säilötään kesän yli. Rinteitä on 41 ja hissejä 22, ja kylä on rinteiden vieressä. Voit myös ajaa kelkalla ja huskyilla. Korouomassa kiivetään jäätyneillä putouksilla.',
      seasonSummer: 'Kesällä voit katsella karhuja kojusta ja laskea koskea Kitkajoella. Karhunkierros on 81 kilometrin vaellusreitti Oulangan kansallispuistossa. Rinteissä voi ajaa maastopyörällä.',
      planTitle: 'Suunnittele matka Rukalle',
      planGetting: 'Kuusamon lentoasemalta on Rukalle 27 kilometriä, autolla noin puoli tuntia. Ruka on Kuusamossa, aivan Lapin rajan eteläpuolella. Vuokraa auto, jos haluat käydä Oulangassa, Korouomassa tai karhukojuilla.',
      planStay: 'Jos lasket, majoitu rinteen vieressä. Silloin et tarvitse autoa. Varaa karhukoju kuukausia ennen. Karhunkierroksella on myös 12 kilometrin reitti, jonka kävelet yhdessä päivässä.',
    },
    posio: {
      seasonsTitle: 'Posio kausi kerrallaan',
      seasonWinter: 'Tammikuusta maaliskuuhun Riisitunturin puut ovat paksun lumen peitossa. Korouoman kanjonissa on jäätyneitä putouksia, joista korkeimmat ovat noin 40 metriä. Molempiin kävelet päivässä. Lähde aamulla, sillä päivä on lyhyt.',
      seasonSummer: 'Kesällä voit vaeltaa Korouomassa ja kävellä Riisitunturille katsomaan järviä. Sateella voit käydä Pentikin galleriassa ja tehtaanmyymälässä.',
      planTitle: 'Suunnittele matka Posiolle',
      planGetting: 'Tarvitset auton. Rovaniemeltä on noin kaksi tuntia ja Rukalta noin tunti. Voit tehdä päiväretken kummastakin.',
      planStay: "Yksi päivä riittää kansallispuistoon tai kanjoniin ja Pentikin myymälään. Ota ruokaa ja vettä mukaan, sillä kahviloita on vähän. Lumisia puita näet parhaiten tammikuusta maaliskuuhun.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haaparanta ja Kemi kausi kerrallaan',
      seasonWinter: 'Kemistä pääset jäänmurtaja Sammon kyytiin. Meressä voi kellua pelastuspuvussa, jos on vähintään 140 cm pitkä. LumiLinnan alueella on lumihalli, joka on auki koko vuoden, ja talvella lumipuisto. Lumilinnaa ei enää rakenneta.',
      seasonSummer: 'Kukkolankoskella näet, miten siikaa nostetaan pitkävartisella haavilla. Tornionjoessa kalastetaan lohta. Green Zone Golfissa pelaat kierroksen aikana Suomessa ja Ruotsissa.',
      planTitle: 'Suunnittele matka Tornioon',
      planGetting: "Kemi-Tornion lentoasemalta on Kemiin noin 10 minuuttia ja Tornioon noin 25 minuuttia. Torniosta kävelet rajan yli Haaparannalle Ruotsiin.",
      planStay: "Yksi tai kaksi yötä riittää. Talvella ehdit jäänmurtajalle ja lumipuistoon. Kesällä ehdit joelle ja pelaamaan golfia. Haaparannan IKEA on aivan rajan vieressä.",
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto kausi kerrallaan',
      seasonWinter: 'Pyhällä on jyrkkiä rinteitä ja loivia rinteitä lapsille. Luostolta lumijuna vie Lampivaaran ametistikaivokselle. Kylien välissä on kansallispuisto, jossa voi hiihtää.',
      seasonSummer: "Kesällä voit kävellä Isokurun rotkoon, joka on noin 220 metriä syvä. Reitillä on pitkospuita ja portaita. Ametistikaivoksella saat kaivaa itse ja pitää yhden kiven.",
      planTitle: 'Suunnittele matka Pyhä-Luostolle',
      planGetting: 'Rovaniemen lentoasemalta on noin 1,5 tuntia. Pyhä ja Luosto ovat kaksi eri kylää, ja niiden välillä ajaa noin puoli tuntia. Valitse kylä ennen varausta.',
      planStay: 'Valitse Pyhä, jos haluat lasketella. Valitse Luosto, jos haluat kävellä ja kaivaa ametisteja. Kaksi tai kolme yötä riittää. Molemmista kylistä lähtee merkittyjä reittejä kansallispuistoon.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi kausi kerrallaan',
      seasonWinter: 'Voit pilkkiä järvellä lähellä keskustaa ja ajaa itse huskyvaljakkoa. Joulupukin Pikkukylässä tapaat Joulupukin. Suomutunturin rinteille on noin 40 minuuttia autolla.',
      seasonSummer: "Kaupungin kaduilla on isoja puuveistoksia. Niitä on tehty kansainvälisellä puunveistoviikolla vuodesta 1985. Järvellä voit veneillä ja kalastaa.",
      planTitle: 'Suunnittele matka Kemijärvelle',
      planGetting: "Yksi yöjuna päivässä ajaa Helsingistä Kemijärvelle asti. Rovaniemeltä ajat autolla noin tunnin. Pyhälle on 50 kilometriä.",
      planStay: 'Kemijärvi sopii sinulle, jos tulet junalla ja haluat rauhaa. Pyhälle ja Suomulle on lyhyt ajomatka. Yksi tai kaksi yötä riittää.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'Mikä seikkailu sopii sinulle?',
      covers: 'Vertaa kestoa, hintaa ja vaatimuksia, ja valitse omasi.',
      kortit: {
        kelkka: { nimi: 'Moottorikelkkasafari', lause: 'Ajat itse oppaan perässä metsään tai tunturiin.', lapset: '4–12-vuotiaat istuvat oppaan reessä', vaaditaan: 'Ajaja on täyttänyt 18 vuotta, ja hänellä on B-ajokortti', nappi: 'Katso {n} kelkkaretkeä' },
        karting: { nimi: 'Jääkarting', lause: 'Jääkartingissa ajat nastarenkailla jäisellä radalla.', lapset: 'Ajaja on Levillä yli 145 cm ja Rovaniemellä yli 150 cm pitkä', vaaditaan: 'Ajokorttia ei tarvita', nappi: 'Katso {n} jääkartingretkeä' },
        pilkki: { nimi: 'Pilkkiminen', lause: 'Opas kairaa avannon ja keittää kahvit nuotiolla.', lapset: 'Rovaniemellä vähintään 4-vuotiaat', vaaditaan: 'Kalastuslupaa ei tarvita', nappi: 'Katso {n} kalastusretkeä' },
        murtaja: { nimi: 'Jäänmurtaja', lause: 'Jäänmurtaja rikkoo Perämeren jäätä, ja pääset kellumaan avantoon.', lapset: 'Kellumaan pääsee, kun pituutta on vähintään 140 cm', vaaditaan: 'Laivalla pitää päästä liikkumaan itse', nappi: 'Katso {n} jäänmurtajaretkeä' },
        putous: { nimi: 'Korouoman jääputoukset', lause: 'Korouomassa kävelet rotkoon, jonka seinillä putoukset ovat jäässä.', lapset: 'Vähintään 8-vuotiaat', vaaditaan: 'Kävelyä noin 5 kilometriä', nappi: 'Katso Posion talviretket' },
        lumihotelli: { nimi: 'Yö lumihotellissa', lause: 'Lumihotellissa nukut makuupussissa huoneessa, joka on tehty lumesta.', lapset: 'Ei suositella alle 5-vuotiaille', vaaditaan: 'Huoneessa on 0–5 astetta pakkasta', nappi: 'Katso vapaat yöt' },
      },
      whenToGo: 'Useimmat retket ovat marraskuusta huhtikuuhun, kun lunta ja jäätä on tarpeeksi. Koskea lasketaan kesällä Kitkajoella.',
      chooseTitle: 'Pakkaa nämä mukaan',
      choosing: 'Haalarin saat järjestäjältä, mutta lämpö riippuu siitä, mitä puet sen alle.',
      saatOtsikko: 'Saat järjestäjältä',
      saat: ['Lämpöhaalari', 'Talvikengät', 'Kypärä kelkkaretkelle', 'Usein käsineet ja villasukat'],
      otatOtsikko: 'Ota itse mukaan',
      otat: ['Merinokerrasto', 'Fleece tai villapaita', 'Ohut pipo, joka mahtuu kypärän alle', 'Ajokortti, jos ajat kelkkaa', 'Puhelin sisätaskuun, sillä akku tyhjenee pakkasessa'],
      // Ota mukaan -tiedot ovat otat-listassa, joten kappaletta ei ole.
      bring: '',
      kysymykset: {
        hinta: { q: 'Mitä moottorikelkkasafari maksaa Lapissa?', a: 'Halvin moottorikelkkasafari Lapissa maksaa {hinta} aikuiselta. Hintaan vaikuttavat retken pituus ja se, ajatko kelkkaa yksin vai kaksin.' },
        kortti: { q: 'Tarvitseeko moottorikelkkaan ajokortin?', a: 'Tarvitsee. Ajajan pitää olla 18 vuotta täyttänyt, ja hänellä pitää olla voimassa oleva ajokortti. Henkilöauton B-kortti riittää.' },
        lapset: { q: 'Pääsevätkö lapset moottorikelkkasafarille?', a: 'Pääsevät. 4–12-vuotiaat istuvat yleensä reessä oppaan kelkan perässä. Kelkan kyytiin pääsee, kun pituutta on vähintään 140 cm. Alle 4-vuotiaita ei oteta mukaan. Yrityksillä on eroja, joten tarkista ikäraja ennen varausta.' },
        milloin: { q: 'Milloin Lapissa pääsee moottorikelkkailemaan?', a: 'Moottorikelkkailu Lapissa alkaa yleensä marraskuussa ja jatkuu huhtikuulle. Rovaniemellä kausi on joulukuusta maaliskuuhun.' },
      },
    },
    animals: {
      coversTitle: 'Arktisten eläinten kohtaaminen',
      covers: 'Voit ajaa huskyilla, käydä koiratarhalla ja porotilalla tai katsella karhuja kojusta Kuusamossa. Ranuan eläinpuistossa näet jääkarhuja, ilveksiä ja ahmoja. Inarissa voit vierailla saamelaisen poroperheen luona.',
      whenToGo: "Reellä ajetaan marraskuusta huhtikuuhun, kun maassa on lunta. Koiratarhat ovat auki myös kesällä. Karhuja katsellaan keväästä alkusyksyyn.",
      chooseTitle: 'Eläinelämyksen valinta',
      choosing: 'Päätä ensin, haluatko ajaa itse vai istua kyydissä. Jos ajat itse, kaksi ihmistä jakaa yleensä reen ja vaihtaa välillä paikkaa. Lyhyt ajelu ja tilavierailu sopivat pienille lapsille. Porolla ajetaan hitaasti ja rauhallisesti.',
      bring: 'Saat haalarin rekiajeluun. Ota hanskat, joilla voit käyttää kameraa. Karhukojussa istut monta tuntia paikallasi, joten pue lämpimästi. Salamaa ei saa käyttää.',
    },
    'northern-lights': {
      coversTitle: 'Näin revontuliretki toimii Lapissa',
      covers: "Opas katsoo ennustetta ja vie sinut paikkaan, jossa taivas on kirkas. Voit lähteä bussilla, moottorikelkalla tai lumikengillä. Valokuvausretkellä opas auttaa kameran kanssa.",
      whenToGo: "Revontulia voi nähdä syyskuusta huhtikuuhun. Taivaan pitää olla pimeä ja kirkas. Yhtenä iltana niitä ei aina näy, joten varaa matkaan kaksi tai kolme iltaa.",
      chooseTitle: 'Revontuliretken valinta',
      choosing: "Valitse bussi, jos sää on epävarma. Bussilla opas voi ajaa kauas kirkkaan taivaan perässä. Valitse valokuvausretki, jos haluat hyviä kuvia. Lumikengillä ja kelkalla pääset hiljaiseen paikkaan, mutta et yhtä kauas.",
      bring: "Seisot ulkona pitkään, joten pue enemmän kuin päivällä. Kysy, saatko haalarin. Ota villasukat, lämpimät hanskat ja vara-akku. Kamera tarvitsee jalustan. Älä käytä kirkasta lamppua, sillä se häiritsee muita.",
    },
    'winter-sports': {
      coversTitle: 'Laskettelu ja lumilajit Lapissa',
      covers: "Voit lasketella Levillä, Ylläksellä, Saariselällä, Rukalla, Pyhällä, Luostolla, Suomulla ja Rovaniemen Ounasvaaralla. Voit myös hiihtää, kävellä lumikengillä ja ajaa läskipyörällä.",
      whenToGo: 'Ruka ja Levi avaavat rinteitä jo lokakuussa. Useimmissa paikoissa voi lasketella marras- tai joulukuusta huhtikuuhun. Maaliskuussa ja huhtikuussa on paljon lunta ja valoisa päivä.',
      chooseTitle: 'Hiihtokeskuksen valinta',
      choosing: 'Levi on vartin päässä lentoasemalta, ja siellä on eniten iltaelämää. Ylläksellä on pitkät rinteet ja paljon latuja. Rukalla majoitut rinteiden vieressä. Pyhä sopii perheille. Ounasvaaralle pääset Rovaniemen keskustasta, ja Suomulla on hiljaista.',
      bring: "Sukset ja laudan voit vuokrata jokaisesta keskuksesta. Ota laskettelulasit ja kasvosuoja, sillä tunturissa tuulee. Katso latujen kunto ennen lähtöä.",
    },
    wellness: {
      coversTitle: 'Sauna ja arktinen hyvinvointi',
      covers: 'Kiilopään savusaunaa lämmitetään tuntikausia, ja löyly on pehmeä. Saunan jälkeen voit käydä avannossa. Kellunnassa saat pelastuspuvun ja kellut jäiden keskellä kuivana.',
      whenToGo: "Saunaan pääset ympäri vuoden. Avanto ja kellunta ovat talvella. Savusauna on auki vain tiettyinä aikoina, joten tarkista ne ennen lähtöä.",
      chooseTitle: 'Saunaelämyksen valinta',
      choosing: 'Valitse savusauna, jos haluat kokeilla vanhaa tapaa saunoa. Avantoon ei ole pakko mennä. Valitse kellunta, jos haluat jäiseen veteen mutta et halua kastua.',
      bring: 'Ota uima-asu ja pyyhe. Usein ne voi myös vuokrata. Kysy, käytetäänkö saunassa uima-asua. Varaa aikaa, jotta ehdit jäähtyä rauhassa.',
    },
    culture: {
      coversTitle: 'Saamelaisperintö, joulupukki ja arktinen tarina',
      covers: "Inarissa voit käydä saamelaismuseo Siidassa ja Levillä Samilandissa. Rovaniemellä ovat Joulupukin pajakylä, SantaPark ja Arktikum. Talvella voit käydä lumikylässä.",
      whenToGo: 'Museot ovat auki ympäri vuoden, mutta Siida on loka–toukokuussa sunnuntaisin kiinni. SantaPark on auki 23.1.2027 asti ja taas 2.7.–14.8.2027. Lumikylät ovat auki joulukuusta huhtikuuhun. Tankavaarassa voit huuhtoa kultaa, ja Lampivaaran ametistikaivokselle pääset kesällä ja talvella.',
      chooseTitle: 'Kulttuurikohteen valinta',
      choosing: 'Jos haluat oppia saamelaisista, mene Siidaan ja poroperheen luo Inariin. Lasten kanssa mene Joulupukin pajakylään tai SantaParkiin. Arktikumissa kerrotaan revontulista ja elämästä pohjoisessa.',
      bring: 'Varaa Siidaan vähintään puoli päivää. Lumikylässä on sisälläkin pakkasta, joten pidä ulkovaatteet päällä. Tankavaarassa saat pitää löytämäsi kullan. Lampivaarassa saat pitää yhden ametistin.',
    },
    summer: {
      coversTitle: 'Lappi valoisina kuukausina',
      covers: 'Voit vaeltaa kansallispuistoissa lyhyistä reiteistä 81 kilometrin Karhunkierrokseen. Voit meloa Inarijärvellä yöllä, ajaa maastopyörällä Levillä ja pelata golfia, kun aurinko ei laske.',
      whenToGo: 'Kesä on kesäkuusta elokuuhun. Juhannuksena aurinko ei laske. Hillat kypsyvät heinäkuun lopussa. Syyskuussa on ruska ja vähän hyttysiä, ja revontulia voi taas nähdä.',
      chooseTitle: 'Kesämatkan valinta',
      choosing: 'Päiväretkelle voit lähteä kylästä ilman lupaa. Pitkälle vaellukselle tarvitset kartan ja suunnitelman. Autiotuvat ovat maksuttomia, mutta niitä ei voi varata. Koskelle ja ensimmäiselle melontaretkelle kannattaa ottaa opas.',
      bring: 'Hyttysiä on eniten heinäkuussa. Ota karkotetta ja hyttysverkko. Ota unimaski, sillä yöllä on valoisaa. Kenkien pitää kestää vettä, sillä pitkospuut voivat olla märkiä.',
    },
    food: {
      coversTitle: 'Syöminen pohjoisessa',
      covers: "Kodassa ruoka tehdään avotulella. Usein tarjolla on poroa, kalaa ja leipää. Voit myös lähteä oppaan kanssa keräämään marjoja ja sieniä. Kukkolankoskella saat siikaa, joka on nostettu koskesta.",
      whenToGo: "Nuotiolla syödään ympäri vuoden. Marjoja on heinäkuusta ja sieniä elokuusta. Siikaa nostetaan Kukkolankoskella kesällä.",
      chooseTitle: 'Ruokaelämyksen valinta',
      choosing: 'Kotaillallisella kaikki syövät yleensä samaa ruokaa, ja illassa menee muutama tunti. Marjaretkellä opas kertoo, mitä voi syödä turvallisesti. Et tarvitse hyvää kuntoa kumpaankaan.',
      bring: "Kerro allergioista, kun varaat. Pue lämpimästi, sillä kodassa on kylmä, jos istut kaukana tulesta. Marjoja ja sieniä saat kerätä metsästä ilman lupaa.",
    },
    fishing: {
      coversTitle: 'Kalastusta kolmenlaisessa vedessä',
      covers: "Talvella voit pilkkiä järven jäällä. Kesällä voit kalastaa lohta Tornionjoella, mutta tarvitset luvan. Norjan Kirkkoniemessä pääset pyytämään kuningasrapuja. Luvat ja säännöt ovat kalastusoppaassamme.",
      whenToGo: "Pilkkiä voi joulukuusta huhtikuuhun. Lohta saa kalastaa vain osan kesästä, ja päivät päätetään joka vuosi. Kuningasrapuretkiä on kesällä ja talvella.",
      chooseTitle: 'Kalastusretken valinta',
      choosing: "Pilkkiretki on helpoin. Opas tekee reiän jäähän, tuo välineet ja tarjoaa usein ruokaa nuotiolla. Lohen kalastus vaatii luvan ja kokemusta. Kuningasrapuretkellä ajat veneellä tai kelkalla ja syöt ravut lopuksi.",
      bring: 'Opastetulla retkellä saat välineet. Jos kalastat itse, tarkista säännöt ennen lähtöä. Ne muuttuvat joka vuosi. Ilman opasta mene jäälle vain, jos tiedät, että se kestää.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'Miten kymmenen kohdetta eroaa toisistaan',
      lead: 'Rovaniemellä on eniten retkiä, ja sinne pääset lentäen ja yöjunalla. Levillä ja Rukalla majoitut rinteiden lähellä. Ylläs ja Saariselkä ovat rauhallisempia. Inarissa voit tutustua saamelaiskulttuuriin. Posio, Tornio ja Kemijärvi sopivat, jos haluat välttää ruuhkaa.',
      note: "Matkat ovat pitkiä. Kahden paikan välillä voi olla kaksi tuntia ajoa. Lyhyellä lomalla valitse yksi paikka. Viikossa ehdit kahteen.",
    },
    catList: {
      leadTitle: 'Valinta tekemisen eikä paikan mukaan',
      lead: 'Valitse ensin tekeminen ja sitten paikka. Jokaisella sivulla kerrotaan, milloin retkiä on, miten ne eroavat ja mitä otat mukaan.',
      note: 'Lunta ja jäätä on marraskuusta huhtikuuhun. Vaeltaa ja meloa voi kesäkuusta elokuuhun. Revontulia voi nähdä syyskuusta huhtikuuhun. Karhuja katsellaan kesällä.',
    },
  },
};

export default guides;
