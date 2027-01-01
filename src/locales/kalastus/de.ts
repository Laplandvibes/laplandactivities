import type { KalastusTekstit } from '../../components/kalastus/tekstit';

const uusi: KalastusTekstit = {
  heratys: {
    otsikko: 'Erst Abgabe und Genehmigung, dann angeln',
    maksu: {
      nimi: 'Fischereiabgabe',
      kenelle: 'Diese brauchen Sie, wenn Sie mit Kunstköder angeln, mindestens 18 Jahre alt sind und 1959 oder später geboren wurden.',
      hinnat: [['6 €', 'pro Tag'], ['16 €', 'pro Woche'], ['47 €', 'pro Jahr']],
      nappi: 'Abgabe zahlen', hinta: 'ab 6 €',
    },
    lupa: {
      nimi: 'Angelgenehmigung',
      kenelle: 'Diese brauchen Sie zusätzlich für Stromschnellen, Lachsflüsse und mehrere Ruten.',
      hinnat: [['15 €', 'Inarisee'], ['20 €', 'Tornio'], ['25 €', 'Ivalojoki']],
      nappi: 'Genehmigung kaufen', hinta: 'Preis je nach Gewässer',
    },
    vapaaOtsikko: 'Wer keine Abgabe zahlt',
    vapaa: ['Wer mit einer Rute stippt oder eisangelt', 'Alle unter 18 Jahren', 'Alle, die 1958 oder früher geboren sind'],
  },
  mitat: {
    otsikko: 'Mindestmaße der Fische in Lappland',
    johdanto: 'In Lappland misst man von der Kieferspitze bis zum Ende der Schwanzflosse. Ist der Fisch zu kurz, setzen Sie ihn zurück. Die Grenze zwischen Nord und Süd ist der 67. Breitengrad.',
    raja: [['Im Norden', 'Inari, Utsjoki, Sodankylä, Kittilä und Kolari'], ['Im Süden', 'Rovaniemi, Kemijärvi, Pello, Tornio und Ranua']],
    eiMittaa: 'Kein Mindestmaß', rauhoitettu: 'Geschützt', eiRauhoitusta: 'Ganzjährig erlaubt',
    lajit: {
      lohi: { nimi: 'Lachs', mitat: [{ cm: 50, missa: 'Tornio und Simojoki' }, { cm: 60, missa: 'allgemein' }], rauhoitus: 'in Flüssen 1.9.–30.11.', lisa: 'Am Teno war das Lachsangeln im Sommer 2026 verboten.' },
      taimen: { nimi: 'Forelle', mitat: [{ cm: 50, missa: 'im Norden' }, { cm: 60, missa: 'im Süden' }], rauhoitus: 'in Flüssen 1.9.–30.11.', lisa: 'Ist die Fettflosse abgeschnitten, genügen 50 cm. Am Tornio wird jede Forelle zurückgesetzt.' },
      harjus: { nimi: 'Äsche', mitat: [{ cm: 30, missa: 'im Norden' }, { cm: 35, missa: 'im Süden' }], rauhoitus: 'im Süden 1.4.–31.5.', lisa: 'Am ganzen Tornio gelten 35 cm und dieselbe Schonzeit.' },
      nieria: { nimi: 'Seesaibling', mitat: [{ cm: 45, missa: 'im Inarisee' }], rauhoitus: '', lisa: 'Im übrigen Lappland gibt es kein allgemeines Mindestmaß.' },
      kuha: { nimi: 'Zander', mitat: [{ cm: 42, missa: 'in ganz Finnland' }], rauhoitus: '', lisa: 'Das Maß gilt in Seen und im Meer.' },
      siika: { nimi: 'Felchen', mitat: [], rauhoitus: 'in Flüssen zum Meer 1.9.–30.11.', lisa: 'Gemeint sind Flüsse, die ins Meer münden, zum Beispiel der Tornio.' },
      hauki: { nimi: 'Hecht', mitat: [], rauhoitus: '', lisa: 'Prüfen Sie trotzdem die Grenze an Ihrem Gewässer.' },
      ahven: { nimi: 'Barsch', mitat: [], rauhoitus: '', lisa: 'Beliebt beim Eisangeln auf dem Inarisee.' },
    },
    muistaOtsikko: 'Drei Dinge, bevor Sie losfahren',
    muista: [
      { otsikko: 'Vor Ort kann eine strengere Grenze gelten', teksti: 'Sehen Sie auf der Karte nach, was an Ihrem Gewässer erlaubt ist.', linkki: 'Karte öffnen' },
      { otsikko: 'Lachs und Forelle melden', teksti: 'Melden Sie den Fang innerhalb von 14 Tagen, auch zurückgesetzte Fische.', linkki: 'Omakala öffnen' },
      { otsikko: 'Buckellachs nicht zurücksetzen', teksti: 'Die gebietsfremde Art steigt in ungeraden Jahren in den Teno auf, also auch 2027.', linkki: 'Buckellachs erkennen' },
    ],
  },
  joet: {
    otsikko: 'Lachs- und Äschenflüsse',
    johdanto: 'Die Sommerregeln für Tornio und Teno werden jedes Frühjahr festgelegt. An den anderen Flüssen bleiben die Regeln meist gleich.',
    tornio: {
      nimi: 'Tornio', merkki: 'Regeln für Sommer 2027 kommen im Frühjahr',
      teksti: 'Im Sommer 2026 durfte man vom 8. Juni bis 25. August auf Lachs angeln. Der Verkauf der Genehmigungen für 2027 beginnt voraussichtlich im April.',
      luvut: [['1', 'Lachs pro Tag'], ['2', 'Lachse im ganzen Sommer'], ['50 cm', 'Mindestmaß Lachs'], ['20 €', 'Genehmigung pro Tag']],
      saannot: [
        ['Wöchentliche Sperre', 'Kein Lachs von Sonntag 19 Uhr bis Montag 19 Uhr.'],
        ['16.–25.8.', 'Nur Fliege oder Kunstköder und Haken ohne Widerhaken. Lachse über 65 cm werden zurückgesetzt.'],
        ['Forelle', 'Jede Forelle wird zurückgesetzt.'],
        ['Äsche', 'Mindestens 35 cm. Geschützt 1.4.–31.5.'],
      ],
      lupa: 'Genehmigungen und Regeln',
    },
    teno: {
      nimi: 'Teno', merkki: 'Regeln für Sommer 2027 noch offen',
      teksti: 'Der Lachs im Teno ging so stark zurück, dass Finnland und Norwegen das Lachsangeln 2021 verboten. Das Verbot galt auch im Sommer 2026, und neue Regeln werden jedes Frühjahr vereinbart.',
      luvut: [['2021', 'Beginn des Lachsverbots'], ['20 €', 'Tagesgenehmigung 2026'], ['10 €', 'unter 18 Jahren 2026']],
      kohdat: [
        ['Sommer 2026', 'Äsche, Felchen und Forelle durfte man vom Ufer mit der Fliege angeln, vom 10. Juni bis 10. August und an Teilen des Flusses bis 20. August.'],
        ['Genehmigungen 2027', 'Noch nicht im Verkauf. Finnische Genehmigungen gibt es nur bei tenonkalaluvat.fi.'],
      ],
      saannot: 'Regeln für den Teno', kauppa: 'Genehmigungen für den Teno',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: 'Äsche und Forelle', teksti: 'Der Fluss fließt 300 Kilometer von Enontekiö nach Rovaniemi. Die Genehmigung kostet 10 € pro Tag.', nappi: 'Genehmigungen ansehen' },
      ivalojoki: { nimi: 'Ivalojoki', kalat: 'Äsche und Forelle', teksti: 'Am Oberlauf darf man vom 17. Juni bis 31. August angeln, aber nicht montags. Die Genehmigung kostet 25 € pro Tag.', nappi: 'Genehmigung kaufen' },
      simojoki: { nimi: 'Simojoki', kalat: 'Lachs und Forelle', teksti: 'Sie dürfen einen Lachs pro Tag behalten. Im Sommer ist der Fluss von Montag 19 Uhr bis Dienstag 19 Uhr gesperrt.', nappi: 'Genehmigung kaufen' },
      eramaa: { nimi: 'Flüsse in der Wildnis', kalat: 'Äsche und Forelle', teksti: 'Lutto und Suomujoki liegen im Nationalpark. Man geht zu Fuß hin, und erlaubt ist nur Fliegenfischen.', nappi: 'Genehmigung kaufen' },
    },
    majoitus: 'Unterkünfte, {paikka}',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: 'Eisangeln ohne Genehmigung',
      teksti: 'Sie brauchen nur einen Eisbohrer, eine kurze Rute und etwas zum Sitzen. In Stromschnellen und gesperrten Gebieten ist Eisangeln verboten.',
      luvut: [['0 €', 'für alle'], ['1 Rute', 'ist frei'], ['4 Monate', 'beste Zeit']],
      jaaOtsikko: 'Trägt das Eis?',
      jaa: 'Messen Sie die Dicke selbst. Meiden Sie Flussmündungen, Stromschnellen und Stauseen, und gehen Sie nicht allein aufs Eis.',
      nappi: 'Geführte Eisangeltour buchen',
    },
    jarvet: {
      otsikko: 'Seen',
      teksti: 'Mit einer Rute und Kunstköder genügt die Fischereiabgabe. Stippangeln ist kostenlos.',
      paikat: [['Inarisee', 'Äsche, Barsch, Felchen und Seesaibling. Der See ist groß und windig, gehen Sie also mit einem Guide.'], ['Ounasjärvi', 'Barsch, Felchen und Äsche am Ufer des Dorfes Hetta.'], ['Seen in Levi', 'Ein leichter Einstieg nahe den Hotels.']],
      nappi: 'Angeltouren ansehen',
    },
  },
  norja: {
    otsikko: 'Königskrabbe und Meeresangeln in Norwegen',
    rapuOtsikko: 'Königskrabben mit Guide',
    rapu: 'Reisende dürfen Königskrabben nicht selbst fangen. Touren bieten Firmen mit Lizenz an. Ab Saariselkä gibt es eine Tour nach Kirkenes.',
    rapuNappi: 'Königskrabbentour ansehen', veneNappi: 'Bootstour im Sommer',
    turska: { nimi: 'Dorsch', mitat: [{ cm: 44, missa: 'auf offener See' }, { cm: 55, missa: 'an der Küste' }], teksti: 'Die Grenze verläuft vier Seemeilen vor der Küste.' },
    pallas: { nimi: 'Heilbutt', mitat: [{ cm: 84, missa: 'überall' }], teksti: 'Heilbutt über 2 Meter wird zurückgesetzt.' },
    koti: { otsikko: 'Fisch mitnehmen', luku: '10 kg', selite: 'zweimal im Jahr', johdanto: 'Sie dürfen Fisch mitnehmen, wenn Sie', ehdot: ['mit einer registrierten Firma geangelt haben', 'deren Bescheinigung für den Zoll haben', 'mindestens 12 Jahre alt sind'] },
    meri: 'Auf dem Meer dürfen Sie mit Rute und Handleine kostenlos angeln. Halten Sie mehr als 100 Meter Abstand zu Fischfarmen und tragen Sie eine Schwimmweste.',
  },
  matka: {
    otsikko: 'Auto und Ausrüstung',
    auto: [['RVN', 'Rovaniemi', 'Tornio und Simojoki'], ['KTT', 'Kittilä', 'Muonionjoki und Ounasjoki'], ['IVL', 'Ivalo', 'Inari, Teno und Kirkenes']],
    autoNappi: 'Auto mieten', autoVinkki: 'Die Flüsse liegen weit von den Flughäfen entfernt. Wenn Sie nach Norwegen fahren, sagen Sie es der Autovermietung vorher.',
    kesa: 'Für den Sommer', kesaLista: ['Wathose', 'Mückenschutz', 'Rute und Köder', 'Maßband'],
    talvi: 'Für den Winter', talviLista: ['Eisbohrer und Sitz', 'Kurze Rute mit Köder', 'Warme Kleidung', 'Thermosflasche'],
  },
  lisaa: { otsikko: 'Mehr lesen', retket: 'Alle Angeltouren', vedet: 'Flüsse und Seen in Lappland', norja: 'Nordnorwegen' },
  lahteet: {
    otsikko: 'Quellen', tarkistettu: 'Geprüft am 1. Januar 2027. Die Regeln können sich im Lauf des Jahres ändern. Lesen Sie vor dem Angeln die Bedingungen Ihrer Genehmigung.',
    lista: ['Fischereiabgabe, Eräluvat', 'Angelgenehmigungen, Eräluvat', 'Mindestmaße und Schonzeiten, Eräluvat', 'Verordnung über die Fischerei, Finlex', 'Mindestmaße nach Fluss, finnischer Freizeitfischerverband', 'Regeln für den Tornio 2026, finnische Regierung', 'Genehmigungsgebiet Tornio, Eräluvat', 'Beschluss zum Teno 2026, finnische Regierung', 'Fischereiregeln für den Teno, Fischereigebiet Teno', 'Genehmigungsgebiet Ivalojoki, Eräluvat', 'Genehmigungsgebiet Inarisee, Eräluvat', 'Genehmigungen Ounasjoki, Fischereigebiet Ounasjoki', 'Regeln für den Simojoki, Simojoki', 'Fangmeldung, finnische Regierung', 'Buckellachs, Vieraslajit', 'Meeresangeln, norwegische Fischereidirektion', 'Ausfuhr von Fisch, norwegische Fischereidirektion', 'Königskrabbe, norwegische Fischereidirektion', 'Mindestmaße im Meer, norwegische Vorschriften', 'Ausfuhr von Fisch, norwegischer Zoll'],
  },
  mainoslinkki: 'Werbelink',
  kuvat: { pilkki: 'Eisangler mit kurzer Rute auf dem Eis', jarvi: 'Fischerboot am Steg auf dem Inarisee im Herbst', rapu: 'Königskrabbe auf einem Tisch in Norwegen', tornio: 'Angler an der Stromschnelle Kukkolankoski am Tornio', teno: 'Fluss Teno und Fjälls in Utsjoki', piirros: 'Zeichnung' },
};

export default uusi;
