import type { KalastusTekstit } from '../../components/kalastus/tekstit';

const uusi: KalastusTekstit = {
  heratys: {
    otsikko: 'Eerst heffing en vergunning, dan vissen',
    maksu: {
      nimi: 'Nationale visheffing',
      kenelle: 'Deze hebt u nodig als u met kunstaas vist, 18 jaar of ouder bent en in 1959 of later bent geboren.',
      hinnat: [['€ 6', 'per dag'], ['€ 16', 'per week'], ['€ 47', 'per jaar']],
      nappi: 'Heffing betalen', hinta: 'vanaf € 6',
    },
    lupa: {
      nimi: 'Visvergunning',
      kenelle: 'Deze hebt u daarnaast nodig in stroomversnellingen, in zalmrivieren en met meerdere hengels.',
      hinnat: [['€ 15', 'Inarimeer'], ['€ 20', 'Tornio'], ['€ 25', 'Ivalojoki']],
      nappi: 'Vergunning kopen', hinta: 'prijs hangt af van de plek',
    },
    vapaaOtsikko: 'Wie betaalt geen heffing',
    vapaa: ['Wie met één hengel op het ijs of met een dobber vist', 'Wie jonger is dan 18 jaar', 'Wie in 1958 of eerder is geboren'],
  },
  mitat: {
    otsikko: 'Minimummaten voor vis in Lapland',
    johdanto: 'In Lapland meet u de vis van de punt van de kaak tot de punt van de staart. Is de vis te kort, zet hem dan terug. De grens tussen noord en zuid is de 67e breedtegraad.',
    raja: [['In het noorden', 'Inari, Utsjoki, Sodankylä, Kittilä en Kolari'], ['In het zuiden', 'Rovaniemi, Kemijärvi, Pello, Tornio en Ranua']],
    eiMittaa: 'Geen minimum', rauhoitettu: 'Beschermd', eiRauhoitusta: 'Hele jaar open',
    lajit: {
      lohi: { nimi: 'Zalm', mitat: [{ cm: 50, missa: 'Tornio en Simojoki' }, { cm: 60, missa: 'algemene grens' }], rauhoitus: 'in rivieren 1 sep–30 nov', lisa: 'In de Teno was vissen op zalm in de zomer van 2026 verboden.' },
      taimen: { nimi: 'Forel', mitat: [{ cm: 50, missa: 'in het noorden' }, { cm: 60, missa: 'in het zuiden' }], rauhoitus: 'in rivieren 1 sep–30 nov', lisa: 'Is de vetvin afgeknipt, dan is 50 cm genoeg. In de Tornio wordt elke forel teruggezet.' },
      harjus: { nimi: 'Vlagzalm', mitat: [{ cm: 30, missa: 'in het noorden' }, { cm: 35, missa: 'in het zuiden' }], rauhoitus: 'in het zuiden 1 apr–31 mei', lisa: 'In de hele Tornio gelden 35 cm en dezelfde gesloten tijd.' },
      nieria: { nimi: 'Riddervis', mitat: [{ cm: 45, missa: 'in het Inarimeer' }], rauhoitus: '', lisa: 'Elders in Lapland geldt geen algemene minimummaat.' },
      kuha: { nimi: 'Snoekbaars', mitat: [{ cm: 42, missa: 'in heel Finland' }], rauhoitus: '', lisa: 'De maat is gelijk in meren en op zee.' },
      siika: { nimi: 'Marene', mitat: [], rauhoitus: '1 sep–30 nov in rivieren die in zee uitkomen', lisa: 'De Tornio is zo’n rivier.' },
      hauki: { nimi: 'Snoek', mitat: [], rauhoitus: '', lisa: 'Controleer wel de grens op de plek waar u vist.' },
      ahven: { nimi: 'Baars', mitat: [], rauhoitus: '', lisa: 'Geliefd bij ijsvissers op het Inarimeer.' },
    },
    muistaOtsikko: 'Drie dingen voordat u gaat',
    muista: [
      { otsikko: 'Ter plaatse kan een strengere grens gelden', teksti: 'Kijk op de kaart wat in uw rivier of meer mag.', linkki: 'Kaart openen' },
      { otsikko: 'Meld zalm en forel', teksti: 'Doe de melding binnen 14 dagen, ook voor vis die u hebt teruggezet.', linkki: 'Omakala openen' },
      { otsikko: 'Zet roze zalm niet terug', teksti: 'Deze uitheemse soort trekt in oneven jaren de Teno op, dus ook in 2027.', linkki: 'Roze zalm herkennen' },
    ],
  },
  joet: {
    otsikko: 'Zalm- en vlagzalmrivieren',
    johdanto: 'De zomerregels voor de Tornio en de Teno worden elk voorjaar vastgesteld. In de andere rivieren blijven ze meestal gelijk.',
    tornio: {
      nimi: 'Tornio', merkki: 'Regels voor zomer 2027 komen in het voorjaar',
      teksti: 'In de zomer van 2026 mocht u van 8 juni tot en met 25 augustus op zalm vissen. De verkoop van vergunningen voor 2027 begint rond april.',
      luvut: [['1', 'zalm per dag'], ['2', 'zalmen in de hele zomer'], ['50 cm', 'minimummaat zalm'], ['€ 20', 'vergunning per dag']],
      saannot: [
        ['Wekelijkse sluiting', 'Geen zalm van zondag 19.00 uur tot maandag 19.00 uur.'],
        ['16–25 aug', 'Alleen een vlieg of kunstaas met een haak zonder weerhaak. Zalm van meer dan 65 cm wordt teruggezet.'],
        ['Forel', 'Elke forel wordt teruggezet.'],
        ['Vlagzalm', 'Minstens 35 cm. Beschermd 1 apr–31 mei.'],
      ],
      lupa: 'Vergunningen en regels',
    },
    teno: {
      nimi: 'Teno', merkki: 'Regels voor zomer 2027 nog niet bekend',
      teksti: 'De zalm in de Teno nam zo sterk af dat Finland en Noorwegen het vissen op zalm in 2021 verboden. Het verbod gold ook in de zomer van 2026, en elk voorjaar worden nieuwe regels afgesproken.',
      luvut: [['2021', 'begin van het zalmverbod'], ['€ 20', 'dagvergunning in 2026'], ['€ 10', 'onder 18 jaar in 2026']],
      kohdat: [
        ['Zomer 2026', 'U mocht vanaf de oever met de vlieg op vlagzalm, marene en forel vissen van 10 juni tot en met 10 augustus, en in delen van de rivier tot en met 20 augustus.'],
        ['Vergunningen 2027', 'Nog niet te koop. Finse vergunningen worden alleen verkocht op tenonkalaluvat.fi.'],
      ],
      saannot: 'Bekijk de regels voor de Teno', kauppa: 'Vergunningen voor de Teno',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: 'Vlagzalm en forel', teksti: 'De rivier stroomt 300 kilometer van Enontekiö naar Rovaniemi. Een vergunning kost € 10 per dag.', nappi: 'Bekijk vergunningen' },
      ivalojoki: { nimi: 'Ivalojoki', kalat: 'Vlagzalm en forel', teksti: 'In de bovenloop mag u vissen van 17 juni tot en met 31 augustus, maar niet op maandag. Een vergunning kost € 25 per dag.', nappi: 'Vergunning kopen' },
      simojoki: { nimi: 'Simojoki', kalat: 'Zalm en forel', teksti: 'U mag één zalm per dag houden. In de zomer is de rivier gesloten van maandag 19.00 uur tot dinsdag 19.00 uur.', nappi: 'Vergunning kopen' },
      eramaa: { nimi: 'Rivieren in de wildernis', kalat: 'Vlagzalm en forel', teksti: 'De Lutto en de Suomujoki liggen in een nationaal park. U gaat er te voet heen, en alleen vliegvissen is toegestaan.', nappi: 'Vergunning kopen' },
    },
    majoitus: 'Verblijven, {paikka}',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: 'IJsvissen zonder vergunning',
      teksti: 'U hebt alleen een ijsboor, een korte hengel en iets om op te zitten nodig. In stroomversnellingen en gesloten gebieden mag u niet ijsvissen.',
      luvut: [['€ 0', 'voor iedereen'], ['1 hengel', 'zonder vergunning'], ['4 maanden', 'beste tijd']],
      jaaOtsikko: 'Is het ijs sterk genoeg?',
      jaa: 'Meet zelf hoe dik het ijs is. Mijd riviermondingen, stroomversnellingen en stuwmeren, en ga niet alleen het ijs op.',
      nappi: 'Boek een begeleide ijsvistocht',
    },
    jarvet: {
      otsikko: 'Meren',
      teksti: 'Met één hengel en kunstaas is de visheffing genoeg. Vissen met een dobber is gratis.',
      paikat: [['Inarimeer', 'Vlagzalm, baars, marene en riddervis. Het meer is groot en winderig, dus ga met een gids.'], ['Ounasjärvi', 'Baars, marene en vlagzalm aan de oever van het dorp Hetta.'], ['Meren in Levi', 'Een makkelijke plek om te beginnen, dicht bij de hotels.']],
      nappi: 'Bekijk vistochten',
    },
  },
  norja: {
    otsikko: 'Koningskrab en zeevissen in Noorwegen',
    rapuOtsikko: 'Koningskrab met een gids',
    rapu: 'Bezoekers mogen niet zelf koningskrab vangen. Tochten worden gehouden door bedrijven met een vergunning. Vanuit Saariselkä is er een tocht naar Kirkenes.',
    rapuNappi: 'Bekijk de krabtocht', veneNappi: 'Boottocht in de zomer',
    turska: { nimi: 'Kabeljauw', mitat: [{ cm: 44, missa: 'op open zee' }, { cm: 55, missa: 'bij de kust' }], teksti: 'De grens ligt vier zeemijl uit de kust.' },
    pallas: { nimi: 'Heilbot', mitat: [{ cm: 84, missa: 'overal' }], teksti: 'Heilbot van meer dan 2 meter wordt teruggezet.' },
    koti: { otsikko: 'Vis meenemen', luku: '10 kg', selite: 'twee keer per jaar', johdanto: 'U mag vis meenemen als u', ehdot: ['met een geregistreerd bedrijf hebt gevist', 'een bewijs van dat bedrijf voor de douane hebt', 'minstens 12 jaar oud bent'] },
    meri: 'Op zee mag u gratis vissen met een hengel of handlijn. Blijf meer dan 100 meter uit de buurt van viskwekerijen en draag een reddingsvest.',
  },
  matka: {
    otsikko: 'Auto en uitrusting',
    auto: [['RVN', 'Rovaniemi', 'Tornio en Simojoki'], ['KTT', 'Kittilä', 'Muonionjoki en Ounasjoki'], ['IVL', 'Ivalo', 'Inari, Teno en Kirkenes']],
    autoNappi: 'Auto huren', autoVinkki: 'De rivieren liggen ver van de luchthavens. Rijdt u naar Noorwegen, meld dat dan vooraf bij het verhuurbedrijf.',
    kesa: 'Voor de zomer', kesaLista: ['Waadpak', 'Muggenspray', 'Hengel en kunstaas', 'Meetlint'],
    talvi: 'Voor de winter', talviLista: ['IJsboor en zitje', 'Korte hengel en aas', 'Warme kleding', 'Thermosfles'],
  },
  lisaa: { otsikko: 'Lees meer', retket: 'Alle vistochten', vedet: 'Rivieren en meren in Lapland', norja: 'Noord-Noorwegen' },
  lahteet: {
    otsikko: 'Bronnen', tarkistettu: 'Gecontroleerd op 1 januari 2027. De regels kunnen in de loop van het jaar veranderen. Lees voor het vissen de voorwaarden van uw vergunning.',
    lista: ['Nationale visheffing, Eräluvat', 'Visvergunningen, Eräluvat', 'Minimummaten en gesloten tijden, Eräluvat', 'Besluit over de visserij, Finlex', 'Minimummaten per rivier, Finse bond van sportvissers', 'Regels voor de Tornio 2026, Finse regering', 'Vergunningsgebied Tornio, Eräluvat', 'Besluit over de Teno 2026, Finse regering', 'Visreglement voor de Teno, visserijgebied Teno', 'Vergunningsgebied Ivalojoki, Eräluvat', 'Vergunningsgebied Inarimeer, Eräluvat', 'Vergunningen voor de Ounasjoki, visserijgebied Ounasjoki', 'Regels voor de Simojoki, Simojoki', 'Vangst melden, Finse regering', 'Roze zalm, Vieraslajit', 'Zeevissen, Noors directoraat voor visserij', 'Uitvoer van vis, Noors directoraat voor visserij', 'Koningskrab, Noors directoraat voor visserij', 'Maten van zeevis, Noorse regelgeving', 'Uitvoer van vis, Noorse douane'],
  },
  mainoslinkki: 'Advertentielink',
  kuvat: { pilkki: 'Een ijsvisser houdt een korte hengel boven het ijs', jarvi: 'Vissersboot aan een steiger op het Inarimeer in de herfst', rapu: 'Koningskrab op een tafel in Noorwegen', tornio: 'Visser bij de stroomversnelling Kukkolankoski in de Tornio', teno: 'De rivier de Teno en de fjells in Utsjoki', piirros: 'Tekening' },
};

export default uusi;
