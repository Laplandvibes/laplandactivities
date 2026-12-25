// Deutschsprachiger Saison- und Planungsleitfaden für Ziel- und Kategorieseiten.
// Auf Deutsch geschrieben, nicht maschinell übersetzt. Faktenbasis:
// src/data/destinations.ts, categories.ts, activities.ts — keine erfundenen
// Preise, Besucherzahlen oder Temperaturen.

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi Saison für Saison',
      seasonWinter: "Von November bis März können Sie Schneemobil, Huskyschlitten und Rentierschlitten fahren, eisangeln und auf Polarlichtsuche gehen. Im Dezember ist der Tag sehr kurz, deshalb ist es lange dunkel. Die Wochen um Weihnachten und Neujahr sind die vollsten des Jahres.",
      seasonSummer: 'Im Sommer ist es die ganze Nacht hell. Auf den Huskyfarmen können Sie Hunde und Welpen treffen. Das Arktikum ist ganzjährig geöffnet. Der SantaPark ist im Sommer von Anfang Juli bis Mitte August geöffnet. Im September färbt sich das Laub, und Polarlichter sind wieder möglich.',
      planTitle: 'Eine Reise nach Rovaniemi planen',
      planGetting: "Der Flug ab Helsinki dauert gut eine Stunde. Der Nachtzug kommt morgens an. Viele Husky- und Rentieranbieter liegen etwa 20 Autominuten entfernt und holen Sie am Hotel ab. Ein Auto brauchen Sie also nicht unbedingt.",
      planStay: "Zwei oder drei Nächte genügen. Sie haben Zeit für das Weihnachtsmanndorf, eine lange Tour und einen Abend auf Polarlichtsuche. Buchen Sie die Touren für Dezember, Februar und März rechtzeitig. Den Polarkreis können Sie kostenlos überqueren. Eine Urkunde dazu kostet ein paar Euro.",
    },
    levi: {
      seasonsTitle: 'Levi Saison für Saison',
      seasonWinter: "Levi hat 44 Pisten und 26 Lifte. Zwei davon sind Gondelbahnen. Im November findet hier der Slalom-Weltcup statt. Sie können auch Huskyschlitten und Schneemobil fahren, eine Rentierfarm besuchen und auf Polarlichtsuche gehen.",
      seasonSummer: "Im Sommer bringt die Gondel Radfahrer und Wanderer auf das Fjäll. Golf können Sie mitten in der Nacht spielen, denn die Sonne geht nicht unter. Die Loipen des Winters sind im Sommer Spazier- und Laufwege.",
      planTitle: 'Eine Reise nach Levi planen',
      planGetting: 'Vom Flughafen Kittilä sind es etwa 15 Minuten nach Levi. Im Ort erreichen Sie alles zu Fuß. Ein Auto brauchen Sie nur, wenn Sie zum Beispiel nach Ylläs möchten.',
      planStay: "Buchen Sie drei bis fünf Nächte, wenn Sie Ski fahren und eine Tour machen möchten. An Weihnachten und in den Skiferien im März sind Zimmer an der Piste und Huskytouren zuerst ausgebucht. Skipass und Ski bekommen Sie leicht vor Ort.",
    },
    yllas: {
      seasonsTitle: 'Ylläs Saison für Saison',
      seasonWinter: 'Ylläs hat 63 Pisten, und die längste ist drei Kilometer lang. Es gibt etwa 300 Kilometer Loipen. Die Dörfer sind klein. Deshalb ist der Himmel dunkel, und Polarlichter sind gut zu sehen.',
      seasonSummer: "Im Sommer können Sie im Nationalpark Pallas-Yllästunturi wandern. Die Wege führen über das Fjäll, durch den Wald und auf Bohlenwegen über das Moor. Im Spätsommer gibt es im Wald Beeren und Pilze, und im September färbt sich das Laub.",
      planTitle: 'Eine Reise nach Ylläs planen',
      planGetting: "Vom Flughafen Kittilä sind es etwa 35 Minuten nach Ylläsjärvi und 50 Minuten nach Äkäslompolo. Die Dörfer liegen auf verschiedenen Seiten des Fjälls. Wählen Sie deshalb das Dorf, bevor Sie buchen. Äkäslompolo ist ruhiger. Mit dem Auto kommen Sie leichter herum.",
      planStay: 'Wählen Sie Ylläs, wenn Sie Ruhe, dunklen Himmel und lange Loipen möchten. Buchen Sie mindestens drei Nächte. Im März liegt viel Schnee, und die Tage sind hell.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä Saison für Saison',
      seasonWinter: "Polarlichter kann man von September bis April sehen. Mitten im Winter ist der Tag kurz. Sie können in der Wildnis Schneemobil fahren, Ski fahren und die Rauchsauna in Kiilopää besuchen. Neben der Sauna gibt es ein Eisloch.",
      seasonSummer: 'Der Nationalpark Urho Kekkonen beginnt am Dorfrand. Wege und offene Wildnishütten sind kostenlos. In Tankavaara können Sie Gold waschen und die gefundenen Körnchen behalten. Von Kirkenes in Norwegen aus können Sie auf Königskrabbenfang gehen.',
      planTitle: 'Eine Reise nach Saariselkä planen',
      planGetting: "Fliegen Sie nach Ivalo. Von dort sind es 25 Kilometer. Im Ort erreichen Sie alles zu Fuß. Für Tankavaara und Kiilopää brauchen Sie ein Auto oder eine Tour mit Transfer. Nach Inari können Sie einen Tagesausflug machen.",
      planStay: 'In drei Nächten schaffen Sie eine lange Wanderung oder Schneemobiltour, einen Abend auf Polarlichtsuche und die Rauchsauna. Planen Sie für die Königskrabbentour einen ganzen Tag ein. Wildnishütten kann man nicht reservieren. Wer zuerst kommt, bekommt den Platz.',
    },
    inari: {
      seasonsTitle: 'Inari Saison für Saison',
      seasonWinter: "Im Winter ist es still und dunkel, deshalb sind Polarlichter gut zu sehen. Für das Sámi-Museum Siida brauchen Sie einen halben Tag. Sie können eine Rentierzüchterfamilie besuchen und von ihrer Arbeit hören.",
      seasonSummer: "Im Sommer können Sie mit dem Boot auf den Inarisee fahren und Ukonsaari sehen, einen heiligen Ort der Sámi. Sie können auch nachts paddeln, denn die Sonne geht nicht unter. Zur Wildniskirche von Pielpajärvi gehen Sie durch alten Wald. Die Moltebeeren reifen Ende Juli.",
      planTitle: 'Eine Reise nach Inari planen',
      planGetting: 'Vom Flughafen Ivalo sind es etwa 45 Minuten. Im Ort können Sie zu Fuß gehen, aber viele Ziele liegen weiter weg am See. Ein Auto ist nützlich. Viele besuchen auf derselben Reise auch Saariselkä.',
      planStay: 'Planen Sie für Siida mindestens einen halben Tag ein. Von Oktober bis Mai ist das Museum sonntags geschlossen. Bootstouren gibt es nur von Juni bis September. Inari passt zu Ihnen, wenn Sie die samische Kultur kennenlernen und Ruhe haben möchten. Ein Skigebiet gibt es hier nicht.',
    },
    ruka: {
      seasonsTitle: 'Ruka Saison für Saison',
      seasonWinter: 'In Ruka kann man meist von Oktober bis Mai Ski fahren, denn Schnee wird über den Sommer gelagert. Es gibt 41 Pisten und 22 Lifte, und das Dorf liegt direkt an den Pisten. Sie können auch Schneemobil und Huskyschlitten fahren. In Korouoma klettert man an gefrorenen Wasserfällen.',
      seasonSummer: 'Im Sommer können Sie aus einer Beobachtungshütte Bären beobachten und auf dem Kitkajoki raften. Der Karhunkierros ist ein 81 Kilometer langer Wanderweg im Nationalpark Oulanka. An den Hängen kann man Mountainbike fahren.',
      planTitle: 'Eine Reise nach Ruka planen',
      planGetting: 'Vom Flughafen Kuusamo sind es 27 Kilometer nach Ruka, mit dem Auto etwa eine halbe Stunde. Ruka liegt in Kuusamo, knapp südlich der Grenze Lapplands. Mieten Sie ein Auto, wenn Sie Oulanka, Korouoma oder die Bärenbeobachtungshütten besuchen möchten.',
      planStay: 'Wohnen Sie direkt an der Piste, wenn Sie Ski fahren. Dann brauchen Sie kein Auto. Reservieren Sie die Bärenbeobachtungshütte Monate im Voraus. Zum Karhunkierros gehört auch eine Strecke von 12 Kilometern, die Sie an einem Tag gehen.',
    },
    posio: {
      seasonsTitle: 'Posio Saison für Saison',
      seasonWinter: 'Von Januar bis März sind die Bäume am Riisitunturi dick verschneit. In der Schlucht Korouoma gibt es gefrorene Wasserfälle. Die höchsten sind etwa 40 Meter hoch. Beide Ziele schaffen Sie zu Fuß jeweils an einem Tag. Gehen Sie morgens los, denn der Tag ist kurz.',
      seasonSummer: 'Im Sommer können Sie in Korouoma wandern und auf den Riisitunturi steigen, um die Seen zu sehen. Bei Regen können Sie die Galerie und den Werksverkauf von Pentik besuchen.',
      planTitle: 'Eine Reise nach Posio planen',
      planGetting: 'Sie brauchen ein Auto. Von Rovaniemi sind es etwa zwei Stunden, von Ruka etwa eine Stunde. Von beiden Orten ist ein Tagesausflug möglich.',
      planStay: "Ein Tag genügt für den Nationalpark oder die Schlucht und für den Laden von Pentik. Nehmen Sie Essen und Wasser mit, denn es gibt wenige Cafés. Verschneite Bäume sehen Sie am besten von Januar bis März.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haparanda und Kemi Saison für Saison',
      seasonWinter: 'In Kemi können Sie an Bord des Eisbrechers Sampo gehen. Wer mindestens 140 cm groß ist, kann im Überlebensanzug im Meer treiben. Auf dem SnowCastle-Gelände gibt es eine Schneehalle, die ganzjährig geöffnet ist, und im Winter einen Schneepark. Die Schneeburg selbst wird nicht mehr gebaut.',
      seasonSummer: 'In Kukkolankoski sehen Sie, wie man Felchen mit einem langstieligen Kescher fängt. Im Fluss Tornio wird Lachs geangelt. Bei Green Zone Golf spielen Sie während einer Runde in Finnland und in Schweden.',
      planTitle: 'Eine Reise nach Tornio planen',
      planGetting: "Vom Flughafen Kemi-Tornio sind es etwa 10 Minuten nach Kemi und etwa 25 Minuten nach Tornio. Von Tornio gehen Sie zu Fuß über die Grenze nach Haparanda in Schweden.",
      planStay: 'Ein bis zwei Nächte genügen. Im Winter haben Sie Zeit für den Eisbrecher und den Schneepark. Im Sommer können Sie an den Fluss fahren und Golf spielen. Das IKEA in Haparanda liegt direkt an der Grenze.',
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto Saison für Saison',
      seasonWinter: 'Pyhä hat steile Pisten und flache Pisten für Kinder. Ab Luosto fährt ein Schneezug zur Amethystmine Lampivaara. Zwischen den Dörfern liegt ein Nationalpark, in dem man langlaufen kann.',
      seasonSummer: "Im Sommer können Sie zur Schlucht Isokuru gehen, die etwa 220 Meter tief ist. Unterwegs gibt es Bohlenwege und Treppen. In der Amethystmine dürfen Sie selbst graben und einen Stein behalten.",
      planTitle: 'Eine Reise nach Pyhä-Luosto planen',
      planGetting: "Vom Flughafen Rovaniemi sind es etwa 1,5 Stunden. Pyhä und Luosto sind zwei verschiedene Dörfer. Die Fahrt zwischen ihnen dauert etwa eine halbe Stunde. Wählen Sie das Dorf, bevor Sie buchen.",
      planStay: 'Wählen Sie Pyhä, wenn Sie Ski fahren möchten. Wählen Sie Luosto, wenn Sie wandern und nach Amethysten graben möchten. Zwei oder drei Nächte genügen. Aus beiden Dörfern führen markierte Wege in den Nationalpark.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi Saison für Saison',
      seasonWinter: 'Sie können nahe am Zentrum auf dem See eisangeln und selbst ein Huskygespann lenken. In Santa’s Little Village treffen Sie den Weihnachtsmann. Zu den Pisten von Suomu sind es mit dem Auto etwa 40 Minuten.',
      seasonSummer: "In den Straßen der Stadt stehen große Holzskulpturen. Seit 1985 entstehen sie während der internationalen Holzbildhauerwoche. Auf dem See können Sie Boot fahren und angeln.",
      planTitle: 'Eine Reise nach Kemijärvi planen',
      planGetting: "Ein Nachtzug pro Tag fährt von Helsinki bis nach Kemijärvi. Von Rovaniemi fahren Sie mit dem Auto etwa eine Stunde. Nach Pyhä sind es 50 Kilometer.",
      planStay: 'Kemijärvi passt zu Ihnen, wenn Sie mit dem Zug kommen und Ruhe möchten. Nach Pyhä und Suomu ist es eine kurze Autofahrt. Eine oder zwei Nächte genügen.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'Was arktisches Abenteuer hier bedeutet',
      covers: "Sie können ein paar Stunden oder auch einen ganzen Tag Schneemobil fahren. Sie können auf einem zugefrorenen See Eiskart fahren, in Korouoma an einem gefrorenen Wasserfall klettern oder in einem Schneehotel schlafen. In Kemi können Sie an Bord eines Eisbrechers gehen. Im Sommer können Sie auf dem Kitkajoki raften.",
      whenToGo: 'Die meisten Touren gibt es von November bis März, wenn genug Schnee und Eis da ist. Rafting gibt es vom Frühjahr bis zum Herbst. Schneehotels sind nur im Winter geöffnet.',
      chooseTitle: 'Die passende Abenteuertour wählen',
      choosing: 'Wählen Sie zuerst die Länge. Eine kurze Tour passt, wenn Sie noch nie Schneemobil gefahren sind. Auf einer langen Tour kommen Sie weiter. Wer das Schneemobil fährt, braucht einen Führerschein. Kinder sitzen oft im Schlitten des Guides. Beim Eisklettern ist ein Guide dabei, und die Ausrüstung ist im Preis enthalten. Sie müssen aber gut in Form sein.',
      bring: "Sie bekommen Overall, Stiefel, Handschuhe und Helm. Tragen Sie darunter Thermounterwäsche aus Wolle oder Funktionsstoff und einen warmen Pullover. Nehmen Sie eine dünne Mütze mit, die unter den Helm passt. Denken Sie an den Führerschein, wenn Sie selbst fahren. Tragen Sie das Handy in der Innentasche, denn der Akku ist in der Kälte schnell leer.",
    },
    animals: {
      coversTitle: 'Den Tieren der Arktis begegnen',
      covers: 'Sie können Huskyschlitten fahren, eine Huskyfarm oder Rentierfarm besuchen oder in Kuusamo aus einer Beobachtungshütte Bären beobachten. Im Wildpark Ranua sehen Sie Eisbären, Luchse und Vielfraße. In Inari können Sie eine samische Rentierzüchterfamilie besuchen.',
      whenToGo: "Schlittenfahrten gibt es von November bis April, wenn Schnee liegt. Die Huskyfarmen sind auch im Sommer geöffnet. Bären beobachtet man vom Frühjahr bis zum frühen Herbst.",
      chooseTitle: 'Die passende Tierbegegnung wählen',
      choosing: 'Entscheiden Sie zuerst, ob Sie selbst lenken oder mitfahren möchten. Wenn Sie selbst lenken, teilen sich meist zwei Personen einen Schlitten und wechseln sich ab. Eine kurze Fahrt und ein Farmbesuch eignen sich für kleine Kinder. Mit Rentieren fährt man langsam und ruhig.',
      bring: 'Für die Schlittenfahrt bekommen Sie einen Overall. Nehmen Sie Handschuhe mit, mit denen Sie die Kamera bedienen können. In der Bärenbeobachtungshütte sitzen Sie viele Stunden still, ziehen Sie sich also warm an. Blitzlicht ist verboten.',
    },
    'northern-lights': {
      coversTitle: 'Wie die Nordlichtjagd in Lappland abläuft',
      covers: "Der Guide prüft die Vorhersage und bringt Sie an einen Ort mit klarem Himmel. Sie können mit dem Bus, mit dem Schneemobil oder auf Schneeschuhen losziehen. Auf einer Fototour hilft Ihnen der Guide mit der Kamera.",
      whenToGo: "Polarlichter kann man von September bis April sehen. Der Himmel muss dunkel und klar sein. An einem einzelnen Abend zeigen sie sich nicht immer. Planen Sie deshalb zwei oder drei Abende ein.",
      chooseTitle: 'Die passende Nordlichttour wählen',
      choosing: "Wählen Sie den Bus, wenn das Wetter unsicher ist. Mit dem Bus kann der Guide weit fahren, um klaren Himmel zu finden. Wählen Sie eine Fototour, wenn Sie gute Bilder möchten. Auf Schneeschuhen und mit dem Schneemobil kommen Sie an einen stillen Ort, aber nicht so weit.",
      bring: "Sie stehen lange draußen, ziehen Sie also mehr an als am Tag. Fragen Sie, ob Sie einen Overall bekommen. Nehmen Sie Wollsocken, warme Handschuhe und einen Ersatzakku mit. Die Kamera braucht ein Stativ. Benutzen Sie keine helle Lampe, denn sie stört die anderen.",
    },
    'winter-sports': {
      coversTitle: 'Ski und Schneesport in Lappland',
      covers: "Ski fahren können Sie in Levi, Ylläs, Saariselkä, Ruka, Pyhä, Luosto und Suomu und am Ounasvaara in Rovaniemi. Sie können auch langlaufen, auf Schneeschuhen gehen und Fatbike fahren.",
      whenToGo: 'Ruka und Levi öffnen meist schon im Oktober Pisten. An den meisten Orten kann man von November oder Dezember bis April Ski fahren. Im März und April liegt viel Schnee, und die Tage sind hell.',
      chooseTitle: 'Das passende Skigebiet wählen',
      choosing: 'Levi liegt eine Viertelstunde vom Flughafen entfernt und hat das meiste Nachtleben. Ylläs hat lange Pisten und viele Loipen. In Ruka wohnen Sie direkt an den Pisten. Pyhä eignet sich für Familien. Den Ounasvaara erreichen Sie vom Zentrum Rovaniemis aus, und in Suomu ist es ruhig.',
      bring: "Ski und Snowboard können Sie in jedem Skigebiet leihen. Nehmen Sie Skibrille und Gesichtsschutz mit, denn auf dem Fjäll ist es windig. Prüfen Sie den Zustand der Loipen, bevor Sie losfahren.",
    },
    wellness: {
      coversTitle: 'Sauna und arktische Wellness',
      covers: 'Die Rauchsauna in Kiilopää wird stundenlang geheizt, und der Dampf ist weich. Nach der Sauna können Sie ins Eisloch steigen. Beim Eisfloating bekommen Sie einen Überlebensanzug und treiben trocken mitten im Eis.',
      whenToGo: "In die Sauna können Sie das ganze Jahr gehen. Eisloch und Eisfloating gibt es im Winter. Die Rauchsauna ist nur zu bestimmten Zeiten geöffnet. Prüfen Sie die Zeiten, bevor Sie losfahren.",
      chooseTitle: 'Das passende Saunaerlebnis wählen',
      choosing: 'Wählen Sie die Rauchsauna, wenn Sie die alte Art der Sauna ausprobieren möchten. Ins Eisloch müssen Sie nicht. Wählen Sie Eisfloating, wenn Sie in eisiges Wasser möchten, aber trocken bleiben wollen.',
      bring: 'Nehmen Sie Badesachen und ein Handtuch mit. Oft kann man beides auch leihen. Fragen Sie, ob man in der Sauna Badesachen trägt. Nehmen Sie sich Zeit, damit Sie in Ruhe abkühlen können.',
    },
    culture: {
      coversTitle: 'Samisches Erbe, der Weihnachtsmann und die Geschichte der Arktis',
      covers: "In Inari können Sie das Sámi-Museum Siida besuchen und in Levi Samiland. In Rovaniemi gibt es das Weihnachtsmanndorf, den SantaPark und das Arktikum. Im Winter können Sie ein Schneedorf besuchen.",
      whenToGo: 'Museen sind ganzjährig geöffnet, aber Siida ist von Oktober bis Mai sonntags geschlossen. Der SantaPark ist bis zum 23. Januar 2027 und wieder vom 2. Juli bis 14. August 2027 geöffnet. Schneedörfer sind von Dezember bis April geöffnet. In Tankavaara können Sie Gold waschen. Die Amethystmine Lampivaara können Sie im Sommer und im Winter besuchen.',
      chooseTitle: 'Den passenden Kulturbesuch wählen',
      choosing: 'Wenn Sie etwas über die Sámi lernen möchten, besuchen Sie Siida und eine Rentierzüchterfamilie in Inari. Mit Kindern gehen Sie ins Weihnachtsmanndorf oder in den SantaPark. Im Arktikum erfahren Sie etwas über Polarlichter und das Leben im Norden.',
      bring: 'Planen Sie für Siida mindestens einen halben Tag ein. Im Schneedorf herrscht auch drinnen Frost, behalten Sie also Ihre Winterkleidung an. In Tankavaara dürfen Sie das gefundene Gold behalten. In Lampivaara dürfen Sie einen Amethyst behalten.',
    },
    summer: {
      coversTitle: 'Lappland in den hellen Monaten',
      covers: 'In den Nationalparks können Sie wandern, von kurzen Wegen bis zum 81 Kilometer langen Karhunkierros. Sie können nachts auf dem Inarisee paddeln, in Levi Mountainbike fahren und Golf spielen, wenn die Sonne nicht untergeht.',
      whenToGo: 'Der Sommer dauert von Juni bis August. An Mittsommer geht die Sonne nicht unter. Die Moltebeeren reifen Ende Juli. Im September färbt sich das Laub, und es gibt wenige Mücken. Auch Polarlichter sind dann wieder möglich.',
      chooseTitle: 'Die passende Sommerreise wählen',
      choosing: 'Zu einer Tageswanderung können Sie ohne Genehmigung vom Dorf aus losgehen. Für eine lange Wanderung brauchen Sie eine Karte und einen Plan. Die Wildnishütten sind kostenlos, aber man kann sie nicht reservieren. Für Rafting und für die erste Paddeltour nehmen Sie am besten einen Guide.',
      bring: 'Die meisten Mücken gibt es im Juli. Nehmen Sie Mückenschutz und ein Mückennetz mit. Nehmen Sie auch eine Schlafmaske mit, denn nachts ist es hell. Die Schuhe müssen Wasser aushalten, denn die Bohlenwege können nass sein.',
    },
    food: {
      coversTitle: 'Essen im Norden',
      covers: "In der Kota wird über offenem Feuer gekocht. Oft gibt es Rentier, Fisch und Brot. Sie können auch mit einem Guide Beeren und Pilze sammeln. In Kukkolankoski bekommen Sie Felchen, die in der Stromschnelle gefangen wurden.",
      whenToGo: "Am Lagerfeuer isst man das ganze Jahr. Beeren gibt es ab Juli und Pilze ab August. Felchen fängt man in Kukkolankoski im Sommer.",
      chooseTitle: 'Das passende Kulinarikerlebnis wählen',
      choosing: 'Beim Kota-Essen bekommen meist alle das gleiche Essen, und der Abend dauert ein paar Stunden. Auf einer Beerentour sagt der Guide, was man sicher essen kann. Für beides müssen Sie nicht besonders fit sein.',
      bring: "Geben Sie Allergien bei der Buchung an. Ziehen Sie sich warm an, denn in der Kota ist es kalt, wenn Sie weit vom Feuer entfernt sitzen. Beeren und Pilze dürfen Sie im Wald ohne Genehmigung sammeln.",
    },
    fishing: {
      coversTitle: 'Angeln in drei Arten von Gewässern',
      covers: "Im Winter können Sie auf einem zugefrorenen See eisangeln. Im Sommer können Sie im Fluss Tornio auf Lachs angeln, aber Sie brauchen eine Genehmigung. In Kirkenes in Norwegen können Sie auf Königskrabbenfang gehen. Genehmigungen und Regeln finden Sie in unserem Angelratgeber.",
      whenToGo: "Eisangeln kann man von Dezember bis April. Auf Lachs darf man nur in einem Teil des Sommers angeln, und die Termine werden jedes Jahr festgelegt. Königskrabbentouren gibt es im Sommer und im Winter.",
      chooseTitle: 'Die passende Angeltour wählen',
      choosing: "Eine Eisangeltour ist am einfachsten. Der Guide bohrt das Loch ins Eis, bringt die Ausrüstung mit und serviert oft Essen am Feuer. Für Lachs brauchen Sie eine Genehmigung und Erfahrung. Auf einer Königskrabbentour fahren Sie mit dem Boot oder Schneemobil und essen am Ende die Krabben.",
      bring: 'Auf einer geführten Tour bekommen Sie die Ausrüstung. Wenn Sie auf eigene Faust angeln, prüfen Sie vorher die Regeln, denn sie ändern sich jedes Jahr. Gehen Sie ohne Guide nur aufs Eis, wenn Sie wissen, dass es trägt.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'Worin sich die zehn Ziele unterscheiden',
      lead: 'Rovaniemi hat die meisten Touren, und Sie kommen mit dem Flugzeug und mit dem Nachtzug hin. In Levi und Ruka wohnen Sie nahe an den Pisten. Ylläs und Saariselkä sind ruhiger. In Inari können Sie die samische Kultur kennenlernen. Posio, Tornio und Kemijärvi passen, wenn Sie Gedränge vermeiden möchten.',
      note: "Die Wege sind weit. Zwischen zwei Orten können zwei Stunden Fahrt liegen. Wählen Sie für einen kurzen Urlaub einen Ort. In einer Woche schaffen Sie zwei.",
    },
    catList: {
      leadTitle: 'Nach Aktivität statt nach Ort wählen',
      lead: 'Wählen Sie zuerst die Aktivität und dann den Ort. Auf jeder Seite steht, wann es Touren gibt, wie sie sich unterscheiden und was Sie mitnehmen.',
      note: 'Schnee und Eis gibt es von November bis April. Wandern und paddeln kann man von Juni bis August. Polarlichter kann man von September bis April sehen. Bären beobachtet man im Sommer.',
    },
  },
};

export default guides;
