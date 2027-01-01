import type { KalastusTekstit } from '../../components/kalastus/tekstit';

const uusi: KalastusTekstit = {
  heratys: {
    otsikko: 'Först avgift och tillstånd, sedan fiske',
    maksu: {
      nimi: 'Fiskevårdsavgift',
      kenelle: 'Du behöver den här om du fiskar med drag, har fyllt 18 år och är född 1959 eller senare.',
      hinnat: [['6 €', 'per dag'], ['16 €', 'per vecka'], ['47 €', 'per år']],
      nappi: 'Betala avgiften', hinta: 'från 6 €',
    },
    lupa: {
      nimi: 'Fisketillstånd',
      kenelle: 'Du behöver det här dessutom i forsar, i laxälvar och när du fiskar med flera spön.',
      hinnat: [['15 €', 'Enare träsk'], ['20 €', 'Torneälven'], ['25 €', 'Ivalojoki']],
      nappi: 'Köp tillstånd', hinta: 'priset beror på platsen',
    },
    vapaaOtsikko: 'De här betalar ingen avgift',
    vapaa: ['Den som metar eller pimplar med ett spö', 'Den som är under 18 år', 'Den som är född 1958 eller tidigare'],
  },
  mitat: {
    otsikko: 'Minimimått för fisk i Lappland',
    johdanto: 'I Lappland mäter man från käkens spets till stjärtfenans spets. Är fisken för kort släpper du tillbaka den. Gränsen mellan norr och söder går vid 67:e breddgraden.',
    raja: [['I norr', 'Enare, Utsjoki, Sodankylä, Kittilä och Kolari'], ['I söder', 'Rovaniemi, Kemijärvi, Pello, Torneå och Ranua']],
    eiMittaa: 'Inget minimimått', rauhoitettu: 'Fredad', eiRauhoitusta: 'Tillåtet hela året',
    lajit: {
      lohi: { nimi: 'Lax', mitat: [{ cm: 50, missa: 'Torneälven och Simojoki' }, { cm: 60, missa: 'allmän gräns' }], rauhoitus: 'i älvar 1/9–30/11', lisa: 'I Teno var laxfisket förbjudet sommaren 2026.' },
      taimen: { nimi: 'Öring', mitat: [{ cm: 50, missa: 'i norr' }, { cm: 60, missa: 'i söder' }], rauhoitus: 'i älvar 1/9–30/11', lisa: 'Om fettfenan är klippt räcker 50 cm. I Torneälven släpps all öring tillbaka.' },
      harjus: { nimi: 'Harr', mitat: [{ cm: 30, missa: 'i norr' }, { cm: 35, missa: 'i söder' }], rauhoitus: 'i söder 1/4–31/5', lisa: 'I hela Torneälven gäller 35 cm och samma fredningstid.' },
      nieria: { nimi: 'Röding', mitat: [{ cm: 45, missa: 'i Enare träsk' }], rauhoitus: '', lisa: 'I övriga Lappland finns inget allmänt minimimått.' },
      kuha: { nimi: 'Gös', mitat: [{ cm: 42, missa: 'i hela Finland' }], rauhoitus: '', lisa: 'Måttet är detsamma i sjöar och till havs.' },
      siika: { nimi: 'Sik', mitat: [], rauhoitus: 'i älvar som rinner ut i havet 1/9–30/11', lisa: 'Torneälven är en sådan älv.' },
      hauki: { nimi: 'Gädda', mitat: [], rauhoitus: '', lisa: 'Kontrollera ändå gränsen där du fiskar.' },
      ahven: { nimi: 'Abborre', mitat: [], rauhoitus: '', lisa: 'Populär bland pimpelfiskare på Enare träsk.' },
    },
    muistaOtsikko: 'Tre saker innan du åker',
    muista: [
      { otsikko: 'Platsen kan ha en strängare gräns', teksti: 'Se på kartan vad som gäller i just din älv eller sjö.', linkki: 'Öppna kartan' },
      { otsikko: 'Rapportera lax och öring', teksti: 'Rapportera inom 14 dagar, även fisk som du har släppt tillbaka.', linkki: 'Öppna Omakala' },
      { otsikko: 'Släpp inte tillbaka puckellax', teksti: 'Den är en främmande art som går upp i Teno udda år, alltså även 2027.', linkki: 'Känn igen puckellaxen' },
    ],
  },
  joet: {
    otsikko: 'Lax- och harrälvar',
    johdanto: 'Sommarens regler för Torneälven och Teno bestäms varje vår. I de andra älvarna är reglerna oftast desamma.',
    tornio: {
      nimi: 'Torneälven', merkki: 'Reglerna för sommaren 2027 kommer i vår',
      teksti: 'Sommaren 2026 fick man fiska lax 8 juni–25 augusti. Tillstånden för 2027 börjar säljas ungefär i april.',
      luvut: [['1', 'lax per dag'], ['2', 'laxar på hela sommaren'], ['50 cm', 'minimimått för lax'], ['20 €', 'tillstånd per dag']],
      saannot: [
        ['Veckostopp', 'Inget laxfiske från söndag kl. 19 till måndag kl. 19.'],
        ['16–25/8', 'Bara fluga eller drag och krok utan hullingar. Lax över 65 cm släpps tillbaka.'],
        ['Öring', 'All öring släpps tillbaka.'],
        ['Harr', 'Minst 35 cm. Fredad 1/4–31/5.'],
      ],
      lupa: 'Se tillstånd och regler',
    },
    teno: {
      nimi: 'Teno', merkki: 'Reglerna för sommaren 2027 är inte klara',
      teksti: 'Laxen i Teno minskade så mycket att Finland och Norge förbjöd laxfisket 2021. Förbudet gällde även sommaren 2026, och nya regler bestäms varje vår.',
      luvut: [['2021', 'laxförbudet började'], ['20 €', 'dagstillstånd 2026'], ['10 €', 'under 18 år 2026']],
      kohdat: [
        ['Sommaren 2026', 'Man fick fiska harr, sik och öring med fluga från stranden 10 juni–10 augusti, och i delar av älven till den 20 augusti.'],
        ['Tillstånd 2027', 'Säljs inte ännu. Finska tillstånd säljs bara på tenonkalaluvat.fi.'],
      ],
      saannot: 'Se reglerna för Teno', kauppa: 'Tillståndsbutiken för Teno',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: 'Harr och öring', teksti: 'Älven rinner 300 kilometer från Enontekis till Rovaniemi. Tillståndet kostar 10 € per dag.', nappi: 'Se tillstånd' },
      ivalojoki: { nimi: 'Ivalojoki', kalat: 'Harr och öring', teksti: 'I övre loppet får man fiska 17 juni–31 augusti, men inte på måndagar. Tillståndet kostar 25 € per dag.', nappi: 'Köp tillstånd' },
      simojoki: { nimi: 'Simojoki', kalat: 'Lax och öring', teksti: 'Du får behålla en lax per dag. På sommaren är älven stängd från måndag kl. 19 till tisdag kl. 19.', nappi: 'Köp tillstånd' },
      eramaa: { nimi: 'Älvar i vildmarken', kalat: 'Harr och öring', teksti: 'Lutto och Suomujoki ligger i en nationalpark. Man går dit till fots, och bara flugfiske är tillåtet.', nappi: 'Köp tillstånd' },
    },
    majoitus: 'Boenden, {paikka}',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: 'Du får pimpla utan tillstånd',
      teksti: 'Du behöver bara isborr, ett kort spö och något att sitta på. I forsar och stängda områden får man inte pimpla.',
      luvut: [['0 €', 'för alla'], ['1 spö', 'utan tillstånd'], ['4 månader', 'bästa tid']],
      jaaOtsikko: 'Håller isen?',
      jaa: 'Mät isens tjocklek själv. Undvik älvmynningar, forsar och vattenmagasin, och gå inte ut på isen ensam.',
      nappi: 'Boka en guidad pimpeltur',
    },
    jarvet: {
      otsikko: 'Sjöar',
      teksti: 'Med ett spö och drag räcker fiskevårdsavgiften. Mete är gratis.',
      paikat: [['Enare träsk', 'Harr, abborre, sik och röding. Sjön är stor och blåsig, så åk med en guide.'], ['Ounasjärvi', 'Abborre, sik och harr vid stranden i byn Hetta.'], ['Sjöarna i Levi', 'Ett lätt ställe att börja på, nära hotellen.']],
      nappi: 'Se fisketurer',
    },
  },
  norja: {
    otsikko: 'Kungskrabba och havsfiske i Norge',
    rapuOtsikko: 'Kungskrabba med guide',
    rapu: 'Turister får inte fånga kungskrabba själva. Turerna ordnas av företag med licens. Från Saariselkä finns en tur till Kirkenes.',
    rapuNappi: 'Se kungskrabbsturen', veneNappi: 'Båttur på sommaren',
    turska: { nimi: 'Torsk', mitat: [{ cm: 44, missa: 'på öppet hav' }, { cm: 55, missa: 'vid kusten' }], teksti: 'Gränsen går fyra sjömil från kusten.' },
    pallas: { nimi: 'Hälleflundra', mitat: [{ cm: 84, missa: 'överallt' }], teksti: 'Hälleflundra över 2 meter släpps tillbaka.' },
    koti: { otsikko: 'Ta med fisk hem', luku: '10 kg', selite: 'två gånger om året', johdanto: 'Du får ta med fisk hem om du', ehdot: ['har fiskat med ett registrerat företag', 'har företagets intyg till tullen', 'har fyllt 12 år'] },
    meri: 'Till havs får du fiska gratis med spö och handlina. Håll dig mer än 100 meter från fiskodlingar och använd flytväst.',
  },
  matka: {
    otsikko: 'Bil och utrustning',
    auto: [['RVN', 'Rovaniemi', 'Torneälven och Simojoki'], ['KTT', 'Kittilä', 'Muonioälven och Ounasjoki'], ['IVL', 'Ivalo', 'Enare, Teno och Kirkenes']],
    autoNappi: 'Hyr bil', autoVinkki: 'Älvarna ligger långt från flygplatserna. Om du kör till Norge, säg det till uthyraren i förväg.',
    kesa: 'Packa för sommaren', kesaLista: ['Vadarbyxor', 'Myggmedel', 'Spö och drag', 'Måttband'],
    talvi: 'Packa för vintern', talviLista: ['Isborr och sits', 'Kort spö och pimpel', 'Varma kläder', 'Termos'],
  },
  lisaa: { otsikko: 'Läs mer', retket: 'Alla fisketurer', vedet: 'Älvar och sjöar i Lappland', norja: 'Nordnorge' },
  lahteet: {
    otsikko: 'Källor', tarkistettu: 'Kontrollerat den 1 januari 2027. Reglerna kan ändras under året, så läs villkoren för ditt tillstånd innan du fiskar.',
    lista: ['Fiskevårdsavgiften, Eräluvat', 'Fisketillstånd, Eräluvat', 'Minimimått och fredningstider, Eräluvat', 'Förordningen om fiske, Finlex', 'Minimimått per älv, Finlands Fritidsfiskares Centralorganisation', 'Reglerna för Torneälven 2026, statsrådet', 'Tillståndsområdet Torneälven, Eräluvat', 'Beslutet om Teno 2026, statsrådet', 'Fiskestadgan för Teno, Tenos fiskeriområde', 'Tillståndsområdet Ivalojoki, Eräluvat', 'Tillståndsområdet Enare träsk, Eräluvat', 'Tillstånd för Ounasjoki, Ounasjokis fiskeriområde', 'Reglerna för Simojoki, Simojoki', 'Fångstrapportering, statsrådet', 'Puckellax, Vieraslajit', 'Havsfiske, norska Fiskeridirektoratet', 'Utförsel av fisk, norska Fiskeridirektoratet', 'Kungskrabba, norska Fiskeridirektoratet', 'Mått för havsfisk, norska föreskrifter', 'Utförsel av fisk, norska tullen'],
  },
  mainoslinkki: 'Reklamlänk',
  kuvat: { pilkki: 'En pimpelfiskare håller ett kort spö över isen', jarvi: 'Fiskebåt vid en brygga på Enare träsk på hösten', rapu: 'Kungskrabba på ett bord i Norge', tornio: 'Fiskare vid Kukkolaforsen i Torneälven', teno: 'Tenoälven och fjällen i Utsjoki', piirros: 'Teckning' },
};

export default uusi;
