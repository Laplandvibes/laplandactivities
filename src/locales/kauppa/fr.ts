import type { KauppaTekstit } from '../kauppa';

/** Retkikaupan tekstit: fr. Avaimet selittää locales/kauppa.ts, retkien nimet ovat tuotenumerolla (data/kauppa.ts). */
const t: KauppaTekstit = {
 "mita": "Quoi",
 "missa": "Où",
 "milloin": "Quand",
 "hinta": "Prix maximum",
 "kaikkiLajit": "Toutes",
 "kokoLappi": "Laponie",
 "milloinVain": "Toute date",
 "eiRajaa": "Sans limite",
 "nayta": {
  "yksi": "{n} excursion",
  "monta": "{n} excursions"
 },
 "retkia": {
  "yksi": "{n} excursion",
  "monta": "{n} excursions"
 },
 "jarjestys": "Trier",
 "jarj": {
  "best": "Recommandées",
  "popular": "Les plus demandées",
  "price": "Les moins chères",
  "time": "Les plus courtes"
 },
 "kesto": "Durée",
 "kestot": {
  "all": "Toutes",
  "short": "2 h maximum",
  "half": "2–5 h",
  "day": "Plus de 5 h"
 },
 "lajinRetkia": {
  "husky": {
   "yksi": "{n} sortie husky",
   "monta": "{n} sorties husky"
  },
  "reindeer": {
   "yksi": "{n} sortie avec des rennes",
   "monta": "{n} sorties avec des rennes"
  },
  "snowmobile": {
   "yksi": "{n} sortie en motoneige",
   "monta": "{n} sorties en motoneige"
  },
  "aurora": {
   "yksi": "{n} sortie aurores boréales",
   "monta": "{n} sorties aurores boréales"
  },
  "snowshoe": {
   "yksi": "{n} sortie en raquettes",
   "monta": "{n} sorties en raquettes"
  },
  "skiing": {
   "yksi": "{n} sortie à ski",
   "monta": "{n} sorties à ski"
  },
  "fishing": {
   "yksi": "{n} sortie de pêche",
   "monta": "{n} sorties de pêche"
  },
  "sauna": {
   "yksi": "{n} séance de sauna",
   "monta": "{n} séances de sauna"
  },
  "food": {
   "yksi": "{n} expérience culinaire",
   "monta": "{n} expériences culinaires"
  },
  "culture": {
   "yksi": "{n} visite culturelle",
   "monta": "{n} visites culturelles"
  },
  "ice": {
   "yksi": "{n} sortie glace et neige",
   "monta": "{n} sorties glace et neige"
  },
  "nature": {
   "yksi": "{n} sortie nature",
   "monta": "{n} sorties nature"
  }
 },
 "kuussa": "en {kk}",
 "kestoRajana": "durée {x}",
 "hintaRajana": "prix jusqu’à {x} €",
 "tyhjenna": "Effacer les choix",
 "lajit": "Choisissez un type de sortie",
 "kysy": {
  "mita": "Que voulez-vous faire ?",
  "missa": "Où allez-vous ?",
  "milloin": "Quand venez-vous ?",
  "kesto": "Quelle durée ?",
  "hinta": "Quel est votre budget ?"
 },
 "sulje": "Fermer",
 "naytaX": "Voir {x}",
 "naytaLahimmat": "Voir les plus proches",
 "lahin": "Aucune excursion ne correspond à ces choix. Voici les plus proches, en ignorant {x}.",
 "luovuttu": {
  "max": "la limite de prix",
  "time": "la durée",
  "month": "le mois",
  "place": "le lieu",
  "kind": "le type"
 },
 "ja": "et",
 "hintarajasta": "Seules les excursions dont nous avons lu le prix sont incluses.",
 "lisatieto": {
  "ajat": "Vous conduisez",
  "lounas": "Déjeuner inclus",
  "juoma": "Boisson chaude",
  "grilli": "Grillades",
  "aamiainen": "Petit-déjeuner",
  "maistiaiset": "4 dégustations",
  "ryhma8": "8 pers. max.",
  "kuljetus": "Transport inclus",
  "alle7": "Gratuit < 7 ans",
  "paiva": "Toute la journée"
 },
 "ikaraja": "Dès {n} ans",
 "alkaen": "dès",
 "henkilo": "par personne",
 "valitseKesto": "Choisir la durée",
 "varaa": "Réserver",
 "katsoHinta": "Voir le prix et réserver",
 "varaaNimi": "Réserver sur GetYourGuide, {nimi}",
 "katso": "Voir",
 "omatJohdanto": "L’entreprise vend et organise elle-même la sortie.",
 "vastaa24": "Réponse sous 24 heures.",
 "muutOtsikko": "Autres excursions",
 "muutJohdanto": "Réservation sur GetYourGuide. Liens publicitaires.",
 "omatEnsin": "Les sorties réservées directement auprès d’une entreprise sont en premier.",
 "kutsu": "Vous organisez des sorties ici ?",
 "kutsuLinkki": "Placez la vôtre en tête de liste",
 "lisaa": "Voir plus d’excursions",
 "kaikki": "Voir les {n} excursions",
 "katsoRetket": "Voir les excursions {missa}",
 "katsoPaikanRetket": "Voir les excursions {missa}",
 "yovy": "Dormir {missa}",
 "kohde": {
  "johdanto": "Choisissez un type pour ne voir que ces sorties.",
  "kesalla": "En été",
  "talvella": "En hiver",
  "loputTalvella": {
   "yksi": "Voir encore une sortie d’hiver",
   "monta": "Voir les {n} autres sorties d’hiver"
  },
  "loputKesalla": {
   "yksi": "Voir encore une sortie d’été",
   "monta": "Voir les {n} autres sorties d’été"
  },
  "nahtavaa": "À voir {missa}",
  "nahtavaaJohdanto": "Des lieux {missa} à visiter sans excursion.",
  "sivulle": "Ouvrir le site du lieu",
  "ennenMatkaa": "Que faire {missa} et quand",
  "milloin": "Hiver et été",
  "perille": "Venir et se déplacer",
  "yot": "Combien de nuits ?",
  "vinkit": "Conseils sur place"
 },
 "muitaAktiviteetteja": "Voir d’autres activités",
 "joistaValita": "{x} au choix",
 "alaviite": "Les prix ont été lus sur GetYourGuide le {pvm}, hors promotions. Vous y réservez et voyez le prix final et les horaires disponibles avant de payer. La photo montre le type de sortie, pas toujours la sortie exacte.",
 "laji": {
  "husky": "Huskies",
  "reindeer": "Rennes",
  "snowmobile": "Motoneige",
  "aurora": "Aurores",
  "snowshoe": "Raquettes",
  "skiing": "Ski de fond",
  "fishing": "Pêche",
  "sauna": "Sauna",
  "food": "Cuisine",
  "culture": "Culture",
  "ice": "Glace et neige",
  "nature": "Nature"
 },
 "paikka": {
  "rovaniemi": "Rovaniemi",
  "levi": "Levi",
  "yllas": "Ylläs",
  "saariselka": "Saariselkä",
  "inari": "Inari",
  "ruka": "Ruka",
  "posio": "Posio",
  "tornio": "Tornio et Kemi",
  "pyha-luosto": "Pyhä et Luosto",
  "kilpisjarvi": "Kilpisjärvi",
  "kirkkoniemi": "Kirkenes"
 },
 "sijat": {
  "lappi": {
   "missa": "en Laponie",
   "minne": "en Laponie",
   "kenen": "Laponie"
  },
  "rovaniemi": {
   "missa": "à Rovaniemi",
   "minne": "à Rovaniemi",
   "kenen": "Rovaniemi"
  },
  "levi": {
   "missa": "à Levi",
   "minne": "à Levi",
   "kenen": "Levi"
  },
  "yllas": {
   "missa": "à Ylläs",
   "minne": "à Ylläs",
   "kenen": "Ylläs"
  },
  "saariselka": {
   "missa": "à Saariselkä",
   "minne": "à Saariselkä",
   "kenen": "Saariselkä"
  },
  "inari": {
   "missa": "à Inari",
   "minne": "à Inari",
   "kenen": "Inari"
  },
  "ruka": {
   "missa": "à Ruka",
   "minne": "à Ruka",
   "kenen": "Ruka"
  },
  "posio": {
   "missa": "à Posio",
   "minne": "à Posio",
   "kenen": "Posio"
  },
  "tornio": {
   "missa": "à Tornio et Kemi",
   "minne": "à Tornio et Kemi",
   "kenen": "Tornio et Kemi"
  },
  "pyha-luosto": {
   "missa": "à Pyhä et Luosto",
   "minne": "à Pyhä et Luosto",
   "kenen": "Pyhä et Luosto"
  },
  "kilpisjarvi": {
   "missa": "à Kilpisjärvi",
   "minne": "à Kilpisjärvi",
   "kenen": "Kilpisjärvi"
  },
  "kirkkoniemi": {
   "missa": "à Kirkenes",
   "minne": "à Kirkenes",
   "kenen": "Kirkenes"
  }
 },
 "otsikko": "{x} {missa}",
 "otsikkoKk": "{x} {missa} {kk}",
 "lahto": "départ {p}",
 "pilkku": ", ",
 "lista": {
  "title": "Excursions en Laponie. Comparez huskies, rennes et aurores",
  "description": "Trouvez une excursion en Laponie par type, lieu, mois et prix. Huskies, rennes, motoneige, aurores boréales et pêche dans une seule liste.",
  "h1": "Excursions en Laponie",
  "lead": "Filtrez les excursions par type, lieu, mois et prix."
 },
 "opas": {
  "valinta": "Comment choisir",
  "milloin": "Quand partir ?",
  "mukaan": "À emporter",
  "kalastus": "Voir les permis et règles de pêche"
 },
 "oppaat": {
  "otsikko": "Guides par type",
  "johdanto": "Lisez avant de réserver ce qui se passe pendant la sortie et quand partir."
 },
 "mitaHuomenna": "Que faire demain ?",
 "seuraavatVapaat": "Prochaines sorties disponibles",
 "vapaana": {
  "yksi": "{n} départ disponible {paikka}, prix {x}",
  "monta": "{n} départs disponibles {paikka} dès {x}"
 },
 "eiLahtoja": "Nous ne voyons pas de départs disponibles {missa}. Le lieu le plus proche où nous en voyons est {lahin}.",
 "tuisku": {
  "teksti": "Comparez les prix des sorties husky et réservez tout de suite.",
  "nappi": "Voir les sorties husky",
  "huom": "Tuisku est un personnage créé par IA pour LaplandVibes."
 },
 "missat": {
  "Ivalo": "Ivalo",
  "Kirkkoniemi": "Kirkenes",
  "Kirkkoniemi, Norja": "Kirkenes, Norvège",
  "Inari": "Inari",
  "Luosto": "Luosto",
  "Kemi": "Kemi",
  "Tornio ja Haaparanta": "Tornio et Haparanda",
  "Posio": "Posio",
  "Ranua": "Ranua"
 },
 "ryhmat": {
  "adventure": {
   "kelkka": {
    "nimi": "Motoneige",
    "lause": "Vous conduisez derrière le guide, en forêt ou sur les fjälls.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie en motoneige",
     "monta": "{n} sorties en motoneige"
    }
   },
   "pilkki": {
    "nimi": "Pêche sur glace",
    "lause": "Le guide perce le trou et prépare le café au feu.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie de pêche sur glace",
     "monta": "{n} sorties de pêche sur glace"
    }
   },
   "murtaja": {
    "nimi": "Brise-glace et flottaison",
    "lause": "Vous flottez au sec entre les glaces, en combinaison de survie.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie dans les glaces",
     "monta": "{n} sorties dans les glaces"
    }
   },
   "putous": {
    "nimi": "Cascades gelées de Korouoma",
    "lause": "Vous descendez dans une gorge aux parois de glace.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie aux cascades gelées",
     "monta": "{n} sorties aux cascades gelées"
    }
   },
   "karting": {
    "nimi": "Karting sur glace",
    "lause": "Des pneus cloutés sur une piste gelée.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} session de karting",
     "monta": "{n} sessions de karting"
    }
   }
  },
  "animals": {
   "husky": {
    "nimi": "Huskies",
    "lause": "Conduisez vous-même ou laissez-vous porter.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie husky",
     "monta": "{n} sorties husky"
    }
   },
   "poro": {
    "nimi": "Rennes",
    "lause": "Fermes de rennes et balades en traîneau.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie avec des rennes",
     "monta": "{n} sorties avec des rennes"
    }
   },
   "elainpuisto": {
    "nimi": "Parc animalier de Ranua",
    "lause": "Ours polaires, lynx et gloutons.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie au parc animalier",
     "monta": "{n} sorties au parc animalier"
    }
   }
  },
  "northern-lights": {
   "auto": {
    "nimi": "En voiture ou en bus",
    "lause": "Le guide cherche le meilleur endroit du soir.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie en voiture ou en bus",
     "monta": "{n} sorties en voiture ou en bus"
    }
   },
   "kamera": {
    "nimi": "Avec un appareil photo",
    "lause": "Une sortie photo avec un guide.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie photo",
     "monta": "{n} sorties photo"
    }
   },
   "kelkka": {
    "nimi": "En motoneige",
    "lause": "Un safari du soir en forêt et sur les fjälls.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie aurores en motoneige",
     "monta": "{n} sorties aurores en motoneige"
    }
   },
   "rauhassa": {
    "nimi": "En douceur",
    "lause": "Au coin du feu, au sauna, en traîneau ou en raquettes.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} soirée aurores en douceur",
     "monta": "{n} soirées aurores en douceur"
    }
   }
  },
  "winter-sports": {
   "rinteet": {
    "nimi": "Ski alpin",
    "lause": "Les stations de ski de Laponie.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} station de ski",
     "monta": "{n} stations de ski"
    }
   },
   "lumikengat": {
    "nimi": "Raquettes",
    "lause": "Avec un guide, en forêt et sur les fjälls.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie en raquettes",
     "monta": "{n} sorties en raquettes"
    }
   },
   "hiihto": {
    "nimi": "Ski de fond",
    "lause": "Premiers pas ou journée dans la nature sauvage.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie à ski",
     "monta": "{n} sorties à ski"
    }
   },
   "pyora": {
    "nimi": "Fatbike",
    "lause": "Des pneus larges dans la forêt enneigée.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie à vélo",
     "monta": "{n} sorties à vélo"
    }
   }
  },
  "wellness": {
   "sauna": {
    "nimi": "Sauna et bain glacé",
    "lause": "Sauna à fumée, sauna de glace ou sauna privé.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} séance de sauna",
     "monta": "{n} séances de sauna"
    }
   },
   "kellunta": {
    "nimi": "Flottaison dans la glace",
    "lause": "En combinaison de survie entre les glaces.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie flottaison",
     "monta": "{n} sorties flottaison"
    }
   }
  },
  "culture": {
   "joulupukki": {
    "nimi": "Père Noël",
    "lause": "Son village avec un guide, des huskies ou des rennes.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie au village du Père Noël",
     "monta": "{n} sorties au village du Père Noël"
    }
   },
   "lumi": {
    "nimi": "Construit en neige",
    "lause": "Un hôtel de neige et Snowman World.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} site de neige",
     "monta": "{n} sites de neige"
    }
   },
   "museo": {
    "nimi": "Musées et améthystes",
    "lause": "Arktikum, Korundi, Siida et la mine de Luosto.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} musée ou visite",
     "monta": "{n} musées et visites"
    }
   },
   "kohteet": {
    "nimi": "Par vous-même",
    "lause": "Des lieux à voir sans excursion.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} lieu",
     "monta": "{n} lieux"
    }
   }
  },
  "food": {
   "tuli": {
    "nimi": "Repas en pleine nature",
    "lause": "Un dîner ou des dégustations en pleine nature.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} repas en pleine nature",
     "monta": "{n} repas en pleine nature"
    }
   },
   "poyta": {
    "nimi": "À table",
    "lause": "Un dîner ou une balade de restaurant en restaurant.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} expérience culinaire",
     "monta": "{n} expériences culinaires"
    }
   },
   "rapu": {
    "nimi": "Crabe royal",
    "lause": "À Kirkenes, côté norvégien.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie crabe royal",
     "monta": "{n} sorties crabe royal"
    }
   }
  },
  "summer": {
   "puistot": {
    "nimi": "Parcs nationaux",
    "lause": "Randonnée, vélo ou golf par vous-même.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} lieu",
     "monta": "{n} lieux"
    }
   },
   "vesi": {
    "nimi": "Sur l’eau",
    "lause": "Pagayez ou partez en bateau pêcher le crabe.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie sur l’eau",
     "monta": "{n} sorties sur l’eau"
    }
   },
   "patikka": {
    "nimi": "Randonnée",
    "lause": "Korouoma et Auttiköngäs avec un guide.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} randonnée guidée",
     "monta": "{n} randonnées guidées"
    }
   }
  },
  "fishing": {
   "pilkki": {
    "nimi": "Pêche sur glace",
    "lause": "Le guide apporte le matériel sur le lac.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie de pêche sur glace",
     "monta": "{n} sorties de pêche sur glace"
    }
   },
   "kelkka": {
    "nimi": "Pêcher en motoneige",
    "lause": "Une sortie en motoneige avec une pause pêche.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie motoneige et pêche",
     "monta": "{n} sorties motoneige et pêche"
    }
   },
   "rapu": {
    "nimi": "Crabe royal",
    "lause": "À Kirkenes, côté norvégien.",
    "nappi": "Voir {x}",
    "retkia": {
     "yksi": "{n} sortie crabe royal",
     "monta": "{n} sorties crabe royal"
    }
   }
  }
 },
 "paikatTeksti": {
  "winter-sports": {
   "otsikko": "Les stations de ski de Laponie",
   "johdanto": "Pistes ouvertes, forfaits et location sont sur le site de chaque station."
  },
  "culture": {
   "otsikko": "À visiter par vous-même",
   "johdanto": "Les horaires et les billets sont sur le site de chaque lieu."
  },
  "summer": {
   "otsikko": "L’été sans guide",
   "johdanto": "L’entrée des parcs nationaux est gratuite. Les prix du golf et du bike park sont sur leurs sites."
  }
 },
 "nimet": {
  "462526": "Traîneau de huskies au village du Père Noël",
  "462648": "Balade en traîneau de huskies de 5 km et visite du chenil",
  "437502": "Safari en traîneau de huskies en journée",
  "654057": "Balade en traîneau de huskies de 5 km à Levi",
  "1107156": "Safari en traîneau de huskies et collation au coin du feu",
  "1107191": "Balade en traîneau de huskies en famille, 2,5 km",
  "331216": "Aventure en traîneau de huskies de 6 km, vous conduisez",
  "239642": "Safari en traîneau de huskies de 1 à 20 km, distance au choix",
  "404447": "Safari en traîneau de huskies de 7 km, vous conduisez",
  "453311": "Safari en traîneau de huskies avec guide, vous conduisez",
  "510769": "Safari en traîneau de huskies dans les forêts de Levi",
  "853272": "Safari en traîneau de huskies de 10 km et visite du chenil",
  "673126": "Safari en traîneau de huskies de 5 km et visite de la ferme",
  "901372": "Balade en traîneau de huskies et boisson chaude",
  "828814": "Huskies et rennes au village du Père Noël",
  "503967": "Huskies et rennes en une seule sortie",
  "986260": "Husky, renne et motoneige en une seule sortie",
  "320613": "Huskies, rennes et balade en motoneige",
  "1272707": "Riisitunturi, 10 km en traîneau de huskies et déjeuner",
  "300556": "Ferme de rennes et balade en traîneau",
  "1106609": "Balade avec un renne, collation et contes",
  "908250": "Visite d’une ferme de rennes",
  "805244": "Aurores boréales en traîneau à rennes",
  "301148": "Rennes, huskies et village du Père Noël",
  "509765": "Journée en motoneige en pleine nature",
  "1107299": "Safari motoneige et collation au coin du feu",
  "790865": "Safari motoneige sur les fjälls",
  "96006": "Safari motoneige à Ylläs, journée entière",
  "699161": "Safari sur des motoneiges neuves",
  "330931": "Safari motoneige en pleine nature, journée entière",
  "54455": "Safari motoneige facile à Rovaniemi",
  "527869": "Aventure guidée en motoneige en pleine nature",
  "404705": "Safari motoneige, pêche sur glace et déjeuner",
  "404689": "Safari motoneige facile dans la nature",
  "478499": "Safari motoneige dans la nature de Levi",
  "593867": "Safari motoneige sur les fjälls de Levi",
  "997691": "Safari motoneige vers des villages de Laponie",
  "1289642": "Safari motoneige et pêche sur glace en famille",
  "476219": "Aventure en motoneige et pêche sur glace",
  "1163689": "Motoneige en forêt en petit groupe",
  "514130": "Balade en motoneige et boissons chaudes",
  "516799": "Soirée en motoneige, feu et collation",
  "1139451": "Pêche sur glace en motoneige au lac Inari",
  "788580": "Safari motoneige à la frontière des trois pays",
  "606672": "Safari panoramique en motoneige",
  "1385664": "Deux jours de motoneige et nuit en pleine nature",
  "1120706": "À la recherche des aurores en motoneige",
  "672280": "Sortie photo aurores boréales à Ylläs",
  "1134130": "Aurores boréales en raquettes",
  "492901": "Aurores boréales au départ de Rovaniemi",
  "693623": "Aurores boréales au départ de Levi",
  "600186": "Aurores boréales et étoiles au télescope",
  "1220978": "Sortie photo aurores boréales à Levi",
  "762238": "Aurores boréales et collation au coin du feu",
  "826892": "Sortie photo aurores boréales à Saariselkä",
  "820274": "Chasse aux aurores en motoneige",
  "863793": "Aurores boréales au départ d’Inari",
  "407158": "Aurores boréales en motoneige",
  "301248": "Safari aurores en motoneige et feu de camp",
  "192594": "Aurores boréales, sauna et grillades",
  "97047": "En raquettes dans une forêt ancienne",
  "183797": "Raquettes dans la nature à Rovaniemi",
  "1100044": "Raquettes jusqu’au Kellostapuli et déjeuner",
  "800450": "Raquettes dans le parc national Urho Kekkonen",
  "1167711": "Raquettes à Muotkatunturi",
  "521039": "Ski de fond pour débutants",
  "97059": "Ski avec guide en pleine nature et déjeuner",
  "195392": "Pêche sur glace à Rovaniemi",
  "468799": "Pêche sur glace sur un lac gelé",
  "539112": "Sortie de pêche sur la glace du lac",
  "865688": "Pêche sur glace à Saariselkä",
  "1187391": "Pêche sur glace à Ruka",
  "896901": "Pêche sur glace en motoneige",
  "1158887": "Safari crabe royal à Kirkenes",
  "1200620": "Crabe royal en bateau à Kirkenes",
  "540471": "Sauna traditionnel et bain glacé",
  "1167518": "Sauna à fumée et sauna de glace",
  "675809": "Sauna privé, bain glacé et dîner en pleine nature",
  "454802": "Arctic SnowHotel et sauna de neige",
  "1101825": "Balade gourmande à Rovaniemi, quatre dégustations",
  "834694": "Dîner du chef en pleine nature",
  "823102": "Dégustations au coin du feu dans une kota",
  "1205230": "Dîner en trois plats aux produits sauvages de Kuusamo",
  "672688": "Dîner dans un igloo de verre",
  "404948": "Snowman World, billet d’entrée",
  "302863": "Visite de l’Arctic SnowHotel",
  "833435": "Arktikum, billet d’entrée",
  "434430": "Village du Père Noël avec guide et déjeuner",
  "1074394": "Une nuit à l’Arctic SnowHotel",
  "833481": "Musée d’art Korundi, billet d’entrée",
  "1205565": "Le Rovaniemi d’Alvar Aalto avec un guide",
  "1391922": "Musée sami Siida et village d’Inari",
  "1073428": "Visite de la mine d’améthyste de Luosto",
  "486232": "Flottaison dans la glace à Rovaniemi",
  "311913": "Karting sur glace à Rovaniemi",
  "495459": "Karting sur glace à Levi",
  "97086": "Flottaison dans la glace au lac Ylläsjärvi",
  "504004": "Brise-glace Sampo et flottaison",
  "727868": "Brise-glace Sampo depuis Tornio ou Haparanda",
  "727384": "Brise-glace Arktis et flottaison",
  "349531": "Canyon et cascades gelées de Korouoma",
  "495118": "Cascades gelées de Korouoma et grillades",
  "462678": "Cascades gelées de Korouoma et photos de pro",
  "830206": "Cascades gelées de Korouoma et déjeuner au feu",
  "439000": "Une journée à Riisitunturi avec déjeuner",
  "786889": "Parc animalier de Ranua avec transport",
  "515201": "Fatbike dans la forêt enneigée",
  "388479": "Journée en canoë",
  "1231030": "Randonnée à Korouoma et Auttiköngäs",
  "1391700": "Kayak, Auttiköngäs et Korouoma"
 },
 "tanaan": {
  "otsikko": "Que faire aujourd’hui ?",
  "johdanto": "Trois sorties avec des places. Choisissez un lieu ou utilisez votre position.",
  "paikat": {
   "rovaniemi": {
    "nimi": "Rovaniemi",
    "missa": "à Rovaniemi",
    "mista": "Rovaniemi centre"
   },
   "levi": {
    "nimi": "Levi",
    "missa": "à Levi",
    "mista": "Levi centre"
   },
   "yllas": {
    "nimi": "Ylläs",
    "missa": "à Ylläs",
    "mista": "Äkäslompolo"
   },
   "ruka": {
    "nimi": "Ruka",
    "missa": "à Ruka",
    "mista": "Ruka centre"
   },
   "pyha": {
    "nimi": "Pyhä",
    "missa": "à Pyhä",
    "mista": "Pyhätunturi"
   }
  },
  "valitse": "Choisissez un lieu",
  "lahella": "Près de moi",
  "haetaan": "Recherche de votre position",
  "eiLupaa": "Votre position n’a pas été trouvée. Choisissez un lieu.",
  "kaukana": "Aucun lieu de départ près de vous. Choisissez un lieu.",
  "syy": {
   "edullisin": "Meilleur prix",
   "saa": "Adaptée à la météo",
   "lapset": "Avec des enfants",
   "ensin": "Part en premier"
  },
  "halvin": "La sortie disponible la moins chère",
  "kaikenikaisille": "Convient à tous les âges",
  "ikaraja": "Dès {n} ans",
  "tyyni": "Temps calme et {x}",
  "eiTuulta": "Pas de vent fort, {x}",
  "selkea": "Ciel clair et {x}",
  "pakkanen": "Grand froid, {x}",
  "tuuli": "Vent {n} m/s et {x}",
  "tuuliMetsa": "Vent {n} m/s, le parcours est abrité par la forêt",
  "sade": "Neige ou pluie prévue, {x}",
  "revontulet": "{n} % de chances d’aurores boréales",
  "pakkasta": {
   "yksi": "{n} degré sous zéro",
   "monta": "{n} degrés sous zéro"
  },
  "lamminta": {
   "yksi": "{n} degré au-dessus de zéro",
   "monta": "{n} degrés au-dessus de zéro"
  },
  "nolla": "zéro degré",
  "taivas": {
   "selkea": "ciel clair",
   "puoli": "ciel variable",
   "pilvi": "ciel couvert"
  },
  "nyt": "Il fait {x} {paikka} en ce moment.",
  "nytTaivas": "Il fait {x} {paikka} en ce moment, {taivas}.",
  "tanaan": "Aujourd’hui",
  "huomenna": "Demain",
  "klo": "à {x}",
  "kestoJaMatka": "Durée {x}, {matka}",
  "vapaana": "Disponible",
  "paikkaa": {
   "yksi": "{n} place",
   "monta": "{n} places"
  },
  "paikkoja": "Places",
  "tilaa": "disponibles",
  "lahtoKeskustasta": "départ {x}",
  "matkaPaikasta": "à environ {matka} depuis {x}",
  "matkaSinusta": "à environ {matka} de vous",
  "tarjollaTanaanYksi": "{n} départ disponible aujourd’hui.",
  "tarjollaTanaan": "{n} départs disponibles aujourd’hui.",
  "tarjollaHuomenna": "Plus de départ disponible aujourd’hui, mais {n} demain.",
  "tarjollaMyohemmin": "Aucun départ disponible aujourd’hui ni demain. Voici les suivants.",
  "eiMitaan": "Aucun départ disponible ici dans les sept jours.",
  "virhe": "Les départs disponibles n’ont pas pu être lus pour le moment.",
  "listaan": "Voir toutes les excursions",
  "luettu": "Les places disponibles ont été lues dans les calendriers des organisateurs {x}. Vous réservez sur GetYourGuide, où vous voyez le prix final et les horaires disponibles avant de payer. Prévisions de l’Institut météorologique finlandais.",
  "saannot": [
   "Sont incluses les sorties dont le calendrier montre des places disponibles. L’information a 15 minutes au plus, et le départ est dans une heure et demie au moins.",
   "Le prix s’affiche quand il est le même dans le calendrier de l’organisateur et sur la page de réservation. Le meilleur prix est le plus bas de ceux-ci.",
   "Avec des enfants signifie un âge minimum de 6 ans au plus, 3 heures au plus et un départ en journée.",
   "La sortie adaptée à la météo est choisie selon les prévisions à l’heure de la sortie. Par vent ou grand froid, les sorties courtes en forêt passent d’abord. Une sortie aurores n’est incluse que si la probabilité atteint 25 pour cent.",
   "Aucune place dans cette partie ne s’achète."
  ],
  "naotsikko": "Comment nous choisissons",
  "hintaVaraussivulla": "Le prix est sur la page de réservation.",
  "nosto": "Trois sorties disponibles pour la météo, le prix et les enfants",
  "henkilo": "par personne",
  "varaa": "Réserver",
  "varaaNimi": "Réserver sur GetYourGuide, {nimi}",
  "nostoTanaan": {
   "yksi": "{n} départ disponible {paikka}, prix {x}",
   "monta": "{n} départs disponibles {paikka} dès {x}"
  },
  "nostoHuomenna": {
   "yksi": "{n} départ disponible {paikka}, prix {x}",
   "monta": "{n} départs disponibles {paikka} dès {x}"
  }
 },
 "rivit": {
  "rovaniemi": [
   "Huskies, rennes, motoneiges et aurores boréales de novembre à mars.",
   "Les nuits sont claires. En septembre, l’automne se colore et les aurores reviennent.",
   "Le vol depuis Helsinki dure 1 h 20 min. Le train de nuit arrive le matin.",
   "2–3 nuits suffisent pour le village du Père Noël, une longue sortie et les aurores."
  ],
  "levi": [
   "44 pistes, huskies, motoneiges et fermes de rennes. La Coupe du monde de slalom a lieu en novembre.",
   "La télécabine monte cyclistes et randonneurs sur le fjäll. On peut jouer au golf la nuit.",
   "À 15 min de l’aéroport de Kittilä. Au village, tout se fait à pied.",
   "3–5 nuits si vous voulez skier et faire une sortie."
  ],
  "yllas": [
   "63 pistes et environ 300 km de pistes de fond. Les villages sont sombres, les aurores se voient bien.",
   "Randonnez dans le parc national. En septembre, l’automne se colore.",
   "De l’aéroport de Kittilä, 35 min jusqu’à Ylläsjärvi et 50 min jusqu’à Äkäslompolo.",
   "Au moins 3 nuits. En mars, il y a beaucoup de neige et les jours sont longs."
  ],
  "saariselka": [
   "Aurores boréales, sorties en motoneige et sauna à fumée à Kiilopää.",
   "Le parc national commence au bord du village. À Tankavaara, vous cherchez de l’or.",
   "À 25 km de l’aéroport d’Ivalo. Au village, tout se fait à pied.",
   "3 nuits suffisent pour une longue sortie, les aurores et le sauna à fumée."
  ],
  "inari": [
   "Un ciel sombre pour les aurores.",
   "Sorties en bateau sur le lac Inari de juin à septembre.",
   "À 45 min de l’aéroport d’Ivalo. Une voiture est utile.",
   "Le musée Siida prend une demi-journée. Beaucoup visitent aussi Saariselkä pendant le même voyage."
  ],
  "ruka": [
   "41 pistes, ouvertes en général d’octobre à mai.",
   "On observe les ours depuis un affût, et le sentier Karhunkierros fait 81 km.",
   "À 27 km de l’aéroport de Kuusamo, une demi-heure en voiture.",
   "La boucle de 12 km du Karhunkierros prend une journée. Réservez l’affût des mois à l’avance."
  ],
  "posio": [
   "Les arbres de Riisitunturi sont couverts de neige de janvier à mars.",
   "Randonnez à Korouoma ou montez à Riisitunturi pour voir les lacs.",
   "Il faut une voiture. Environ 2 h depuis Rovaniemi et 1 h depuis Ruka.",
   "Une journée suffit. Emportez à manger et à boire, car il y a peu de cafés."
  ],
  "tornio": [
   "Le brise-glace Sampo navigue de décembre à avril.",
   "À Kukkolankoski, on pêche le corégone à l’épuisette, et le golf se joue dans deux pays.",
   "De l’aéroport de Kemi-Tornio, 10 min jusqu’à Kemi et 25 min jusqu’à Tornio.",
   "1–2 nuits suffisent. De Tornio, vous passez la frontière suédoise à pied."
  ],
  "pyha-luosto": [
   "Pyhä a des pistes raides et douces. À Luosto, un train des neiges mène à la mine d’améthyste.",
   "Descendez dans la gorge d’Isokuru, profonde d’environ 220 m.",
   "À environ 1,5 h de l’aéroport de Rovaniemi. Une demi-heure de route entre les villages.",
   "2–3 nuits suffisent. Choisissez Pyhä pour skier et Luosto pour marcher."
  ]
 },
 "nahtavat": {
  "rov-santa-village": {
   "nimi": "Village du Père Noël",
   "tieto": "Vous rencontrez le Père Noël et passez le cercle polaire. Pour tous les âges."
  },
  "rov-arktikum": {
   "nimi": "Arktikum",
   "tieto": "Musée et centre scientifique sur l’histoire de la Laponie et la nature arctique."
  },
  "rov-santapark": {
   "nimi": "SantaPark",
   "tieto": "Un parc de Noël dans une grotte souterraine. Convient aux familles."
  },
  "rov-ounasvaara-ski": {
   "nimi": "Pistes d’Ounasvaara",
   "tieto": "10 pistes et des pistes de fond à côté du centre de Rovaniemi. Prix du forfait d’une journée."
  },
  "lev-ski-resort": {
   "nimi": "Pistes de Levi",
   "tieto": "44 pistes et 230 km de pistes de fond. Certaines sont ouvertes le soir."
  },
  "lev-bike-park": {
   "nimi": "Levi Bike Park",
   "tieto": "La remontée transporte le vélo. Des parcours pour débutants et experts."
  },
  "yll-ski-resort": {
   "nimi": "Pistes d’Ylläs",
   "tieto": "63 pistes, la plus longue fait 3 km. Environ 300 km de pistes de fond."
  },
  "yll-pallas-hike": {
   "nimi": "Parc national de Pallas-Yllästunturi",
   "tieto": "Des sentiers balisés sur les fjälls, en forêt et à travers les tourbières."
  },
  "saa-gold-panning": {
   "nimi": "Musée de l’or à Tankavaara",
   "tieto": "Vous cherchez de l’or et gardez ce que vous trouvez."
  },
  "saa-uk-national-park": {
   "nimi": "Parc national Urho Kekkonen",
   "tieto": "Sorties à la journée et longues randonnées. Les refuges ouverts sont gratuits."
  },
  "ina-siida-museum": {
   "nimi": "Musée sami Siida",
   "tieto": "Le musée présente les Samis et la nature du Nord. Comptez une demi-journée."
  },
  "ina-pielpajärvi": {
   "nimi": "Église de Pielpajärvi",
   "tieto": "L’église date de 1760. On y va à pied ou à ski, 4,5 km à travers la forêt."
  },
  "ruk-ski-resort": {
   "nimi": "Pistes de Ruka",
   "tieto": "41 pistes et 22 remontées. Certaines pistes sont ouvertes le soir."
  },
  "ruk-karhunkierros": {
   "nimi": "Karhunkierros",
   "tieto": "Une randonnée de 81 km dans le parc national d’Oulanka. La boucle de 12 km prend une journée."
  },
  "pos-riisitunturi": {
   "nimi": "Parc national de Riisitunturi",
   "tieto": "Les arbres enneigés sont les plus beaux de janvier à mars."
  },
  "pos-korouoma": {
   "nimi": "Gorge de Korouoma",
   "tieto": "En hiver, des cascades gelées de 40 m pendent sur les parois."
  },
  "pos-pentik": {
   "nimi": "Centre culturel Pentik-mäki",
   "tieto": "Céramique, musées et café au centre de Posio."
  },
  "tor-snowcastle": {
   "nimi": "Salle de neige de Kemi",
   "tieto": "Sculptures et toboggan de glace à l’intérieur. Ouverte toute l’année."
  },
  "tor-whitefish-festival": {
   "nimi": "Rapides de Kukkolankoski",
   "tieto": "En été, vous voyez pêcher le corégone à l’épuisette."
  },
  "tor-green-zone": {
   "nimi": "Green Zone Golf",
   "tieto": "Un même parcours vous mène en Finlande et en Suède."
  },
  "pyh-amethyst-mine": {
   "nimi": "Mine d’améthyste de Lampivaara",
   "tieto": "Vous creusez vous-même et gardez une pierre. Prix à l’entrée de la mine."
  },
  "pyh-national-park": {
   "nimi": "Parc national de Pyhä-Luosto",
   "tieto": "La gorge d’Isokuru fait environ 220 m de profondeur. Le sentier a des escaliers et des pontons."
  },
  "pyh-ski-resort": {
   "nimi": "Pistes de Pyhä",
   "tieto": "Le dénivelé est de 280 m. Pentes douces pour les enfants, bosses pour les experts."
  },
  "kem-suomu-ski": {
   "nimi": "Pistes de Suomu",
   "tieto": "10 pistes à environ 40 minutes de Kemijärvi. Prix du forfait d’une journée."
  },
  "kem-santas-village": {
   "nimi": "Santa’s Little Village",
   "tieto": "Le Père Noël et un petit hôtel en rondins au bord du lac à Kemijärvi."
  }
 },
 "maksuton": "Entrée gratuite"
};
export default t;
