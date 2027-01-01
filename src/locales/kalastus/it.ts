import type { KalastusTekstit } from '../../components/kalastus/tekstit';

const uusi: KalastusTekstit = {
  heratys: {
    otsikko: 'Prima la tassa e il permesso',
    maksu: {
      nimi: 'Tassa di pesca',
      kenelle: 'Serve a chi pesca con esca artificiale, ha almeno 18 anni ed è nato nel 1959 o dopo.',
      hinnat: [['6 €', 'al giorno'], ['16 €', 'a settimana'], ['47 €', 'all’anno']],
      nappi: 'Paga la tassa', hinta: 'da 6 €',
    },
    lupa: {
      nimi: 'Permesso di pesca',
      kenelle: 'Serve in più nelle rapide, nei fiumi da salmone e per pescare con più canne.',
      hinnat: [['15 €', 'lago Inari'], ['20 €', 'Tornio'], ['25 €', 'Ivalojoki']],
      nappi: 'Compra il permesso', hinta: 'prezzo secondo il luogo',
    },
    vapaaOtsikko: 'Chi non paga la tassa',
    vapaa: ['Chi pesca con galleggiante o sul ghiaccio con una canna', 'Chi ha meno di 18 anni', 'Chi è nato nel 1958 o prima'],
  },
  mitat: {
    otsikko: 'Misure minime dei pesci in Lapponia',
    johdanto: 'In Lapponia il pesce si misura dalla punta della mascella alla punta della coda. Se è troppo corto, lo rilasci. Il confine tra nord e sud è il 67º parallelo.',
    raja: [['A nord', 'Inari, Utsjoki, Sodankylä, Kittilä e Kolari'], ['A sud', 'Rovaniemi, Kemijärvi, Pello, Tornio e Ranua']],
    eiMittaa: 'Nessun minimo', rauhoitettu: 'Pesca vietata', eiRauhoitusta: 'Aperta tutto l’anno',
    lajit: {
      lohi: { nimi: 'Salmone', mitat: [{ cm: 50, missa: 'Tornio e Simojoki' }, { cm: 60, missa: 'limite generale' }], rauhoitus: 'nei fiumi dal 1/9 al 30/11', lisa: 'Sul Teno la pesca al salmone era vietata nell’estate 2026.' },
      taimen: { nimi: 'Trota', mitat: [{ cm: 50, missa: 'a nord' }, { cm: 60, missa: 'a sud' }], rauhoitus: 'nei fiumi dal 1/9 al 30/11', lisa: 'Se la pinna adiposa è tagliata, bastano 50 cm. Sul Tornio ogni trota va rilasciata.' },
      harjus: { nimi: 'Temolo', mitat: [{ cm: 30, missa: 'a nord' }, { cm: 35, missa: 'a sud' }], rauhoitus: 'a sud dal 1/4 al 31/5', lisa: 'Su tutto il Tornio valgono 35 cm e lo stesso periodo di divieto.' },
      nieria: { nimi: 'Salmerino', mitat: [{ cm: 45, missa: 'nel lago Inari' }], rauhoitus: '', lisa: 'Nel resto della Lapponia non c’è una misura minima generale.' },
      kuha: { nimi: 'Lucioperca', mitat: [{ cm: 42, missa: 'in tutta la Finlandia' }], rauhoitus: '', lisa: 'La misura è la stessa nei laghi e in mare.' },
      siika: { nimi: 'Coregone', mitat: [], rauhoitus: 'dal 1/9 al 30/11 nei fiumi che sfociano in mare', lisa: 'Il Tornio è uno di questi fiumi.' },
      hauki: { nimi: 'Luccio', mitat: [], rauhoitus: '', lisa: 'Controlli comunque il limite del posto.' },
      ahven: { nimi: 'Persico', mitat: [], rauhoitus: '', lisa: 'Molto cercato nella pesca sul ghiaccio sul lago Inari.' },
    },
    muistaOtsikko: 'Tre cose prima di partire',
    muista: [
      { otsikko: 'Il limite locale può essere più severo', teksti: 'Guardi sulla mappa che cosa è permesso nel Suo fiume o lago.', linkki: 'Apri la mappa' },
      { otsikko: 'Segnali salmoni e trote', teksti: 'Invii la segnalazione entro 14 giorni, anche per i pesci rilasciati.', linkki: 'Apri Omakala' },
      { otsikko: 'Non rilasci il salmone rosa', teksti: 'Questa specie aliena risale il Teno negli anni dispari, quindi anche nel 2027.', linkki: 'Riconosci il salmone rosa' },
    ],
  },
  joet: {
    otsikko: 'Fiumi di salmone e temolo',
    johdanto: 'Le regole estive del Tornio e del Teno si decidono ogni primavera. Sugli altri fiumi di solito restano uguali.',
    tornio: {
      nimi: 'Tornio', merkki: 'Regole dell’estate 2027 in primavera',
      teksti: 'Nell’estate 2026 si poteva pescare il salmone dall’8 giugno al 25 agosto. La vendita dei permessi per il 2027 inizia verso aprile.',
      luvut: [['1', 'salmone al giorno'], ['2', 'salmoni in tutta l’estate'], ['50 cm', 'misura minima del salmone'], ['20 €', 'permesso per un giorno']],
      saannot: [
        ['Chiusura settimanale', 'Niente salmone dalle 19:00 della domenica alle 19:00 del lunedì.'],
        ['16–25 ago', 'Solo mosca o esca artificiale con amo senza ardiglione. I salmoni oltre i 65 cm vanno rilasciati.'],
        ['Trota', 'Ogni trota va rilasciata.'],
        ['Temolo', 'Almeno 35 cm. Pesca vietata dal 1/4 al 31/5.'],
      ],
      lupa: 'Vedi permessi e regole',
    },
    teno: {
      nimi: 'Teno', merkki: 'Regole dell’estate 2027 non ancora decise',
      teksti: 'Il salmone del Teno è diminuito tanto che Finlandia e Norvegia ne hanno vietato la pesca nel 2021. Il divieto valeva anche nell’estate 2026, e ogni primavera si concordano nuove regole.',
      luvut: [['2021', 'inizio del divieto'], ['20 €', 'permesso giornaliero 2026'], ['10 €', 'sotto i 18 anni nel 2026']],
      kohdat: [
        ['Estate 2026', 'Si potevano pescare temolo, coregone e trota a mosca dalla riva dal 10 giugno al 10 agosto, e in parte del fiume fino al 20 agosto.'],
        ['Permessi 2027', 'Non sono ancora in vendita. I permessi finlandesi si vendono solo su tenonkalaluvat.fi.'],
      ],
      saannot: 'Vedi le regole del Teno', kauppa: 'Permessi per il Teno',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: 'Temolo e trota', teksti: 'Il fiume scorre per 300 chilometri da Enontekiö a Rovaniemi. Il permesso costa 10 € al giorno.', nappi: 'Vedi i permessi' },
      ivalojoki: { nimi: 'Ivalojoki', kalat: 'Temolo e trota', teksti: 'Nel tratto superiore si può pescare dal 17 giugno al 31 agosto, ma non il lunedì. Il permesso costa 25 € al giorno.', nappi: 'Compra il permesso' },
      simojoki: { nimi: 'Simojoki', kalat: 'Salmone e trota', teksti: 'Può tenere un salmone al giorno. In estate il fiume è chiuso dalle 19:00 del lunedì alle 19:00 del martedì.', nappi: 'Compra il permesso' },
      eramaa: { nimi: 'Fiumi nella natura selvaggia', kalat: 'Temolo e trota', teksti: 'Lutto e Suomujoki sono in un parco nazionale. Ci si arriva a piedi, ed è permessa solo la pesca a mosca.', nappi: 'Compra il permesso' },
    },
    majoitus: 'Alloggi, {paikka}',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: 'Pesca sul ghiaccio senza permesso',
      teksti: 'Bastano una trivella, una canna corta e qualcosa su cui sedersi. È vietata nelle rapide e nelle zone chiuse.',
      luvut: [['0 €', 'per tutti'], ['1 canna', 'senza permesso'], ['4 mesi', 'di alta stagione']],
      jaaOtsikko: 'Il ghiaccio regge?',
      jaa: 'Misuri Lei lo spessore. Eviti le foci, le rapide e i bacini artificiali, e non vada sul ghiaccio senza compagnia.',
      nappi: 'Prenota un’uscita guidata',
    },
    jarvet: {
      otsikko: 'Laghi',
      teksti: 'Con una canna e un’esca artificiale basta la tassa. La pesca con il galleggiante è gratuita.',
      paikat: [['Lago Inari', 'Temolo, persico, coregone e salmerino. Il lago è grande e ventoso, quindi vada con una guida.'], ['Ounasjärvi', 'Persico, coregone e temolo vicino al villaggio di Hetta.'], ['Laghi di Levi', 'Un posto facile per iniziare, vicino agli hotel.']],
      nappi: 'Vedi le uscite di pesca',
    },
  },
  norja: {
    otsikko: 'Granchio reale e pesca in mare in Norvegia',
    rapuOtsikko: 'Granchio reale con la guida',
    rapu: 'I visitatori non possono pescare il granchio reale da soli. Le uscite sono organizzate da aziende con licenza. Da Saariselkä c’è un’uscita per Kirkenes.',
    rapuNappi: 'Vedi l’uscita', veneNappi: 'Uscita in barca in estate',
    turska: { nimi: 'Merluzzo', mitat: [{ cm: 44, missa: 'in mare aperto' }, { cm: 55, missa: 'vicino alla costa' }], teksti: 'Il limite è a quattro miglia nautiche dalla costa.' },
    pallas: { nimi: 'Halibut', mitat: [{ cm: 84, missa: 'ovunque' }], teksti: 'Gli halibut oltre i 2 metri vanno rilasciati.' },
    koti: { otsikko: 'Portare a casa il pesce', luku: '10 kg', selite: 'due volte all’anno', johdanto: 'Può portare a casa il pesce se', ehdot: ['ha pescato con un’azienda registrata', 'ha il documento dell’azienda per la dogana', 'ha almeno 12 anni'] },
    meri: 'In mare può pescare gratis con canna e lenza a mano. Resti a più di 100 metri dagli allevamenti di pesce e indossi il giubbotto di salvataggio.',
  },
  matka: {
    otsikko: 'Auto e attrezzatura',
    auto: [['RVN', 'Rovaniemi', 'Tornio e Simojoki'], ['KTT', 'Kittilä', 'Muonionjoki e Ounasjoki'], ['IVL', 'Ivalo', 'Inari, Teno e Kirkenes']],
    autoNappi: 'Noleggia un’auto', autoVinkki: 'I fiumi sono lontani dagli aeroporti. Se va in Norvegia, avvisi prima l’autonoleggio.',
    kesa: 'Per l’estate', kesaLista: ['Waders', 'Repellente per zanzare', 'Canna ed esche', 'Metro a nastro'],
    talvi: 'Per l’inverno', talviLista: ['Trivella e sedile', 'Canna corta ed esca', 'Abiti caldi', 'Thermos'],
  },
  lisaa: { otsikko: 'Leggi di più', retket: 'Tutte le uscite di pesca', vedet: 'Fiumi e laghi della Lapponia', norja: 'Norvegia settentrionale' },
  lahteet: {
    otsikko: 'Fonti', tarkistettu: 'Controllato il 1º gennaio 2027. Le regole possono cambiare durante l’anno. Legga le condizioni del Suo permesso prima di pescare.',
    lista: ['Tassa di pesca, Eräluvat', 'Permessi di pesca, Eräluvat', 'Misure minime e periodi di divieto, Eräluvat', 'Decreto sulla pesca, Finlex', 'Misure minime per fiume, federazione finlandese della pesca ricreativa', 'Regole del Tornio 2026, governo finlandese', 'Area di permesso del Tornio, Eräluvat', 'Decisione sul Teno 2026, governo finlandese', 'Regolamento di pesca del Teno, regione di pesca del Teno', 'Area di permesso dell’Ivalojoki, Eräluvat', 'Area di permesso del lago Inari, Eräluvat', 'Permessi dell’Ounasjoki, regione di pesca dell’Ounasjoki', 'Regole del Simojoki, Simojoki', 'Segnalazione delle catture, governo finlandese', 'Salmone rosa, Vieraslajit', 'Pesca in mare, Direzione norvegese della pesca', 'Esportazione di pesce, Direzione norvegese della pesca', 'Granchio reale, Direzione norvegese della pesca', 'Misure dei pesci di mare, norme norvegesi', 'Esportazione di pesce, dogana norvegese'],
  },
  mainoslinkki: 'Link pubblicitario',
  kuvat: { pilkki: 'Un pescatore tiene una canna corta sul ghiaccio', jarvi: 'Barca da pesca a un pontile del lago Inari in autunno', rapu: 'Granchio reale su un tavolo in Norvegia', tornio: 'Pescatore alle rapide di Kukkolankoski sul Tornio', teno: 'Il fiume Teno e i fjäll a Utsjoki', piirros: 'Disegno' },
};

export default uusi;
