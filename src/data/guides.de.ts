// Deutschsprachiger Saison- und Planungsleitfaden für Ziel- und Kategorieseiten.
// Auf Deutsch geschrieben, nicht maschinell übersetzt. Faktenbasis:
// src/data/destinations.ts, categories.ts, activities.ts — keine erfundenen
// Preise, Besucherzahlen oder Temperaturen.

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi Saison für Saison',
      seasonWinter: "Von November bis März friert der Fluss zu, der Schnee bleibt liegen, und fast das gesamte Programm startet auf einmal, mit Schneemobilsafaris, Husky- und Rentierschlitten, Eisangeln und Nordlichtjagden. Um die Wintersonnenwende kommt die Sonne kaum über den Horizont, und genau deshalb ist das Polarlicht hier so gut zu sehen. Weihnachten und Neujahr sind die vollsten zwei Wochen des Jahres.",
      seasonSummer: 'Von Juni bis August tauscht die Stadt Schnee gegen Licht, das nicht mehr aufhört. Die Huskyfarmen bleiben für Besuche und Welpentreffen geöffnet, das Arktikum hat ganzjährig geöffnet, und das Ufer des Kemijoki wird zum Mittelpunkt. Der SantaPark ist im Sommer von Anfang Juli bis Mitte August geöffnet. September und Oktober bringen die Ruska-Farben auf den Ounasvaara und die ersten Nordlichter der Saison, bei deutlich leereren Wegen.',
      planTitle: 'Eine Reise nach Rovaniemi planen',
      planGetting: "Rovaniemi hat die besten Verbindungen Lapplands. Der Direktflug aus Helsinki dauert etwa eine Stunde und zwanzig Minuten, der Nachtzug kommt am Morgen an. Die meisten Husky-, Rentier- und Nordlichtanbieter liegen keine zwanzig Fahrminuten entfernt, und Touren beinhalten in der Regel den Hoteltransfer, ein Mietwagen ist hier also optional.",
      planStay: "Zwei bis drei Nächte reichen für das Weihnachtsmanndorf, eine große Safari und einen Nordlichtabend ohne Hetze. Buchen Sie Husky- und Schneemobiltouren für Dezember und die Hochsaison im Februar und März früh. Die Polarkreislinie zu überqueren kostet nichts, die Urkunde dagegen schon. Sie ist ein Souvenir für wenige Euro und wird in der Touristeninformation am Polarkreis, im Polarkreisturm und im Laden des Weihnachtshauses verkauft, nicht im Postamt. Der Ounasvaara liegt nah genug für eine Abfahrt am Abend.",
    },
    levi: {
      seasonsTitle: 'Levi Saison für Saison',
      seasonWinter: "Die Skisaison ist der Hauptgrund für eine Reise. Auf 44 Pisten mit 26 Liften, darunter zwei Gondelbahnen, wird von der Dunkelheit im November bis in die langen hellen Apriltage gefahren. Der alpine Weltcup eröffnet hier jedes Jahr im November seine Slalomsaison. Nordlicht-Fototouren, Huskysafaris und Schneemobiltouren zu einer Rentierfarm füllen die Stunden, in denen die Lifte stehen.",
      seasonSummer: "Im Sommer bringt die Gondel statt Skifahrern Mountainbiker zum Levi Bike Park, und der Fjäll wird zum Wandergebiet. Golf unter der Mitternachtssonne ist die örtliche Kuriosität, mit Abschlag kurz vor Mitternacht und einer Runde bei vollem Tageslicht. Die 230 Loipenkilometer des Winters dienen ohne Schnee als Wander- und Laufwege.",
      planTitle: 'Eine Reise nach Levi planen',
      planGetting: 'Vom Flughafen Kittilä sind es rund fünfzehn Minuten. Das Dorf liegt am Fuß des Levitunturi und ist zu Fuß zu durchqueren, deshalb verzichten die meisten auf den Mietwagen, sofern keine Tagesausflüge nach Ylläs oder Richtung Kittilä geplant sind.',
      planStay: "Für Levi lohnt sich ein längerer Aufenthalt als für einen Städtetrip. Drei bis fünf Nächte reichen für Skitage, eine Safari und trotzdem einen Abend im Hullu Poro. Betten direkt an der Piste und die bestbewerteten Huskytouren sind in der Weihnachtswoche und in den finnischen Skiferien im März zuerst weg. Skipässe und Ausrüstung lassen sich dagegen vor Ort leichter regeln als Touren.",
    },
    yllas: {
      seasonsTitle: 'Ylläs Saison für Saison',
      seasonWinter: 'Zwei Dörfer teilen sich einen Fjäll und zusammen 63 Pisten, darunter Abfahrten von drei Kilometern, die längsten Finnlands. Ringsum liegen etwa 300 Kilometer gespurte Loipen, die bis in den Nationalpark Pallas-Yllästunturi reichen. Der Himmel ist hier dunkel und offen, weshalb Nordlichttouren vom Fjäll selbst starten und nicht aus einem beleuchteten Dorf.',
      seasonSummer: "Sobald die Loipe schmilzt, wird derselbe Nationalpark zum Wandergebiet, mit markierten Routen über offene Fjällflächen, durch alten Fichtenwald und auf Bohlenwegen durchs Moor. Der Spätsommer gehört Beeren und Pilzen, im Herbst färbt die Ruska die Hänge vor dem ersten Schnee. Der Sommer am Ylläs ist so still, wie es die Skiwochen nie sind.",
      planTitle: 'Eine Reise nach Ylläs planen',
      planGetting: "Vom Flughafen Kittilä fährt man etwa 35 Minuten. Die beiden Dörfer liegen auf gegenüberliegenden Seiten des Fjälls und die Straße dazwischen ist lang. Entscheiden Sie vor der Buchung, welche Seite es sein soll. Äkäslompolo ist die ruhigere, in Ylläsjärvi sind die Bars. Ein Auto erleichtert den Wechsel erheblich.",
      planStay: 'Wählen Sie Ylläs statt Levi, wenn Sie dunklen Himmel, Nationalparkstille und lange Skitage statt Nachtleben suchen. Planen Sie mindestens drei Nächte ein; allein das Loipennetz rechtfertigt mehr. Der März bringt Schnee und volles Tageslicht zugleich, das ist die beste Zeit für lange Tage auf der Loipe.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä Saison für Saison',
      seasonWinter: "Dies ist das nördlichste Skigebiet Finnlands, und der Breitengrad macht sich bemerkbar. Nordlichtchancen bestehen von September bis April, die Tage im Hochwinter sind kurz und blau. Schneemobilsafaris fahren direkt in die Wildnis, und die Rauchsauna von Kiilopää mit anschließendem Eisloch ist hier ein örtlicher Brauch und keine Touristenbeigabe.",
      seasonSummer: 'Der Nationalpark Urho Kekkonen beginnt am Dorfrand, seine markierten Wege und offenen Wildnishütten sind kostenlos nutzbar. Sommer heißt lange Touren unter einer Sonne, die nicht untergeht, Goldwaschen in Tankavaara, wo jedes gefundene Körnchen Ihnen gehört, und Königskrabbensafaris über die Grenze nach Kirkenes.',
      planTitle: 'Eine Reise nach Saariselkä planen',
      planGetting: "Fliegen Sie nach Ivalo und fahren Sie etwa dreißig Minuten. In Saariselkä selbst ist alles zu Fuß erreichbar, aber die Einstiege in den Nationalpark, Tankavaara und Kiilopää liegen verstreut. Nehmen Sie also einen Mietwagen oder buchen Sie Touren mit Transfer. Inari ist nah genug für einen Tagesausflug.",
      planStay: 'Kommen Sie hierher, wenn Ihnen Wildnis wichtiger ist als Service. Drei Nächte reichen für eine lange Tour oder Safari, einen Nordlichtabend und die Rauchsauna. Die Tagesausflüge nach Norwegen sind lang, planen Sie für die Königskrabbensafari einen ganzen Tag. In den Wildnishütten bekommt den Platz, wer zuerst da ist, reservieren lassen sie sich nicht.',
    },
    inari: {
      seasonsTitle: 'Inari Saison für Saison',
      seasonWinter: "Der Winter ist hier still und dunkel, was sowohl den Nordlichtern entgegenkommt als auch dem Grund, aus dem die meisten kommen, der samischen Kultur. Siida, das Sámi-Museum und Naturzentrum, füllt allein schon einen Tag unter Dach, und Besuche bei Rentierhaltern zeigen den Arbeitsalltag statt einer Inszenierung. Der See friert fest zu, und die Wildnis um das Dorf leert sich.",
      seasonSummer: "Ab Juni öffnet sich der See wieder. Bootsfahrten führen an Ukonsaari vorbei, der heiligen Insel, und Kajakfahren unter der Mitternachtssonne dehnt einen normalen Abend auf die ganze Nacht aus. Die Wildniskirche von Pielpajärvi erreicht man zu Fuß durch alten Kiefernwald, und Ende Juli reifen in den Mooren am Weg die Moltebeeren.",
      planTitle: 'Eine Reise nach Inari planen',
      planGetting: 'Vom Flughafen Ivalo sind es etwa 45 Fahrminuten. Das Dorf selbst ist klein und zu Fuß zu erschließen, alles andere verteilt sich am See und entlang der Hauptstraße nach Norden, ein Auto hilft also. Viele kombinieren Inari mit Saariselkä, statt es als alleinige Basis zu nehmen.',
      planStay: 'Planen Sie für Siida mindestens einen halben Tag ein. Bootsfahrten auf dem Inarisee gibt es nur von Juni bis September, Sommer und Winter sind hier also zwei ganz verschiedene Reisen. Das ist ein Ziel für Kultur, Fotografie und Ruhe, nicht für den Service eines Skiorts.',
    },
    ruka: {
      seasonsTitle: 'Ruka Saison für Saison',
      seasonWinter: 'Dank eingelagertem Schnee öffnet Ruka schon im Oktober und bleibt bis in den Mai offen, auf 41 Pisten mit 22 Liften. Das Dorf liegt direkt über den Hängen, der Weg vom Bett zum Lift ist kurz. Abseits der Pisten gibt es Schneemobilsafaris, Huskytouren und Eisklettern an den gefrorenen Wasserfällen der Korouoma-Schlucht.',
      seasonSummer: 'Im Sommer ist Ruka ein ganz anderes Ziel. In den hellen Monaten geht es in Verstecke zur Braunbärenbeobachtung, auf dem Fluss Kitka gibt es vom Frühjahr bis in den Herbst Raftingtouren, und der 81 Kilometer lange Karhunkierros durch den Nationalpark Oulanka ist eine der bekanntesten Wanderungen des Landes. Der Bikepark ist für alle da, die die Abfahrt ohne Schnee wollen.',
      planTitle: 'Eine Reise nach Ruka planen',
      planGetting: 'Der Flughafen Kuusamo liegt rund dreißig Minuten entfernt. Ruka gehört zu Kuusamo, knapp südlich der offiziellen Grenze Lapplands, mit demselben Schnee und demselben nördlichen Winter. Für Oulanka, Korouoma und die Bärenverstecke lohnt sich ein Auto, denn sie liegen alle außerhalb des Dorfes.',
      planStay: 'Skifahrer wohnen direkt an der Piste und brauchen das Auto gar nicht; Wanderer und Tierbeobachter sollten mit Fahrzeiten rechnen. Bärenverstecke sind Monate im Voraus ausgebucht, machen Sie sie zum Fixpunkt einer Sommerreise. Vom Karhunkierros gibt es eine 12-Kilometer-Runde für alle, die die Landschaft ohne mehrtägige Tour erleben wollen.',
    },
    posio: {
      seasonsTitle: 'Posio Saison für Saison',
      seasonWinter: 'Für den Hochwinter ist Posio bekannt. Frost biegt die Fichten im Nationalpark Riisitunturi zu schweren weißen Skulpturen, am schönsten von Januar bis März, und die Korouoma-Schlucht füllt sich mit gefrorenen Wasserfällen, die bis zu vierzig Meter hoch an der Felswand hängen. Beides sind Tagestouren zu Fuß, und bei beiden lohnt sich ein früher Start, solange es hell ist.',
      seasonSummer: 'Ohne Schnee wird dieselbe Schlucht zur Wanderroute durch ein steiles, bewaldetes Bruchtal, und der Riisitunturi bietet eine leichtere Fjällwanderung mit weitem Blick über die Seen. Pentik, die nördlichste Keramikmanufaktur der Welt, hält Galerien und Fabrikverkauf ganzjährig offen und füllt die Stunden, wenn das Wetter umschlägt.',
      planTitle: 'Eine Reise nach Posio planen',
      planGetting: 'Sie brauchen ein Auto. Von Rovaniemi sind es etwa zwei Stunden, von Ruka eine, und Posio bietet sich von beiden aus als Tagesausflug an, weniger als eigene Basis. Ein Transfernetz wie in den Skiorten gibt es hier nicht.',
      planStay: "Planen Sie Posio als ruhigen Tag in eine größere Lapplandreise ein. Ein Nationalpark, eine Schlucht und die Keramikmanufaktur füllen ihn gut. Fotografen sollten wegen der schneebeladenen Bäume zwischen Januar und März kommen. Die Wege sind markiert, aber unterwegs gibt es kaum Service, nehmen Sie also Verpflegung und Wasser mit.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haparanda und Kemi Saison für Saison',
      seasonWinter: 'Der Winter deckt hier nicht nur zu, er baut auch. Der Schneepark des SnowCastle-Areals in Kemi wird jeden Winter neu errichtet, und der Eisbrecher Sampo fährt hinaus in den zugefrorenen Bottnischen Meerbusen und lässt seine Gäste ab einer Körpergröße von 140 cm im Überlebensanzug zwischen den Eisschollen treiben. Beides gibt es im Sommer nicht, damit ist dies das einzige Ziel Lapplands, dessen Hauptattraktionen streng saisonal sind.',
      seasonSummer: 'Der Sommer gehört dem Fluss. Der Tornionjoki ist der größte frei fließende Lachsfluss Europas, und an den Stromschnellen von Kukkolankoski wird jeden Sommer noch traditionell mit dem Kescher gefischt. Green Zone Golf schickt Sie über die Grenze hin und her, viermal Land- und Zeitzonenwechsel pro Runde, was nur bei schneefreiem Boden funktioniert.',
      planTitle: 'Eine Reise nach Tornio planen',
      planGetting: "Vom Flughafen Kemi sind es etwa zehn Minuten nach Kemi selbst, und Tornio liegt rund fünfundzwanzig Minuten entfernt, beide Städte lassen sich also in einer Reise verbinden. Tornio und Haparanda sind eine Stadt in zwei Ländern. Die Grenze verläuft mitten durch die Einkaufsstraße und wird zu Fuß überquert.",
      planStay: 'Dies ist das lappländische Ziel, das sich am leichtesten mit einem Einkaufstag verbinden lässt. IKEA Haparanda liegt direkt am Übergang, und ein Preisvergleich auf beiden Seiten lohnt sich. Ein bis zwei Nächte genügen im Winter für Eisbrecher und SnowCastle, im Sommer für Fluss und Golfplatz.',
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto Saison für Saison',
      seasonWinter: 'Zwei Fjälldörfer liegen an den Enden einer alten Fjällkette, dazwischen der Nationalpark. Pyhä hat die steileren Pisten, darunter Huttu-Ukko, eine Buckelpiste mit Weltcupvergangenheit, dazu sanftes Gelände und kurze Liftschlangen für Familien. In Luosto zieht in den dunklen Monaten ein beheizter Schneezug die Besucher zur Amethystmine auf dem Lampivaara.',
      seasonSummer: "Ohne Schnee ist der Park ein Wanderziel, mit Bohlenwegen durch alten Wald, mit Isokuru, das mit rund 220 Metern die tiefste Schlucht Finnlands ist, und mit freier Sicht über die älteste Fjällkette Lapplands. Die Amethystmine bleibt geöffnet. Sie ist Europas einzige aktive Amethystmine, in der Besucher graben und einen Stein behalten dürfen.",
      planTitle: 'Eine Reise nach Pyhä-Luosto planen',
      planGetting: "Der nächste Flughafen ist Rovaniemi, von dort etwa anderthalb Stunden über Land. Pyhä und Luosto sind eigenständige Dörfer, rund eine halbe Stunde voneinander entfernt, verbunden durch den Park und nicht durch eine Dorfstraße. Entscheiden Sie vor der Buchung, wo Sie wohnen.",
      planStay: 'Familien wählen meist Pyhä wegen der Pisten und der kurzen Liftschlangen; Wanderer und Amethystgräber quartieren sich in Luosto ein. Zwei bis drei Nächte reichen für einen Pistentag, die Mine und eine längere Wanderung in den Park. Metsähallitus pflegt die Wege, und die markierten Routen starten direkt in beiden Dörfern.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi Saison für Saison',
      seasonWinter: 'Die Stadt liegt an ihrem eigenen See, der in Gehweite vom Zentrum zum Eisangelrevier gefriert. Zum Skifjäll Suomu sind es etwa vierzig Minuten, die Huskyanbieter haben Safaris zum Selberfahren statt Mitfahrten im Programm, und am Ufer von Uitonniemi verbindet das Weihnachtsmanndörfchen ein kleines Blockhaushotel mit Besuchen beim Weihnachtsmann und Nordlichtausfahrten.',
      seasonSummer: "In den hellen Monaten sind die Skulpturen ein Grund, länger zu bleiben. Kemijärvi richtet seit 1985 eine internationale Holzbildhauerwoche aus, und die großen Holzarbeiten stehen ganzjährig in den Straßen. Auf dem See beginnt die Zeit der Boote und Angler, und die stille Ostroute nach Norden macht die Stadt zum natürlichen ersten Halt.",
      planTitle: 'Eine Reise nach Kemijärvi planen',
      planGetting: "Hier endet der Santa Claus Express. Eine Abfahrt am Tag fährt über Rovaniemi hinaus, Sie können also im Zug ab Helsinki schlafen und am See aussteigen. Mit dem Auto ist es rund eine Stunde von Rovaniemi. Nach Pyhä sind es 50 Kilometer.",
      planStay: 'Kemijärvi passt zu Bahnreisenden und allen, die Lappland ohne Skiortbetrieb wollen. Es funktioniert als ruhige Basis für Ostlappland, Pyhä und Suomu liegen beide in bequemer Fahrweite. Ein bis zwei Nächte genügen meist, sofern Sie es nicht als Tor zur stilleren Ostroute nutzen.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'Was arktisches Abenteuer hier bedeutet',
      covers: "Abenteuer heißt in Lappland meist Motor oder Eis. Dazu gehören geführte Schneemobilsafaris von zwei Stunden bis zum ganzen Wildnistag, Eiskarting auf einem zugefrorenen See, Eisklettern an den gefrorenen Fällen der Korouoma-Schlucht, Wildwasserrafting auf dem Kitka und eine Nacht im Schneehotel. Auch die Eisbrecherfahrt ab Kemi zählt dazu.",
      whenToGo: 'Der Großteil läuft von November bis März, wenn die Seen tragen und die Schneedecke tief genug ist, damit eine Safari das Straßennetz verlassen kann. Rafting ist die Ausnahme und läuft vom Frühjahr bis in den Herbst. Schneehotels und andere Bauten aus Eis schmelzen, es gibt sie also nur im Winterhalbjahr.',
      chooseTitle: 'Die passende Abenteuertour wählen',
      choosing: 'Die wichtigste Entscheidung ist die Dauer. Kurze Gruppentouren passen für einen halben Tag und für gemischte Gruppen; Ganztagesexpeditionen führen viel weiter hinaus und verlangen für das Schneemobil meist einen Führerschein. Eiskarting und Kombitouren für Familien nehmen auch Mitfahrer auf, die zum Fahren zu jung sind. Eisklettern ist geführt und die Ausrüstung wird gestellt, fordert Sie aber mehr als eine Safari.',
      bring: "Für Schneemobil- und Eisprogramme stellen die Anbieter Thermooverall, Stiefel, Handschuhe und Helm. Packen Sie also lieber mehrere dünne Schichten ein als dicke Kleidung, nämlich Unterwäsche aus Wolle oder Kunstfaser, eine warme Zwischenschicht und eine Mütze, die unter den Helm passt. Nehmen Sie den Führerschein mit, wenn Sie selbst fahren wollen, und tragen Sie das Telefon in einer warmen Tasche.",
    },
    animals: {
      coversTitle: 'Den Tieren der Arktis begegnen',
      covers: 'Dazu gehören Fahrten mit dem Huskyschlitten und Besuche im Kennel, Rentierfarmen und Schlittenfahrten, die Beobachtung wilder Braunbären aus Verstecken in den Wäldern östlich von Kuusamo und der Tierpark Ranua, in dem Eisbären und andere arktische Tiere leben. Die Besuche bei samischen Rentierhaltern in Inari und Samiland in Levi liegen an der Grenze zur Kulturkategorie.',
      whenToGo: "Schlittenfahrten brauchen Schnee, Husky- und Rentiertouren laufen also etwa von November bis April. Die Kennel bleiben im Sommer für Besuche und Welpentreffen geöffnet, nur ohne Schlitten. Bei den Bären ist es umgekehrt. Die Verstecke sind in den hellen Monaten in Betrieb, vom Frühjahr bis in den Frühherbst, wenn die Bären aktiv und die Nächte hell genug sind.",
      chooseTitle: 'Die passende Tierbegegnung wählen',
      choosing: 'Entscheiden Sie zuerst, ob Sie fahren oder mitfahren wollen. Bei Selbstfahrersafaris stehen Sie mit eigenem Gespann auf den Kufen, meist zu zweit im Wechsel; Mitfahrten und Farmbesuche eignen sich für kleine Kinder und alle, denen Zeit mit den Hunden wichtiger ist als die Strecke. Rentierschlitten sind von Natur aus langsam, und genau das macht sie aus.',
      bring: 'Farmen und Kennel stellen für Schlittenfahrten Overalls. Bringen Sie Handschuhe mit, in denen Sie arbeiten können, denn Sie hantieren bei Kälte mit Leinen und Kamera. Im Bärenversteck warten Sie lange in einer festen Hütte, packen Sie also wärmere Kleidung ein, als der Hinweg vermuten lässt, dazu etwas Leises zum Zeitvertreib. Blitzlicht ist in jedem Versteck tabu.',
    },
    'northern-lights': {
      coversTitle: 'Wie die Nordlichtjagd in Lappland abläuft',
      covers: "Nordlichttouren sind hier eine Jagd und kein Warten an einem festen Platz. Der Guide verfolgt Wolkenprognose und Aktivitätsindex und fährt zu der Lücke am Himmel, die an diesem Abend am besten aussieht. Die Formate unterscheiden sich stärker als die Orte, von Bustouren und Fotoabenden bis zu Schneeschuhwanderungen und Schneemobilfahrten hinaus auf einen zugefrorenen See, weit weg von jedem Licht.",
      whenToGo: "Die Saison reicht etwa von September bis April und braucht drei Dinge gleichzeitig, nämlich Dunkelheit, klaren Himmel und Sonnenaktivität. Der Herbst bietet offenes Wasser für Spiegelungen, bevor die Seen zufrieren, der Hochwinter die längsten dunklen Stunden. Eine einzelne Nacht garantiert nichts, was das beste Argument dafür ist, zwei oder drei Versuche einzuplanen.",
      chooseTitle: 'Die passende Nordlichttour wählen',
      choosing: "Fototouren lohnen sich, wenn Sie Bilder wollen. Der Guide stellt Ihre Kamera ein und kennt die Belichtungszeiten. Bustouren decken die meiste Strecke ab und bieten bei wechselhaftem Wetter die beste Chance pro Euro. Schneeschuh- und Schneemobiltouren tauschen Beweglichkeit gegen einen besseren und stilleren Standort. Nördliche Ziele wie Saariselkä und Inari haben dunkleren Himmel als die Skiorte.",
      bring: "Sie stehen stundenlang still im Freien, kleiden Sie sich also deutlich wärmer als für einen aktiven Tag. Overall, wenn der Anbieter einen stellt, Wollunterwäsche, zwei Paar Socken und Wärmekissen. Stativ und Ersatzakkus zählen mehr als eine teure Kamera, denn Kälte leert Akkus schnell. Weißes Taschenlampenlicht ausgeschaltet lassen, es zerstört allen die Nachtsicht.",
    },
    'winter-sports': {
      coversTitle: 'Ski und Schneesport in Lappland',
      covers: "Lifte gibt es am Ounasvaara oberhalb von Rovaniemi sowie in Levi, Ylläs, Saariselkä, Ruka, Pyhä, Luosto und Suomu. Zusammen decken sie alles ab, vom Anfängerhang in der Stadt bis zu den längsten Abfahrten Finnlands am Ylläs. Abseits der Lifte gehören Langlauf, Schneeschuhwandern im alten Wald, Fatbiken und Schlittschuhlaufen dazu.",
      whenToGo: 'Dank eingelagertem Schnee öffnet Ruka im Oktober und bleibt bis in den Mai offen. Die meisten Gebiete laufen von November oder Dezember bis April. Der Hochwinter hat Stimmung, aber sehr kurze Tage; März und April verbinden volle Schneedecke mit langen hellen Tagen, weshalb das Loipennetz dann am besten ist.',
      chooseTitle: 'Das passende Skigebiet wählen',
      choosing: 'Levi liegt eine Viertelstunde vom Flughafen entfernt und hat das meiste Après-Ski. Ylläs hat die längsten Abfahrten und das größte Loipennetz bei deutlich weniger Betrieb. Ruka öffnet meist schon im Oktober und hat Unterkünfte direkt an der Piste. Pyhä eignet sich für Familien und Buckelpistenfahrer gleichermaßen, Ounasvaara für den Abend nach einem Tag in Rovaniemi, und Suomu ist die stille Variante.',
      bring: "Leihausrüstung gibt es in jedem Skigebiet, und sie lässt sich vor Ort leichter organisieren als Touren. Nehmen Sie Skibrille und Gesichtsschutz mit. Wind auf offenem Fjäll richtet mehr aus, als die Temperaturanzeige vermuten lässt. Langläufer sollten vor der Wahl der Fjällseite den Loipenbericht prüfen, denn die Präparierung unterscheidet sich zwischen den Dörfern.",
    },
    wellness: {
      coversTitle: 'Sauna und arktische Wellness',
      covers: 'Wellness heißt in Lappland Hitze und Kälte im Wechsel, nicht Behandlungsräume. Die traditionelle Rauchsauna in Kiilopää wird stundenlang geheizt und vor der Nutzung gelüftet. Das ergibt eine weiche Hitze, die ein Elektroofen nicht liefert, und danach geht es ins Eisloch. Beim arktischen Eis-Floating stecken Sie in einem Überlebensanzug und lassen sich einfach treiben.',
      whenToGo: "Beides gibt es ganzjährig, vom Charakter her ist es aber ein Wintererlebnis. Zum Eisbaden braucht es ein Loch im gefrorenen See, und Eis-Floating funktioniert am besten, wenn ringsum Eis liegt. Rauchsaunen brauchen Stunden zum Heizen, sie laufen deshalb zu festen Zeiten und nicht auf Zuruf, und am besten buchen Sie den Termin am Nachmittag.",
      chooseTitle: 'Das passende Saunaerlebnis wählen',
      choosing: 'Die Rauchsauna ist die traditionelle Variante und die, um die herum sich ein Tag planen lässt. Eisbaden ist überall freiwillig, wo es angeboten wird, niemand schubst Sie hinein. Eis-Floating passt für alle, die kaltes Wasser erleben wollen, ohne zu schwimmen, denn der Anzug hält trocken und für eine Weile warm genug.',
      bring: 'Badebekleidung und Handtuch mitbringen, die meisten Häuser verleihen beides, falls Sie es vergessen. In Finnland wird bei nach Geschlechtern getrennten Zeiten in der Regel ohne Badebekleidung sauniert und bei gemischten öffentlichen Zeiten mit, fragen Sie also vor Ort nach. Planen Sie danach Zeit zum richtigen Abkühlen ein, statt sofort ins nächste Programm zu hetzen.',
    },
    culture: {
      coversTitle: 'Samisches Erbe, der Weihnachtsmann und die Geschichte der Arktis',
      covers: "Durch diese Kategorie laufen zwei Stränge. Der eine ist die samische Kultur, am besten zu erleben im Siida in Inari, dem Sámi-Museum und Naturzentrum am Sitz des finnischen Sámi-Parlaments, und in Samiland in Levi. Der andere ist die Geschichte, die die Region über sich und die Arktis erzählt, mit Weihnachtsmanndorf und SantaPark in Rovaniemi, dem Arktikum am Flussufer und den aus Eis gebauten Orten.",
      whenToGo: 'Die Museen sind ganzjährig geöffnet und die beste Wahl für einen Schlechtwettertag oder einen kurzen Winternachmittag. Eishotels und Schneedörfer existieren nur bei Kälte, etwa von Dezember bis April. Goldwaschen in Tankavaara und die Amethystmine am Lampivaara gibt es im Sommer wie im Winter, im Winter fährt ein beheizter Schneezug zur Mine.',
      chooseTitle: 'Den passenden Kulturbesuch wählen',
      choosing: 'Wenn Sie gelebte Kultur statt einer Vorführung wollen, beginnen Sie mit Siida und einem Besuch bei aktiven Rentierhaltern in Inari, nicht mit einer Show. Wenn Sie mit Kindern reisen, sind Weihnachtsmanndorf und SantaPark genau dafür gebaut. Das Arktikum hat eine Ausstellung über Nordlichter und füllt einen halben Tag unter Dach.',
      bring: 'Museen brauchen nur Zeit, und Siida verdient mindestens drei Stunden. In Eishotels und Schneedörfern herrscht auch drinnen Frost, behalten Sie Ihre warme Kleidung während des Besuchs an. In Tankavaara gehört Ihnen alles, was Sie auswaschen, und am Lampivaara dürfen Sie graben und einen Amethyst behalten.',
    },
    summer: {
      coversTitle: 'Lappland in den hellen Monaten',
      covers: 'Der Sommer macht aus derselben Landschaft Wander-, Paddel- und Radgebiet. Nationalparkrouten gibt es in Pallas-Yllästunturi, Urho Kekkonen, Oulanka und Pyhä-Luosto, von kurzen markierten Runden bis zum 81 Kilometer langen Karhunkierros. Auf dem Wasser warten Bootsfahrten und Kajaktouren unter der Mitternachtssonne in Inari, auf Rädern der Levi Bike Park. Golf unter einer Sonne, die nicht untergeht, ist die örtliche Kuriosität.',
      whenToGo: 'Juni bis August ist die Hauptzeit, zur Mittsommerzeit steht die Sonne so weit im Norden rund um die Uhr über dem Horizont. Ende Juli kommen Moltebeeren und die ersten Pilze. September und Oktober sind die Ruska-Wochen, wenn die Fjälls sich färben und die ersten Nordlichter zurückkehren, und die Wege sind fast leer.',
      chooseTitle: 'Die passende Sommerreise wählen',
      choosing: 'Entscheiden Sie, ob Sie eine Basis oder eine Route wollen. Tageswanderungen ab einem Dorf passen für die meisten und brauchen keine Genehmigung; die langen Wege brauchen Planung. Die Wildnishütten daran sind kostenlos, und wer zuerst kommt, bekommt den Platz. Paddeln und Rafting sind geführt, was die vernünftige Art ist, einen nördlichen Fluss zum ersten Mal kennenzulernen.',
      bring: 'Mücken sind zur Mittsommerzeit am dichtesten, Mückenschutz und Kopfnetz sind im Moor also Pflicht. Nehmen Sie eine ordentliche Schlafmaske mit, falls Dauerlicht Sie stört. Schuhe, die mit nassen Bohlenwegen zurechtkommen, zählen mehr als schwere Bergsohlen, und auf markierten Routen gilt das Jedermannsrecht, eine Genehmigung braucht es nicht.',
    },
    food: {
      coversTitle: 'Essen im Norden',
      covers: "Essen ist hier an Feuer und Jahreszeit gebunden. Eine Kota ist eine kegelförmige Hütte, eine Kammi ist mit Torf gedeckt. Beide haben eine offene Feuerstelle in der Mitte, und das Essen entsteht vor Ihren Augen, Rentier, Fisch, Fladenbrot und Moltebeeren. Außerdem können Sie Wildbeeren und Pilze sammeln, und in Kukkolankoski werden Felchen noch mit dem traditionellen langstieligen Kescher aus den Stromschnellen geholt.",
      whenToGo: "Essen am Lagerfeuer gibt es das ganze Jahr, am schönsten in der dunklen Jahreshälfte, wenn das Feuer das einzige Licht im Raum ist. Gesammelt wird im Spätsommer und Herbst, Beeren ab Juli, Pilze ab August. Die Felchensaison in Kukkolankoski gehört dem Sommer und richtet sich nach dem Aufstieg der Fische im Fluss.",
      chooseTitle: 'Das passende Kulinarikerlebnis wählen',
      choosing: 'Ein Kota-Essen ist meist ein festes Menü mit einem Guide, der erklärt, was Sie essen und woher es kommt, es füllt also einen ganzen Abend und ist mehr als eine Mahlzeit. Sammeltouren führt jemand, der sagen kann, was man bedenkenlos essen kann, und genau darum geht es. Beides passt für gemischte Gruppen und verlangt keine Kondition.',
      bring: "Teilen Sie Allergien und Ernährungsweisen bei der Buchung mit, denn hier werden feste Menüs über dem Feuer gekocht, es gibt kein Essen à la carte. Kleiden Sie sich fürs Stillsitzen im Freien. In einer Kota ist es am Feuer warm und an der Wand kalt. Das Jedermannsrecht erlaubt das Sammeln von Wildbeeren und Pilzen überall dort, wo Sie sich rechtmäßig aufhalten dürfen.",
    },
    fishing: {
      coversTitle: 'Angeln in drei Arten von Gewässern',
      covers: "In dieser Ecke der Arktis gibt es drei ganz verschiedene Arten zu fischen, nämlich Eisangeln auf gefrorenen Seen, Lachsangeln mit Lizenz im Sommer an Flüssen wie dem Tornionjoki und Königskrabbensafaris über die norwegische Grenze ab Kirkenes. Saisons, Regeln und Genehmigungen sind jeweils andere. Die aktuellen Regeln und die offiziellen Lizenzlinks finden Sie auf unserer eigenen Angelseite.",
      whenToGo: "Eisangeln geht, solange die Seen zugefroren sind, etwa von Dezember bis April, und lässt sich am leichtesten kurzfristig organisieren. Die Lachssaison gehört dem Sommer und ist streng reguliert, die Termine werden jährlich festgelegt. Königskrabbensafaris laufen in beiden Saisons, im Winter mit Schneemobil oder Bus über das Eis, im Sommer mit dem RIB-Boot.",
      chooseTitle: 'Die passende Angeltour wählen',
      choosing: "Geführtes Eisangeln ist die bequeme Variante. Der Guide bohrt die Löcher, bringt die Ausrüstung und verpflegt Sie meist am Feuer. Lachsfischen am Tornionjoki ist eine ernste Sache und braucht vor dem ersten Wurf die richtige Lizenz. Königskrabbentouren sind ebenso Boots- oder Schneemobilausflug wie Fischerei und enden mit dem Fang auf dem Teller.",
      bring: 'Die Regeln ändern sich von Jahr zu Jahr und je nach Gewässer, prüfen Sie die offiziellen Lizenzbedingungen vor dem Angeln und nicht danach. Bei geführten Touren ist die Ausrüstung dabei; wer allein eisangeln geht, braucht eine eigene Rute, einen Eisbohrer und ein Gefühl für die Eisdicke. Fangen und Zurücksetzen ist an vielen Flüssen hier Standard und hält die Bestände am Leben.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'Worin sich die zehn Ziele unterscheiden',
      lead: 'Lappland ist nicht ein Ort mit einer Jahreszeit. Rovaniemi hat den Flughafen, den Nachtzug und die größte Tourauswahl. Levi und Ruka sind Skidörfer, die man zu Fuß durchquert. Ylläs und Saariselkä tauschen Nachtleben gegen dunklen Himmel und Nationalparkstille. In Inari begegnet man samischer Kultur, statt sie vorgeführt zu bekommen, und Posio, Tornio und Kemijärvi sind die ruhigen Ziele.',
      note: "Unterschätzen Sie die Entfernungen hier oben nicht. Zwei Orte, die auf der Karte nah beieinander liegen, können zwei Fahrstunden auseinander sein. Wählen Sie für eine kurze Reise eine Basis und nehmen Sie eine zweite nur bei einer ganzen Woche dazu. Jede Seite unten nennt die Anbieter vor Ort, was in welcher Saison läuft und wie Sie hinkommen.",
    },
    catList: {
      leadTitle: 'Nach Aktivität statt nach Ort wählen',
      lead: 'Wenn Sie schon wissen, was Sie tun wollen, beginnen Sie hier und nicht mit der Karte. Jede Kategorieseite erklärt, was die Aktivität in Lappland konkret bedeutet, in welchen Monaten sie läuft, wie sich die Formate unterscheiden und was Sie anziehen oder mitbringen sollten. Die meisten Kategorien gibt es an mehreren Zielen, deshalb steht die Wahl der Aktivität meist vor der Wahl des Ortes.',
      note: 'Die Saison gibt den Rahmen vor. Alles auf Schnee und Eis braucht die kalte Jahreshälfte, ungefähr November bis April. Wandern und Paddeln gehören in die Monate Juni bis August, die Mitternachtssonne in den Juni und Juli. Nordlichter brauchen Dunkelheit, ihre Saison läuft etwa von September bis April. Bärenbeobachtung ist das Gegenstück zum Schlittenfahren, und für beides lohnt sich eine eigene Reise.',
    },
  },
};

export default guides;
