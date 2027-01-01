import type { Lang } from '../../i18n/useLang';

/**
 * Kalastussivun uusi asettelu (1.1.2027). Kieli, jolla on tekstit täällä, saa uuden sivun; muut näkevät vielä entisen.
 * Jokaisen säännön lähde: OpenBot Shared/kalastus-20270101/LAHTEET.md.
 */
export interface Mitta { cm: number; missa: string }
export type LajiId = 'lohi' | 'taimen' | 'harjus' | 'nieria' | 'kuha' | 'siika' | 'hauki' | 'ahven';
export interface Laji { nimi: string; mitat: Mitta[]; rauhoitus: string; lisa: string }
export type KausiId = 'pilkki' | 'harjus' | 'lohi' | 'teno' | 'taimen' | 'siika' | 'muut';
export type RantaId = 'ounasjoki' | 'ivalojoki' | 'simojoki' | 'eramaa';

export interface KalastusTekstit {
  heratys: {
    otsikko: string;
    maksu: { nimi: string; kenelle: string; hinnat: [string, string][]; nappi: string; hinta: string };
    lupa: { nimi: string; kenelle: string; hinnat: [string, string][]; nappi: string; hinta: string };
    vapaaOtsikko: string;
    vapaa: string[];
  };
  mitat: {
    otsikko: string; johdanto: string; raja: [string, string][];
    eiMittaa: string; rauhoitettu: string; eiRauhoitusta: string;
    lajit: Record<LajiId, Laji>;
    muistaOtsikko: string;
    muista: { otsikko: string; teksti: string; linkki?: string }[];
  };
  kausi: {
    otsikko: string; johdanto: string; kuukaudet: string[]; kuukaudessa: string[]; kirjaimet: string[];
    nyt: string; auki: string; kiinni: string; odottaa: string;
    /** Yksi lause kuukaudesta: mitä silloin kannattaa tehdä. */
    vinkit: string[];
    rivit: Record<KausiId, { nimi: string; selite: string; auki: string; kiinni: string; osittain: string }>;
    merkit: { auki: string; paras: string; kiinni: string; odottaa: string };
  };
  joet: {
    otsikko: string; johdanto: string;
    tornio: { nimi: string; merkki: string; teksti: string; luvut: [string, string][]; saannot: [string, string][]; lupa: string };
    teno: { nimi: string; merkki: string; teksti: string; kohdat: [string, string][]; saannot: string; kauppa: string };
    muut: Record<RantaId, { nimi: string; kalat: string; teksti: string; nappi: string }>;
    majoitus: string; // {paikka}
  };
  talviJaJarvet: {
    pilkki: { otsikko: string; teksti: string; luvut: [string, string][]; jaaOtsikko: string; jaa: string; nappi: string };
    jarvet: { otsikko: string; teksti: string; paikat: [string, string][]; nappi: string };
  };
  norja: {
    otsikko: string; rapuOtsikko: string; rapu: string; rapuNappi: string; veneNappi: string;
    turska: { nimi: string; mitat: Mitta[]; teksti: string };
    pallas: { nimi: string; mitat: Mitta[]; teksti: string };
    koti: { otsikko: string; luku: string; selite: string; teksti: string };
    meri: string;
  };
  matka: {
    otsikko: string; auto: [string, string, string][]; autoNappi: string; autoVinkki: string;
    pakkaa: string; kesa: string; kesaLista: string[]; talvi: string; talviLista: string[];
  };
  lisaa: { otsikko: string; retket: string; vedet: string; norja: string };
  lahteet: { otsikko: string; tarkistettu: string; lista: [string, string][] };
  /** Lakisääteinen merkintä kumppanin napin vieressä (sääntö 144). */
  mainoslinkki: string;
  kuvat: { pilkki: string; jarvi: string; rapu: string; tornio: string; teno: string; piirros: string };
}

const fi: KalastusTekstit = {
  heratys: {
    otsikko: 'Ensin maksu ja lupa, sitten vapa veteen',
    maksu: {
      nimi: 'Kalastonhoitomaksu',
      kenelle: 'Tarvitset tämän, jos kalastat vieheellä, olet täyttänyt 18 vuotta ja syntynyt vuonna 1959 tai myöhemmin.',
      hinnat: [['6 €', 'vuorokausi'], ['16 €', 'viikko'], ['47 €', 'vuosi']],
      nappi: 'Osta kalastonhoitomaksu', hinta: 'alkaen 6 €',
    },
    lupa: {
      nimi: 'Kalastuslupa',
      kenelle: 'Tarvitset tämän lisäksi, jos kalastat koskessa, lohijoella tai usealla vavalla.',
      hinnat: [['15 €', 'Inarijärvi'], ['20 €', 'Tornionjoki'], ['25 €', 'Ivalojoki']],
      nappi: 'Osta kalastuslupa', hinta: 'alkaen 15 € vuorokausi',
    },
    vapaaOtsikko: 'Hoitomaksua eivät maksa',
    vapaa: ['Onkijat ja pilkkijät yhdellä vavalla', 'Alle 18-vuotiaat', 'Vuonna 1958 tai aiemmin syntyneet'],
  },
  mitat: {
    otsikko: 'Kalojen alamitat Lapissa',
    johdanto: 'Lapin kalat mitataan leuan kärjestä pyrstön kärkeen. Jos kala on mittaa lyhyempi, päästä se takaisin. Pohjoisen ja etelän raja on 67. leveyspiiri.',
    raja: [['Pohjoisessa', 'Inari, Utsjoki, Sodankylä, Kittilä ja Kolari'], ['Etelässä', 'Rovaniemi, Kemijärvi, Pello, Tornio ja Ranua']],
    eiMittaa: 'Ei alamittaa', rauhoitettu: 'Rauhoitettu', eiRauhoitusta: 'Auki koko vuoden',
    lajit: {
      lohi: { nimi: 'Lohi', mitat: [{ cm: 50, missa: 'Tornionjoki ja Simojoki' }, { cm: 60, missa: 'yleinen raja' }], rauhoitus: 'joissa 1.9.–30.11.', lisa: 'Tenolla lohta ei saanut kalastaa kesällä 2026.' },
      taimen: { nimi: 'Taimen', mitat: [{ cm: 50, missa: 'pohjoisessa' }, { cm: 60, missa: 'etelässä' }], rauhoitus: 'joissa 1.9.–30.11.', lisa: 'Jos rasvaevä on leikattu, 50 cm riittää. Tornionjoella jokainen taimen päästetään.' },
      harjus: { nimi: 'Harjus', mitat: [{ cm: 30, missa: 'pohjoisessa' }, { cm: 35, missa: 'etelässä' }], rauhoitus: 'etelässä 1.4.–31.5.', lisa: 'Tornionjoella 35 cm ja sama rauhoitus koko joella.' },
      nieria: { nimi: 'Nieriä', mitat: [{ cm: 45, missa: 'Inarijärvellä' }], rauhoitus: '', lisa: 'Toinen nimi on rautu. Muualla Lapissa ei ole yleistä alamittaa.' },
      kuha: { nimi: 'Kuha', mitat: [{ cm: 42, missa: 'koko Suomessa' }], rauhoitus: '', lisa: 'Mitta on sama järvillä ja merellä.' },
      siika: { nimi: 'Siika', mitat: [], rauhoitus: 'merijoissa 1.9.–30.11.', lisa: 'Merijoki on joki, joka laskee mereen, esimerkiksi Tornionjoki.' },
      hauki: { nimi: 'Hauki', mitat: [], rauhoitus: '', lisa: 'Tarkista silti paikan oma raja.' },
      ahven: { nimi: 'Ahven', mitat: [], rauhoitus: '', lisa: 'Suosittu pilkkikala Inarijärvellä.' },
    },
    muistaOtsikko: 'Kolme asiaa ennen kuin lähdet',
    muista: [
      { otsikko: 'Paikan oma raja voi olla tiukempi', teksti: 'Katso kartalta, mitä juuri sinun vesistössäsi saa tehdä.', linkki: 'Avaa rajoituskartta' },
      { otsikko: 'Lohi ja taimen ilmoitetaan', teksti: 'Tee ilmoitus 14 päivän kuluessa, myös kalasta jonka päästit.', linkki: 'Avaa Omakala' },
      { otsikko: 'Kyttyrälohta ei päästetä takaisin', teksti: 'Se on vieraslaji, joka nousee Tenoon parittomina vuosina, siis myös 2027.', linkki: 'Tunnista kyttyrälohi' },
    ],
  },
  kausi: {
    otsikko: 'Milloin mitäkin saa kalastaa?',
    johdanto: 'Valitse kuukausi, jolloin olet Lapissa.',
    kuukaudet: ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu', 'Toukokuu', 'Kesäkuu', 'Heinäkuu', 'Elokuu', 'Syyskuu', 'Lokakuu', 'Marraskuu', 'Joulukuu'],
    kuukaudessa: ['Tammikuussa', 'Helmikuussa', 'Maaliskuussa', 'Huhtikuussa', 'Toukokuussa', 'Kesäkuussa', 'Heinäkuussa', 'Elokuussa', 'Syyskuussa', 'Lokakuussa', 'Marraskuussa', 'Joulukuussa'],
    kirjaimet: ['T', 'H', 'M', 'H', 'T', 'K', 'H', 'E', 'S', 'L', 'M', 'J'],
    nyt: 'nyt', auki: 'Saat kalastaa', kiinni: 'Et saa kalastaa', odottaa: 'Ei vielä päätetty',
    vinkit: [
      'Pilkkikausi on käynnissä. Pue lämpimästi ja lähde päivän valoisimpaan aikaan.',
      'Hyvä kuukausi pilkkiä. Päivä pitenee nopeasti.',
      'Pilkkijän parasta aikaa. Jää kantaa, ja aurinko lämmittää jo.',
      'Viimeinen hyvä pilkkikuukausi. Tarkista jää joka kerta.',
      'Jäät lähtevät. Kalasta haukea ja ahventa järven rannalta.',
      'Joet avautuvat. Tornionjoen lohikausi alkoi 8.6. kesällä 2026.',
      'Lohijokien parasta aikaa. Ota hyttyskarkote mukaan.',
      'Lohikausi loppuu Tornionjoella. Harjusta saa vielä kalastaa.',
      'Joissa taimen ja lohi ovat rauhassa. Lähde järvelle.',
      'Viimeinen kuukausi kalastaa haukea ja ahventa ennen jäitä.',
      'Järvet jäätyvät. Odota, kunnes jää varmasti kestää.',
      'Pilkkiminen alkaa, kun jää kestää. Lähde ensin oppaan kanssa.',
    ],
    rivit: {
      pilkki: { nimi: 'Pilkkiminen', selite: 'Paras aika tammikuusta huhtikuuhun.', auki: 'Pilkillä järven jäältä', kiinni: '', osittain: '' },
      muut: { nimi: 'Hauki, ahven ja kuha', selite: 'Auki koko vuoden.', auki: 'Haukea, ahventa ja kuhaa', kiinni: '', osittain: '' },
      harjus: { nimi: 'Harjus', selite: 'Etelässä ja Tornionjoella kiinni 1.4.–31.5.', auki: 'Harjusta', kiinni: 'Harjusta etelässä ja Tornionjoella', osittain: 'Harjusta pohjoisessa' },
      taimen: { nimi: 'Taimen', selite: 'Joissa kiinni 1.9.–30.11.', auki: 'Taimenta', kiinni: 'Taimenta joissa ja puroissa', osittain: 'Taimenta järvillä' },
      siika: { nimi: 'Siika', selite: 'Merijoissa kiinni 1.9.–30.11.', auki: 'Siikaa', kiinni: 'Siikaa joissa, jotka laskevat mereen', osittain: 'Siikaa järvillä' },
      lohi: { nimi: 'Lohi Tornionjoella', selite: 'Kesällä 2026 auki 8.6.–25.8.', auki: '', kiinni: 'Lohta Tornionjoella', osittain: '' },
      teno: { nimi: 'Teno, muut kuin lohi', selite: 'Kesällä 2026 auki 10.6.–20.8.', auki: '', kiinni: 'Tenolla', osittain: '' },
    },
    merkit: { auki: 'saa kalastaa', paras: 'paras aika', kiinni: 'kiinni', odottaa: 'kesän 2026 päivät, vuosi 2027 päätetään keväällä' },
  },
  joet: {
    otsikko: 'Lohi- ja harjusjoet',
    johdanto: 'Tornionjoen ja Tenon kesän säännöt päätetään joka kevät. Muilla joilla säännöt pysyvät yleensä samoina.',
    tornio: {
      nimi: 'Tornionjoki', merkki: 'Kesän 2027 säännöt tulevat keväällä',
      teksti: 'Lohta sai kalastaa kesällä 2026 8.6.–25.8. Lupien myynti vuodelle 2027 alkaa arviolta huhtikuussa.',
      luvut: [['1', 'lohi päivässä'], ['2', 'lohta koko kesänä'], ['50 cm', 'lohen alamitta'], ['20 €', 'lupa vuorokaudeksi']],
      saannot: [
        ['Viikkorauhoitus', 'Ei lohta sunnuntaista klo 19 maanantaihin klo 19.'],
        ['16.–25.8.', 'Vain väkäsetön koukku. Yli 65 cm:n lohi päästetään.'],
        ['Taimen', 'Jokainen taimen päästetään takaisin.'],
        ['Harjus', 'Vähintään 35 cm. Rauhoitettu 1.4.–31.5.'],
      ],
      lupa: 'Katso luvat ja säännöt',
    },
    teno: {
      nimi: 'Tenojoki', merkki: 'Kesän 2027 säännöistä ei ole vielä päätetty',
      teksti: 'Tenojoen lohi väheni niin paljon, että Suomi ja Norja kielsivät sen kalastuksen vuonna 2021. Kielto jatkui kesällä 2026, ja uusista säännöistä sovitaan joka kevät.',
      kohdat: [
        ['Kesä 2026', 'Harjusta, siikaa ja taimenta sai kalastaa perholla rannalta 10.6.–10.8. ja osassa jokea 20.8. asti.'],
        ['Lupa 2026', '20 € vuorokausi, alle 18-vuotiaalta 10 €.'],
        ['Luvat 2027', 'Eivät ole vielä myynnissä. Suomen luvat myy vain tenonkalaluvat.fi.'],
      ],
      saannot: 'Katso Tenon säännöt', kauppa: 'Tenon lupakauppa',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: 'Harjus ja taimen', teksti: 'Joki virtaa 300 kilometriä Enontekiöltä Rovaniemelle. Lupa maksaa 10 € vuorokausi.', nappi: 'Katso luvat' },
      ivalojoki: { nimi: 'Ivalojoki', kalat: 'Harjus ja taimen', teksti: 'Yläjuoksulla saa kalastaa 17.6.–31.8., mutta ei maanantaisin. Lupa maksaa 25 € vuorokausi.', nappi: 'Osta lupa' },
      simojoki: { nimi: 'Simojoki', kalat: 'Lohi ja taimen', teksti: 'Saat pitää yhden lohen päivässä. Viikkorauhoitus on kesällä maanantaista klo 19 tiistaihin klo 19.', nappi: 'Osta lupa' },
      eramaa: { nimi: 'Erämaan joet', kalat: 'Harjus ja taimen', teksti: 'Lutto ja Suomujoki ovat kansallispuistossa. Perille kävellään, ja kalastaa saa vain perholla.', nappi: 'Osta lupa' },
    },
    majoitus: 'Majoitukset, {paikka}',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: 'Pilkkimiseen ei tarvita lupaa',
      teksti: 'Tarvitset vain kairan, lyhyen vavan ja jotain, millä istua. Koskissa ja kielletyillä alueilla ei saa pilkkiä.',
      luvut: [['0 €', 'kaikille'], ['1 vapa', 'ilman lupaa'], ['4 kuukautta', 'parasta aikaa']],
      jaaOtsikko: 'Kestääkö jää?',
      jaa: 'Mittaa jään paksuus itse. Vältä jokien suita, koskia ja tekojärviä, äläkä mene jäälle yksin.',
      nappi: 'Varaa opastettu pilkkiretki',
    },
    jarvet: {
      otsikko: 'Järvet',
      teksti: 'Yhdellä vavalla ja vieheellä riittää kalastonhoitomaksu. Onkia saa maksutta.',
      paikat: [['Inarijärvi', 'Harjus, ahven, siika ja nieriä. Järvi on iso ja tuulinen, joten lähde oppaan kanssa.'], ['Ounasjärvi', 'Ahven, siika ja harjus Hetan kylän rannassa.'], ['Levin järvet', 'Helppo paikka aloittaa lähellä hotelleja.']],
      nappi: 'Katso kalastusretket',
    },
  },
  norja: {
    otsikko: 'Kuningasrapu ja merikalastus Norjassa',
    rapuOtsikko: 'Kuningasrapua oppaan kanssa',
    rapu: 'Matkailija ei saa pyytää kuningasrapua itse. Retkiä tekevät yritykset, joilla on lupa. Saariselältä pääsee retkelle Kirkkoniemeen.',
    rapuNappi: 'Katso kuningasrapuretki', veneNappi: 'Veneretki kesällä',
    turska: { nimi: 'Turska', mitat: [{ cm: 44, missa: 'avomerellä' }, { cm: 55, missa: 'rannikolla' }], teksti: 'Raja kulkee neljän meripeninkulman päässä rannikosta.' },
    pallas: { nimi: 'Ruijanpallas', mitat: [{ cm: 84, missa: 'kaikkialla' }], teksti: 'Yli 2 metrin pallas päästetään takaisin.' },
    koti: { otsikko: 'Kalan tuonti Norjasta', luku: '10 kg', selite: 'kaksi kertaa vuodessa', teksti: 'Vain, jos kalastit rekisteröidyn yrityksen kanssa. Pyydä yritykseltä todistus tullia varten. Ikäraja on 12 vuotta.' },
    meri: 'Merellä saat kalastaa vavalla ja käsisiimalla ilman maksua. Pysy yli 100 metrin päässä kalankasvattamoista ja käytä pelastusliiviä.',
  },
  matka: {
    otsikko: 'Auto ja varusteet',
    auto: [['RVN', 'Rovaniemi', 'Tornionjoki ja Simojoki'], ['KTT', 'Kittilä', 'Muonionjoki ja Ounasjoki'], ['IVL', 'Ivalo', 'Inari, Teno ja Kirkkoniemi']],
    autoNappi: 'Vuokraa auto', autoVinkki: 'Joet ovat kaukana lentoasemista. Jos ajat Norjaan, kerro siitä vuokraamolle etukäteen.',
    pakkaa: 'Pakkaa nämä',
    kesa: 'Kesällä', kesaLista: ['Kahluuhousut', 'Hyttyskarkote', 'Vapa ja vieheet', 'Mittanauha'],
    talvi: 'Talvella', talviLista: ['Kaira ja istuin', 'Lyhyt vapa ja pilkki', 'Lämpimät vaatteet', 'Termospullo'],
  },
  lisaa: { otsikko: 'Lue lisää', retket: 'Kaikki kalastusretket', vedet: 'Lapin joet ja järvet', norja: 'Pohjois-Norja' },
  lahteet: {
    otsikko: 'Lähteet', tarkistettu: 'Tarkistettu 1.1.2027. Säännöt voivat muuttua kesken vuoden, joten lue lupasi ehdot ennen kalastusta.',
    lista: [
      ['Kalastonhoitomaksu, Eräluvat', 'https://www.eraluvat.fi/kalastus/kalastonhoitomaksu'],
      ['Kalastusluvat, Eräluvat', 'https://www.eraluvat.fi/kalastus/kalastusluvat'],
      ['Alamitat ja rauhoitusajat, Eräluvat', 'https://www.eraluvat.fi/kalastus/kalastajan-tietopankki/pyyntimitat-ja-rauhoitusajat'],
      ['Asetus kalastuksesta, Finlex', 'https://www.finlex.fi/fi/lainsaadanto/2015/1360'],
      ['Jokien omat alamitat, Vapaa-ajankalastajat', 'https://vapaa-ajankalastaja.fi/app/uploads/2024/06/kartta_rauhoitusajat-ja-pyyntimitat.pdf'],
      ['Tornionjoen säännöt 2026, valtioneuvosto', 'https://valtioneuvosto.fi/-/1410837/tulevana-kesana-tornionjoella-sallitaan-edelleen-enintaan-kahden-lohen-saalis-kalastajaa-kohden'],
      ['Tornionjoen lupa-alue, Eräluvat', 'https://www.eraluvat.fi/kohteet/2502-tornionjoki-muonionjoki-konkamaeno-896'],
      ['Tenon päätös 2026, valtioneuvosto', 'https://valtioneuvosto.fi/-/1410837/tenolla-ei-kalasteta-lohta-tanakaan-kesana-mutta-muun-kalan-pyyntiin-paasee'],
      ['Tenon kalastussääntö, Tenon kalatalousalue', 'https://www.tenonkalatalousalue.fi/saadokset/'],
      ['Ivalojoen lupa-alue, Eräluvat', 'https://www.eraluvat.fi/kohteet/1581-ivalojoki-toloskoski-appisjokisuu-1203'],
      ['Inarijärven lupa-alue, Eräluvat', 'https://www.eraluvat.fi/kohteet/1504-inarijarvi-1185'],
      ['Ounasjoen luvat, Ounasjoen kalatalousalue', 'https://ounasjoenkalatalousalue.fi/ounasjoen-kalastusluvat/'],
      ['Simojoen säännöt, Simojoki', 'https://simojoki.com/tietoa/kalastussaannot/'],
      ['Saaliin ilmoittaminen, valtioneuvosto', 'https://valtioneuvosto.fi/-/1410837/vapaa-ajankalastajille-tiettyjen-saalislajien-ilmoitusvelvollisuus-vuoden-2025-alusta-lukien'],
      ['Kyttyrälohi, Vieraslajit', 'https://vieraslajit.fi/lajit/MX.52999'],
      ['Merikalastus, Norjan kalastusvirasto', 'https://www.fiskeridir.no/english/sea-angling-in-norway/regulations'],
      ['Kalan vienti, Norjan kalastusvirasto', 'https://www.fiskeridir.no/english/sea-angling-in-norway/export-quota'],
      ['Kuningasrapu, Norjan kalastusvirasto', 'https://www.fiskeridir.no/Turistfiske/Turistfiske-etter-kongekrabbe'],
      ['Merikalojen mitat, Norjan säädökset', 'https://lovdata.no/dokument/SF/forskrift/2021-12-23-3910/KAPITTEL_10'],
      ['Kalan vienti, Norjan tulli', 'https://www.toll.no/en/goods/fish/quota'],
    ],
  },
  mainoslinkki: 'Mainoslinkki',
  kuvat: { pilkki: 'Pilkkijä pitelee lyhyttä vapaa avannon vieressä', jarvi: 'Kalastusvene laiturissa Inarijärvellä syksyllä', rapu: 'Kuningasrapu käsittelypöydällä Norjassa', tornio: 'Kalastaja Kukkolankosken rannalla Tornionjoella', teno: 'Tenojoki ja tunturit Utsjoella', piirros: 'Piirros' },
};

export const KALASTUS: Partial<Record<Lang, KalastusTekstit>> = { fi };
