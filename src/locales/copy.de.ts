import type { SectionCopy } from './types'
import uusi from './kalastus/de'

const de: SectionCopy = {
  fishing: {
    uusi,
    chooser: { kicker: 'Wählen Sie Ihre Angelart', ice: 'Eisangeln', iceSub: 'Es kostet nichts, und Sie brauchen keine Genehmigung. Nehmen Sie einen Eisbohrer und eine kurze Rute mit.', rivers: 'Lachs- und Äschenflüsse', riversSub: 'Sie brauchen eine Genehmigung. Im Sommer 2026 durfte man am Tornio auf Lachs angeln, am Teno nicht.', norway: 'Meer und Königskrabbe', norwaySub: 'Auf dem Meer dürfen Sie auf eigene Faust angeln. Königskrabben fängt man nur mit Guide.' },
    metaTitle: 'Angeln in Lappland & im Nordmeer',
    metaDescription: 'Eisangeln ist kostenlos, Lachsflüsse wie der Tornio brauchen eine Genehmigung, Königskrabben fängt man in Norwegen mit Guide. Regeln, Gebühren und Links.',
    verifyBanner: 'Die Regeln ändern sich jedes Jahr. Prüfen Sie vor dem Angeln die Bedingungen Ihrer eigenen Genehmigung. Die Quellen stehen neben den Texten.',
    readMore: "Weiterlesen",
    hero: {
      eyebrow: 'Finnisch-Lappland, Arktisches Norwegen',
      title: 'Angeln in Lappland & im Nordmeer',
      sub: 'Eisangeln ist kostenlos und ohne Genehmigung erlaubt. Für Lachsflüsse brauchen Sie eine Genehmigung. Königskrabben fängt man in Norwegen mit Guide. Hier sehen Sie Flüsse, Gebühren und Regeln.',
      ctaBook: 'Geführte Eisangeltour buchen',
      ctaRules: 'Genehmigungen & Regeln →',
      trustLine: 'Die Angaben stammen von eräluvat.fi und fiskeridir.no sowie vom finnischen Ministerium für Land- und Forstwirtschaft. Prüfen Sie die Regeln für Ihren Angelplatz, bevor Sie losfahren.',
    },
    eyebrows: {
      eco: 'Fischbestände',
      freshwater: 'Flüsse und Seen',
      legal: 'Genehmigungen',
      liability: "Regeln 2026",
      explore: 'Weiterlesen',
    },
    imageAlts: {
      river: 'Ein breiter Lachsfluss in Lappland in der Mitternachtssonne',
      ice: 'Eisangelloch und Eisbohrer auf einem zugefrorenen See in Lappland',
      kingCrab: 'Krabbenreusen auf einem Holzsteg an einem verschneiten Fjord in Norwegen',
    },
    eco: {
      title: 'Die Fische zuerst',
      lead: 'In einigen Flüssen gibt es zu wenig Lachs. Deshalb ist das Angeln dort verboten oder streng begrenzt.',
      stories: [
        {
          title: 'Im Teno gibt es zu wenig Lachs',
          body: 'Der Teno war früher einer der größten Lachsflüsse der Welt. Der Lachs ging so stark zurück, dass Finnland und Norwegen das Lachsangeln 2021 verboten. Das Verbot galt auch im Sommer 2026. Die Regeln für den Sommer 2027 stehen noch nicht fest. Auf Äsche und Felchen durfte man im Sommer 2026 mit Genehmigung angeln.',
        },
        {
          title: 'Der Buckellachs gehört nicht hierher',
          body: 'Der Buckellachs ist ein Fisch aus dem Pazifik. Er wurde in den 1950er-Jahren nach Russland gebracht. Heute steigt er in ungeraden Jahren in den Teno und den Näätämö auf. In Finnland ist er eine gebietsfremde Art. Wenn Sie einen Buckellachs fangen, setzen Sie ihn nicht zurück. Melden Sie den Fang.',
        },
        {
          title: 'Die Königskrabbe kam bis nach Norwegen',
          body: 'Die Königskrabbe wurde aus dem Pazifik in die Barentssee gebracht und breitete sich an der Küste Norwegens aus. Im Osten begrenzt eine Quote den Fang. Im Westen darf man sie frei fangen, damit sie sich nicht weiter ausbreitet.',
        },
        {
          title: 'Im Tornio gibt es wieder Lachs',
          body: 'Der Tornio fließt frei und ohne Dämme. Deshalb hat sich der Lachsbestand erholt. Im Sommer 2026 durfte jeder Angler in der ganzen Saison höchstens zwei Lachse behalten.',
        },
      ],
    },
    firstThings: {
      title: 'Zwei Dinge, die zuerst zu klären sind',
      body1: 'Wenn Sie mit Kunstköder angeln, mindestens 18 Jahre alt sind und 1959 oder später geboren wurden, zahlen Sie die staatliche Fischereiabgabe. In den Jahren 2026 und 2027 kostet sie 47 € im Jahr, 16 € pro Woche oder 6 € pro Tag. Andere zahlen sie nicht. Mit der Abgabe dürfen Sie mit einer Rute und Kunstköder angeln. Für Stromschnellen, Spezialgewässer und mehrere Ruten brauchen Sie zusätzlich eine Genehmigung.',
      body2: 'Stippangeln und Eisangeln sind ohne Abgabe und ohne Genehmigung erlaubt. Das gilt nicht für Stromschnellen in Lachsflüssen und nicht für gesperrte Stellen. Im Süden und im Norden Lapplands gelten unterschiedliche Mindestmaße. Prüfen Sie Ihren Angelplatz auf der Karte.',
      feeLink: 'Fischereiabgabe zahlen, eräluvat.fi',
      mapLink: 'Beschränkungen auf der Karte ansehen, kalastusrajoitus.fi',
    },
    rivers: {
      title: 'Die Flüsse',
      lead: 'Hier finden Sie sechs Orte. Die Angaben stammen aus dem Sommer 2026 und werden jedes Jahr neu festgelegt. Prüfen Sie sie vor dem Angeln über den Link beim jeweiligen Ort.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Regeln für 2027 folgen',
          body: 'Im Sommer 2026 durfte man hier auf Lachs angeln, während der Teno für Lachs gesperrt war. Der Fluss liegt an der Grenze zwischen Finnland und Schweden. Gute Stellen gibt es in Pello, Kolari, Muonio und Enontekiö. Im Sommer 2026 durfte man vom 8. Juni bis 25. August auf Lachs angeln, ab dem 16. August nach strengeren Regeln.',
          crNote: 'Setzen Sie jede Forelle zurück. Wenn Sie zwei Lachse gefangen haben, beenden Sie das Lachsangeln.',
          officialLabel: 'Genehmigung kaufen, eräluvat.fi Gebiet 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Regeln für 2027 folgen',
          body: 'Die Regeln für den Sommer 2027 stehen noch nicht fest. Im Sommer 2026 war das Lachsangeln verboten, mit der Fliege durfte man aber auf Äsche, Felchen und Forelle fischen. Die Genehmigung kostete 20 € pro Tag. Kaufen Sie sie nur auf tenonkalaluvat.fi.',
          crNote: 'Lachs und Seesaibling dürfen Sie nicht behalten. Wenn Sie versehentlich einen Lachs fangen, setzen Sie ihn sofort zurück.',
          officialLabel: 'Genehmigung kaufen, tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Äsche & Forelle',
          body: 'Der Fluss fließt rund 300 km von Enontekiö nach Rovaniemi. Hier fangen Sie Äschen und Forellen, aber keinen Lachs. In den Stromschnellen dürfen Sie ohne Genehmigung weder angeln noch eisangeln. Sie müssen die staatliche Fischereiabgabe zahlen und brauchen eine Genehmigung von Metsähallitus.',
          crNote: 'Die Forelle ist vom 1. September bis 30. November geschützt. Die Äsche ist im südlichen Teil des Flusses, südlich des 67. Breitengrads, vom 1. April bis 31. Mai geschützt.',
          officialLabel: 'Genehmigung kaufen, eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Äsche & Forelle, montags gesperrt',
          body: 'Der Fluss mündet in den Inarisee, und hier wird auch Gold gewaschen. Im Sommer 2026 durfte man zwischen Toloskoski und Appisjokisuu vom 17. Juni bis 31. August angeln. Montags war das Angeln verboten.',
          crNote: 'Hat eine Forelle eine Fettflosse und ist sie kürzer als 50 cm, setzen Sie sie zurück. Die Forelle ist vom 1. September bis 30. November geschützt.',
          officialLabel: 'Genehmigung kaufen, eräluvat.fi Gebiet 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Lachs & Forelle',
          body: 'Ein Lachsfluss im Süden Lapplands. Pro Tag dürfen Sie einen Lachs und insgesamt höchstens drei Lachsfische behalten. Im Sommer ist das Angeln von Montag 19 Uhr bis Dienstag 19 Uhr verboten. Im Herbst ist der Fluss vom 1. September bis 30. November gesperrt.',
          crNote: 'Behalten Sie nur, was Sie essen. Setzen Sie die übrigen Fische zurück.',
          officialLabel: 'Regeln lesen, simojoki.com',
        },
        {
          name: 'Flüsse in der Wildnis',
          badge: 'Äsche und Forelle',
          body: 'Lutto und Suomujoki liegen im Gebiet des Urho-Kekkonen-Nationalparks. Käkkälö und Pöyris liegen am Oberlauf des Ounasjoki. Sie müssen zu Fuß hingehen. Erlaubt ist nur Fliegenfischen mit einer Genehmigung von Metsähallitus. Prüfen Sie das Genehmigungsgebiet, bevor Sie aufbrechen.',
          crNote: 'Es gibt nur wenige Fische, und sie wachsen langsam. Setzen Sie die meisten zurück.',
          officialLabel: 'Genehmigung kaufen, eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'Die Seen',
      body: 'Der Inarisee ist der drittgrößte See Finnlands. Dort fangen Sie Äsche, Barsch und Felchen. Ein Seesaibling muss mindestens 45 cm lang sein. Der See ist groß und windig, fahren Sie also mit einem Guide hinaus. Einfacher sind der Ounasjärvi und die Seen in Levi. Auf allen diesen Seen dürfen Sie kostenlos eisangeln.',
    },
    tornioBox: {
      title: 'Tornio-Lachs, vor dem ersten Wurf',
      facts: [
        { value: "8.6.–25.8.", label: "Lachsangeln im Sommer 2026, Beginn 19 Uhr" },
        { value: "1", label: "Lachs pro Tag" },
        { value: "2", label: "Lachse im ganzen Sommer" },
        { value: "50 cm", label: "Mindestmaß Lachs" },
      ],
      items: [
        { label: "Zwei Lachse gefangen", text: "Das Lachsangeln ist für dieses Jahr beendet." },
        { label: "Wöchentliche Sperre", text: "Von Sonntag 19 Uhr bis Montag 19 Uhr." },
        { label: "16.–25.8.", text: "Verwenden Sie nur Fliege oder Kunstköder und einen Haken ohne Widerhaken. Setzen Sie Lachse über 65 cm sofort zurück." },
        { label: "Forelle", text: "Setzen Sie jede Forelle zurück, ob lebend oder tot." },
        { label: "Äsche", text: "Am ganzen Fluss mindestens 35 cm. Geschützt vom 1. April bis 31. Mai." },
        { label: "Vom Boot", text: "Höchstens vier Ruten. Ein Gaff ist verboten." },
        { label: "Fangmeldung", text: "Melden Sie den Fang innerhalb von 14 Tagen. Geben Sie auch die Fische an, die Sie zurückgesetzt haben." },
        { label: "Genehmigungen", text: "Sie brauchen die Genehmigung für Gebiet 2502 und müssen die staatliche Fischereiabgabe zahlen." },
      ],
      verifyLine: 'Diese Regeln wurden für den Sommer 2026 erlassen und gelten bis zum 31. Mai 2027. Die Regeln für den Sommer 2027 werden im Frühjahr festgelegt. Prüfen Sie sie vor der Reise auf eräluvat.fi.',
      ctaStay: 'Unterkünfte in Pello ansehen',
    },
    iceFishing: {
      title: 'Eisangeln, der einfache Einstieg',
      body: 'Eisangeln ist einfach. Sie brauchen eine kurze Rute und zahlen nichts. Es eignet sich für jedes Alter. In Stromschnellen und in Sperrgebieten dürfen Sie nicht eisangeln. Für mehrere Ruten oder ein Netz brauchen Sie eine Genehmigung. Im Inarisee, im Ounasjärvi und in den Seen in Levi fangen Sie Barsch, Felchen und Äsche.',
      safetyTitle: 'Ist das Eis sicher',
      safetyBody: 'An Flussmündungen, in der Nähe von Stromschnellen und auf Stauseen ist das Eis schwach. Messen Sie die Dicke des Eises, bevor Sie es betreten. Auf einen großen See gehen Sie mit einem Guide. Gehen Sie nicht allein aufs Eis.',
      cta: 'Geführte Eisangeltour buchen',
    },
    licenses: {
      title: 'Lizenzen & Genehmigungen',
      fee: 'In den Jahren 2026 und 2027 kostet die staatliche Fischereiabgabe 47 € im Jahr, 16 € pro Woche oder 6 € pro Tag. Alle ab 18 Jahren, die mit Kunstköder angeln, müssen sie zahlen. Wer 1958 oder früher geboren ist, zahlt nicht. Tragen Sie die Quittung bei sich.',
      freeRights: 'Stippangeln, Eisangeln und das Angeln mit dem Heringsvorfach sind für alle kostenlos. In Stromschnellen und an gesperrten Stellen ist das alles ohne Genehmigung verboten.',
      waterPermits: 'Mit der staatlichen Fischereiabgabe dürfen Sie mit einer Rute und Kunstköder angeln. Für Stromschnellen, Spezialgewässer und mehrere Ruten brauchen Sie eine eigene Genehmigung. Genehmigungen für staatliche Gewässer gibt es auf eräluvat.fi. Anderswo verkauft sie die örtliche Fischereigenossenschaft. Für den Teno und den Tornio gibt es jeweils eine eigene Genehmigung.',
      sizesTitle: 'Wie groß der Fisch sein muss',
      sizes: [
        'Lachs 60 cm, im Norden der Bottnischen Bucht 50 cm. In Flüssen vom 1. September bis 30. November geschützt.',
        'Forelle mit Fettflosse 50 cm nördlich des 67. Breitengrads und 60 cm südlich davon. Im Meer vollständig geschützt.',
        'Äsche 30 cm nördlich des 67. Breitengrads und 35 cm südlich davon. Im Süden vom 1. April bis 31. Mai geschützt.',
        'Zander 42 cm. Für Hecht und Barsch gibt es kein Mindestmaß.',
        'Seesaibling 45 cm im Inarisee. Für Felchen gibt es kein Mindestmaß.',
        'Die regionale Behörde (elinvoimakeskus) kann für einen Fluss oder See eine strengere Grenze festlegen. Dann gilt diese Grenze.',
      ],
      alwaysCheck: 'Alle Beschränkungen und die Entscheidungen der regionalen Behörden sehen Sie auf der Karte auf kalastusrajoitus.fi.',
    },
    teno: {
      title: 'Der Teno im Detail',
      body: 'Der Teno ist die Grenze zwischen Finnland und Norwegen. Das Lachsangeln ist seit 2021 verboten, und darüber wird jedes Jahr entschieden. Für den Sommer 2027 gibt es noch keine Entscheidung. Prüfen Sie vor der Reise tenonkalatalousalue.fi.',
      whatYouCan: 'Im Sommer 2026 durfte man vom 10. Juni bis 10. August mit der Fliege auf Äsche, Felchen und Forelle fischen, in gesondert markierten Bereichen bis zum 20. August. Die Genehmigung kostete für Erwachsene 20 € pro Tag und für Personen unter 18 Jahren 10 € pro Tag. Dazu kam die staatliche Fischereiabgabe.',
      warnThirdParty: 'Kaufen Sie die Genehmigung nur auf tenonkalaluvat.fi. Eine Genehmigung von anderswo ist nicht gültig.',
    },
    norway: {
      title: 'Meeresangeln und Königskrabbe in Norwegen',
      seaBody: 'In Norwegen dürfen Sie im Meer kostenlos mit Rute oder Handleine angeln. Netze und Reusen dürfen Sie nicht benutzen. Den Fang dürfen Sie nicht verkaufen. Ein Dorsch muss auf offener See mindestens 44 cm lang sein und in Küstennähe mindestens 55 cm. Ein Heilbutt muss mindestens 84 cm lang sein. Ist er länger als 2 Meter, müssen Sie ihn zurücksetzen. Halten Sie 100 Meter Abstand zu Fischfarmen und tragen Sie eine Rettungsweste.',
      exportTitle: 'Darf der Fisch mit nach Hause',
      exportBody: 'In Norwegen dürfen Sie den Fisch essen. Mit nach Hause nehmen dürfen Sie ihn nur, wenn Sie mit einem registrierten Unternehmen geangelt haben. Erlaubt sind 10 kg, zweimal im Jahr. Ein Trophäenfisch darf nicht zusätzlich mitgenommen werden. Das Unternehmen gibt Ihnen ein Dokument für die Grenze. Wer angelt, muss mindestens 12 Jahre alt sein.',
      crabTitle: 'Königskrabben nur mit Guide',
      crabBody: 'Reisende dürfen Königskrabben nicht selbst fangen. Buchen Sie eine Tour bei einem Unternehmen mit Lizenz. Solche Anbieter gibt es in Kirkenes und Varanger. Der Guide sagt Ihnen, welche Größe die Krabben haben müssen.',
      cta: 'Königskrabbentouren ansehen',
      ribLabel: 'Bootstour im Sommer',
      carNote: 'Wenn Sie mit einem Mietwagen nach Norwegen fahren, holen Sie vorher die Erlaubnis der Autovermietung ein. Das kann etwas kosten.',
    },
    gettingThere: {
      title: 'Anreise & Mietwagen',
      body: 'Sie brauchen ein Auto, denn die Flüsse liegen weit von den Flughäfen entfernt. Fliegen Sie nach Rovaniemi, wenn Sie zum Fluss Tornio möchten. Fliegen Sie nach Kittilä, wenn Sie nach Kolari oder Muonio möchten. Von Ivalo fahren Sie nach Inari, Utsjoki und Kirkenes. Sagen Sie der Autovermietung Bescheid, wenn Sie nach Norwegen fahren.',
      cta: 'Auto in Rovaniemi mieten',
    },
    gear: {
      title: 'Das gehört ins Gepäck',
      body: 'Im Sommer brauchen Sie Mückenschutz und eine Wathose, denn das Wasser ist den ganzen Sommer kalt. Im Winter brauchen Sie warme Kleidung, einen Eisbohrer und etwas zum Sitzen. Zum Eisangeln genügen eine kurze Rute, ein paar Eisangelköder und eine Thermosflasche.',
    },
    season: {
      title: 'Die Saison auf einen Blick',
      rows: [
        { period: 'Jan–Apr', what: 'Die beste Zeit zum Eisangeln.' },
        { period: 'Apr–Mai', what: 'Die Äsche ist im Süden Lapplands vom 1. April bis 31. Mai geschützt.' },
        { period: 'Juni', what: 'Die Flüsse öffnen. 2026 begann das Lachsangeln am Tornio am 8. Juni. Der Teno blieb für Lachs gesperrt.' },
        { period: 'Juli–Mitte Aug.', what: 'Die beste Zeit für Lachs am Tornio und am Simojoki.' },
        { period: '16.–25. Aug.', what: 'Am Tornio nur Fliege oder Kunstköder und ein Haken ohne Widerhaken. Lachse über 65 cm müssen zurückgesetzt werden.' },
        { period: '1. Sept.–30. Nov.', what: 'Forelle und Lachs sind in Flüssen geschützt.' },
        { period: 'Quellen', what: 'Die Termine gelten für den Sommer 2026 und stammen von eräluvat.fi, valtioneuvosto.fi und simojoki.com.' },
      ],
    },
    faq: {
      title: 'Häufige Fragen zum Angeln in Lappland',
      items: [
        {
          q: 'Brauche ich eine Genehmigung zum Eisangeln?',
          a: 'Nein, wenn Sie mit einer Rute auf einem gewöhnlichen See eisangeln. In Stromschnellen und in Sperrgebieten dürfen Sie nicht eisangeln. Für Netze und mehrere Ruten brauchen Sie eine Genehmigung.',
        },
        {
          q: 'Darf ich 2027 im Teno auf Lachs angeln?',
          a: 'Das ist noch nicht entschieden. Im Sommer 2026 war das Lachsangeln verboten, und Finnland und Norwegen hatten das im Frühjahr entschieden. Prüfen Sie die Regeln für 2027 vor der Reise auf tenonkalatalousalue.fi.',
        },
        {
          q: 'Wie viele Lachse darf ich am Tornio behalten?',
          a: 'Im Sommer 2026 durften Sie einen Lachs pro Tag und zwei im ganzen Sommer behalten. Der Lachs musste mindestens 50 cm lang sein. Prüfen Sie die Regeln für 2027 auf eräluvat.fi.',
        },
        {
          q: 'Darf ich meinen Fang aus Norwegen mit nach Hause nehmen?',
          a: 'Ja, wenn Sie mit einem registrierten Unternehmen geangelt haben. Erlaubt sind 10 kg, zweimal im Jahr. Meeresfisch, den Sie auf eigene Faust gefangen haben, dürfen Sie nicht über die Grenze mitnehmen.',
        },
        {
          q: 'Darf ich Königskrabben selbst fangen?',
          a: 'Nein. Buchen Sie eine Tour bei einem Unternehmen mit Lizenz. Solche Anbieter gibt es in Kirkenes und Varanger.',
        },
        {
          q: 'Wer zahlt die Fischereiabgabe?',
          a: 'Alle ab 18 Jahren, die mit Kunstköder angeln. In den Jahren 2026 und 2027 kostet die Abgabe 47 € im Jahr, 16 € pro Woche oder 6 € pro Tag. Wer 1958 oder früher geboren ist, zahlt nicht.',
        },
        {
          q: 'Wo kann ich in Lappland auf Lachs angeln?',
          a: 'Am Tornio und am Simojoki. Im Sommer 2026 durfte man am Tornio vom 8. Juni bis 25. August auf Lachs angeln, ab dem 16. August nach strengeren Regeln. Der Teno war damals für Lachs gesperrt. Prüfen Sie die neuen Regeln vor der Reise.',
        },
        {
          q: 'Warum ist das Mindestmaß nicht überall gleich?',
          a: 'Im Norden wachsen die Fische langsamer. Eine Äsche muss nördlich des 67. Breitengrads mindestens 30 cm lang sein, südlich davon mindestens 35 cm. Eine Forelle mit Fettflosse muss im Norden mindestens 50 cm lang sein.',
        },
      ],
    },
    crossLinks: [
      {
        title: 'Alle Angeltouren',
        blurb: 'Touren für Eisangeln, Lachs und Königskrabben.',
      },
      {
        title: 'Flüsse und Seen in Lappland',
        blurb: 'Lesen Sie auf LaplandNature über die Natur.',
      },
      {
        title: 'Nordnorwegen',
        blurb: 'So kommen Sie nach Kirkenes.',
      },
    ],
  },
  nav: {
    home: 'Startseite',
    destinations: 'Reiseziele',
    categories: 'Kategorien',
    about: 'Über uns', fishing: 'Angeln',
    bookCta: 'Touren ansehen',
    bookCtaShort: 'Touren ansehen',
    allDestinations: 'Alle Reiseziele →',
    allCategories: 'Alle Kategorien →',
  },
  hero: {
    h1: "Lappland-Aktivitäten und Safaris buchen.",
    sledLine: "Lenken Sie den Schlitten selbst.",
    eyebrowWinter: "Winter in Finnisch-Lappland",
    leadWinter: "Huskys, Schneemobile, Polarlichter und Saunen. Ein lokales Unternehmen veranstaltet die Tour.",
    eyebrow: 'Sommer in Finnisch-Lappland',
    lead: "Wandern, paddeln und in die Rauchsauna gehen, wenn die Sonne nicht untergeht. Ein lokales Unternehmen veranstaltet die Tour.",
    primaryCta: 'Touren ansehen',
    secondaryCta: 'Ort auswählen',
    stayNearby: 'Übernachten in der Nähe',
    stayNearbyDesc: 'Hotels und Hütten',
    rentCar: 'Mietwagen',
    rentCarDesc: 'Ab Flughafen Rovaniemi',
    auroraTours: 'Nordlicht-Touren',
    auroraToursDesc: 'Mit Bus, Schneemobil oder zu Fuß',
    allCategories: 'Alle Kategorien',
    allCategoriesDesc: 'Neun Themen',
    huskyReindeer: "Husky und Rentier",
    huskyReindeerDesc: "Schlitten fahren oder Farm besuchen",
    snowmobileTours: "Schneemobil-Safaris",
    snowmobileToursDesc: "Der Guide fährt voraus",
    summerAdventures: "Sommerabenteuer",
    summerAdventuresDesc: "Wandern, Paddeln und Angeln",
    scrollAria: 'Zu Kategorien scrollen',


  },
  summerBand: {
    eyebrow: "Sommertouren",
    h2: 'Was man im Sommer in Lappland machen kann',
    lead: 'Im Juni und Juli ist es die ganze Nacht hell. Sie können wandern, paddeln und angeln. Im September färbt sich das Laub. Buchen Sie die Touren für Juli rechtzeitig.',
    bookCta: 'Touren ansehen',
    browseCta: 'Sommerguide lesen',
    imageKicker: 'Sommer',
    imageH3: 'Sommertouren ansehen',
    highlights: [
      { title: 'Fjäll-Wanderung', body: 'Pallas-Yllästunturi, Karhunkierros und der Weg zwischen Hetta und Pallas.' },
      { title: 'Paddeln', body: 'Auf dem Inarisee können Sie auch nachts paddeln.' },
      { title: 'Lachsangeln', body: 'Am Tornio im Juni und Juli. Sie brauchen eine Genehmigung.' },
      { title: 'Touren in der Nacht', body: 'Fotografieren, spazieren gehen oder Rad fahren, wenn die Sonne nicht untergeht.' },
    ],
    gygTitle: 'Derzeit beliebte Touren',
    gygEyebrow: 'Sofort buchbar',
  },
  destPicks: {
    kicker: "Unsere Auswahl",
    h2: (n, place) => `${['', '', '', 'Drei', 'Vier', 'Fünf', 'Sechs'][n] || n} geprüfte Touren in ${place}`,
    lede: (date) => `Am ${date} haben wir die Seite jeder Tour geöffnet und geprüft, ob sie noch angeboten wird. Preis und freie Termine stehen auf der Partnerseite, deshalb nennen wir sie hier nicht.`,
    cta: "Verfügbarkeit prüfen",
    disclosure: "Wir erhalten eine Provision, wenn Sie über den Link buchen. Der Preis ist für Sie derselbe.",
  },
  hotelsStrip: {
    kicker: 'Wo Sie übernachten',
    h2: "Unterkünfte in Lappland",
    lead: "Sehen Sie sich Glas-Iglus, Hütten und Hotels an. Vergleichen Sie die Preise für Ihre Reisedaten.",
    compareCta: 'Lappland-Hotels vergleichen',
    lodging: [
      { name: 'Glas-Iglus', blurb: 'Sie sehen den Himmel vom Bett aus.' },
      { name: 'Hütten am See', blurb: 'Viele haben eine eigene Sauna und einen Steg.' },
      { name: 'Direkt an den Pisten', blurb: 'Levi, Ylläs, Saariselkä, Pyhä und Ruka.' },
      { name: 'Hotels in der Stadt', blurb: 'In Rovaniemi, Kemi und Ivalo.' },
      { name: 'Hütten mit Rauchsauna', blurb: 'Die Sauna ist dunkel und heiß, und der Dampf ist weich.' },
    ],
    comparePrices: 'Preise vergleichen',
  },
  bookingCta: {
    eyebrow: "Angebote eigenständiger Unternehmen",
    heading: "Unterkunft und Mietwagen in Lappland",
    blurb: "Die Hütte buchen Sie bei Lomarengas, das Auto bei DiscoverCars. LaplandVibes veranstaltet keine Reisen. Den Vertrag schließen Sie direkt mit dem Unternehmen.",
    activities: 'Aktivitäten',
    activitiesDesc: 'Huskys, Schneemobile, Polarlichter und Eisangeln. Die Bestätigung erhalten Sie sofort von GetYourGuide.',
    browseTours: 'Touren ansehen',
    stayNearby: 'Übernachten in der Nähe',
    stayNearbyDesc: "Glas-Iglus, Hütten und Hotels.",
    compareHotels: "Unterkünfte vergleichen",
    rentCar: 'Mietwagen',
    rentCarDesc: 'Ab den Flughäfen Rovaniemi, Kittilä, Ivalo und Kemi. Winterreifen sind im Preis enthalten.',
    findBestPrice: 'Preise vergleichen',
    disclaimer: 'Auf dieser Seite gibt es Partnerlinks. Wir erhalten eine Provision, wenn Sie darüber buchen. Der Preis ist für Sie derselbe.',
  },
  newsletter: {
    eyebrow: 'Der #LaplandVibes-Newsletter',
    h2: 'Erfahren Sie, wann Sie Touren am besten buchen',
    lead: 'Wir sagen Ihnen, wann man Polarlichter sehen kann und welche Touren zuerst ausgebucht sind. Den Newsletter schicken wir, wenn es etwas zu berichten gibt.',
    benefits: [
      { title: 'Polarlichter', body: 'Welche Monate gut sind und wie man die Vorhersage liest.' },
      { title: 'Was gerade geöffnet ist', body: 'Wann Huskys, Schneemobile und Saunen Saison haben.' },
      { title: 'Neue Touren', body: 'Was neu ist und wann man es buchen kann.' },
    ],
    emailPlaceholder: 'Ihre E-Mail-Adresse',
    subscribeBtn: 'Abonnieren',
    subscribingBtn: 'Wird abonniert…',
    successTitle: 'Bestätigen Sie jetzt noch Ihr Abo.',
    successBody: 'Wir haben Ihnen eine E-Mail geschickt. Öffnen Sie sie und klicken Sie auf den Link.',
    alreadyTitle: 'Sie sind schon angemeldet',
    alreadyBody: 'Sie erhalten den Newsletter, wenn es etwas zu berichten gibt.',
    footnote: 'Sie können das Abo jederzeit kündigen.',
    errorFallback: 'Die Anmeldung hat nicht geklappt. Versuchen Sie es noch einmal.',
  },
  activityCard: {
    findBook: 'Ansehen und buchen',
    browseTours: 'Touren ansehen',
    planVisit: 'Weiterlesen',
  },
  home: {
    metaTitle: "Lappland-Aktivitäten und Safaris",
    metaDescription: "Schneemobil-Safaris, Husky-Schlittenfahrten, Nordlicht-Touren und Rauchsaunen in Rovaniemi, Levi, Ylläs, Saariselkä und sechs weiteren Orten.",
    ogTitle: 'LaplandActivities · Handverlesene arktische Erlebnisse',
    categoriesKicker: 'Was Sie erleben können',
    categoriesH2: 'Wählen Sie Ihr Abenteuer',
    categoriesLead: "Wählen Sie ein Thema, dann sehen Sie Touren und Tipps.",
    activitiesLabel: 'Aktivitäten',
    viewAllCategories: 'Alle Kategorien ansehen',
    gygTitle: 'Gut bewertete Touren',
    gygEyebrow: 'Jetzt buchbar',
    featuredKicker: 'Wir empfehlen',
    featuredH2: 'Top-Erlebnisse',
    seeAllTours: 'Alle Touren ansehen',
    seasonsKicker: 'Jahreszeiten',
    seasonsH2: 'Vier Jahreszeiten voller Abenteuer',
    seasonsLead: 'Je nach Monat können Sie unterschiedliche Dinge unternehmen.',
    seasons: [
      { name: 'Winter', months: 'Nov – Mär', blurb: 'Viel Schnee und dunkle Abende. Fahren Sie Schneemobil und Huskyschlitten und halten Sie Ausschau nach Polarlichtern.', temp: '-15 bis -5 °C' },
      { name: 'Frühling', months: 'Apr – Mai', blurb: 'Noch Schnee, aber helle Tage. Fahren Sie Ski, gehen Sie langlaufen und sehen Sie im Mai Rentierkälber.', temp: '-5 bis +5 °C' },
      { name: 'Sommer', months: 'Jun – Aug', blurb: 'Die Sonne geht nicht unter. Zeit zum Wandern, Paddeln, Angeln und Radfahren.', temp: '+10 bis +25 °C' },
      { name: 'Herbst', months: 'Sep – Okt', blurb: 'Buntes Laub im September. Sammeln Sie Beeren und Pilze und halten Sie Ausschau nach den ersten Polarlichtern.', temp: '+5 bis -5 °C' },
    ],
    destinationsKicker: 'Wohin reisen',
    destinationsH2: 'Reiseziele',
    viewAll: 'Alle ansehen',
    activitiesShort: 'Aktivitäten',
  },
  relatedSites: {
    kicker: 'Unsere anderen Websites',
    h2: 'Was brauchen Sie noch für die Reise?',
    lead: 'Auf diesen Websites finden Sie Unterkünfte und weitere Informationen.',
    links: [
      { pre: 'Wenn Sie Huskyschlitten fahren möchten, lesen Sie unseren', anchor: "Guide für Husky-Safaris", post: '. Er vergleicht Farmen und Preise.' },
      { pre: 'Wenn Sie Schneemobil fahren möchten, finden Sie hier', anchor: 'Schneemobil-Routen & Preise', post: 'in Lappland.' },
      { pre: 'Wenn Sie Ski fahren möchten, lesen Sie,', anchor: 'wo man in Lappland Ski fährt', post: '.' },
      { pre: 'Wenn Sie in die Natur möchten, lesen Sie mehr über', anchor: 'Nordlichter & Nationalparks', post: '.' },
      { pre: 'Lesen Sie vor den Touren,', anchor: 'wo man in Lappland übernachtet', post: '. Zur Wahl stehen Iglus, Hütten und Hotels.' },
    ],
  },
  faq: {
    kicker: 'Gut zu wissen',
    h2: 'Antworten zu Lappland-Aktivitäten',
    lead: 'Hier sind die häufigsten Fragen von Reisenden.',
    items: [
      {
        q: 'Welche Aktivitäten kann man in Lappland unternehmen?',
        a: 'Im Winter können Sie Huskyschlitten, Rentierschlitten und Schneemobil fahren, Ski fahren, eisangeln und Ausschau nach Polarlichtern halten. Im Sommer können Sie wandern, paddeln, angeln und Gold waschen. In die Sauna und in Museen können Sie das ganze Jahr gehen.',
      },
      {
        q: 'Wann ist die beste Zeit für eine Reise nach Lappland?',
        a: 'Kommen Sie zwischen November und März, wenn Sie Schnee und Polarlichter möchten. Kommen Sie zwischen Juni und August, wenn Sie wandern und paddeln möchten. Im April gibt es Schnee und viel Licht. Im September gibt es buntes Laub und Polarlichter.',
      },
      {
        q: 'Wie viel kosten Aktivitäten in Lappland?',
        a: 'Das hängt von der Tour und ihrer Länge ab. Am günstigsten ist eine kurze Rentierfahrt oder eine Bustour. Eine lange Husky- oder Schneemobiltour kostet mehr, aber Overall, Stiefel und Guide sind oft im Preis enthalten. Sie sehen den Preis, bevor Sie bezahlen.',
      },
      {
        q: 'Sind Aktivitäten in Lappland für kleine Kinder geeignet?',
        a: 'Ja, viele. Für kleine Kinder eignen sich eine kurze Rentierfahrt, eine Huskyfarm, der Rodelhügel und der Weihnachtsmann. Auf einer Schneemobiltour sitzen Kinder im Schlitten, und für den Fahrer gilt ein Mindestalter. Eine Polarlicht-Tour kann lang und kalt sein. Prüfen Sie die Altersgrenze vor der Buchung.',
      },
      {
        q: 'Muss man Aktivitäten in Lappland im Voraus buchen?',
        a: 'Ja. An Weihnachten, an Neujahr und im Februar und März füllen sich die Husky- und Schneemobiltouren. Zu anderen Zeiten finden Sie oft noch ein paar Tage vorher einen Platz.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Lappland-Aktivitäten nach Art',
    metaDescription: 'Arktische Aktivitäten nach Kategorie durchsuchen. Abenteuer, Tiererlebnisse, Nordlicht, Wintersport, Wellness, Kultur, Sommeraktivitäten und Kulinarik.',
    kicker: 'Was Sie erleben können',
    h1: 'Lappland-Aktivitäten nach Art',
    lead: "Wählen Sie ein Thema, dann sehen Sie Touren und Tipps.",
    activitiesLabel: 'Aktivitäten',
    exploreAdventures: 'Touren ansehen',
    explore: 'Ansehen',
    gygTitle: 'Lappland-Touren ansehen',
    gygEyebrow: 'Aus allen Kategorien',
  },
  categoryPage: {
    notFoundH1: 'Kategorie nicht gefunden',
    backCategories: '← Zurück zu den Kategorien',
    allCategoriesNav: 'Alle Kategorien',
    activitiesCount: (n) => `${n} Aktivitäten`,
    comingSoon: 'Zu diesem Thema gibt es noch keine Touren.',
    gygTitlePrefix: 'Beliebte Touren,',
    gygEyebrow: 'Auf GetYourGuide buchen',
    browseOthers: 'Weitere Kategorien ansehen',
    allCategoriesLink: 'Alle Kategorien →',
  },
  destinationsIndex: {
    metaTitle: 'Reiseziele in Lappland & Kuusamo',
    metaDescription: 'Touren und Aktivitäten nach Ort. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio und Tornio. Wählen Sie Ihr Reiseziel.',
    kicker: 'Wohin reisen',
    h1: 'Reiseziele',
    lead: 'Wählen Sie einen Ort, dann sehen Sie, was man dort machen kann und wie man hinkommt.',
    activitiesLabel: 'Aktivitäten',
    explore: 'Ansehen',
    gygTitle: 'Buchbare Touren in ganz Lappland',
    gygEyebrow: 'An allen Reisezielen',
  },
  destinationPage: {
    notFoundH1: 'Reiseziel nicht gefunden',
    backDestinations: '← Zurück zu den Reisezielen',
    allDestinationsNav: 'Alle Reiseziele',
    bookActivitiesIn: 'Touren ansehen',
    stayIn: 'Übernachten in',
    activitiesShort: 'Aktivitäten',
    mustDoKicker: 'Wir empfehlen',
    mustDoH2: "Unsere Empfehlung vor Ort",
    localKicker: 'Gut zu wissen',
    localH2: 'Insider-Tipps',
    operatorsLabel: 'Unternehmen, die Touren veranstalten',
    gygTitlePrefix: 'Buchbar in',
    gygTitleSuffix: '-Touren',
    gygEyebrow: 'Jetzt buchbar',
    allActivitiesKicker: 'Alle Aktivitäten',
    thingsToDoIn: 'Aktivitäten in',
    moreSoon: 'Weitere Touren folgen in',
    sleepInPrefix: 'Schlafen in',
    sleepInBlurb: 'Glas-Iglus, Hütten und Hotels. Vergleichen Sie die Preise auf Sembo.',
    compareHotels: "Unterkünfte vergleichen",
    driveYourself: 'Mietwagen',
    driveYourselfBlurb: 'Die Wege sind weit, und mit dem Auto kommen Sie am einfachsten herum. Vergleichen Sie Autovermietungen am nächsten Flughafen.',
    findBestPrice: 'Preise vergleichen',
    keepExploringKicker: 'Weiterlesen',
    otherDestinationsH2: 'Weitere Reiseziele',
    allDestinations: 'Alle Reiseziele',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Gehen Sie morgens ins Weihnachtsmanndorf. Dann sind die Schlangen kürzer.', icon: '🎅' },
        { tip: 'Den Polarkreis können Sie kostenlos überqueren. Eine Urkunde kostet in der Touristeninformation ein paar Euro.', icon: '📜' },
      ],
      levi: [
        { tip: 'Im Hullu Poro gibt es Konzerte, und am Wochenende ist viel los.', icon: '🍺' },
        { tip: 'Viele Pisten sind beleuchtet, Sie können also auch abends Ski fahren.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'Die Dörfer sind klein, deshalb ist der Himmel dunkel. Polarlichter sind gut zu sehen.', icon: '✨' },
        { tip: 'Wählen Sie Äkäslompolo, wenn Sie Ruhe möchten. In Ylläsjärvi gibt es mehr Nachtleben.', icon: '🏔️' },
        { tip: 'Es gibt etwa 300 km Loipen. Der März ist gut zum Langlaufen, denn der Tag ist lang.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'Die Rauchsauna in Kiilopää ist zu bestimmten Zeiten geöffnet. Prüfen Sie die Zeiten, bevor Sie losfahren.', icon: '🧖' },
        { tip: 'In Tankavaara können Sie Gold waschen. Sie dürfen alles behalten, was Sie finden.', icon: '🥇' },
        { tip: 'Die Wildnishütten im Nationalpark sind kostenlos. Man kann sie nicht reservieren.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Planen Sie für das Sámi-Museum Siida einen halben Tag ein.', icon: '🏛️' },
        { tip: 'Bootstouren auf dem Inarisee gibt es nur von Juni bis September.', icon: '⛵' },
        { tip: 'Die Moltebeeren reifen Ende Juli. Man findet sie am Weg nach Pielpajärvi.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Reservieren Sie die Bärenbeobachtungshütte Monate im Voraus.', icon: '🐻' },
        { tip: 'Der Kleine Karhunkierros ist 12 km lang. Man schafft ihn an einem Tag.', icon: '🥾' },
        { tip: 'In Ruka kann man schon im Oktober Ski fahren.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'Die Bäume am Riisitunturi sind von Januar bis März dick verschneit.', icon: '🌲' },
        { tip: 'Zu den Eisfällen in Korouoma gehen Sie etwa 3 km.', icon: '🧊' },
        { tip: 'Im Werksverkauf von Pentik bekommen Sie Geschirr günstiger.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'Der Eisbrecher Sampo fährt nur von Dezember bis April. Buchen Sie rechtzeitig.', icon: '🚢' },
        { tip: 'Auf dem SnowCastle-Gelände gibt es im Winter einen Schneepark. Die Schneehalle ist das ganze Jahr geöffnet.', icon: '❄️' },
        { tip: 'Bei Green Zone Golf spielen Sie während einer Runde in Finnland und in Schweden.', icon: '⛳' },
        { tip: 'In Schweden ist es eine Stunde früher als in Finnland. Prüfen Sie die Öffnungszeiten der Geschäfte.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'Im Winter fährt ein Schneezug zur Amethystmine. Im Sommer geht man zu Fuß hin.', icon: '💎' },
        { tip: 'Die Treppen in Isokuru sind nur im Sommer geöffnet. Im Winter führt der Weg über Uhriharju.', icon: '🥾' },
        { tip: 'Pyhä hat größere Pisten und mehr Restaurants. Luosto ist ruhiger.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'Ein Nachtzug pro Tag fährt bis nach Kemijärvi.', icon: '🚂' },
        { tip: 'In den Straßen stehen das ganze Jahr große Holzskulpturen.', icon: '🪵' },
        { tip: 'Zu den Pisten von Pyhä sind es 50 km.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Wer ich bin und wie ich Lappland-Touren auswähle",
    metaDescription: "Ich bin Vesa Pesola und mache LaplandActivities. Ich erkläre, wie Lappland-Touren auf die Seite kommen, wie man bucht und wann ich Provision erhalte.",
    eyebrow: "Über die Website",
    h1: "Wer hinter LaplandActivities steht",
    lead: "Hier sehen Sie, was Sie in Lappland unternehmen und bei wem Sie eine Tour buchen können.",
    whoH2: "Wer ich bin",
    whoBody: "Ich bin Vesa Pesola. Lappland hat es verdient, der Welt so gut verkauft zu werden, wie sich eine Reise dorthin lohnt, und deshalb mache ich diese Website. Ich reise in den Norden, um mir die Orte mit eigenen Augen anzusehen, zuletzt im Juli und im Oktober. Herausgeber der Website ist LaPeso Oy, ein Unternehmen, das ich gegründet habe.",
    howH2: "Wie eine Tour auf die Seite kommt",
    howItems: [
      "Jede Tour hat einen namentlich genannten Veranstalter und ist buchbar. Außerdem zeige ich kostenlose öffentliche Ziele wie Nationalparks.",
      "Saison, Dauer und Inhalt jeder Tour prüfe ich auf der Seite des Veranstalters oder von GetYourGuide, bevor ich sie hier aufnehme.",
    ],
    earnH2: "Womit ich Geld verdiene",
    earnBody: "Wenn Sie über meinen Link bei GetYourGuide, Sembo, Lomarengas, Trip.com oder DiscoverCars buchen, erhalte ich eine Provision. Sie zahlen denselben Preis wie auf der Website des Partners. Unternehmen können auch Werbeplätze kaufen, und Anzeigen sind gekennzeichnet. Die Provision entscheidet nicht über die Reihenfolge der Touren.",
    earnLocal: "Wenn Sie die Tour eines lokalen Unternehmens über meine Website buchen, zahlt mir das Unternehmen eine Provision.",
    notH2: "Was ich nicht mache",
    notItems: [
      "Ich veranstalte und verkaufe keine Touren. Die Buchungs- und Stornobedingungen stammen vom Veranstalter oder vom Buchungsdienst.",
      "Über Änderungen und Erstattungen entscheide ich nicht. Wenden Sie sich an die Stelle, bei der Sie gebucht haben.",
      "Ihre E-Mail-Adresse verkaufe ich nicht. Den Newsletter können Sie mit einem Klick abbestellen.",
    ],
    factsH2: "Unternehmensangaben",
    facts: [
      { label: "Herausgeber", value: "LaPeso Oy" },
      { label: "Unternehmens-ID (Y-tunnus)", value: "3309136-7" },
      { label: "Land", value: "Finnland" },
      { label: "E-Mail", value: "info@laplandvibes.com" },
    ],
    contactH2: "Kontakt",
    contactBody: "Ob Sie verreisen, Touren veranstalten oder Partner werden möchten, schreiben Sie an info@laplandvibes.com. Ich antworte auf Finnisch oder Englisch.",
    termsLead: "Die vollständige Offenlegung der Partnerlinks und unsere redaktionellen Grundsätze finden Sie in unseren",
    termsLink: "Nutzungsbedingungen",
    termsAfter: ".",
    backHome: "Zurück zur Startseite",
    methodLink: "So vergleiche ich Touren",
  },
  trust: {
    "toggle": "Fakten und für wen die Tour nicht geeignet ist",
    "operator": "Veranstalter",
    "price": "Preis",
    "duration": "Dauer",
    "age": "Alter",
    "group": "Gruppengröße",
    "notFor": "Nicht geeignet für",
    "notStated": "nicht angegeben",
    "priceAged": "Preis auf der Seite des Veranstalters ansehen",
    "priceRead": "Preis abgerufen am {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} pro Erwachsenen (13–99 Jahre) für Termine zwischen dem {from} und dem {to}", "range": "{price} pro Erwachsenen (13–99 Jahre), je nach Termin zwischen dem {from} und dem {to}" },
      "ruk-husky": { "one": "{price} pro Person für Termine zwischen dem {from} und dem {to}", "range": "{price} pro Person, je nach Termin zwischen dem {from} und dem {to}" },
      "yll-snowmobile": { "one": "{base} zu zweit auf einem Schneemobil. Allein zu fahren kostet {extra} mehr" },
      "yll-aurora-hunt": { "one": "{base} Grundpreis" }
    },
    "source": "Am {date} auf der eigenen Seite des Veranstalters {host} gelesen.",
    "bookingNote": "Der Button öffnet GetYourGuide. Dort kann der Preis anders sein als auf der Seite des Veranstalters.",
    "methodLink": "So vergleichen wir",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "Insgesamt 4–5 Stunden, davon etwa 2 Stunden auf dem Schneemobil",
        "age": "Mindestens 6 Jahre. Der Fahrer muss mindestens 18 Jahre alt sein und einen Führerschein der Klasse B haben. Kinder unter 15 Jahren sitzen im Schlitten des Guides. Wer mindestens 15 Jahre alt und mindestens 140 cm groß ist, darf auf dem Schneemobil mitfahren. Unter 18-Jährige müssen von einem Erwachsenen begleitet werden.",
        "group": "Höchstens 8 Gäste. Zwei Personen pro Schneemobil",
        "notFor": [
          "Kinder unter 6 Jahren",
          "Schwangere und Gäste mit Rücken- oder Nackenschmerzen",
          "Selbst fahren ohne Führerschein der Klasse B oder unter 18 Jahren",
          "Alle, die sicher Polarlichter sehen möchten. Der Veranstalter verspricht sie nicht",
          "Alle, die nicht für Schäden zahlen möchten. Der Fahrer zahlt höchstens 950 € pro Schneemobil. Mit einem Zusatzschutz entfällt die Zahlung"
        ]
      },
      "lev-husky-safari": {
        "duration": "Etwa 3 Stunden. Der Transfer startet im Zentrum von Levi, Hissitie 11, und kehrt dorthin zurück",
        "age": "Mindestens 4 Jahre. Ab 13 Jahren gilt der Erwachsenenpreis.",
        "group": null,
        "notFor": [
          "Kinder unter 4 Jahren",
          "Alle, die zum gleichen Preis einen eigenen Schlitten möchten. Zwei Personen teilen sich einen Schlitten und wechseln sich ab. Allein zu fahren kostet mehr",
          "Alle, die für denselben Tag buchen möchten. Buchen Sie bis spätestens 18 Uhr am Vortag"
        ]
      },
      "ruk-husky": {
        "duration": "2 Stunden, davon etwa 1 Stunde im Schlitten",
        "age": "Ein Erwachsener lenkt das Gespann. Kinder und Jugendliche fahren im Schlitten mit. Das Kinderticket gilt für 1–14 Jahre",
        "group": "4–10 Personen",
        "notFor": [
          "Alle, denen die Kraft fehlt, die Hunde zu lenken",
          "Kinder und Jugendliche, die selbst lenken möchten",
          "Alle, für die die Tour sicher stattfinden muss. Bei weniger als 4 Gästen wird sie abgesagt, und Sie bekommen Ihr Geld zurück",
          "Alle ohne Winterkleidung. Kleidung ist nicht im Preis enthalten"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 Stunden, davon etwa 4–5 Stunden Fahrzeit",
        "age": "Mindestens 13 Jahre. Der Fahrer muss mindestens 18 Jahre alt sein und einen Führerschein der Klasse B haben. Wer mindestens 140 cm groß ist, zahlt den Erwachsenenpreis.",
        "group": "Mindestens 2 Erwachsene. Eine Höchstzahl ist nicht angegeben",
        "notFor": [
          "Kinder unter 13 Jahren",
          "Schwangere und Gäste mit schwachem Rücken oder schwachen Gelenken",
          "Selbst fahren ohne Führerschein der Klasse B oder unter 18 Jahren",
          "Alle, die nicht für Schäden zahlen möchten. Sie zahlen höchstens 990 € pro Schneemobil. Mit einer Versicherung für 20 € zahlen Sie höchstens 150 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 Stunden, etwa 200 km mit dem Bus",
        "age": null,
        "group": null,
        "notFor": [
          "Alle, die sicher Polarlichter sehen möchten. Der Veranstalter verspricht sie nicht",
          "Kleine Kinder, denn man ist lange draußen und die Tour endet spät. Die Eltern entscheiden"
        ]
      }
    },
    "page": {
      "metaTitle": "So vergleichen wir Touren in Lappland, Quellen und Stand",
      "metaDescription": "Jede Angabe einer geprüften Tour stammt von der Seite des Veranstalters, mit Abrufdatum. Was „nicht angegeben“ heißt, wie wir sortieren und wie wir verdienen.",
      "breadcrumb": "So vergleichen wir",
      "eyebrow": "So machen wir es",
      "h1": "So vergleichen wir Touren",
      "lead": "Neben jeder Zahl steht, wo und wann wir sie gelesen haben.",
      "sections": [
        {
          "q": "Woher stammen die Angaben?",
          "a": "Von der eigenen Website des Veranstalters, gelesen am angegebenen Datum.",
          "body": [
            "Wir prüfen, wer die Tour veranstaltet. Auf der eigenen Seite des Unternehmens lesen wir Preis, Dauer, Altersgrenze und Gruppengröße.",
            "Adresse und Datum stehen neben den Zahlen. Wenn eine Angabe auf der Seite des Unternehmens fehlt, lassen wir sie weg."
          ]
        },
        {
          "q": "Was bedeutet „nicht angegeben“?",
          "a": "Der Veranstalter nennt es nicht auf seiner eigenen Seite.",
          "body": [
            "Auf der Karte steht dann „nicht angegeben“. Wir stellen keine Vermutungen an.",
            "Fragen Sie vor der Buchung beim Unternehmen nach."
          ]
        },
        {
          "q": "Warum verschwindet der Preis manchmal?",
          "a": "Wir zeigen einen Preis nur sieben Tage lang.",
          "body": [
            "Preise ändern sich oft. Nach einer Woche entfernen wir die Zahl und verweisen Sie auf die Seite des Unternehmens.",
            "Sie zahlen den Preis, den Sie auf GetYourGuide sehen. Er kann anders sein als auf der eigenen Seite des Unternehmens."
          ]
        },
        {
          "q": "Wie entscheiden wir, für wen eine Tour nicht geeignet ist?",
          "a": "Wir lesen es in den Bedingungen des Veranstalters.",
          "body": [
            "Dort stehen Altersgrenzen, Führerschein, Gesundheit und Gruppengröße. Wenn der Veranstalter nur einen Rat gibt, nennen wir es auch einen Rat.",
            "Wir fügen keine eigenen Grenzen hinzu."
          ]
        },
        {
          "q": "Wie entsteht die Reihenfolge?",
          "a": "Zuerst kommen die Touren der aktuellen Saison. Die Provision beeinflusst die Reihenfolge nicht.",
          "body": [
            "Die Redaktion entscheidet, in welcher Reihenfolge die Touren erscheinen.",
            "Eine bezahlte Karte ist als Partner gekennzeichnet. Sie steht immer nach der ersten Tour."
          ]
        },
        {
          "q": "Womit verdienen wir Geld?",
          "a": "Wir erhalten eine Provision, wenn Sie über unseren Link buchen.",
          "body": [
            "GetYourGuide zahlt die Provision. Sie zahlen denselben Preis wie alle anderen.",
            "Die Provision ändert weder die Zahlen noch das, was wir schreiben."
          ]
        }
      ],
      "correctionH2": "Ist eine Angabe zu Ihrer Tour falsch?",
      "correctionA": "Schreiben Sie uns, dann prüfen wir sie anhand Ihrer eigenen Seite.",
      "correctionPre": "Senden Sie den Namen der Tour, die richtige Angabe und einen Link zu Ihrer Seite an ",
      "correctionPost": ". Wir prüfen die Angabe und korrigieren die Karte.",
      "correctionForm": "Sie können auch das Formular „Fehler entdeckt?“ unten auf der Seite verwenden.",
      "checkedH2": "Touren mit geprüften Angaben",
      "checkedLead": "Die Zahlen dieser Touren haben wir auf der eigenen Seite des Veranstalters gelesen.",
      "backHome": "Zurück zur Startseite"
    }
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo, Bärenbeobachtung am Rand Lapplands",
    metaDescription: "Bear Kuusamo führt zu Verstecken für wilde Braunbären in den Grenzwäldern östlich von Kuusamo. Abend- und Nachttouren, 1. Mai bis 30. September.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Bezahlte Partnerschaft: Bear Kuusamo",
    anchorWatching: "Bärenbeobachtung in Finnland",
    anchorTour: "Bärentour in Finnland",
    hero: {
      eyebrow: "Wildtiere, am Rand Lapplands",
      title: "Bear Kuusamo, Bärenbeobachtung in Finnland am Rand Lapplands",
    },
    intro: {
      para1: "In den Grenzwäldern östlich von Kuusamo, wo der boreale Wald ununterbrochen zur Grenze hin verläuft, treten Braunbären in der langen nördlichen Dämmerung aus dem Waldrand hervor. Bear Kuusamo führt Reisende seit mehr als zwanzig Jahren in diese Stille. Nach eigenen Angaben ist es der älteste Bärenbeobachtungsbetrieb in der Region Ruka–Kuusamo und der nördlichste des Landes.",
      para2Pre: "Das ist ",
      para2Post: ", kein Zoo und keine Show. Die Verstecke stehen in einem geschützten Waldstück, das jenseits der russischen Grenze an den Paanajärvi-Nationalpark grenzt. Gründer Pekka Veteläinen und seine Guides arbeiten mit Metsähallitus und Forschenden zusammen und verstecken das Futter an wechselnden Stellen, damit die Bären auf natürliche Weise suchen und fressen. Die Bären bleiben wild und gewöhnen sich nicht an Menschen; Sie bekommen einfach einen ruhigen, gut gelegenen Platz, um sie zu beobachten.",
    },
    hide: {
      title: "Eine Nacht im Versteck",
      body: "Sieben Holzverstecke stehen am Waldrand, so gebaut, dass Geräusche und Gerüche der Menschen im Inneren bleiben. Panoramafenster geben den Beobachtenden freien Blick auf die Lichtung, und Fotografen haben eigene Kameraöffnungen mit Bohnensäcken und Videoneigern, sodass niemand durch Glas fotografiert. Das Hauptversteck ist rollstuhlgerecht, und die Toiletten liegen in eigenen, getrennten Räumen. Aus den Fenstern sehen Sie vielleicht Braunbären, im Frühjahr einen vorbeiziehenden Vielfraß, Seeadler über sich und die Raben, deren Rufe den Guides verraten, dass ein Bär nah ist.",
    },
    treeCaption: "Ein junger Braunbär klettert auf eine Kiefer nahe den Verstecken.",
    ways: {
      title: "Zwei Touren zur Auswahl",
      eveningLabel: "Abendtour (etwa 4 Stunden, 18–22 Uhr)",
      eveningBody: "Eine geführte Wanderung zum Versteck und die hellsten Stunden des nördlichen Abends.",
      overnightLabel: "Nachttour",
      overnightBody: "Die Abendtour bis zum Morgen verlängert, und oft gibt es mehr zu sehen. In den Nachtstunden zeigen sich meist deutlich mehr Bären, von großen Männchen bis zu einer Mutter mit ihren Jungen, und das selbst zur Mittsommerzeit. In Sommernächten gehen die Bären schwimmen.",
      season: "Führung und Versicherung sind inbegriffen, und die Saison läuft vom 1. Mai bis 30. September. Der Frühling bringt Mütter mit Jungen, und zur Mittsommerzeit geht die Sonne hier gar nicht unter, sodass Sie Bären die ganze helle Nacht hindurch beobachten und fotografieren können. Bleibt der Wald leer, kommen Sie dank der Original-Bärengarantie an einem weiteren Abend kostenlos wieder.",
      bookingPre: "Aktuelle Preise, Termine und Verfügbarkeit finden Sie auf ",
      bookingLink: "der eigenen Buchungsseite von Bear Kuusamo",
      bookingPost: ".",
    },
    where: {
      title: "Wo es liegt",
      pre: "Kuusamo liegt im Nordosten Finnlands, direkt an der Grenze zu Lappland, zwischen den Fjälls und Urwäldern rund um den Oulanka-Nationalpark. Es ist der natürliche Ausgangspunkt, wenn Sie Ihre eigene ",
      post: " planen. Fliegen Sie nach Kuusamo oder fahren Sie von Ruka herüber, und Sie sind innerhalb einer Stunde an den Verstecken.",
    },
    cta: "Direkt bei Bear Kuusamo buchen",
    imageAlts: {
      hero: "Eine wilde Braunbärin mit zwei Jungen am Waldrand nahe Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
      tree: "Ein junger wilder Braunbär klettert nahe den Verstecken von Bear Kuusamo auf eine Kiefer. Foto: Piritta Paija / Bear Kuusamo",
    },
    logoAlt: "Bear Kuusamo",
    activityCardCta: "Mehr über Bear Kuusamo",
    photoCredit: "Fotos: Piritta Paija / Bear Kuusamo",
    card: {
      eyebrow: "Bezahlte Partnerschaft",
      title: "Beobachtung wilder Bären mit Bear Kuusamo",
      blurb: "Die ältesten Bärenverstecke der Region Ruka–Kuusamo, am Rand Lapplands. Abend- und Nachttouren, 1. Mai bis 30. September.",
      cta: "Zum Ratgeber",
    },
  },
  privacy: {
    metaTitle: 'Datenschutzerklärung',
    metaDescription: 'Wie LaPeso Oy (LaplandActivities) personenbezogene Daten bei Newsletter-Anmeldungen, Analyse und Affiliate-Cookies verarbeitet. DSGVO- und ePrivacy-konform.',
  },
  terms: {
    metaTitle: 'Nutzungsbedingungen',
    metaDescription: 'Nutzungsbedingungen für laplandactivities.fi mit Angaben zu Inhalten, Affiliate-Links, Haftung und redaktionellen Standards. Betrieben von LaPeso Oy, Finnland.',
  },
  cookie: {
    metaTitle: 'Cookie-Richtlinie',
    metaDescription: 'Welche Cookies laplandactivities.fi setzt, wozu sie dienen und wie Sie Ihre Einwilligung ändern. DSGVO- und ePrivacy-konform, von LaPeso Oy.',
  },
  notFound: {
    metaTitle: '404',
    h2: 'Seite nicht gefunden',
    body: 'Die Adresse ist falsch, oder die Seite wurde entfernt. Suchen Sie Touren auf der Startseite.',
    backCta: 'Zurück zur Startseite',
  },
};

// ---------- GERMAN ----------

export default de
