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
      seasonWinter: "Marraskuusta maaliskuuhun joki on jäässä, lunta riittää ja koko talviohjelma on auki. Tarjolla on kelkkasafareita, husky- ja poroajeluja, pilkkimistä ja revontuliretkiä. Keskitalvella aurinko käy tuskin horisontin yläpuolella, ja juuri siksi revontulet näkyvät täällä hyvin. Joulu ja uudenvuoden viikko ovat kaupungin vuoden ruuhkaisinta aikaa.",
      seasonSummer: 'Kesäkuusta elokuuhun lumi vaihtuu valoon, joka ei lopu yölläkään. Huskytarhat ovat auki kesävierailuille ja pentutapaamisille, Arktikum on auki ympäri vuoden, ja Kemijoen rannasta tulee kaupungin keskipiste. SantaPark on kesällä auki heinäkuun alusta elokuun puoliväliin. Syys-lokakuussa ruska värittää Ounasvaaran, kauden ensimmäiset revontulet palaavat ja poluilla on huomattavasti vähemmän väkeä.',
      planTitle: 'Suunnittele matka Rovaniemelle',
      planGetting: "Rovaniemelle on Lapin parhaat yhteydet. Suora lento Helsingistä kestää noin tunnin ja kaksikymmentä minuuttia, ja yöjuna saapuu aamulla. Suurin osa husky-, poro- ja revontuliretkien järjestäjistä on kahdenkymmenen minuutin ajomatkan päässä, ja retkiin kuuluu yleensä hotellikuljetus, joten auto ei ole täällä välttämätön.",
      planStay: "Kaksi tai kolme yötä riittää Joulupukin Pajakylään, yhteen isoon safariin ja revontuli-iltaan ilman kiirettä. Varaa joulukuun ja helmi–maaliskuun husky- ja kelkkaretket hyvissä ajoin. Napapiirin viivan ylitys ei maksa mitään, mutta ylitystodistus on muutaman euron hintainen matkamuisto. Sen saa Napapiirin matkailuneuvonnasta, Napapiirin tornista tai Joulutalon myymälästä, ei postista. Ounasvaara on tarpeeksi lähellä iltalaskettelua varten.",
    },
    levi: {
      seasonsTitle: 'Levi kausi kerrallaan',
      seasonWinter: "Levin pääasia on hiihtokausi, joka kestää marraskuun pimeydestä huhtikuun pitkiin valoisiin päiviin. Rinteitä on 44 ja hissejä 26, mukana kaksi gondolia. Alppihiihdon maailmancup avaa pujottelukautensa täällä joka marraskuu. Kun hissit ovat kiinni, voit lähteä kuvaamaan revontulia, huskysafarille tai moottorikelkalla porotilalle.",
      seasonSummer: "Kesällä gondoli kuljettaa laskettelijoiden sijaan Levi Bike Parkin pyöräilijöitä, ja vaeltajat pääsevät tunturiin. Golf keskiyön auringossa on paikallinen erikoisuus. Avauslyönti on lähellä keskiyötä, ja kierros pelataan täydessä päivänvalossa. Talven 230 kilometrin latuverkosto on lumettomana aikana kävely- ja juoksureitistö.",
      planTitle: 'Suunnittele matka Leville',
      planGetting: 'Kittilän kentältä olet perillä noin viidessätoista minuutissa. Kylä on Levitunturin juurella, ja sen kävelee läpi, joten useimmat jättävät vuokra-auton väliin, ellei ohjelmassa ole päiväretkiä Ylläkselle tai Kittilän suuntaan.',
      planStay: "Levillä kannattaa viipyä pidempään kuin kaupunkilomalla. Kolme–viisi yötä riittää laskettelupäiviin, safariin ja vielä iltaan Hullussa Porossa. Rinteen vieressä olevat majoitukset ja parhaiten arvioidut huskylähdöt loppuvat ensin jouluviikolta ja maaliskuun hiihtolomilta. Hissiliput ja välinevuokraus järjestyvät helpommin paikan päällä kuin retket.",
    },
    yllas: {
      seasonsTitle: 'Ylläs kausi kerrallaan',
      seasonWinter: 'Kaksi kylää on saman tunturin eri puolilla. Rinteitä on yhteensä 63, ja mukana ovat Suomen pisimmät, kolmen kilometrin laskut. Ympärillä on noin 300 kilometriä hoidettua latua, joka ulottuu Pallas-Yllästunturin kansallispuistoon. Taivas on täällä pimeä ja avoin, minkä vuoksi revontuliretket lähtevät itse tunturilta eivätkä valaistusta kylästä.',
      seasonSummer: "Kun ladut sulavat, sama kansallispuisto muuttuu vaellusmaastoksi. Merkityt reitit kulkevat avotunturissa, vanhassa kuusikossa ja pitkospuilla suon yli. Loppukesä on marja- ja sieniaikaa, ja syksyllä ruska värittää rinteet ennen ensilunta. Kesällä Ylläs on paljon hiljaisempi kuin hiihtoviikoilla.",
      planTitle: 'Suunnittele matka Ylläkselle',
      planGetting: "Kittilän lentoasemalta ajaa noin 35 minuuttia. Kylät ovat tunturin vastakkaisilla puolilla ja väliä on paljon, joten valitse puoli ennen varausta. Äkäslompolo on rauhallisempi, Ylläsjärvellä ovat baarit. Auto helpottaa liikkumista niiden välillä huomattavasti.",
      planStay: 'Valitse Ylläs Levin sijaan, jos haluat pimeän taivaan, kansallispuiston hiljaisuuden ja pitkät hiihtopäivät etkä yöelämää. Varaa vähintään kolme yötä. Jo latuverkoston takia kannattaa viipyä pidempäänkin. Maaliskuussa on sekä lunta että päivänvaloa, joten ladut ovat silloin parhaimmillaan.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä kausi kerrallaan',
      seasonWinter: "Tämä on Suomen pohjoisin hiihtokeskus, ja sen huomaa. Revontulia voi nähdä syyskuusta huhtikuuhun, ja keskitalven päivät ovat lyhyitä ja sinisiä. Kelkkasafarit suuntaavat suoraan erämaahan, ja Kiilopään savusauna avantoineen on paikallinen tapa eikä turisteille tehty lisä.",
      seasonSummer: 'Urho Kekkosen kansallispuisto alkaa kylän reunalta, ja sen merkityt reitit ja avoimet autiotuvat ovat maksutta käytössä. Kesä tarkoittaa pitkiä vaelluksia auringossa, joka ei laske, kullanhuuhdontaa Tankavaarassa, jossa jokainen löytämäsi hippu jää sinulle, ja kuningasrapusafareita rajan yli Kirkkoniemeen.',
      planTitle: 'Suunnittele matka Saariselälle',
      planGetting: 'Lennä Ivaloon ja aja noin puoli tuntia. Saariselän kylässä kaikki on kävelymatkan päässä, mutta kansallispuiston lähtöpaikat, Tankavaara ja Kiilopää ovat hajallaan, joten vuokraa auto tai valitse retket, joihin kuuluu kuljetus. Inari on riittävän lähellä päiväretkeksi.',
      planStay: 'Tule tänne, jos haluat erämaan ensin ja palvelut vasta sitten. Kolmessa yössä ehdit yhdelle pitkälle vaellukselle tai safarille, katsomaan revontulia ja savusaunaan. Norjan päiväretket ovat pitkiä, joten varaa kuningasrapusafarille kokonainen päivä. Autiotupiin majoitutaan saapumisjärjestyksessä, eikä niitä voi varata.',
    },
    inari: {
      seasonsTitle: 'Inari kausi kerrallaan',
      seasonWinter: "Talvi on täällä hiljainen ja pimeä, mikä sopii revontulien katseluun. Useimmat tulevat kuitenkin saamelaiskulttuurin takia. Siidassa, saamelaismuseossa ja luontokeskuksessa, viihtyy sisällä koko päivän, ja vierailulla poronhoitajan luona näet työtä etkä lavastettua esitystä. Järvi jäätyy umpeen, ja kylän ympärillä oleva erämaa tyhjenee.",
      seasonSummer: "Kesäkuussa järvi vapautuu jäistä ja veneretket kulkevat pyhän Ukonsaaren ohi. Keskiyön auringossa tavallinen melontailta voi venyä koko yön mittaiseksi. Pielpajärven erämaakirkolle pääsee jalan vanhan männikön läpi, ja heinäkuun lopussa polun varren soilla kypsyvät hillat.",
      planTitle: 'Suunnittele matka Inariin',
      planGetting: 'Ivalon lentoasemalta on maanteitse noin 45 minuuttia. Kylä itsessään on pieni ja kävellen kuljettava, mutta muu on levittäytynyt järven rannalle ja pohjoiseen vievän päätien varteen, joten autosta on apua. Moni yhdistää Inarin Saariselkään sen sijaan, että pitäisi sitä ainoana tukikohtana.',
      planStay: 'Varaa Siidalle vähintään puoli päivää. Inarijärven veneretket kulkevat vain kesäkuusta syyskuuhun, joten kesämatka ja talvimatka ovat täällä kaksi eri matkaa. Tänne tullaan kulttuurin, valokuvauksen ja hiljaisuuden takia, ei hiihtokeskuspalvelujen.',
    },
    ruka: {
      seasonsTitle: 'Ruka kausi kerrallaan',
      seasonWinter: 'Säilölumen ansiosta Ruka aukeaa yleensä lokakuussa ja on auki toukokuulle. Rinteitä on 41 ja hissejä 22. Kylä on rinteiden vieressä, joten matka sängystä hissille on lyhyt. Rinteiden ulkopuolella on kelkkasafareita, huskyretkiä ja jääkiipeilyä Korouoman jäätyneillä putouksilla.',
      seasonSummer: 'Kesällä Ruka on aivan toinen paikka. Karhuja katsellaan kojuista valoisina kuukausina, Kitkajoella lasketaan koskia keväästä syksyyn, ja 81 kilometrin Karhunkierros Oulangan kansallispuistossa on maan tunnetuimpia vaelluksia. Bike park sopii niille, jotka haluavat laskea alamäkeen ilman lunta.',
      planTitle: 'Suunnittele matka Rukalle',
      planGetting: 'Kuusamon lentoasemalta on noin puoli tuntia. Ruka sijaitsee Kuusamossa aivan Lapin maakuntarajan eteläpuolella, mutta lumi ja talvi ovat samat kuin Lapissa. Auto kannattaa olla Oulankaa, Korouomaa ja karhukojuja varten, sillä ne kaikki ovat kylän ulkopuolella.',
      planStay: 'Laskettelija voi majoittua rinteen viereen eikä tarvitse autoa kertaakaan, mutta vaeltajan ja luontokuvaajan kannattaa varautua ajamaan. Karhukojut varataan kuukausia etukäteen, joten suunnittele kesämatka niiden ympärille. Jos haluat Karhunkierroksen maisemat ilman monen päivän vaellusta, valitse 12 kilometrin lenkki.',
    },
    posio: {
      seasonsTitle: 'Posio kausi kerrallaan',
      seasonWinter: 'Posio tunnetaan keskitalvesta. Pakkanen taivuttaa Riisitunturin kansallispuiston kuuset raskaiksi valkoisiksi veistoksiksi, parhaimmillaan tammi–maaliskuussa, ja Korouoman kanjoni täyttyy jäätyneistä putouksista, jotka riippuvat kalliolla jopa neljänkymmenen metrin korkuisina. Kumpaankin pääsee päiväretkelle jalan, ja valon takia kannattaa lähteä aikaisin.',
      seasonSummer: 'Lumettomana aikana sama kanjoni on vaelluskohde jyrkässä, metsäisessä murroslaaksossa, ja Riisitunturilla on helpompi tunturikävely ja pitkät järvinäkymät. Pentik, maailman pohjoisin keramiikkatehdas, pitää galleriansa ja tehtaanmyymälänsä auki ympäri vuoden, joten sinne voi mennä, jos sää kääntyy.',
      planTitle: 'Suunnittele matka Posiolle',
      planGetting: 'Tarvitset auton. Posiolle on Rovaniemeltä noin kaksi tuntia ja Rukalta tunti, ja se sopii luontevasti päiväretkeksi kummastakin eikä niinkään omaksi tukikohdaksi. Täällä ei ole hiihtokeskusten kaltaista kuljetusverkostoa.',
      planStay: "Varaa Posiolle isommasta Lapin-matkasta yksi hiljainen päivä. Yksi kansallispuisto, yksi kanjoni ja keramiikkatehdas täyttävät sen mukavasti. Valokuvaajan kannattaa tulla tammi–maaliskuussa tykkypuiden takia. Reitit on merkitty mutta palvelut ovat harvassa, joten ota omat eväät ja juomat mukaan.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haaparanta ja Kemi kausi kerrallaan',
      seasonWinter: 'Täällä talvi näkyy lumirakennuksissa ja meren jäällä. Kemin LumiLinnan alueen lumipuisto rakennetaan alusta joka talvi. Jäänmurtaja Sampo ajaa jäätyneelle Perämerelle, ja vähintään 140 cm pitkät matkustajat pääsevät kellumaan pelastuspuvussa jäälauttojen väliin. Kumpaakaan ei ole kesällä, joten tämä on ainoa Lapin kohde, jonka päänähtävyydet ovat tiukasti kausiluonteisia.',
      seasonSummer: 'Kesä kuuluu joelle. Tornionjoki on Euroopan suurin vapaana virtaava lohijoki, ja Kukkolankoskella perinteinen lippoaminen jatkuu joka kesä. Green Zone Golfin kentällä maa ja aikavyöhyke vaihtuvat kierroksen aikana neljästi. Pelaamaan pääsee vain sulan maan aikaan.',
      planTitle: 'Suunnittele matka Tornioon',
      planGetting: "Kemin lentoasemalta on Kemin keskustaan noin kymmenen minuuttia ja Tornioon noin kaksikymmentäviisi, joten molemmat kaupungit mahtuvat samaan matkaan. Tornio ja Haaparanta ovat yksi kaupunki kahdessa maassa. Raja kulkee keskellä kauppakatua, ja sen ylittää jalan.",
      planStay: "Tähän Lapin kohteeseen on helpoin yhdistää ostospäivä. IKEA Haaparanta on aivan rajanylityksen vieressä, ja hintoja kannattaa vertailla molemmin puolin rajaa. Yksi tai kaksi yötä riittää talvella jäänmurtajaan ja LumiLinnaan, kesällä jokeen ja golfkierrokseen.",
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto kausi kerrallaan',
      seasonWinter: 'Kaksi tunturikylää on vanhan tunturijonon eri päissä, ja kansallispuisto on niiden välissä. Pyhällä on jyrkempiä rinteitä, kuten maailmancupin kisoja isännöinyt kumparerinne Huttu-Ukko, sekä loivia rinteitä ja lyhyet hissijonot perheille. Luostolla lämmitetty lumijuna vie kävijät Lampivaaran ametistikaivokselle pimeinä kuukausina.',
      seasonSummer: "Lumettomana aikana puistossa kävellään. Vanhassa metsässä kulkevat pitkospuut, Isokuru on Suomen syvin rotko, noin 220 metriä, ja Lapin vanhimmalta tunturijonolta on avoimet näkymät. Ametistikaivos on auki myös kesällä, ja se on Euroopan ainoa toiminnassa oleva kaivos, jossa kävijä saa kaivaa ja pitää yhden kiven.",
      planTitle: 'Suunnittele matka Pyhä-Luostolle',
      planGetting: 'Lähin lentoasema on Rovaniemi, sieltä maanteitse noin puolitoista tuntia. Pyhä ja Luosto ovat erilliset kylät noin puolen tunnin päässä toisistaan, ja niitä yhdistää kansallispuisto eikä kyläraitti, joten päätä tukikohta ennen varaamista.',
      planStay: 'Perheet valitsevat yleensä Pyhän hissirinteiden ja lyhyiden jonojen takia; kävelijät ja ametistinkaivajat asettuvat Luostolle. Kaksi tai kolme yötä kattaa rinnepäivän, kaivoksen ja yhden pidemmän kävelyn puistoon. Metsähallitus hoitaa reitit, ja merkityt polut lähtevät suoraan kummastakin kylästä.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi kausi kerrallaan',
      seasonWinter: 'Kaupunki on oman järvensä rannalla, ja kun järvi jäätyy, pilkille pääsee kävellen keskustasta. Suomutunturille on noin neljäkymmentä minuuttia. Huskysafareilla ohjaat itse etkä vain istu kyydissä, ja Uitonniemen rannalla Joulupukin Pikkukylä yhdistää pienen hirsihotellin, joulupukkitapaamiset ja revontuliretket.',
      seasonSummer: "Valoisina kuukausina Kemijärvelle kannattaa pysähtyä veistosten takia. Täällä on järjestetty kansainvälistä puunveistoviikkoa vuodesta 1985, ja isot puuveistokset seisovat katujen varsilla ympäri vuoden. Järvi aukeaa veneille ja kalastukselle, ja kun ajat hiljaista itäistä tietä pohjoiseen, tämä on luonteva ensimmäinen pysähdys.",
      planTitle: 'Suunnittele matka Kemijärvelle',
      planGetting: "Santa Claus Express päättyy tänne. Yksi vuoro päivässä jatkaa Rovaniemeltä Kemijärvelle, joten voit nukkua junassa Helsingistä ja astua ulos järven rannalla. Autolla Rovaniemeltä on noin tunti. Pyhälle on 50 kilometriä.",
      planStay: 'Kemijärvi sopii junamatkaajalle ja kaikille, jotka haluavat Lapin ilman hiihtokeskusruuhkaa. Se on rauhallinen tukikohta Itä-Lapissa, ja Pyhälle ja Suomulle on helppo ajomatka. Yksi tai kaksi yötä riittää yleensä, ellet jatka täältä hiljaisemmalle itäiselle reitille.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'Mitä arktinen seikkailu tässä tarkoittaa',
      covers: "Seikkailu tarkoittaa Lapissa enimmäkseen moottorikelkkaa tai jäätä. Voit lähteä opastetulle kelkkasafarille parista tunnista koko erämaapäivään, ajaa jääkartingia jäätyneellä järvellä, kiivetä Korouoman jäätyneillä putouksilla, laskea koskea Kitkajoella tai yöpyä lumihotellissa. Kemistä lähtevä jäänmurtajaristeily kuuluu myös tähän.",
      whenToGo: 'Useimpia retkiä järjestetään marraskuusta maaliskuuhun, kun jää kantaa ja lunta on niin paljon, että teiden ulkopuolella voi ajaa. Koskenlasku on poikkeus, sillä sitä on tarjolla keväästä syksyyn. Lumihotellit ja jäästä rakennetut kohteet sulavat, joten ne ovat olemassa vain talvella.',
      chooseTitle: 'Seikkailuretken valinta',
      choosing: 'Tärkein valinta on kesto. Lyhyet yhteislähdöt sopivat puolikkaaseen päivään ja kaikenlaisille ryhmille. Koko päivän retkillä ajetaan paljon pidempi matka, ja kelkan kuljettajalta vaaditaan yleensä ajokortti. Jääkartingissa ja perhepaketeissa on paikkoja myös niille, jotka ovat liian nuoria ajamaan. Jääkiipeilyssä on opas, ja varusteet kuuluvat retkeen, mutta se on rankempaa kuin safari.',
      bring: "Järjestäjät antavat kelkka- ja jääohjelmiin toppahaalarit, saappaat, hanskat ja kypärän, joten pukeudu kerroksittain äläkä paksusti. Tarvitset villa- tai tekokuitualuskerraston, lämpimän välikerroksen ja pipon, joka mahtuu kypärän alle. Ota ajokortti mukaan, jos aiot ajaa itse, ja pidä puhelin lämpimässä taskussa.",
    },
    animals: {
      coversTitle: 'Arktisten eläinten kohtaaminen',
      covers: 'Tähän kuuluvat huskyajelut ja tarhavierailut, porotilat ja rekiajelut, villien ruskeakarhujen katselu kojuista Kuusamon itäpuolisissa metsissä sekä Ranuan eläinpuisto, jossa asuu jääkarhuja ja muita arktisia eläimiä. Vierailut saamelaisten poronhoitajien luona Inarissa ja Levin Samiland ovat tämän ja kulttuurikategorian rajalla.',
      whenToGo: "Rekiajelu vaatii lunta, joten husky- ja pororetkiä on suunnilleen marraskuusta huhtikuuhun. Tarhat ovat auki kesälläkin vierailuille ja pentutapaamisille, ilman rekeä. Karhunkatselussa on toisin päin. Kojut ovat käytössä valoisina kuukausina keväästä alkusyksyyn, kun karhut liikkuvat ja yöt ovat riittävän vaaleita.",
      chooseTitle: 'Eläinelämyksen valinta',
      choosing: 'Päätä ensin, haluatko ajaa vai olla kyydissä. Kun ohjaat huskyvaljakkoa itse, seisot reen jalaksilla, yleensä kaksi ihmistä vuorotellen. Kyytiajelut ja tilavierailut sopivat pienille lapsille ja kaikille, jotka haluavat olla koirien kanssa eivätkä ajaa pitkää reittiä. Porokyyti on hidas, ja juuri siksi siihen lähdetään.',
      bring: 'Tilat ja tarhat antavat haalarit rekiajeluun. Ota hanskat, joilla pystyt työskentelemään, sillä käsittelet valjaita ja kameraa pakkasessa. Karhukojussa odotetaan paikallaan, joten pakkaa enemmän lämmintä kuin lyhyen kävelymatkan perusteella luulisi, ja jotain hiljaista tekemistä. Salamavalo on kielletty joka kojulla.',
    },
    'northern-lights': {
      coversTitle: 'Näin revontuliretki toimii Lapissa',
      covers: "Revontuliretkellä revontulia etsitään eikä odoteta yhdellä katselupaikalla. Opas seuraa pilviennustetta ja aktiivisuusindeksiä ja ajaa sinne, missä taivas näyttää sinä iltana parhaalta. Retkityypit eroavat toisistaan enemmän kuin kohteet. On bussiretkiä, kuvausiltoja, lumikenkäkävelyjä ja kelkkaretkiä jäätyneelle järvelle kauas valoista.",
      whenToGo: "Kausi kestää suunnilleen syyskuusta huhtikuuhun. Revontulien näkemiseen tarvitaan yhtä aikaa pimeyttä, selkeä taivas ja auringon aktiivisuutta. Syksyllä revontulet heijastuvat avoveteen ennen järvien jäätymistä, ja keskitalvella pimeää on pisimpään. Yksi ilta ei takaa mitään, joten varaa matkalle kaksi tai kolme yritystä.",
      chooseTitle: 'Revontuliretken valinta',
      choosing: "Kuvausretki kannattaa, jos haluat hyviä kuvia. Opas säätää kamerasi ja tietää valotusajat. Bussilla pääsee kauimmas, joten epävakaalla säällä se antaa parhaat mahdollisuudet hintaan nähden. Lumikenkä- ja kelkkaretkillä liikutaan vähemmän, mutta paikka on parempi ja hiljaisempi. Pohjoisissa kohteissa, kuten Saariselällä ja Inarissa, taivas on pimeämpi kuin hiihtokeskuksissa.",
      bring: "Seisot paikallasi ulkona tuntikausia, joten pukeudu paljon lämpimämmin kuin päivän retkille. Tarvitset haalarit, jos järjestäjä antaa ne, villa-alusvaatteet, kahdet sukat ja lämpötyynyt. Jalusta ja vara-akut ovat tärkeämpiä kuin kallis kamera, sillä pakkanen tyhjentää akut nopeasti. Pidä valkoinen taskulamppu sammuksissa, sillä se pilaa hämäränäön kaikilta.",
    },
    'winter-sports': {
      coversTitle: 'Laskettelu ja lumilajit Lapissa',
      covers: "Hissejä on Ounasvaaralla Rovaniemellä, Levillä, Ylläksellä, Saariselällä, Rukalla, Pyhällä, Luostolla ja Suomulla. Niiltä löytyy kaikkea kaupungin alkeisrinteestä Suomen pisimpiin laskuihin Ylläksellä. Hissien ulkopuolella kategoriaan kuuluvat hiihto, lumikenkäily vanhassa metsässä, läskipyöräily ja luistelu.",
      whenToGo: 'Säilölumen ansiosta Ruka aukeaa yleensä lokakuussa, ja siellä hiihdetään toukokuulle. Useimmat keskukset ovat auki marras- tai joulukuusta huhtikuuhun. Keskitalvella on tunnelmaa mutta hyvin lyhyet päivät. Maaliskuussa ja huhtikuussa lunta on paljon ja päivät ovat valoisia, minkä takia ladut ovat silloin parhaimmillaan.',
      chooseTitle: 'Hiihtokeskuksen valinta',
      choosing: 'Levi on vartin päässä lentokentältä, ja siellä on vilkkain after ski. Ylläksellä on pisimmät laskut ja laajin latuverkosto, ja siellä on huomattavasti hiljaisempaa. Rukalla kausi alkaa yleensä jo lokakuussa, ja majoitus on rinteen vieressä. Pyhä sopii sekä perheille että kumparelaskijoille, Ounasvaara iltalasketteluun Rovaniemen päivän jälkeen, ja Suomu on hiljainen vaihtoehto.',
      bring: "Välineet voi vuokrata jokaisessa keskuksessa, ja ne järjestyvät helpommin paikan päällä kuin retket. Ota laskettelulasit ja kasvosuoja, sillä avotunturissa tuuli puree kovemmin kuin lämpömittarin lukema antaa ymmärtää. Hiihtäjän kannattaa katsoa latutilanne ennen tunturin puolen valintaa, sillä kunnossapito vaihtelee kylien välillä.",
    },
    wellness: {
      coversTitle: 'Sauna ja arktinen hyvinvointi',
      covers: 'Hyvinvointi tarkoittaa Lapissa kuumaa ja kylmää peräkkäin eikä hoitohuoneita. Kiilopään perinteistä savusaunaa lämmitetään tuntikausia ja se tuuletetaan ennen käyttöä, mistä syntyy pehmeä löyly, jota sähkökiuas ei anna, ja perään mennään avantoon. Arktisessa kellunnassa pukeudutaan pelastuspukuun ja annetaan veden kannatella.',
      whenToGo: "Molempia on tarjolla ympäri vuoden, mutta luonteeltaan ne ovat talvikokemuksia. Avantouinti vaatii jäähän sahatun aukon, ja kelluminen toimii parhaiten, kun ympärillä on jäätä. Savusaunan lämmitys kestää tunteja, joten saunaan pääsee kiinteillä vuoroilla eikä pyynnöstä. Varaa iltapäivävuoro.",
      chooseTitle: 'Saunaelämyksen valinta',
      choosing: 'Savusauna on perinteinen vaihtoehto, ja sen ympärille kannattaa suunnitella koko päivä. Avantouinti on vapaaehtoista joka paikassa, jossa se on tarjolla, eikä kukaan työnnä sinua sisään. Kelluminen sopii niille, jotka haluavat kylmän veden ilman uintia, sillä puku pitää kuivana ja hetken riittävän lämpimänä.',
      bring: 'Ota uima-asu ja pyyhe; useimmat paikat vuokraavat molempia, jos unohdat. Suomessa saunotaan yleensä ilman uima-asua erillisvuoroilla ja asun kanssa sekavuoroilla, joten kysy paikan päällä. Jätä aikaa kunnolliseen jäähtymiseen sen sijaan, että syöksyt suoraan seuraavaan ohjelmaan.',
    },
    culture: {
      coversTitle: 'Saamelaisperintö, joulupukki ja arktinen tarina',
      covers: "Kategoriassa on kaksi puolta. Toinen on saamelaiskulttuuri, johon tutustut parhaiten Inarissa, Suomen saamelaiskäräjien kotipaikassa, saamelaismuseo ja luontokeskus Siidassa, sekä Levin Samilandissa. Toinen on arktinen tarina, jota alue kertoo itsestään. Siihen kuuluvat Joulupukin Pajakylä ja SantaPark Rovaniemellä, Arktikum joen rannalla ja jäästä rakennetut kohteet.",
      whenToGo: 'Museot ovat auki ympäri vuoden ja sopivat parhaiten huonon sään päivään tai lyhyeen keskitalven iltapäivään. Lumihotelleja ja lumikyliä on vain kylmään aikaan, suunnilleen joulukuusta huhtikuuhun. Tankavaaran kullanhuuhdonta ja Lampivaaran ametistikaivos ovat auki sekä kesällä että talvella. Talvella kaivokselle vie lämmitetty lumijuna.',
      chooseTitle: 'Kulttuurikohteen valinta',
      choosing: 'Jos haluat elävää kulttuuria etkä esitystä, aloita Siidasta ja vierailusta poronhoitajan luona Inarissa. Joulupukin Pajakylä ja SantaPark on rakennettu niille, jotka matkustavat lasten kanssa. Arktikumissa on näyttely revontulista, ja siellä kuluu puoli päivää sisätiloissa.',
      bring: 'Museoihin tarvitset vain aikaa, ja Siidaan kannattaa varata vähintään kolme tuntia. Lumihotelleissa ja lumikylissä on sisälläkin pakkasta, joten pidä ulkovaatteet päällä vierailun ajan. Tankavaarassa kaikki huuhtomasi kulta jää sinulle, ja Lampivaarassa saat kaivaa ja pitää yhden ametistin.',
    },
    summer: {
      coversTitle: 'Lappi valoisina kuukausina',
      covers: 'Kesä muuttaa saman maiseman vaellus-, melonta- ja pyöräilymaastoksi. Kansallispuistojen reitit kulkevat Pallas-Yllästunturilla, Urho Kekkosen puistossa, Oulangalla ja Pyhä-Luostolla, lyhyistä merkityistä lenkeistä 81 kilometrin Karhunkierrokseen. Vesillä on järviristeilyjä ja melontaa keskiyön auringossa Inarissa, ja pyöräilijöille on Levi Bike Park. Golf yöttömässä yössä on paikallinen erikoisuus.',
      whenToGo: 'Varsinainen kesäkausi kestää kesäkuusta elokuuhun, ja juhannuksen aikaan näin pohjoisessa aurinko pysyy horisontin yläpuolella vuorokauden ympäri. Heinäkuun lopussa tulevat hillat ja ensimmäiset sienet. Syys-lokakuu on ruska-aikaa. Silloin tunturit värjäytyvät, ensimmäiset revontulet palaavat ja polut ovat lähes tyhjät.',
      chooseTitle: 'Kesämatkan valinta',
      choosing: 'Päätä, haluatko tukikohdan vai reitin. Päiväkävelyt kylästä sopivat useimmille eivätkä vaadi lupia. Pitkät vaellukset vaativat suunnittelua, ja niiden varrella on ilmaisia autiotupia, joihin majoitutaan saapumisjärjestyksessä. Melonta ja koskenlasku ovat opastettuja, mikä on järkevä tapa tutustua pohjoiseen jokeen ensimmäistä kertaa.',
      bring: 'Hyttyset ovat pahimmillaan keskikesällä, joten soilla tarvitset aina karkotetta ja hyttyshatun. Ota kunnon unimaski, jos jatkuva valo häiritsee. Märkiä pitkospuita kestävät kengät ovat tärkeämmät kuin raskaat vaelluskengät. Jokaista merkittyä reittiä kuljetaan jokamiehenoikeudella, joten lupaa ei tarvita.',
    },
    food: {
      coversTitle: 'Syöminen pohjoisessa',
      covers: "Ruoka on täällä sidottu tuleen ja vuodenaikaan. Kota on kartiomainen maja ja kammi turpeella katettu. Kummankin keskellä on avotuli, ja ruoka valmistetaan silmiesi edessä. Tarjolla on poroa, kalaa, rieskaa ja hilloja. Metsästä kerätään marjoja ja sieniä, ja Kukkolankoskella siika nostetaan yhä perinteisellä lipolla.",
      whenToGo: "Nuotioillallisia järjestetään ympäri vuoden, ja ne ovat parhaimmillaan vuoden pimeällä puoliskolla, kun tuli on huoneen ainoa valo. Keräily on loppukesän ja syksyn puuhaa. Marjoja saa heinäkuusta, sieniä elokuusta. Kukkolankosken siikakausi on kesällä, kun siika nousee jokeen.",
      chooseTitle: 'Ruokaelämyksen valinta',
      choosing: 'Kotaillallisella on yleensä kiinteä menu ja opas, joka kertoo, mitä syöt ja mistä se on peräisin, joten varaa sille koko ilta. Keräilyretkellä on mukana joku, joka osaa sanoa, mikä on turvallista syödä, ja juuri siksi retkelle kannattaa lähteä. Molemmat sopivat kaikenlaisille ryhmille eivätkä vaadi kuntoa.',
      bring: "Kerro allergiat ja ruokavaliot varatessasi, sillä nämä ovat tulella tehtyjä kiinteitä menuja eivätkä à la carte -listoja. Pukeudu paikallaan istumiseen ulkona, kodassa on lämmin nuotion äärellä ja kylmä seinän vieressä. Jokamiehenoikeus antaa poimia villejä marjoja ja sieniä kaikkialla, missä saa laillisesti kulkea.",
    },
    fishing: {
      coversTitle: 'Kalastusta kolmenlaisessa vedessä',
      covers: "Lapista käsin voi kalastaa kolmella tavalla. Talvella pilkitään jäätyneillä järvillä, kesällä kalastetaan luvalla lohijoissa, kuten Tornionjoessa, ja Norjan puolelta Kirkkoniemestä lähdetään kuningasrapusafarille. Kaudet, säännöt ja luvat ovat jokaisessa erilaiset. Sivuston omalla kalastussivulla ovat voimassa olevat säännöt ja viralliset lupalinkit.",
      whenToGo: "Pilkkimään pääsee jäiden aikaan, suunnilleen joulukuusta huhtikuuhun, ja se on helpoin järjestää lyhyellä varoitusajalla. Lohikausi on kesällä ja tiukasti säädelty, ja päivämäärät päätetään vuosittain. Kuningasrapusafareita on molempina kausina, talvella kelkalla tai bussilla jään yli, kesällä RIB-veneellä.",
      chooseTitle: 'Kalastusretken valinta',
      choosing: "Opastettu pilkkiretki on helpoin. Opas kairaa reiät, tuo välineet ja yleensä tarjoaa ruoan nuotiolla. Lohenkalastus Tornionjoella on vaativampaa ja edellyttää oikeaa lupaa ennen ensimmäistä heittoa. Kuningasrapuretket ovat yhtä paljon vene- tai kelkkaretkiä kuin kalastusta, ja lopuksi saalis on lautasella.",
      bring: 'Säännöt muuttuvat vuosittain ja vaihtelevat vesialueittain, joten tarkista virallisen luvan ehdot ennen kalastusta äläkä jälkeen. Opastettuihin retkiin kuuluvat välineet. Omatoimiseen pilkkimiseen tarvitset oman vavan, kairan ja jäätajun. Monella joella saalis päästetään tavallisesti takaisin, jotta kalakannat säilyvät.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'Miten kymmenen kohdetta eroaa toisistaan',
      lead: 'Lappi ei ole yksi paikka eikä yksi kausi. Rovaniemellä on lentokenttä, yöjuna ja laajin retkivalikoima. Levi ja Ruka ovat hiihtokyliä, jotka kävelee läpi. Ylläksellä ja Saariselällä on yöelämän sijaan pimeä taivas ja kansallispuiston hiljaisuus. Inarissa saamelaiskulttuuri on arkea eikä esitys, ja Posio, Tornio ja Kemijärvi ovat hiljaiset vaihtoehdot.',
      note: "Välimatkat ovat täällä pitkiä. Kartalla lähekkäin näyttävien kohteiden välissä voi olla kaksi tuntia ajoa. Lyhyellä matkalla valitse yksi tukikohta ja lisää toinen vasta viikon reissulle. Jokainen alla oleva sivu kertoo kohteen retkijärjestäjät, mitä minäkin kautena on auki ja miten perille pääsee.",
    },
    catList: {
      leadTitle: 'Valinta tekemisen eikä paikan mukaan',
      lead: 'Jos tiedät jo, mitä haluat tehdä, aloita täältä äläkä kartalta. Jokainen kategoriasivu kertoo, mitä kyseinen tekeminen Lapissa käytännössä tarkoittaa, minä kuukausina se on mahdollista, miten retket eroavat toisistaan ja mitä kannattaa pukea tai ottaa mukaan. Useimpia aktiviteetteja on monessa kohteessa, joten tekemisen valinta tulee yleensä ennen kaupungin valintaa.',
      note: 'Kausi ratkaisee, mitä voi tehdä. Kaikki lumella ja jäällä tapahtuva vaatii vuoden kylmän puoliskon, suunnilleen marraskuusta huhtikuuhun. Vaellus ja melonta kuuluvat kesä–elokuulle, keskiyön aurinko kesä- ja heinäkuulle. Revontulet tarvitsevat pimeyttä, joten niiden kausi kestää noin syyskuusta huhtikuuhun. Karhuja katsellaan silloin, kun rekiajeluja ei ole, ja kumpikin kannattaa ottaa matkan lähtökohdaksi.',
    },
  },
};

export default guides;
