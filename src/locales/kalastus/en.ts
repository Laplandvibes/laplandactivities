import type { KalastusTekstit } from '../../components/kalastus/tekstit';

const uusi: KalastusTekstit = {
  heratys: {
    otsikko: 'Fee and permit first, then fish',
    maksu: {
      nimi: 'National fishing fee',
      kenelle: 'You need this if you fish with a lure, are 18 or older and were born in 1959 or later.',
      hinnat: [['€6', 'a day'], ['€16', 'a week'], ['€47', 'a year']],
      nappi: 'Pay the fishing fee', hinta: 'from €6',
    },
    lupa: {
      nimi: 'Fishing permit',
      kenelle: 'You also need this for rapids, salmon rivers and fishing with several rods.',
      hinnat: [['€15', 'Lake Inari'], ['€20', 'Tornionjoki'], ['€25', 'Ivalojoki']],
      nappi: 'Buy a permit', hinta: 'price depends on the place',
    },
    vapaaOtsikko: 'Who does not pay the fee',
    vapaa: ['Anyone float or ice fishing with one rod', 'Anyone under 18', 'Anyone born in 1958 or earlier'],
  },
  mitat: {
    otsikko: 'Minimum fish sizes in Lapland',
    johdanto: 'In Lapland, measure the fish from the tip of the jaw to the tip of the tail. If it is too short, release it. The line between north and south is 67°N.',
    raja: [['North', 'Inari, Utsjoki, Sodankylä, Kittilä and Kolari'], ['South', 'Rovaniemi, Kemijärvi, Pello, Tornio and Ranua']],
    eiMittaa: 'No minimum', rauhoitettu: 'Protected', eiRauhoitusta: 'Open all year',
    lajit: {
      lohi: { nimi: 'Salmon', mitat: [{ cm: 50, missa: 'Tornionjoki and Simojoki' }, { cm: 60, missa: 'general limit' }], rauhoitus: 'in rivers 1 Sep–30 Nov', lisa: 'Salmon fishing was banned on the Teno in summer 2026.' },
      taimen: { nimi: 'Trout', mitat: [{ cm: 50, missa: 'in the north' }, { cm: 60, missa: 'in the south' }], rauhoitus: 'in rivers 1 Sep–30 Nov', lisa: 'If the adipose fin has been clipped, 50 cm is enough. On the Tornionjoki every trout is released.' },
      harjus: { nimi: 'Grayling', mitat: [{ cm: 30, missa: 'in the north' }, { cm: 35, missa: 'in the south' }], rauhoitus: 'in the south 1 Apr–31 May', lisa: 'The whole Tornionjoki has a 35 cm minimum and the same closed season.' },
      nieria: { nimi: 'Arctic char', mitat: [{ cm: 45, missa: 'in Lake Inari' }], rauhoitus: '', lisa: 'There is no general minimum size elsewhere in Lapland.' },
      kuha: { nimi: 'Pikeperch', mitat: [{ cm: 42, missa: 'in all of Finland' }], rauhoitus: '', lisa: 'The size is the same in lakes and at sea.' },
      siika: { nimi: 'Whitefish', mitat: [], rauhoitus: 'in rivers that run to the sea 1 Sep–30 Nov', lisa: 'The Tornionjoki is one of these rivers.' },
      hauki: { nimi: 'Pike', mitat: [], rauhoitus: '', lisa: 'Still check the limit for your own place.' },
      ahven: { nimi: 'Perch', mitat: [], rauhoitus: '', lisa: 'A popular catch for ice fishers on Lake Inari.' },
    },
    muistaOtsikko: 'Three things before you go',
    muista: [
      { otsikko: 'Your place may have a stricter limit', teksti: 'Check on the map what you may do in your own river or lake.', linkki: 'Open the restriction map' },
      { otsikko: 'Report salmon and trout', teksti: 'Report within 14 days. Include the fish you released.', linkki: 'Open Omakala' },
      { otsikko: 'Do not release pink salmon', teksti: 'It is an alien species that comes up the Teno in odd years, including 2027.', linkki: 'Recognise pink salmon' },
    ],
  },
  joet: {
    otsikko: 'Salmon and grayling rivers',
    johdanto: 'The summer rules for the Tornionjoki and the Teno are decided every spring. On the other rivers the rules usually stay the same.',
    tornio: {
      nimi: 'Tornionjoki', merkki: 'Rules for summer 2027 come in spring',
      teksti: 'In summer 2026 salmon fishing was open from 8 June to 25 August. Permits for 2027 should go on sale in April.',
      luvut: [['1', 'salmon a day'], ['2', 'salmon in the whole summer'], ['50 cm', 'salmon minimum size'], ['€20', 'permit for a day']],
      saannot: [
        ['Weekly closure', 'No salmon from Sunday 19:00 to Monday 19:00.'],
        ['16–25 Aug', 'Only a fly or lure with a barbless hook. Release salmon over 65 cm.'],
        ['Trout', 'Release every trout.'],
        ['Grayling', 'At least 35 cm. Protected 1 April–31 May.'],
      ],
      lupa: 'See permits and rules',
    },
    teno: {
      nimi: 'Teno', merkki: 'Rules for summer 2027 are not decided yet',
      teksti: 'Salmon in the Teno declined so much that Finland and Norway banned salmon fishing in 2021. The ban continued in summer 2026, and new rules are agreed every spring.',
      luvut: [['2021', 'salmon ban began'], ['€20', 'day permit in 2026'], ['€10', 'permit for under-18s in 2026']],
      kohdat: [
        ['Summer 2026', 'You could fly fish from the shore for grayling, whitefish and trout from 10 June to 10 August, and on parts of the river until 20 August.'],
        ['Permits 2027', 'Not on sale yet. Finnish permits are sold only at tenonkalaluvat.fi.'],
      ],
      saannot: 'See the Teno rules', kauppa: 'Teno permit shop',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: 'Grayling and trout', teksti: 'The river runs 300 kilometres from Enontekiö to Rovaniemi. A permit costs €10 a day.', nappi: 'See permits' },
      ivalojoki: { nimi: 'Ivalojoki', kalat: 'Grayling and trout', teksti: 'You can fish the upper river from 17 June to 31 August, but not on Mondays. A permit costs €25 a day.', nappi: 'Buy a permit' },
      simojoki: { nimi: 'Simojoki', kalat: 'Salmon and trout', teksti: 'You can keep one salmon a day. In summer the river is closed from Monday 19:00 to Tuesday 19:00.', nappi: 'Buy a permit' },
      eramaa: { nimi: 'Wilderness rivers', kalat: 'Grayling and trout', teksti: 'Lutto and Suomujoki are in a national park. You walk there, and only fly fishing is allowed.', nappi: 'Buy a permit' },
    },
    majoitus: 'Places to stay, {paikka}',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: 'You need no permit to ice fish',
      teksti: 'All you need is a drill, a short rod and something to sit on. You may not ice fish in rapids or closed areas.',
      luvut: [['€0', 'for everyone'], ['1 rod', 'without a permit'], ['4 months', 'of peak season']],
      jaaOtsikko: 'Is the ice safe?',
      jaa: 'Measure the ice yourself. Keep away from river mouths, rapids and reservoirs, and do not go on the ice alone.',
      nappi: 'Book a guided ice-fishing trip',
    },
    jarvet: {
      otsikko: 'The lakes',
      teksti: 'With one rod and a lure, the national fee is enough. Angling with a hook and bait is free.',
      paikat: [['Lake Inari', 'Grayling, perch, whitefish and Arctic char. The lake is big and windy, so go with a guide.'], ['Ounasjärvi', 'Perch, whitefish and grayling by the village of Hetta.'], ['Lakes in Levi', 'An easy place to start, close to the hotels.']],
      nappi: 'See fishing trips',
    },
  },
  norja: {
    otsikko: 'King crab and sea fishing in Norway',
    rapuOtsikko: 'King crab with a guide',
    rapu: 'Visitors may not catch king crab on their own. Trips are run by companies with a licence. There is a trip to Kirkenes from Saariselkä.',
    rapuNappi: 'See the king crab trip', veneNappi: 'Boat trip in summer',
    turska: { nimi: 'Cod', mitat: [{ cm: 44, missa: 'out at sea' }, { cm: 55, missa: 'near the coast' }], teksti: 'The line is four nautical miles from the coast.' },
    pallas: { nimi: 'Atlantic halibut', mitat: [{ cm: 84, missa: 'everywhere' }], teksti: 'Release any halibut over 2 metres.' },
    koti: { otsikko: 'Taking fish home', luku: '10 kg', selite: 'twice a year', johdanto: 'You can take fish home if', ehdot: ['you fished with a registered company', 'you have the company’s document for customs', 'you are at least 12 years old'] },
    meri: 'At sea you can fish with a rod or a hand line for free. Stay more than 100 metres from fish farms and wear a life jacket.',
  },
  matka: {
    otsikko: 'Car and gear',
    auto: [['RVN', 'Rovaniemi', 'Tornionjoki and Simojoki'], ['KTT', 'Kittilä', 'Muonionjoki and Ounasjoki'], ['IVL', 'Ivalo', 'Inari, Teno and Kirkenes']],
    autoNappi: 'Rent a car', autoVinkki: 'The rivers are far from the airports. If you drive to Norway, tell the rental company in advance.',
    kesa: 'Pack for summer', kesaLista: ['Waders', 'Mosquito repellent', 'Rod and lures', 'Measuring tape'],
    talvi: 'Pack for winter', talviLista: ['Drill and seat', 'Short rod and jig', 'Warm clothes', 'Thermos'],
  },
  lisaa: { otsikko: 'Read more', retket: 'All fishing trips', vedet: 'Rivers and lakes of Lapland', norja: 'Northern Norway' },
  lahteet: {
    otsikko: 'Sources', tarkistettu: 'Checked on 1 January 2027. The rules can change during the year, so read the terms of your permit before you fish.',
    lista: ['National fishing fee, Eräluvat', 'Fishing permits, Eräluvat', 'Minimum sizes and closed seasons, Eräluvat', 'Decree on fishing, Finlex', 'Minimum sizes by river, Finnish Federation for Recreational Fishing', 'Tornionjoki rules 2026, Finnish Government', 'Tornionjoki permit area, Eräluvat', 'Teno decision 2026, Finnish Government', 'Teno fishing rules, Teno fisheries region', 'Ivalojoki permit area, Eräluvat', 'Lake Inari permit area, Eräluvat', 'Ounasjoki permits, Ounasjoki fisheries region', 'Simojoki rules, Simojoki', 'Reporting your catch, Finnish Government', 'Pink salmon, Vieraslajit', 'Sea fishing, Norwegian Directorate of Fisheries', 'Fish export, Norwegian Directorate of Fisheries', 'King crab, Norwegian Directorate of Fisheries', 'Sea fish sizes, Norwegian regulations', 'Fish export, Norwegian Customs'],
  },
  mainoslinkki: 'Ad link',
  kuvat: { pilkki: 'An ice fisher holds a short rod over the ice', jarvi: 'A fishing boat at a pier on Lake Inari in autumn', rapu: 'A king crab on a table in Norway', tornio: 'A fisherman by the Kukkolankoski rapids on the Tornionjoki', teno: 'The Teno river and fells in Utsjoki', piirros: 'Drawing' },
};

export default uusi;
