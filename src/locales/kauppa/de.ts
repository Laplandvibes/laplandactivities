import type { KauppaTekstit } from '../kauppa';

/** Retkikaupan tekstit: de. Avaimet selittää locales/kauppa.ts, retkien nimet ovat tuotenumerolla (data/kauppa.ts). */
const t: KauppaTekstit = {
 "mita": "Was",
 "missa": "Wo",
 "milloin": "Wann",
 "hinta": "Höchstpreis",
 "kaikkiLajit": "Alle Touren",
 "kokoLappi": "Ganz Lappland",
 "milloinVain": "Jederzeit",
 "eiRajaa": "Keine Grenze",
 "nayta": {
  "yksi": "{n} Tour",
  "monta": "{n} Touren"
 },
 "retkia": {
  "yksi": "{n} Tour",
  "monta": "{n} Touren"
 },
 "jarjestys": "Sortieren",
 "jarj": {
  "best": "Empfohlen",
  "popular": "Am beliebtesten",
  "price": "Günstigste zuerst",
  "time": "Kürzeste zuerst"
 },
 "kesto": "Dauer",
 "kestot": {
  "all": "Jede Dauer",
  "short": "Bis 2 h",
  "half": "2–5 h",
  "day": "Über 5 h"
 },
 "lajinRetkia": {
  "husky": {
   "yksi": "{n} Huskytour",
   "monta": "{n} Huskytouren"
  },
  "reindeer": {
   "yksi": "{n} Rentiertour",
   "monta": "{n} Rentiertouren"
  },
  "snowmobile": {
   "yksi": "{n} Schneemobiltour",
   "monta": "{n} Schneemobiltouren"
  },
  "aurora": {
   "yksi": "{n} Polarlichttour",
   "monta": "{n} Polarlichttouren"
  },
  "snowshoe": {
   "yksi": "{n} Schneeschuhtour",
   "monta": "{n} Schneeschuhtouren"
  },
  "skiing": {
   "yksi": "{n} Skitour",
   "monta": "{n} Skitouren"
  },
  "fishing": {
   "yksi": "{n} Angeltour",
   "monta": "{n} Angeltouren"
  },
  "sauna": {
   "yksi": "{n} Saunaerlebnis",
   "monta": "{n} Saunaerlebnisse"
  },
  "food": {
   "yksi": "{n} Essenserlebnis",
   "monta": "{n} Essenserlebnisse"
  },
  "culture": {
   "yksi": "{n} Kulturtour",
   "monta": "{n} Kulturtouren"
  },
  "ice": {
   "yksi": "{n} Tour auf Eis und Schnee",
   "monta": "{n} Touren auf Eis und Schnee"
  },
  "nature": {
   "yksi": "{n} Naturtour",
   "monta": "{n} Naturtouren"
  }
 },
 "kuussa": "im {kk}",
 "kestoRajana": "Dauer {x}",
 "hintaRajana": "Preis bis {x} €",
 "tyhjenna": "Auswahl löschen",
 "lajit": "Art der Tour wählen",
 "kysy": {
  "mita": "Was möchten Sie machen?",
  "missa": "Wohin reisen Sie?",
  "milloin": "Wann kommen Sie?",
  "kesto": "Wie lang soll die Tour sein?",
  "hinta": "Was darf es kosten?"
 },
 "sulje": "Schließen",
 "naytaX": "{x} anzeigen",
 "naytaLahimmat": "Ähnliche Touren anzeigen",
 "lahin": "Zu dieser Auswahl gibt es keine Tour. Hier sind die ähnlichsten ohne {x}.",
 "luovuttu": {
  "max": "Preisgrenze",
  "time": "Dauer",
  "month": "Monat",
  "place": "Ort",
  "kind": "Art"
 },
 "ja": "und",
 "hintarajasta": "Enthalten sind nur Touren, deren Preis wir gelesen haben.",
 "lisatieto": {
  "ajat": "Selbst fahren",
  "lounas": "Mit Mittagessen",
  "juoma": "Heißgetränk",
  "grilli": "Gegrilltes",
  "aamiainen": "Frühstück",
  "maistiaiset": "Vier Kostproben",
  "ryhma8": "Max. 8 Gäste",
  "kuljetus": "Mit Transfer",
  "alle7": "Unter 7 gratis",
  "paiva": "Ganzer Tag"
 },
 "ikaraja": "Ab {n} Jahren",
 "alkaen": "ab",
 "henkilo": "pro Person",
 "valitseKesto": "Dauer wählen",
 "varaa": "Buchen",
 "katsoHinta": "Preis ansehen und buchen",
 "varaaNimi": "Auf GetYourGuide buchen, {nimi}",
 "katso": "Ansehen",
 "omatJohdanto": "Das Unternehmen verkauft und veranstaltet die Tour selbst.",
 "vastaa24": "Antwort in 24 Stunden.",
 "muutOtsikko": "Weitere Touren",
 "muutJohdanto": "Buchung bei GetYourGuide. Werbelinks.",
 "omatEnsin": "Touren, die Sie direkt beim Veranstalter buchen, stehen oben.",
 "kutsu": "Bieten Sie hier Touren an?",
 "kutsuLinkki": "Ihre Tour oben in die Liste",
 "lisaa": "Mehr Touren anzeigen",
 "kaikki": "Alle {n} Touren ansehen",
 "katsoRetket": "Touren {missa} ansehen",
 "katsoPaikanRetket": "Touren {missa} ansehen",
 "yovy": "Übernachten {missa}",
 "kohde": {
  "johdanto": "Wählen Sie eine Art, dann sehen Sie nur diese Touren.",
  "kesalla": "Im Sommer",
  "talvella": "Im Winter",
  "loputTalvella": {
   "yksi": "Noch eine Wintertour anzeigen",
   "monta": "Die übrigen {n} Wintertouren anzeigen"
  },
  "loputKesalla": {
   "yksi": "Noch eine Sommertour anzeigen",
   "monta": "Die übrigen {n} Sommertouren anzeigen"
  },
  "nahtavaa": "Sehenswertes {missa}",
  "nahtavaaJohdanto": "Orte {missa}, die Sie ohne Tour besuchen können.",
  "sivulle": "Offizielle Seite öffnen",
  "ennenMatkaa": "Was Sie {missa} wann machen können",
  "milloin": "Winter und Sommer",
  "perille": "Anreise und unterwegs",
  "yot": "Wie viele Nächte?",
  "vinkit": "Tipps für vor Ort"
 },
 "muitaAktiviteetteja": "Weitere Aktivitäten ansehen",
 "joistaValita": "{x} zur Auswahl",
 "alaviite": "Die Preise wurden am {pvm} bei GetYourGuide gelesen und enthalten keine Sonderangebote. Sie buchen dort und sehen den Endpreis und freie Termine, bevor Sie bezahlen. Das Foto zeigt die Art der Tour, nicht immer genau diese Tour.",
 "laji": {
  "husky": "Husky",
  "reindeer": "Rentiere",
  "snowmobile": "Schneemobil",
  "aurora": "Polarlicht",
  "snowshoe": "Schneeschuhe",
  "skiing": "Langlauf",
  "fishing": "Angeln",
  "sauna": "Sauna",
  "food": "Essen",
  "culture": "Kultur",
  "ice": "Eis und Schnee",
  "nature": "Natur"
 },
 "paikka": {
  "rovaniemi": "Rovaniemi",
  "levi": "Levi",
  "yllas": "Ylläs",
  "saariselka": "Saariselkä",
  "inari": "Inari",
  "ruka": "Ruka",
  "posio": "Posio",
  "tornio": "Tornio und Kemi",
  "pyha-luosto": "Pyhä und Luosto",
  "kilpisjarvi": "Kilpisjärvi",
  "kirkkoniemi": "Kirkenes"
 },
 "sijat": {
  "lappi": {
   "missa": "in Lappland",
   "minne": "nach Lappland",
   "kenen": "Lappland"
  },
  "rovaniemi": {
   "missa": "in Rovaniemi",
   "minne": "nach Rovaniemi",
   "kenen": "Rovaniemi"
  },
  "levi": {
   "missa": "in Levi",
   "minne": "nach Levi",
   "kenen": "Levi"
  },
  "yllas": {
   "missa": "in Ylläs",
   "minne": "nach Ylläs",
   "kenen": "Ylläs"
  },
  "saariselka": {
   "missa": "in Saariselkä",
   "minne": "nach Saariselkä",
   "kenen": "Saariselkä"
  },
  "inari": {
   "missa": "in Inari",
   "minne": "nach Inari",
   "kenen": "Inari"
  },
  "ruka": {
   "missa": "in Ruka",
   "minne": "nach Ruka",
   "kenen": "Ruka"
  },
  "posio": {
   "missa": "in Posio",
   "minne": "nach Posio",
   "kenen": "Posio"
  },
  "tornio": {
   "missa": "in Tornio und Kemi",
   "minne": "nach Tornio und Kemi",
   "kenen": "Tornio und Kemi"
  },
  "pyha-luosto": {
   "missa": "in Pyhä und Luosto",
   "minne": "nach Pyhä und Luosto",
   "kenen": "Pyhä und Luosto"
  },
  "kilpisjarvi": {
   "missa": "in Kilpisjärvi",
   "minne": "nach Kilpisjärvi",
   "kenen": "Kilpisjärvi"
  },
  "kirkkoniemi": {
   "missa": "in Kirkenes",
   "minne": "nach Kirkenes",
   "kenen": "Kirkenes"
  }
 },
 "otsikko": "{x} {missa}",
 "otsikkoKk": "{x} {missa} {kk}",
 "lahto": "ab {p}",
 "pilkku": ", ",
 "lista": {
  "title": "Touren in Lappland. Husky-, Rentier- und Polarlichttouren vergleichen",
  "description": "Touren in Lappland nach Art, Ort, Monat und Preis finden. Huskys, Rentiere, Schneemobile, Polarlichter und Angeln in einer Liste.",
  "h1": "Touren in Lappland",
  "lead": "Grenzen Sie die Touren nach Art, Ort, Monat und Preis ein."
 },
 "opas": {
  "valinta": "So wählen Sie",
  "milloin": "Wann lohnt es sich?",
  "mukaan": "Das nehmen Sie mit",
  "kalastus": "Angelkarten und Regeln ansehen"
 },
 "oppaat": {
  "otsikko": "Ratgeber nach Art",
  "johdanto": "Lesen Sie vor der Buchung, was auf der Tour passiert und wann sich die Reise lohnt."
 },
 "mitaHuomenna": "Was geht morgen?",
 "seuraavatVapaat": "Nächste freie Touren",
 "vapaana": {
  "yksi": "{n} freier Termin {paikka}, Preis {x}",
  "monta": "{n} freie Termine {paikka} ab {x}"
 },
 "eiLahtoja": "Wir sehen keine freien Termine {missa}. Der nächste Ort, für den wir sie sehen, ist {lahin}.",
 "tuisku": {
  "teksti": "Vergleichen Sie die Preise für Huskytouren und buchen Sie gleich.",
  "nappi": "Huskytouren ansehen",
  "huom": "Tuisku ist eine KI-Figur von LaplandVibes."
 },
 "missat": {
  "Ivalo": "Ivalo",
  "Kirkkoniemi": "Kirkenes",
  "Kirkkoniemi, Norja": "Kirkenes, Norwegen",
  "Inari": "Inari",
  "Luosto": "Luosto",
  "Kemi": "Kemi",
  "Tornio ja Haaparanta": "Tornio und Haparanda",
  "Posio": "Posio",
  "Ranua": "Ranua"
 },
 "ryhmat": {
  "adventure": {
   "kelkka": {
    "nimi": "Schneemobile",
    "lause": "Sie fahren hinter dem Guide durch Wald oder Fjäll.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Schneemobiltour",
     "monta": "{n} Schneemobiltouren"
    }
   },
   "pilkki": {
    "nimi": "Eisangeln",
    "lause": "Der Guide bohrt das Loch und kocht Kaffee am Feuer.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Eisangeltour",
     "monta": "{n} Eisangeltouren"
    }
   },
   "murtaja": {
    "nimi": "Eisbrecher und Eisfloating",
    "lause": "Im Überlebensanzug treiben Sie trocken im Eis.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Tour ins Eis",
     "monta": "{n} Touren ins Eis"
    }
   },
   "putous": {
    "nimi": "Eisfälle von Korouoma",
    "lause": "Sie gehen in eine Schlucht mit gefrorenen Wasserfällen.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Tour zu den Eisfällen",
     "monta": "{n} Touren zu den Eisfällen"
    }
   },
   "karting": {
    "nimi": "Eiskarting",
    "lause": "Mit Spikes auf einer Eisbahn.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Eiskarting-Fahrt",
     "monta": "{n} Eiskarting-Fahrten"
    }
   }
  },
  "animals": {
   "husky": {
    "nimi": "Huskys",
    "lause": "Selbst lenken oder mitfahren.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Huskytour",
     "monta": "{n} Huskytouren"
    }
   },
   "poro": {
    "nimi": "Rentiere",
    "lause": "Rentierfarmen und Schlittenfahrten.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Rentiertour",
     "monta": "{n} Rentiertouren"
    }
   },
   "elainpuisto": {
    "nimi": "Wildpark Ranua",
    "lause": "Eisbären, Luchse und Vielfraße.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Tour in den Wildpark",
     "monta": "{n} Touren in den Wildpark"
    }
   }
  },
  "northern-lights": {
   "auto": {
    "nimi": "Mit Auto oder Bus",
    "lause": "Der Guide sucht den besten Platz des Abends.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Tour mit Auto oder Bus",
     "monta": "{n} Touren mit Auto oder Bus"
    }
   },
   "kamera": {
    "nimi": "Mit Kamera",
    "lause": "Fototour mit Guide.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Fototour",
     "monta": "{n} Fototouren"
    }
   },
   "kelkka": {
    "nimi": "Mit dem Schneemobil",
    "lause": "Abendsafari durch Wald und Fjäll.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Polarlichttour mit Schneemobil",
     "monta": "{n} Polarlichttouren mit Schneemobil"
    }
   },
   "rauhassa": {
    "nimi": "In Ruhe",
    "lause": "Am Feuer, in der Sauna, im Schlitten oder auf Schneeschuhen.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} ruhiger Polarlichtabend",
     "monta": "{n} ruhige Polarlichtabende"
    }
   }
  },
  "winter-sports": {
   "rinteet": {
    "nimi": "Skifahren",
    "lause": "Die Skigebiete Lapplands.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Skigebiet",
     "monta": "{n} Skigebiete"
    }
   },
   "lumikengat": {
    "nimi": "Schneeschuhe",
    "lause": "Mit Guide in Wald und Fjäll.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Schneeschuhtour",
     "monta": "{n} Schneeschuhtouren"
    }
   },
   "hiihto": {
    "nimi": "Langlauf",
    "lause": "Anfängerkurs oder ein Tag in der Wildnis.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Skitour",
     "monta": "{n} Skitouren"
    }
   },
   "pyora": {
    "nimi": "Fatbike",
    "lause": "Mit breiten Reifen durch den Schneewald.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Radtour",
     "monta": "{n} Radtouren"
    }
   }
  },
  "wellness": {
   "sauna": {
    "nimi": "Sauna und Eisbaden",
    "lause": "Rauchsauna, Eissauna oder private Sauna.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Saunaerlebnis",
     "monta": "{n} Saunaerlebnisse"
    }
   },
   "kellunta": {
    "nimi": "Eisfloating",
    "lause": "Im Überlebensanzug mitten im Eis.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Eisfloating-Tour",
     "monta": "{n} Eisfloating-Touren"
    }
   }
  },
  "culture": {
   "joulupukki": {
    "nimi": "Weihnachtsmann",
    "lause": "Das Dorf mit Guide, Huskys oder Rentieren.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Tour ins Weihnachtsmanndorf",
     "monta": "{n} Touren ins Weihnachtsmanndorf"
    }
   },
   "lumi": {
    "nimi": "Aus Schnee gebaut",
    "lause": "Schneehotel und Snowman World.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Schneewelt",
     "monta": "{n} Schneewelten"
    }
   },
   "museo": {
    "nimi": "Museen und Amethyste",
    "lause": "Arktikum, Korundi, Siida und die Mine in Luosto.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Museum oder Führung",
     "monta": "{n} Museen und Führungen"
    }
   },
   "kohteet": {
    "nimi": "Auf eigene Faust",
    "lause": "Orte, für die Sie keine Tour brauchen.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Ort",
     "monta": "{n} Orte"
    }
   }
  },
  "food": {
   "tuli": {
    "nimi": "Essen in der Wildnis",
    "lause": "Abendessen oder Kostproben mitten in der Natur.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Essen in der Wildnis",
     "monta": "{n} Essen in der Wildnis"
    }
   },
   "poyta": {
    "nimi": "Am gedeckten Tisch",
    "lause": "Abendessen oder ein Rundgang durch Restaurants.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Essenserlebnis",
     "monta": "{n} Essenserlebnisse"
    }
   },
   "rapu": {
    "nimi": "Königskrabbe",
    "lause": "In Kirkenes auf der norwegischen Seite.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Königskrabbentour",
     "monta": "{n} Königskrabbentouren"
    }
   }
  },
  "summer": {
   "puistot": {
    "nimi": "Nationalparks",
    "lause": "Wandern, Rad fahren oder golfen auf eigene Faust.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Ort",
     "monta": "{n} Orte"
    }
   },
   "vesi": {
    "nimi": "Auf dem Wasser",
    "lause": "Paddeln oder per Boot Königskrabben fangen.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Tour auf dem Wasser",
     "monta": "{n} Touren auf dem Wasser"
    }
   },
   "patikka": {
    "nimi": "Wandern",
    "lause": "Korouoma und Auttiköngäs mit Guide.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Wanderung",
     "monta": "{n} Wanderungen"
    }
   }
  },
  "fishing": {
   "pilkki": {
    "nimi": "Eisangeln",
    "lause": "Der Guide bringt die Ausrüstung auf den See.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Eisangeltour",
     "monta": "{n} Eisangeltouren"
    }
   },
   "kelkka": {
    "nimi": "Mit dem Schneemobil angeln",
    "lause": "Schneemobiltour mit Halt zum Eisangeln.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Schneemobil- und Angeltour",
     "monta": "{n} Schneemobil- und Angeltouren"
    }
   },
   "rapu": {
    "nimi": "Königskrabbe",
    "lause": "In Kirkenes auf der norwegischen Seite.",
    "nappi": "{x} anzeigen",
    "retkia": {
     "yksi": "{n} Königskrabbentour",
     "monta": "{n} Königskrabbentouren"
    }
   }
  }
 },
 "paikatTeksti": {
  "winter-sports": {
   "otsikko": "Die Skigebiete Lapplands",
   "johdanto": "Offene Pisten, Skipässe und Verleih finden Sie auf der Seite des Skigebiets."
  },
  "culture": {
   "otsikko": "Auf eigene Faust besuchen",
   "johdanto": "Öffnungszeiten und Karten finden Sie auf der Seite des Ortes."
  },
  "summer": {
   "otsikko": "Sommer ohne Guide",
   "johdanto": "Nationalparks kosten keinen Eintritt. Preise für Golf und Bikepark stehen auf deren Seiten."
  }
 },
 "nimet": {
  "462526": "Huskyfahrt im Weihnachtsmanndorf",
  "462648": "Huskyfahrt 5 km und Besuch im Kennel",
  "437502": "Huskysafari am Tag",
  "654057": "Huskyfahrt 5 km in Levi",
  "1107156": "Huskysafari mit Imbiss am Feuer",
  "1107191": "Huskyfahrt für Familien, 2,5 km",
  "331216": "Huskyabenteuer 6 km, selbst lenken",
  "239642": "Huskysafari 1–20 km, Strecke wählbar",
  "404447": "Huskysafari 7 km, selbst lenken",
  "453311": "Huskysafari mit Guide, selbst lenken",
  "510769": "Huskysafari in den Wäldern von Levi",
  "853272": "Huskysafari 10 km und Besuch im Kennel",
  "673126": "Huskysafari 5 km und Besuch auf der Farm",
  "901372": "Huskyfahrt und Heißgetränk",
  "828814": "Husky- und Rentierfahrt im Weihnachtsmanndorf",
  "503967": "Husky- und Rentierfahrt auf einer Tour",
  "986260": "Husky, Rentier und Schneemobil auf einer Tour",
  "320613": "Huskys, Rentiere und Schneemobilfahrt",
  "1272707": "Riisitunturi, Huskyfahrt 10 km und Mittagessen",
  "300556": "Rentierfarm und Schlittenfahrt",
  "1106609": "Rentierfahrt, Imbiss und Märchenstunde",
  "908250": "Besuch auf einer Rentierfarm",
  "805244": "Polarlichter im Rentierschlitten",
  "301148": "Rentiere, Huskys und Weihnachtsmanndorf",
  "509765": "Ganzer Tag mit dem Schneemobil in der Wildnis",
  "1107299": "Schneemobilsafari mit Imbiss am Feuer",
  "790865": "Schneemobilsafari im Fjäll",
  "96006": "Schneemobilsafari in Ylläs, ganzer Tag",
  "699161": "Schneemobilsafari auf neuen Schneemobilen",
  "330931": "Schneemobilsafari in die Wildnis, ganzer Tag",
  "54455": "Leichte Schneemobilsafari in Rovaniemi",
  "527869": "Geführtes Schneemobilabenteuer in der Wildnis",
  "404705": "Schneemobilsafari, Eisangeln und Mittagessen",
  "404689": "Leichte Schneemobilsafari in die Natur",
  "478499": "Schneemobilsafari in der Natur von Levi",
  "593867": "Schneemobilsafari im Fjäll von Levi",
  "997691": "Schneemobilsafari in Lapplands Dörfer",
  "1289642": "Schneemobilsafari und Eisangeln für Familien",
  "476219": "Schneemobilabenteuer und Eisangeln",
  "1163689": "Schneemobiltour im Wald in kleiner Gruppe",
  "514130": "Schneemobilfahrt und heiße Getränke",
  "516799": "Abendtour mit Schneemobil, Feuer und Imbiss",
  "1139451": "Mit dem Schneemobil zum Eisangeln auf dem Inarisee",
  "788580": "Schneemobilsafari zum Dreiländereck",
  "606672": "Panoramasafari mit dem Schneemobil",
  "1385664": "Zwei Tage Schneemobil mit Nacht in der Wildnis",
  "1120706": "Polarlichtsuche mit dem Schneemobil",
  "672280": "Polarlicht-Fototour in Ylläs",
  "1134130": "Polarlichter auf Schneeschuhen",
  "492901": "Polarlichttour ab Rovaniemi",
  "693623": "Polarlichttour ab Levi",
  "600186": "Polarlichter und Sterne durchs Teleskop",
  "1220978": "Polarlicht-Fototour in Levi",
  "762238": "Polarlichter und Imbiss am Feuer",
  "826892": "Polarlicht-Fototour in Saariselkä",
  "820274": "Polarlichtjagd mit Schneemobilen",
  "863793": "Polarlichttour ab Inari",
  "407158": "Polarlichttour mit dem Schneemobil",
  "301248": "Polarlichtsafari mit Schneemobil und Lagerfeuer",
  "192594": "Polarlichter, Sauna und Grillessen",
  "97047": "Auf Schneeschuhen in den alten Wald",
  "183797": "Schneeschuhtour in der Natur von Rovaniemi",
  "1100044": "Schneeschuhtour zum Kellostapuli mit Mittagessen",
  "800450": "Schneeschuhtour im Urho-Kekkonen-Nationalpark",
  "1167711": "Schneeschuhtour im Muotkatunturi",
  "521039": "Langlauf für Anfänger",
  "97059": "Geführte Skitour in die Wildnis mit Mittagessen",
  "195392": "Eisangeln in Rovaniemi",
  "468799": "Eisangeln auf einem gefrorenen See",
  "539112": "Eisangeltour auf dem See",
  "865688": "Eisangeln in Saariselkä",
  "1187391": "Eisangeln in Ruka",
  "896901": "Eisangeltour mit Schneemobilen",
  "1158887": "Königskrabbensafari nach Kirkenes",
  "1200620": "Königskrabben mit dem Boot in Kirkenes",
  "540471": "Traditionelle Sauna und Eisbaden",
  "1167518": "Rauchsauna und Eissauna",
  "675809": "Private Sauna, Eisbad und Abendessen in der Wildnis",
  "454802": "Arctic SnowHotel und Schneesauna",
  "1101825": "Kulinarischer Rundgang in Rovaniemi, vier Kostproben",
  "834694": "Abendessen vom Küchenchef in der Wildnis",
  "823102": "Kostproben am Feuer in der Kota",
  "1205230": "Drei-Gänge-Menü mit Zutaten aus Kuusamos Natur",
  "672688": "Abendessen im Glasiglu",
  "404948": "Snowman World, Eintrittskarte",
  "302863": "Besuch im Arctic SnowHotel",
  "833435": "Arktikum, Eintrittskarte",
  "434430": "Weihnachtsmanndorf mit Guide und Mittagessen",
  "1074394": "Eine Nacht im Arctic SnowHotel",
  "833481": "Kunstmuseum Korundi, Eintrittskarte",
  "1205565": "Alvar Aaltos Rovaniemi mit Guide",
  "1391922": "Sámi-Museum Siida und das Dorf Inari",
  "1073428": "Ausflug zur Amethystmine in Luosto",
  "486232": "Eisfloating in Rovaniemi",
  "311913": "Eiskarting in Rovaniemi",
  "495459": "Eiskarting in Levi",
  "97086": "Eisfloating im Ylläsjärvi",
  "504004": "Eisbrecher Sampo und Eisfloating",
  "727868": "Eisbrecher Sampo ab Tornio oder Haparanda",
  "727384": "Eisbrecher Arktis und Eisfloating",
  "349531": "Schlucht und Eisfälle von Korouoma",
  "495118": "Eisfälle von Korouoma und Grillen",
  "462678": "Eisfälle von Korouoma mit Profifotos",
  "830206": "Eisfälle von Korouoma und Mittagessen am Feuer",
  "439000": "Ein Tag am Riisitunturi mit Mittagessen",
  "786889": "Wildpark Ranua mit Transfer",
  "515201": "Fatbike-Tour im Schneewald",
  "388479": "Ganztägige Kanutour",
  "1231030": "Wanderung nach Korouoma und Auttiköngäs",
  "1391700": "Kajaktour, Auttiköngäs und Korouoma"
 },
 "tanaan": {
  "otsikko": "Was geht heute?",
  "johdanto": "Drei Touren mit freien Plätzen. Wählen Sie einen Ort oder nutzen Sie Ihren Standort.",
  "paikat": {
   "rovaniemi": {
    "nimi": "Rovaniemi",
    "missa": "in Rovaniemi",
    "mista": "Rovaniemi Zentrum"
   },
   "levi": {
    "nimi": "Levi",
    "missa": "in Levi",
    "mista": "Levi Zentrum"
   },
   "yllas": {
    "nimi": "Ylläs",
    "missa": "in Ylläs",
    "mista": "Äkäslompolo"
   },
   "ruka": {
    "nimi": "Ruka",
    "missa": "in Ruka",
    "mista": "Ruka Zentrum"
   },
   "pyha": {
    "nimi": "Pyhä",
    "missa": "in Pyhä",
    "mista": "Pyhätunturi"
   }
  },
  "valitse": "Ort wählen",
  "lahella": "In meiner Nähe",
  "haetaan": "Standort wird gesucht",
  "eiLupaa": "Ihr Standort wurde nicht gefunden. Wählen Sie einen Ort.",
  "kaukana": "In Ihrer Nähe gibt es keine Abfahrtsorte. Wählen Sie einen Ort.",
  "syy": {
   "edullisin": "Günstigste",
   "saa": "Passt zum Wetter",
   "lapset": "Mit Kindern",
   "ensin": "Startet zuerst"
  },
  "halvin": "Günstigste freie Tour",
  "kaikenikaisille": "Für jedes Alter geeignet",
  "ikaraja": "Ab {n} Jahren",
  "tyyni": "Windstill und {x}",
  "eiTuulta": "Kein starker Wind, {x}",
  "selkea": "Klar und {x}",
  "pakkanen": "Strenger Frost, {x}",
  "tuuli": "Wind {n} m/s und {x}",
  "tuuliMetsa": "Wind {n} m/s, die Strecke liegt im Schutz des Waldes",
  "sade": "Schnee oder Regen erwartet, {x}",
  "revontulet": "{n} % Chance auf Polarlichter",
  "pakkasta": {
   "yksi": "{n} Grad unter null",
   "monta": "{n} Grad unter null"
  },
  "lamminta": {
   "yksi": "{n} Grad über null",
   "monta": "{n} Grad über null"
  },
  "nolla": "null Grad",
  "taivas": {
   "selkea": "klar",
   "puoli": "teils bewölkt",
   "pilvi": "bewölkt"
  },
  "nyt": "Gerade sind es {x} {paikka}.",
  "nytTaivas": "Gerade sind es {x} {paikka}, und es ist {taivas}.",
  "tanaan": "Heute",
  "huomenna": "Morgen",
  "klo": "um {x}",
  "kestoJaMatka": "Dauer {x}, {matka}",
  "vapaana": "Frei",
  "paikkaa": {
   "yksi": "{n} Platz",
   "monta": "{n} Plätze"
  },
  "paikkoja": "Plätze",
  "tilaa": "verfügbar",
  "lahtoKeskustasta": "Abfahrt ab {x}",
  "matkaPaikasta": "etwa {matka} von {x}",
  "matkaSinusta": "etwa {matka} von Ihnen",
  "tarjollaTanaanYksi": "Heute ist {n} Termin frei.",
  "tarjollaTanaan": "Heute sind {n} Termine frei.",
  "tarjollaHuomenna": "Heute gibt es keine freien Termine mehr, morgen {n}.",
  "tarjollaMyohemmin": "Heute und morgen gibt es keine freien Termine. Hier sind die nächsten.",
  "eiMitaan": "Hier gibt es in den nächsten sieben Tagen keine freien Termine.",
  "virhe": "Die freien Termine konnten gerade nicht gelesen werden.",
  "listaan": "Alle Touren ansehen",
  "luettu": "Die freien Plätze wurden {x} in den Kalendern der Veranstalter gelesen. Sie buchen bei GetYourGuide und sehen dort den Endpreis und freie Termine, bevor Sie bezahlen. Wettervorhersage vom Finnischen Meteorologischen Institut.",
  "saannot": [
   "Enthalten sind Touren, deren Kalender freie Plätze zeigt. Die Angabe ist höchstens 15 Minuten alt, und bis zur Abfahrt sind es mindestens anderthalb Stunden.",
   "Ein Preis erscheint, wenn er im Kalender des Veranstalters und auf der Buchungsseite gleich ist. Die günstigste Tour ist die billigste davon.",
   "Mit Kindern bedeutet ein Mindestalter von höchstens 6 Jahren, höchstens 3 Stunden Dauer und Abfahrt am Tag.",
   "Was zum Wetter passt, wählen wir nach der Vorhersage für die Zeit der Tour. Bei Wind und strengem Frost kommen kurze Touren im Wald zuerst. Eine Polarlichttour ist nur dabei, wenn die Chance mindestens 25 Prozent beträgt.",
   "Einen Platz in diesem Bereich kann man nicht kaufen."
  ],
  "naotsikko": "So wählen wir aus",
  "hintaVaraussivulla": "Den Preis sehen Sie auf der Buchungsseite.",
  "nosto": "Drei freie Touren für das Wetter, den Preis und Kinder",
  "henkilo": "pro Person",
  "varaa": "Buchen",
  "varaaNimi": "Auf GetYourGuide buchen, {nimi}",
  "nostoTanaan": {
   "yksi": "{n} freier Termin {paikka}, Preis {x}",
   "monta": "{n} freie Termine {paikka} ab {x}"
  },
  "nostoHuomenna": {
   "yksi": "{n} freier Termin {paikka}, Preis {x}",
   "monta": "{n} freie Termine {paikka} ab {x}"
  }
 },
 "rivit": {
  "rovaniemi": [
   "Huskys, Rentiere, Schneemobile und Polarlichter von November bis März.",
   "Die Nächte sind hell. Im September färbt sich der Herbst, und die Polarlichter kehren zurück.",
   "Der Flug ab Helsinki dauert 1 h 20 min. Der Nachtzug kommt morgens an.",
   "2–3 Nächte reichen für das Weihnachtsmanndorf, eine lange Tour und die Polarlichter."
  ],
  "levi": [
   "44 Pisten, Huskys, Schneemobile und Rentierfarmen. Der Slalom-Weltcup ist im November.",
   "Die Gondel bringt Radfahrer und Wanderer auf das Fjäll. Golf spielt man auch nachts.",
   "15 min vom Flughafen Kittilä. Im Ort gehen Sie überall zu Fuß.",
   "3–5 Nächte, wenn Sie Ski fahren und eine Tour machen möchten."
  ],
  "yllas": [
   "63 Pisten und etwa 300 km Loipen. Die Orte sind dunkel, daher sieht man Polarlichter gut.",
   "Wandern Sie im Nationalpark. Im September färbt sich der Herbst.",
   "35 min vom Flughafen Kittilä nach Ylläsjärvi und 50 min nach Äkäslompolo.",
   "Mindestens 3 Nächte. Im März gibt es viel Schnee und lange Tage."
  ],
  "saariselka": [
   "Polarlichter, Schneemobiltouren in die Wildnis und eine Rauchsauna in Kiilopää.",
   "Der Nationalpark beginnt am Ortsrand. In Tankavaara können Sie Gold waschen.",
   "25 km vom Flughafen Ivalo. Im Ort gehen Sie überall zu Fuß.",
   "3 Nächte reichen für eine lange Tour, die Polarlichter und die Rauchsauna."
  ],
  "inari": [
   "Dunkler Himmel für Polarlichter.",
   "Bootsfahrten auf dem Inarisee von Juni bis September.",
   "45 min vom Flughafen Ivalo. Ein Auto ist nützlich.",
   "Das Museum Siida dauert einen halben Tag. Viele besuchen auf derselben Reise auch Saariselkä."
  ],
  "ruka": [
   "41 Pisten, meist von Oktober bis Mai geöffnet.",
   "Bären beobachtet man aus der Hütte, und der Karhunkierros ist 81 km lang.",
   "27 km vom Flughafen Kuusamo, mit dem Auto eine halbe Stunde.",
   "Die 12-km-Runde des Karhunkierros dauert einen Tag. Bärenhütten Monate vorher buchen."
  ],
  "posio": [
   "Die Bäume am Riisitunturi sind von Januar bis März voller Schnee.",
   "Wandern Sie in Korouoma oder auf den Riisitunturi mit Blick auf die Seen.",
   "Sie brauchen ein Auto. Etwa 2 h ab Rovaniemi und etwa 1 h ab Ruka.",
   "Ein Tag reicht. Nehmen Sie Essen und Wasser mit, denn es gibt wenige Cafés."
  ],
  "tornio": [
   "Der Eisbrecher Sampo fährt von Dezember bis April.",
   "In Kukkolankoski wird Maräne mit dem Kescher gefischt, und Golf spielt man in zwei Ländern.",
   "Vom Flughafen Kemi-Tornio sind es 10 min nach Kemi und 25 min nach Tornio.",
   "1–2 Nächte reichen. Von Tornio gehen Sie zu Fuß über die Grenze nach Schweden."
  ],
  "pyha-luosto": [
   "Pyhä hat steile und flache Pisten. In Luosto fährt ein Schneezug zur Amethystmine.",
   "Gehen Sie in die Schlucht Isokuru, die etwa 220 m tief ist.",
   "Etwa 1,5 h vom Flughafen Rovaniemi. Zwischen den Orten fährt man eine halbe Stunde.",
   "2–3 Nächte reichen. Pyhä ist zum Skifahren da, Luosto zum Wandern."
  ]
 },
 "nahtavat": {
  "rov-santa-village": {
   "nimi": "Weihnachtsmanndorf",
   "tieto": "Sie treffen den Weihnachtsmann und überqueren den Polarkreis. Für jedes Alter."
  },
  "rov-arktikum": {
   "nimi": "Arktikum",
   "tieto": "Museum und Wissenschaftszentrum über Lapplands Geschichte und arktische Natur."
  },
  "rov-santapark": {
   "nimi": "SantaPark",
   "tieto": "Ein Weihnachtspark in einer Höhle unter der Erde. Gut für Familien."
  },
  "rov-ounasvaara-ski": {
   "nimi": "Pisten am Ounasvaara",
   "tieto": "10 Pisten und Loipen direkt neben dem Zentrum von Rovaniemi. Der Preis gilt für den Tagesskipass."
  },
  "lev-ski-resort": {
   "nimi": "Pisten in Levi",
   "tieto": "44 Pisten und 230 km Loipen. Einige Pisten sind abends geöffnet."
  },
  "lev-bike-park": {
   "nimi": "Levi Bike Park",
   "tieto": "Der Lift bringt das Rad nach oben. Es gibt Strecken für Anfänger und Geübte."
  },
  "yll-ski-resort": {
   "nimi": "Pisten am Ylläs",
   "tieto": "63 Pisten, die längste 3 km. Es gibt etwa 300 km Loipen."
  },
  "yll-pallas-hike": {
   "nimi": "Nationalpark Pallas-Yllästunturi",
   "tieto": "Markierte Wege führen über Fjäll, durch Wald und Moor."
  },
  "saa-gold-panning": {
   "nimi": "Goldmuseum in Tankavaara",
   "tieto": "Sie waschen Gold und behalten, was Sie finden."
  },
  "saa-uk-national-park": {
   "nimi": "Urho-Kekkonen-Nationalpark",
   "tieto": "Tagestouren und lange Wanderungen. Die offenen Hütten sind kostenlos."
  },
  "ina-siida-museum": {
   "nimi": "Sámi-Museum Siida",
   "tieto": "Das Museum erzählt von den Sámi und der Natur im Norden. Planen Sie einen halben Tag ein."
  },
  "ina-pielpajärvi": {
   "nimi": "Wildniskirche Pielpajärvi",
   "tieto": "Die Kirche ist von 1760. Man geht oder läuft auf Ski 4,5 km durch den Wald."
  },
  "ruk-ski-resort": {
   "nimi": "Pisten in Ruka",
   "tieto": "41 Pisten und 22 Lifte. Einige Pisten sind abends geöffnet."
  },
  "ruk-karhunkierros": {
   "nimi": "Karhunkierros",
   "tieto": "Eine Wanderung von 81 km im Nationalpark Oulanka. Die 12-km-Runde dauert einen Tag."
  },
  "pos-riisitunturi": {
   "nimi": "Nationalpark Riisitunturi",
   "tieto": "Die verschneiten Bäume sind von Januar bis März am schönsten."
  },
  "pos-korouoma": {
   "nimi": "Schlucht von Korouoma",
   "tieto": "Im Winter hängen bis zu 40 m hohe Eisfälle an den Wänden."
  },
  "pos-pentik": {
   "nimi": "Kulturzentrum Pentik-mäki",
   "tieto": "Keramik, Museen und ein Café im Zentrum von Posio."
  },
  "tor-snowcastle": {
   "nimi": "Schneehalle in Kemi",
   "tieto": "Eisskulpturen und eine Eisrutsche im Haus. Ganzjährig geöffnet."
  },
  "tor-whitefish-festival": {
   "nimi": "Stromschnelle Kukkolankoski",
   "tieto": "Im Sommer sehen Sie, wie Maränen mit dem Kescher gefangen werden."
  },
  "tor-green-zone": {
   "nimi": "Green Zone Golf",
   "tieto": "Auf einer Runde spielen Sie in Finnland und Schweden."
  },
  "pyh-amethyst-mine": {
   "nimi": "Amethystmine Lampivaara",
   "tieto": "Sie graben selbst und behalten einen Stein. Der Preis gilt ab dem Tor der Mine."
  },
  "pyh-national-park": {
   "nimi": "Nationalpark Pyhä-Luosto",
   "tieto": "Die Schlucht Isokuru ist etwa 220 m tief. Der Weg hat Treppen und Holzstege."
  },
  "pyh-ski-resort": {
   "nimi": "Pisten in Pyhä",
   "tieto": "Der Höhenunterschied beträgt 280 m. Flache Pisten für Kinder, Buckelpiste für Geübte."
  },
  "kem-suomu-ski": {
   "nimi": "Pisten in Suomu",
   "tieto": "10 Pisten etwa 40 Minuten von Kemijärvi. Der Preis gilt für den Tagesskipass."
  },
  "kem-santas-village": {
   "nimi": "Santa’s Little Village",
   "tieto": "Der Weihnachtsmann und ein kleines Blockhaushotel am See in Kemijärvi."
  }
 },
 "maksuton": "Eintritt frei"
};
export default t;
