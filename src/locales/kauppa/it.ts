import type { KauppaTekstit } from '../kauppa';

/** Retkikaupan tekstit: it. Avaimet selittää locales/kauppa.ts, retkien nimet ovat tuotenumerolla (data/kauppa.ts). */
const t: KauppaTekstit = {
 "mita": "Cosa",
 "missa": "Dove",
 "milloin": "Quando",
 "hinta": "Prezzo massimo",
 "kaikkiLajit": "Tutte",
 "kokoLappi": "Lapponia",
 "milloinVain": "Qualsiasi",
 "eiRajaa": "Nessun limite",
 "nayta": {
  "yksi": "{n} escursione",
  "monta": "{n} escursioni"
 },
 "retkia": {
  "yksi": "{n} escursione",
  "monta": "{n} escursioni"
 },
 "jarjestys": "Ordina",
 "jarj": {
  "best": "Consigliate",
  "popular": "Più richieste",
  "price": "Più economiche",
  "time": "Più brevi"
 },
 "kesto": "Durata",
 "kestot": {
  "all": "Qualsiasi",
  "short": "Fino a 2 h",
  "half": "2–5 h",
  "day": "Oltre 5 h"
 },
 "lajinRetkia": {
  "husky": {
   "yksi": "{n} escursione con gli husky",
   "monta": "{n} escursioni con gli husky"
  },
  "reindeer": {
   "yksi": "{n} escursione con le renne",
   "monta": "{n} escursioni con le renne"
  },
  "snowmobile": {
   "yksi": "{n} escursione in motoslitta",
   "monta": "{n} escursioni in motoslitta"
  },
  "aurora": {
   "yksi": "{n} escursione per l’aurora",
   "monta": "{n} escursioni per l’aurora"
  },
  "snowshoe": {
   "yksi": "{n} ciaspolata",
   "monta": "{n} ciaspolate"
  },
  "skiing": {
   "yksi": "{n} escursione sugli sci",
   "monta": "{n} escursioni sugli sci"
  },
  "fishing": {
   "yksi": "{n} uscita di pesca",
   "monta": "{n} uscite di pesca"
  },
  "sauna": {
   "yksi": "{n} esperienza in sauna",
   "monta": "{n} esperienze in sauna"
  },
  "food": {
   "yksi": "{n} esperienza gastronomica",
   "monta": "{n} esperienze gastronomiche"
  },
  "culture": {
   "yksi": "{n} visita culturale",
   "monta": "{n} visite culturali"
  },
  "ice": {
   "yksi": "{n} escursione su ghiaccio e neve",
   "monta": "{n} escursioni su ghiaccio e neve"
  },
  "nature": {
   "yksi": "{n} escursione nella natura",
   "monta": "{n} escursioni nella natura"
  }
 },
 "kuussa": "in {kk}",
 "kestoRajana": "durata {x}",
 "hintaRajana": "prezzo fino a {x} €",
 "tyhjenna": "Cancella le scelte",
 "lajit": "Scelga il tipo di escursione",
 "kysy": {
  "mita": "Cosa vuole fare?",
  "missa": "Dove va?",
  "milloin": "Quando arriva?",
  "kesto": "Quanto deve durare?",
  "hinta": "Qual è il suo budget?"
 },
 "sulje": "Chiudi",
 "naytaX": "Mostra {x}",
 "naytaLahimmat": "Mostra le più simili",
 "lahin": "Nessuna escursione corrisponde a queste scelte. Ecco le più simili senza considerare {x}.",
 "luovuttu": {
  "max": "il limite di prezzo",
  "time": "la durata",
  "month": "il mese",
  "place": "il luogo",
  "kind": "il tipo"
 },
 "ja": "e",
 "hintarajasta": "Sono incluse solo le escursioni di cui abbiamo letto il prezzo.",
 "lisatieto": {
  "ajat": "Guida lei",
  "lounas": "Pranzo incluso",
  "juoma": "Bevanda calda",
  "grilli": "Cibo alla brace",
  "aamiainen": "Colazione",
  "maistiaiset": "Quattro assaggi",
  "ryhma8": "Max 8 persone",
  "kuljetus": "Trasporto incluso",
  "alle7": "<7 anni gratis",
  "paiva": "Tutto il giorno"
 },
 "ikaraja": "Da {n} anni",
 "alkaen": "da",
 "henkilo": "a persona",
 "valitseKesto": "Scelga la durata",
 "varaa": "Prenota",
 "katsoHinta": "Vedi il prezzo e prenota",
 "varaaNimi": "Prenota su GetYourGuide, {nimi}",
 "katso": "Vedi",
 "omatJohdanto": "L’azienda vende e organizza direttamente l’escursione.",
 "vastaa24": "Risposta entro 24 ore.",
 "muutOtsikko": "Altre escursioni",
 "muutJohdanto": "Prenotazione su GetYourGuide. Link pubblicitari.",
 "omatEnsin": "Prima le escursioni da prenotare direttamente con l’azienda.",
 "kutsu": "Organizza escursioni qui?",
 "kutsuLinkki": "Metta la sua in cima all’elenco",
 "lisaa": "Mostra altre escursioni",
 "kaikki": "Vedi tutte le {n} escursioni",
 "katsoRetket": "Vedi le escursioni {missa}",
 "katsoPaikanRetket": "Vedi le escursioni {missa}",
 "yovy": "Dormire {missa}",
 "kohde": {
  "johdanto": "Scelga un tipo per vedere solo quelle escursioni.",
  "kesalla": "In estate",
  "talvella": "In inverno",
  "loputTalvella": {
   "yksi": "Mostra un’altra escursione invernale",
   "monta": "Mostra le altre {n} escursioni invernali"
  },
  "loputKesalla": {
   "yksi": "Mostra un’altra escursione estiva",
   "monta": "Mostra le altre {n} escursioni estive"
  },
  "nahtavaa": "Da vedere {missa}",
  "nahtavaaJohdanto": "Luoghi {missa} da visitare senza escursione.",
  "sivulle": "Apri il sito del luogo",
  "ennenMatkaa": "Cosa fare {missa} e quando",
  "milloin": "Inverno ed estate",
  "perille": "Arrivare e spostarsi",
  "yot": "Quante notti?",
  "vinkit": "Consigli sul posto"
 },
 "muitaAktiviteetteja": "Vedi altre attività",
 "joistaValita": "{x} tra cui scegliere",
 "alaviite": "I prezzi sono stati letti su GetYourGuide il {pvm} e non comprendono offerte. Lì si prenota e si vedono il prezzo finale e gli orari disponibili prima di pagare. La foto mostra il tipo di escursione, non sempre la stessa escursione.",
 "laji": {
  "husky": "Husky",
  "reindeer": "Renne",
  "snowmobile": "Motoslitta",
  "aurora": "Aurora",
  "snowshoe": "Ciaspole",
  "skiing": "Sci di fondo",
  "fishing": "Pesca",
  "sauna": "Sauna",
  "food": "Cibo",
  "culture": "Cultura",
  "ice": "Ghiaccio e neve",
  "nature": "Natura"
 },
 "paikka": {
  "rovaniemi": "Rovaniemi",
  "levi": "Levi",
  "yllas": "Ylläs",
  "saariselka": "Saariselkä",
  "inari": "Inari",
  "ruka": "Ruka",
  "posio": "Posio",
  "tornio": "Tornio e Kemi",
  "pyha-luosto": "Pyhä e Luosto",
  "kilpisjarvi": "Kilpisjärvi",
  "kirkkoniemi": "Kirkenes"
 },
 "sijat": {
  "lappi": {
   "missa": "in Lapponia",
   "minne": "in Lapponia",
   "kenen": "Lapponia"
  },
  "rovaniemi": {
   "missa": "a Rovaniemi",
   "minne": "a Rovaniemi",
   "kenen": "Rovaniemi"
  },
  "levi": {
   "missa": "a Levi",
   "minne": "a Levi",
   "kenen": "Levi"
  },
  "yllas": {
   "missa": "a Ylläs",
   "minne": "a Ylläs",
   "kenen": "Ylläs"
  },
  "saariselka": {
   "missa": "a Saariselkä",
   "minne": "a Saariselkä",
   "kenen": "Saariselkä"
  },
  "inari": {
   "missa": "a Inari",
   "minne": "a Inari",
   "kenen": "Inari"
  },
  "ruka": {
   "missa": "a Ruka",
   "minne": "a Ruka",
   "kenen": "Ruka"
  },
  "posio": {
   "missa": "a Posio",
   "minne": "a Posio",
   "kenen": "Posio"
  },
  "tornio": {
   "missa": "a Tornio e Kemi",
   "minne": "a Tornio e Kemi",
   "kenen": "Tornio e Kemi"
  },
  "pyha-luosto": {
   "missa": "a Pyhä e Luosto",
   "minne": "a Pyhä e Luosto",
   "kenen": "Pyhä e Luosto"
  },
  "kilpisjarvi": {
   "missa": "a Kilpisjärvi",
   "minne": "a Kilpisjärvi",
   "kenen": "Kilpisjärvi"
  },
  "kirkkoniemi": {
   "missa": "a Kirkenes",
   "minne": "a Kirkenes",
   "kenen": "Kirkenes"
  }
 },
 "otsikko": "{x} {missa}",
 "otsikkoKk": "{x} {missa} {kk}",
 "lahto": "partenza da {p}",
 "pilkku": ", ",
 "lista": {
  "title": "Escursioni in Lapponia. Confronti husky, renne e aurora",
  "description": "Trovi escursioni in Lapponia per tipo, luogo, mese e prezzo. Husky, renne, motoslitte, aurora boreale e pesca in un solo elenco.",
  "h1": "Escursioni in Lapponia",
  "lead": "Filtri le escursioni per tipo, luogo, mese e prezzo."
 },
 "opas": {
  "valinta": "Come scegliere",
  "milloin": "Quando andare?",
  "mukaan": "Cosa portare",
  "kalastus": "Vedi permessi e regole di pesca"
 },
 "oppaat": {
  "otsikko": "Guide per tipo",
  "johdanto": "Prima di prenotare legga cosa succede durante l’escursione e quando conviene andare."
 },
 "mitaHuomenna": "Cosa fare domani?",
 "seuraavatVapaat": "Prossime escursioni disponibili",
 "vapaana": {
  "yksi": "{n} partenza disponibile {paikka}, prezzo {x}",
  "monta": "{n} partenze disponibili {paikka} da {x}"
 },
 "eiLahtoja": "Non vediamo partenze disponibili {missa}. Il luogo più vicino in cui le vediamo è {lahin}.",
 "tuisku": {
  "teksti": "Confronti i prezzi delle escursioni con gli husky e prenoti subito.",
  "nappi": "Vedi le escursioni con gli husky",
  "huom": "Tuisku è un personaggio di LaplandVibes creato con l’IA."
 },
 "missat": {
  "Ivalo": "Ivalo",
  "Kirkkoniemi": "Kirkenes",
  "Kirkkoniemi, Norja": "Kirkenes, Norvegia",
  "Inari": "Inari",
  "Luosto": "Luosto",
  "Kemi": "Kemi",
  "Tornio ja Haaparanta": "Tornio e Haparanda",
  "Posio": "Posio",
  "Ranua": "Ranua"
 },
 "ryhmat": {
  "adventure": {
   "kelkka": {
    "nimi": "Motoslitte",
    "lause": "È lei al manubrio, dietro la guida, nei boschi o sui fjell.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione in motoslitta",
     "monta": "{n} escursioni in motoslitta"
    }
   },
   "pilkki": {
    "nimi": "Pesca sul ghiaccio",
    "lause": "La guida fora il ghiaccio e prepara il caffè sul fuoco.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} uscita di pesca sul ghiaccio",
     "monta": "{n} uscite di pesca sul ghiaccio"
    }
   },
   "murtaja": {
    "nimi": "Rompighiaccio e galleggiamento",
    "lause": "Galleggia all’asciutto tra i ghiacci in tuta di sopravvivenza.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione tra i ghiacci",
     "monta": "{n} escursioni tra i ghiacci"
    }
   },
   "putous": {
    "nimi": "Cascate ghiacciate di Korouoma",
    "lause": "Si entra in una gola con cascate ghiacciate.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione alle cascate ghiacciate",
     "monta": "{n} escursioni alle cascate ghiacciate"
    }
   },
   "karting": {
    "nimi": "Karting su ghiaccio",
    "lause": "Gomme chiodate su una pista ghiacciata.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} sessione di karting su ghiaccio",
     "monta": "{n} sessioni di karting su ghiaccio"
    }
   }
  },
  "animals": {
   "husky": {
    "nimi": "Husky",
    "lause": "Guidi lei o si faccia portare.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione con gli husky",
     "monta": "{n} escursioni con gli husky"
    }
   },
   "poro": {
    "nimi": "Renne",
    "lause": "Fattorie di renne e gite in slitta.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione con le renne",
     "monta": "{n} escursioni con le renne"
    }
   },
   "elainpuisto": {
    "nimi": "Parco faunistico di Ranua",
    "lause": "Orsi polari, linci e ghiottoni.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione al parco faunistico",
     "monta": "{n} escursioni al parco faunistico"
    }
   }
  },
  "northern-lights": {
   "auto": {
    "nimi": "In auto o in autobus",
    "lause": "La guida cerca il posto migliore della serata.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione in auto o autobus",
     "monta": "{n} escursioni in auto o autobus"
    }
   },
   "kamera": {
    "nimi": "Con la macchina fotografica",
    "lause": "Un’escursione fotografica con guida.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione fotografica",
     "monta": "{n} escursioni fotografiche"
    }
   },
   "kelkka": {
    "nimi": "In motoslitta",
    "lause": "Un safari serale nei boschi e sui fjell.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione per l’aurora in motoslitta",
     "monta": "{n} escursioni per l’aurora in motoslitta"
    }
   },
   "rauhassa": {
    "nimi": "Con calma",
    "lause": "Accanto al fuoco, in sauna, in slitta o con le ciaspole.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} serata tranquilla con l’aurora",
     "monta": "{n} serate tranquille con l’aurora"
    }
   }
  },
  "winter-sports": {
   "rinteet": {
    "nimi": "Sci alpino",
    "lause": "Le stazioni sciistiche della Lapponia.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} stazione sciistica",
     "monta": "{n} stazioni sciistiche"
    }
   },
   "lumikengat": {
    "nimi": "Ciaspole",
    "lause": "Con una guida nei boschi e sui fjell.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} ciaspolata",
     "monta": "{n} ciaspolate"
    }
   },
   "hiihto": {
    "nimi": "Sci di fondo",
    "lause": "Prime lezioni o una giornata nella natura selvaggia.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione sugli sci",
     "monta": "{n} escursioni sugli sci"
    }
   },
   "pyora": {
    "nimi": "Fatbike",
    "lause": "Ruote larghe nel bosco innevato.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione in bici",
     "monta": "{n} escursioni in bici"
    }
   }
  },
  "wellness": {
   "sauna": {
    "nimi": "Sauna e bagno nel ghiaccio",
    "lause": "Sauna a fumo, sauna di ghiaccio o sauna privata.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} esperienza in sauna",
     "monta": "{n} esperienze in sauna"
    }
   },
   "kellunta": {
    "nimi": "Galleggiamento nel ghiaccio",
    "lause": "In tuta di sopravvivenza tra i ghiacci.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione di galleggiamento",
     "monta": "{n} escursioni di galleggiamento"
    }
   }
  },
  "culture": {
   "joulupukki": {
    "nimi": "Babbo Natale",
    "lause": "Il villaggio con guida, husky o renne.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione al villaggio di Babbo Natale",
     "monta": "{n} escursioni al villaggio di Babbo Natale"
    }
   },
   "lumi": {
    "nimi": "Costruito con la neve",
    "lause": "Un hotel di neve e Snowman World.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} attrazione di neve",
     "monta": "{n} attrazioni di neve"
    }
   },
   "museo": {
    "nimi": "Musei e ametiste",
    "lause": "Arktikum, Korundi, Siida e la miniera di Luosto.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} museo o visita",
     "monta": "{n} musei e visite"
    }
   },
   "kohteet": {
    "nimi": "Per conto proprio",
    "lause": "Luoghi per cui non serve un’escursione.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} luogo",
     "monta": "{n} luoghi"
    }
   }
  },
  "food": {
   "tuli": {
    "nimi": "Mangiare nella natura",
    "lause": "Cena o assaggi in mezzo alla natura.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} pasto nella natura",
     "monta": "{n} pasti nella natura"
    }
   },
   "poyta": {
    "nimi": "A tavola",
    "lause": "Una cena o un giro tra i ristoranti.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} esperienza gastronomica",
     "monta": "{n} esperienze gastronomiche"
    }
   },
   "rapu": {
    "nimi": "Granchio reale",
    "lause": "A Kirkenes, sul lato norvegese.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione al granchio reale",
     "monta": "{n} escursioni al granchio reale"
    }
   }
  },
  "summer": {
   "puistot": {
    "nimi": "Parchi nazionali",
    "lause": "Cammini, pedali o giochi a golf per conto proprio.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} luogo",
     "monta": "{n} luoghi"
    }
   },
   "vesi": {
    "nimi": "Sull’acqua",
    "lause": "In canoa o in barca a pesca di granchi.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione sull’acqua",
     "monta": "{n} escursioni sull’acqua"
    }
   },
   "patikka": {
    "nimi": "Trekking",
    "lause": "Korouoma e Auttiköngäs con una guida.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} trekking guidato",
     "monta": "{n} trekking guidati"
    }
   }
  },
  "fishing": {
   "pilkki": {
    "nimi": "Pesca sul ghiaccio",
    "lause": "La guida porta l’attrezzatura sul lago.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} uscita di pesca sul ghiaccio",
     "monta": "{n} uscite di pesca sul ghiaccio"
    }
   },
   "kelkka": {
    "nimi": "Pesca in motoslitta",
    "lause": "Un’escursione in motoslitta con sosta per pescare.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione motoslitta e pesca",
     "monta": "{n} escursioni motoslitta e pesca"
    }
   },
   "rapu": {
    "nimi": "Granchio reale",
    "lause": "A Kirkenes, sul lato norvegese.",
    "nappi": "Mostra {x}",
    "retkia": {
     "yksi": "{n} escursione al granchio reale",
     "monta": "{n} escursioni al granchio reale"
    }
   }
  }
 },
 "paikatTeksti": {
  "winter-sports": {
   "otsikko": "Le stazioni sciistiche della Lapponia",
   "johdanto": "Piste aperte, skipass e noleggio sono sul sito di ogni stazione."
  },
  "culture": {
   "otsikko": "Visite per conto proprio",
   "johdanto": "Orari e biglietti sono sul sito di ogni luogo."
  },
  "summer": {
   "otsikko": "Estate senza guida",
   "johdanto": "I parchi nazionali sono gratuiti. I prezzi del golf e del bike park sono sui loro siti."
  }
 },
 "nimet": {
  "462526": "Giro con gli husky al villaggio di Babbo Natale",
  "462648": "Giro con gli husky di 5 km e visita al canile",
  "437502": "Safari con gli husky di giorno",
  "654057": "Giro con gli husky di 5 km a Levi",
  "1107156": "Safari con gli husky e spuntino accanto al fuoco",
  "1107191": "Giro con gli husky in famiglia, 2,5 km",
  "331216": "Avventura con gli husky di 6 km, guida lei",
  "239642": "Safari con gli husky da 1 a 20 km, scelga la distanza",
  "404447": "Safari con gli husky di 7 km, guida lei",
  "453311": "Safari con gli husky e guida, conduce lei",
  "510769": "Safari con gli husky nei boschi di Levi",
  "853272": "Safari con gli husky di 10 km e visita al canile",
  "673126": "Safari con gli husky di 5 km e visita alla fattoria",
  "901372": "Giro con gli husky e bevanda calda",
  "828814": "Husky e renne al villaggio di Babbo Natale",
  "503967": "Husky e renne in una sola escursione",
  "986260": "Husky, renna e motoslitta in una sola escursione",
  "320613": "Husky, renne e giro in motoslitta",
  "1272707": "Riisitunturi, 10 km con gli husky e pranzo",
  "300556": "Fattoria di renne e giro in slitta",
  "1106609": "Giro con le renne, spuntino e racconti",
  "908250": "Visita a una fattoria di renne",
  "805244": "Aurora boreale in slitta trainata da renne",
  "301148": "Renne, husky e villaggio di Babbo Natale",
  "509765": "Giornata in motoslitta nella natura selvaggia",
  "1107299": "Safari in motoslitta e spuntino accanto al fuoco",
  "790865": "Safari in motoslitta sui fjell",
  "96006": "Safari in motoslitta a Ylläs, giornata intera",
  "699161": "Safari su motoslitte nuove",
  "330931": "Safari in motoslitta nella natura, giornata intera",
  "54455": "Safari facile in motoslitta a Rovaniemi",
  "527869": "Avventura guidata in motoslitta nella natura",
  "404705": "Safari in motoslitta, pesca sul ghiaccio e pranzo",
  "404689": "Safari facile in motoslitta nella natura",
  "478499": "Safari in motoslitta nella natura di Levi",
  "593867": "Safari in motoslitta sui fjell di Levi",
  "997691": "Safari in motoslitta nei villaggi della Lapponia",
  "1289642": "Safari in motoslitta e pesca sul ghiaccio in famiglia",
  "476219": "Avventura in motoslitta e pesca sul ghiaccio",
  "1163689": "Motoslitta nel bosco in piccolo gruppo",
  "514130": "Giro in motoslitta e bevande calde",
  "516799": "Serata in motoslitta, fuoco e spuntino",
  "1139451": "In motoslitta a pescare sul lago Inari",
  "788580": "Safari in motoslitta al confine dei tre Paesi",
  "606672": "Safari panoramico in motoslitta",
  "1385664": "Due giorni in motoslitta con notte nella natura",
  "1120706": "Alla ricerca dell’aurora in motoslitta",
  "672280": "Escursione fotografica per l’aurora a Ylläs",
  "1134130": "Aurora boreale con le ciaspole",
  "492901": "Aurora boreale da Rovaniemi",
  "693623": "Aurora boreale da Levi",
  "600186": "Aurora boreale e stelle al telescopio",
  "1220978": "Escursione fotografica per l’aurora a Levi",
  "762238": "Aurora boreale e spuntino accanto al fuoco",
  "826892": "Escursione fotografica per l’aurora a Saariselkä",
  "820274": "Caccia all’aurora in motoslitta",
  "863793": "Aurora boreale da Inari",
  "407158": "Aurora boreale in motoslitta",
  "301248": "Safari per l’aurora in motoslitta con falò",
  "192594": "Aurora boreale, sauna e cibo alla brace",
  "97047": "Con le ciaspole in un bosco antico",
  "183797": "Ciaspolata nella natura di Rovaniemi",
  "1100044": "Ciaspolata al Kellostapuli con pranzo",
  "800450": "Ciaspolata nel parco nazionale Urho Kekkonen",
  "1167711": "Ciaspolata a Muotkatunturi",
  "521039": "Sci di fondo per principianti",
  "97059": "Sci con guida nella natura e pranzo",
  "195392": "Pesca sul ghiaccio a Rovaniemi",
  "468799": "Pesca sul ghiaccio su un lago gelato",
  "539112": "Uscita di pesca sul lago ghiacciato",
  "865688": "Pesca sul ghiaccio a Saariselkä",
  "1187391": "Pesca sul ghiaccio a Ruka",
  "896901": "Pesca sul ghiaccio in motoslitta",
  "1158887": "Safari al granchio reale a Kirkenes",
  "1200620": "Granchio reale in barca a Kirkenes",
  "540471": "Sauna tradizionale e bagno nel ghiaccio",
  "1167518": "Sauna a fumo e sauna di ghiaccio",
  "675809": "Sauna privata, bagno ghiacciato e cena nella natura",
  "454802": "Arctic SnowHotel e sauna di neve",
  "1101825": "Giro gastronomico di Rovaniemi, quattro assaggi",
  "834694": "Cena dello chef nella natura selvaggia",
  "823102": "Assaggi accanto al fuoco in una kota",
  "1205230": "Cena di tre portate con prodotti selvatici di Kuusamo",
  "672688": "Cena in un igloo di vetro",
  "404948": "Snowman World, biglietto d’ingresso",
  "302863": "Visita all’Arctic SnowHotel",
  "833435": "Arktikum, biglietto d’ingresso",
  "434430": "Villaggio di Babbo Natale con guida e pranzo",
  "1074394": "Una notte all’Arctic SnowHotel",
  "833481": "Museo d’arte Korundi, biglietto d’ingresso",
  "1205565": "La Rovaniemi di Alvar Aalto con guida",
  "1391922": "Museo sami Siida e villaggio di Inari",
  "1073428": "Visita alla miniera di ametiste di Luosto",
  "486232": "Galleggiamento nel ghiaccio a Rovaniemi",
  "311913": "Karting su ghiaccio a Rovaniemi",
  "495459": "Karting su ghiaccio a Levi",
  "97086": "Galleggiamento nel ghiaccio nel lago Ylläsjärvi",
  "504004": "Rompighiaccio Sampo e galleggiamento",
  "727868": "Rompighiaccio Sampo da Tornio o Haparanda",
  "727384": "Rompighiaccio Arktis e galleggiamento",
  "349531": "Canyon e cascate ghiacciate di Korouoma",
  "495118": "Cascate ghiacciate di Korouoma e grigliata",
  "462678": "Cascate ghiacciate di Korouoma con foto professionali",
  "830206": "Cascate ghiacciate di Korouoma e pranzo sul fuoco",
  "439000": "Una giornata a Riisitunturi con pranzo",
  "786889": "Parco faunistico di Ranua con trasporto",
  "515201": "Fatbike nel bosco innevato",
  "388479": "Giornata intera in canoa",
  "1231030": "Trekking a Korouoma e Auttiköngäs",
  "1391700": "Kayak, Auttiköngäs e Korouoma"
 },
 "tanaan": {
  "otsikko": "Cosa fare oggi?",
  "johdanto": "Tre escursioni con posti disponibili. Scelga un luogo o usi la sua posizione.",
  "paikat": {
   "rovaniemi": {
    "nimi": "Rovaniemi",
    "missa": "a Rovaniemi",
    "mista": "Rovaniemi centro"
   },
   "levi": {
    "nimi": "Levi",
    "missa": "a Levi",
    "mista": "Levi centro"
   },
   "yllas": {
    "nimi": "Ylläs",
    "missa": "a Ylläs",
    "mista": "Äkäslompolo"
   },
   "ruka": {
    "nimi": "Ruka",
    "missa": "a Ruka",
    "mista": "Ruka centro"
   },
   "pyha": {
    "nimi": "Pyhä",
    "missa": "a Pyhä",
    "mista": "Pyhätunturi"
   }
  },
  "valitse": "Scelga un luogo",
  "lahella": "Vicino a me",
  "haetaan": "Ricerca della posizione",
  "eiLupaa": "Posizione non trovata. Scelga un luogo.",
  "kaukana": "Nessun punto di partenza vicino a lei. Scelga un luogo.",
  "syy": {
   "edullisin": "Prezzo migliore",
   "saa": "Adatta al meteo",
   "lapset": "Con bambini",
   "ensin": "Parte per prima"
  },
  "halvin": "L’escursione disponibile più economica",
  "kaikenikaisille": "Adatta a tutte le età",
  "ikaraja": "Da {n} anni",
  "tyyni": "Calma di vento e {x}",
  "eiTuulta": "Senza vento forte, {x}",
  "selkea": "Sereno e {x}",
  "pakkanen": "Molto freddo, {x}",
  "tuuli": "Vento {n} m/s e {x}",
  "tuuliMetsa": "Vento {n} m/s, il percorso è riparato dal bosco",
  "sade": "Prevista neve o pioggia, {x}",
  "revontulet": "{n}% di probabilità di aurora",
  "pakkasta": {
   "yksi": "{n} grado sotto zero",
   "monta": "{n} gradi sotto zero"
  },
  "lamminta": {
   "yksi": "{n} grado sopra zero",
   "monta": "{n} gradi sopra zero"
  },
  "nolla": "zero gradi",
  "taivas": {
   "selkea": "sereno",
   "puoli": "poco nuvoloso",
   "pilvi": "nuvoloso"
  },
  "nyt": "Ora la temperatura è di {x} {paikka}.",
  "nytTaivas": "Ora la temperatura è di {x} {paikka}, cielo {taivas}.",
  "tanaan": "Oggi",
  "huomenna": "Domani",
  "klo": "ore {x}",
  "kestoJaMatka": "Dura {x}, {matka}",
  "vapaana": "Disponibile",
  "paikkaa": {
   "yksi": "{n} posto",
   "monta": "{n} posti"
  },
  "paikkoja": "Posti",
  "tilaa": "disponibili",
  "lahtoKeskustasta": "partenza da {x}",
  "matkaPaikasta": "a circa {matka} da {x}",
  "matkaSinusta": "a circa {matka} da lei",
  "tarjollaTanaanYksi": "Oggi c’è {n} partenza disponibile.",
  "tarjollaTanaan": "Oggi ci sono {n} partenze disponibili.",
  "tarjollaHuomenna": "Oggi non ci sono più partenze disponibili, domani {n}.",
  "tarjollaMyohemmin": "Nessuna partenza disponibile oggi o domani. Ecco le prossime.",
  "eiMitaan": "Qui non ci sono partenze disponibili entro una settimana.",
  "virhe": "In questo momento non è stato possibile leggere le partenze disponibili.",
  "listaan": "Vedi tutte le escursioni",
  "luettu": "I posti disponibili sono stati letti nei calendari degli organizzatori, {x}. Si prenota su GetYourGuide, dove si vedono il prezzo finale e gli orari disponibili prima di pagare. Previsioni dell’Istituto meteorologico finlandese.",
  "saannot": [
   "Includiamo le escursioni il cui calendario mostra posti disponibili. Il dato ha al massimo 15 minuti e manca almeno un’ora e mezza alla partenza.",
   "Il prezzo compare quando è uguale nel calendario dell’organizzatore e nella pagina di prenotazione. Il prezzo migliore è il più basso tra questi.",
   "Con bambini significa età minima fino a 6 anni, durata massima di 3 ore e partenza di giorno.",
   "L’escursione adatta al meteo si sceglie in base alle previsioni per l’ora dell’escursione. Con vento e gelo vengono prima le escursioni brevi nel bosco. Un’escursione per l’aurora compare solo se la probabilità è almeno del 25 per cento.",
   "In questa sezione non si può comprare un posto."
  ],
  "naotsikko": "Come scegliamo",
  "hintaVaraussivulla": "Il prezzo è nella pagina di prenotazione.",
  "nosto": "Tre escursioni disponibili per il meteo, il prezzo e i bambini",
  "henkilo": "a persona",
  "varaa": "Prenota",
  "varaaNimi": "Prenota su GetYourGuide, {nimi}",
  "nostoTanaan": {
   "yksi": "{n} partenza disponibile {paikka}, prezzo {x}",
   "monta": "{n} partenze disponibili {paikka} da {x}"
  },
  "nostoHuomenna": {
   "yksi": "{n} partenza disponibile {paikka}, prezzo {x}",
   "monta": "{n} partenze disponibili {paikka} da {x}"
  }
 },
 "rivit": {
  "rovaniemi": [
   "Husky, renne, motoslitte e aurora boreale da novembre a marzo.",
   "Le notti sono chiare. A settembre arrivano i colori dell’autunno e torna l’aurora.",
   "Il volo da Helsinki dura 1 h 20 min. Il treno notturno arriva al mattino.",
   "2–3 notti bastano per il villaggio di Babbo Natale, un’escursione lunga e l’aurora."
  ],
  "levi": [
   "44 piste, husky, motoslitte e fattorie di renne. La Coppa del Mondo di slalom è a novembre.",
   "La cabinovia porta ciclisti ed escursionisti sul fjell. Si gioca a golf anche di notte.",
   "A 15 min dall’aeroporto di Kittilä. In paese si va ovunque a piedi.",
   "3–5 notti se vuole sciare e fare un’escursione."
  ],
  "yllas": [
   "63 piste e circa 300 km di piste da fondo. I paesi sono bui e l’aurora si vede bene.",
   "Cammini nel parco nazionale. A settembre arrivano i colori dell’autunno.",
   "Dall’aeroporto di Kittilä 35 min per Ylläsjärvi e 50 min per Äkäslompolo.",
   "Almeno 3 notti. A marzo c’è molta neve e le giornate sono lunghe."
  ],
  "saariselka": [
   "Aurora boreale, escursioni in motoslitta e una sauna a fumo a Kiilopää.",
   "Il parco nazionale inizia ai margini del paese. A Tankavaara si cerca l’oro.",
   "A 25 km dall’aeroporto di Ivalo. In paese si va ovunque a piedi.",
   "3 notti bastano per un’escursione lunga, l’aurora e la sauna a fumo."
  ],
  "inari": [
   "Cielo buio per l’aurora.",
   "Gite in barca sul lago Inari da giugno a settembre.",
   "A 45 min dall’aeroporto di Ivalo. Un’auto è utile.",
   "Il museo Siida richiede mezza giornata. Molti visitano anche Saariselkä nello stesso viaggio."
  ],
  "ruka": [
   "41 piste, di solito aperte da ottobre a maggio.",
   "Gli orsi si osservano da un capanno, e il sentiero Karhunkierros è di 81 km.",
   "A 27 km dall’aeroporto di Kuusamo, mezz’ora in auto.",
   "L’anello di 12 km del Karhunkierros richiede un giorno. Prenoti il capanno mesi prima."
  ],
  "posio": [
   "Gli alberi di Riisitunturi sono coperti di neve da gennaio a marzo.",
   "Cammini a Korouoma o salga a Riisitunturi per vedere i laghi.",
   "Serve l’auto. Circa 2 h da Rovaniemi e 1 h da Ruka.",
   "Un giorno basta. Porti cibo e acqua, perché i caffè sono pochi."
  ],
  "tornio": [
   "Il rompighiaccio Sampo naviga da dicembre ad aprile.",
   "A Kukkolankoski si pesca il coregone con il retino, e si gioca a golf in due Paesi.",
   "Dall’aeroporto di Kemi-Tornio 10 min per Kemi e 25 min per Tornio.",
   "1–2 notti bastano. Da Tornio si passa a piedi il confine con la Svezia."
  ],
  "pyha-luosto": [
   "Pyhä ha piste ripide e dolci. A Luosto un trenino sulla neve porta alla miniera di ametiste.",
   "Scenda nella gola di Isokuru, profonda circa 220 m.",
   "A circa 1,5 h dall’aeroporto di Rovaniemi. Tra i due paesi c’è mezz’ora d’auto.",
   "2–3 notti bastano. Scelga Pyhä per sciare e Luosto per camminare."
  ]
 },
 "nahtavat": {
  "rov-santa-village": {
   "nimi": "Villaggio di Babbo Natale",
   "tieto": "Si incontra Babbo Natale e si attraversa il Circolo Polare. Per tutte le età."
  },
  "rov-arktikum": {
   "nimi": "Arktikum",
   "tieto": "Museo e centro scientifico sulla storia della Lapponia e la natura artica."
  },
  "rov-santapark": {
   "nimi": "SantaPark",
   "tieto": "Un parco natalizio in una grotta sotterranea. Adatto alle famiglie."
  },
  "rov-ounasvaara-ski": {
   "nimi": "Piste di Ounasvaara",
   "tieto": "10 piste e piste da fondo accanto al centro di Rovaniemi. Il prezzo è dello skipass giornaliero."
  },
  "lev-ski-resort": {
   "nimi": "Piste di Levi",
   "tieto": "44 piste e 230 km di piste da fondo. Alcune sono aperte la sera."
  },
  "lev-bike-park": {
   "nimi": "Levi Bike Park",
   "tieto": "L’impianto porta su la bici. Ci sono percorsi per principianti ed esperti."
  },
  "yll-ski-resort": {
   "nimi": "Piste di Ylläs",
   "tieto": "63 piste, la più lunga di 3 km. Ci sono circa 300 km di piste da fondo."
  },
  "yll-pallas-hike": {
   "nimi": "Parco nazionale Pallas-Yllästunturi",
   "tieto": "Sentieri segnati tra fjell, boschi e torbiere."
  },
  "saa-gold-panning": {
   "nimi": "Museo dell’oro a Tankavaara",
   "tieto": "Si cerca l’oro e si tiene quello che si trova."
  },
  "saa-uk-national-park": {
   "nimi": "Parco nazionale Urho Kekkonen",
   "tieto": "Gite di un giorno e lunghi trekking. I rifugi aperti sono gratuiti."
  },
  "ina-siida-museum": {
   "nimi": "Museo sami Siida",
   "tieto": "Il museo racconta i Sami e la natura del nord. Calcoli mezza giornata."
  },
  "ina-pielpajärvi": {
   "nimi": "Chiesa di Pielpajärvi",
   "tieto": "La chiesa è del 1760. Ci si arriva a piedi o sugli sci, 4,5 km nel bosco."
  },
  "ruk-ski-resort": {
   "nimi": "Piste di Ruka",
   "tieto": "41 piste e 22 impianti. Alcune piste sono aperte la sera."
  },
  "ruk-karhunkierros": {
   "nimi": "Karhunkierros",
   "tieto": "Un trekking di 81 km nel parco nazionale di Oulanka. L’anello di 12 km richiede un giorno."
  },
  "pos-riisitunturi": {
   "nimi": "Parco nazionale Riisitunturi",
   "tieto": "Gli alberi innevati sono al meglio da gennaio a marzo."
  },
  "pos-korouoma": {
   "nimi": "Gola di Korouoma",
   "tieto": "In inverno sulle pareti ci sono cascate ghiacciate alte fino a 40 m."
  },
  "pos-pentik": {
   "nimi": "Centro culturale Pentik-mäki",
   "tieto": "Ceramiche, musei e un caffè nel centro di Posio."
  },
  "tor-snowcastle": {
   "nimi": "Sala di neve di Kemi",
   "tieto": "Sculture e scivolo di ghiaccio al coperto. Aperta tutto l’anno."
  },
  "tor-whitefish-festival": {
   "nimi": "Rapide di Kukkolankoski",
   "tieto": "In estate si vede pescare il coregone con il retino."
  },
  "tor-green-zone": {
   "nimi": "Green Zone Golf",
   "tieto": "Nello stesso giro si gioca in Finlandia e in Svezia."
  },
  "pyh-amethyst-mine": {
   "nimi": "Miniera di ametiste di Lampivaara",
   "tieto": "Si scava da soli e si tiene una pietra. Il prezzo è dall’ingresso della miniera."
  },
  "pyh-national-park": {
   "nimi": "Parco nazionale Pyhä-Luosto",
   "tieto": "La gola di Isokuru è profonda circa 220 m. Il sentiero ha scale e passerelle."
  },
  "pyh-ski-resort": {
   "nimi": "Piste di Pyhä",
   "tieto": "Il dislivello è di 280 m. Piste dolci per i bambini, gobbe per gli esperti."
  },
  "kem-suomu-ski": {
   "nimi": "Piste di Suomu",
   "tieto": "10 piste a circa 40 minuti da Kemijärvi. Il prezzo è dello skipass giornaliero."
  },
  "kem-santas-village": {
   "nimi": "Santa’s Little Village",
   "tieto": "Babbo Natale e un piccolo hotel di tronchi sul lago a Kemijärvi."
  }
 },
 "maksuton": "Ingresso gratuito"
};
export default t;
