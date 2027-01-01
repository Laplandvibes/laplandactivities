import type { KauppaTekstit } from '../kauppa';

/** Retkikaupan tekstit: es. Avaimet selittää locales/kauppa.ts, retkien nimet ovat tuotenumerolla (data/kauppa.ts). */
const t: KauppaTekstit = {
 "mita": "Qué",
 "missa": "Dónde",
 "milloin": "Cuándo",
 "hinta": "Precio máximo",
 "kaikkiLajit": "Todas",
 "kokoLappi": "Toda Laponia",
 "milloinVain": "Cualquiera",
 "eiRajaa": "Sin límite",
 "nayta": {
  "yksi": "{n} excursión",
  "monta": "{n} excursiones"
 },
 "retkia": {
  "yksi": "{n} excursión",
  "monta": "{n} excursiones"
 },
 "jarjestys": "Ordenar",
 "jarj": {
  "best": "Recomendadas",
  "popular": "Más populares",
  "price": "Más baratas",
  "time": "Más cortas"
 },
 "kesto": "Duración",
 "kestot": {
  "all": "Cualquiera",
  "short": "Hasta 2 h",
  "half": "2–5 h",
  "day": "Más de 5 h"
 },
 "lajinRetkia": {
  "husky": {
   "yksi": "{n} excursión con huskies",
   "monta": "{n} excursiones con huskies"
  },
  "reindeer": {
   "yksi": "{n} excursión con renos",
   "monta": "{n} excursiones con renos"
  },
  "snowmobile": {
   "yksi": "{n} excursión en moto de nieve",
   "monta": "{n} excursiones en moto de nieve"
  },
  "aurora": {
   "yksi": "{n} excursión de auroras",
   "monta": "{n} excursiones de auroras"
  },
  "snowshoe": {
   "yksi": "{n} excursión con raquetas",
   "monta": "{n} excursiones con raquetas"
  },
  "skiing": {
   "yksi": "{n} excursión de esquí",
   "monta": "{n} excursiones de esquí"
  },
  "fishing": {
   "yksi": "{n} excursión de pesca",
   "monta": "{n} excursiones de pesca"
  },
  "sauna": {
   "yksi": "{n} experiencia de sauna",
   "monta": "{n} experiencias de sauna"
  },
  "food": {
   "yksi": "{n} experiencia gastronómica",
   "monta": "{n} experiencias gastronómicas"
  },
  "culture": {
   "yksi": "{n} visita cultural",
   "monta": "{n} visitas culturales"
  },
  "ice": {
   "yksi": "{n} excursión de hielo y nieve",
   "monta": "{n} excursiones de hielo y nieve"
  },
  "nature": {
   "yksi": "{n} excursión de naturaleza",
   "monta": "{n} excursiones de naturaleza"
  }
 },
 "kuussa": "en {kk}",
 "kestoRajana": "duración {x}",
 "hintaRajana": "precio hasta {x} €",
 "tyhjenna": "Borrar la selección",
 "lajit": "Elija el tipo de excursión",
 "kysy": {
  "mita": "¿Qué quiere hacer?",
  "missa": "¿Adónde va?",
  "milloin": "¿Cuándo viene?",
  "kesto": "¿Cuánto debe durar?",
  "hinta": "¿Cuál es su presupuesto?"
 },
 "sulje": "Cerrar",
 "naytaX": "Ver {x}",
 "naytaLahimmat": "Ver las más parecidas",
 "lahin": "Ninguna excursión coincide con esta selección. Estas son las más parecidas sin tener en cuenta {x}.",
 "luovuttu": {
  "max": "el límite de precio",
  "time": "la duración",
  "month": "el mes",
  "place": "el lugar",
  "kind": "el tipo"
 },
 "ja": "y",
 "hintarajasta": "Solo aparecen las excursiones cuyo precio hemos leído.",
 "lisatieto": {
  "ajat": "Usted conduce",
  "lounas": "Almuerzo incluido",
  "juoma": "Bebida caliente",
  "grilli": "Comida a la brasa",
  "aamiainen": "Desayuno",
  "maistiaiset": "4 degustaciones",
  "ryhma8": "Máx. 8 personas",
  "kuljetus": "Con transporte",
  "alle7": "Gratis hasta 6 años",
  "paiva": "Todo el día"
 },
 "ikaraja": "Desde {n} años",
 "alkaen": "desde",
 "henkilo": "por persona",
 "valitseKesto": "Elegir duración",
 "varaa": "Reservar",
 "katsoHinta": "Ver precio y reservar",
 "varaaNimi": "Reservar en GetYourGuide, {nimi}",
 "katso": "Ver",
 "omatJohdanto": "La propia empresa vende y organiza la excursión.",
 "vastaa24": "Respuesta en 24 horas.",
 "muutOtsikko": "Otras excursiones",
 "muutJohdanto": "Reserva en GetYourGuide. Enlaces publicitarios.",
 "omatEnsin": "Primero aparecen las excursiones que se reservan directamente con la empresa.",
 "kutsu": "¿Organiza excursiones aquí?",
 "kutsuLinkki": "Ponga la suya al principio de la lista",
 "lisaa": "Ver más excursiones",
 "kaikki": "Ver las {n} excursiones",
 "katsoRetket": "Ver excursiones {missa}",
 "katsoPaikanRetket": "Ver excursiones {missa}",
 "yovy": "Alojarse {missa}",
 "kohde": {
  "johdanto": "Elija un tipo para ver solo esas excursiones.",
  "kesalla": "En verano",
  "talvella": "En invierno",
  "loputTalvella": {
   "yksi": "Ver una excursión de invierno más",
   "monta": "Ver las otras {n} excursiones de invierno"
  },
  "loputKesalla": {
   "yksi": "Ver una excursión de verano más",
   "monta": "Ver las otras {n} excursiones de verano"
  },
  "nahtavaa": "Qué ver {missa}",
  "nahtavaaJohdanto": "Lugares {missa} que puede visitar sin excursión.",
  "sivulle": "Abrir la web del lugar",
  "ennenMatkaa": "Qué hacer {missa} y cuándo",
  "milloin": "Invierno y verano",
  "perille": "Cómo llegar y moverse",
  "yot": "¿Cuántas noches?",
  "vinkit": "Consejos para su estancia"
 },
 "muitaAktiviteetteja": "Ver otras actividades",
 "joistaValita": "{x} para elegir",
 "alaviite": "Los precios se leyeron en GetYourGuide el {pvm} y no incluyen ofertas. Allí reserva y ve el precio final y los horarios disponibles antes de pagar. La foto muestra el tipo de excursión, no siempre la misma excursión.",
 "laji": {
  "husky": "Huskies",
  "reindeer": "Renos",
  "snowmobile": "Moto de nieve",
  "aurora": "Auroras",
  "snowshoe": "Raquetas",
  "skiing": "Esquí",
  "fishing": "Pesca",
  "sauna": "Sauna",
  "food": "Comida",
  "culture": "Cultura",
  "ice": "Hielo y nieve",
  "nature": "Naturaleza"
 },
 "paikka": {
  "rovaniemi": "Rovaniemi",
  "levi": "Levi",
  "yllas": "Ylläs",
  "saariselka": "Saariselkä",
  "inari": "Inari",
  "ruka": "Ruka",
  "posio": "Posio",
  "tornio": "Tornio y Kemi",
  "pyha-luosto": "Pyhä y Luosto",
  "kilpisjarvi": "Kilpisjärvi",
  "kirkkoniemi": "Kirkenes"
 },
 "sijat": {
  "lappi": {
   "missa": "en Laponia",
   "minne": "a Laponia",
   "kenen": "Laponia"
  },
  "rovaniemi": {
   "missa": "en Rovaniemi",
   "minne": "a Rovaniemi",
   "kenen": "Rovaniemi"
  },
  "levi": {
   "missa": "en Levi",
   "minne": "a Levi",
   "kenen": "Levi"
  },
  "yllas": {
   "missa": "en Ylläs",
   "minne": "a Ylläs",
   "kenen": "Ylläs"
  },
  "saariselka": {
   "missa": "en Saariselkä",
   "minne": "a Saariselkä",
   "kenen": "Saariselkä"
  },
  "inari": {
   "missa": "en Inari",
   "minne": "a Inari",
   "kenen": "Inari"
  },
  "ruka": {
   "missa": "en Ruka",
   "minne": "a Ruka",
   "kenen": "Ruka"
  },
  "posio": {
   "missa": "en Posio",
   "minne": "a Posio",
   "kenen": "Posio"
  },
  "tornio": {
   "missa": "en Tornio y Kemi",
   "minne": "a Tornio y Kemi",
   "kenen": "Tornio y Kemi"
  },
  "pyha-luosto": {
   "missa": "en Pyhä y Luosto",
   "minne": "a Pyhä y Luosto",
   "kenen": "Pyhä y Luosto"
  },
  "kilpisjarvi": {
   "missa": "en Kilpisjärvi",
   "minne": "a Kilpisjärvi",
   "kenen": "Kilpisjärvi"
  },
  "kirkkoniemi": {
   "missa": "en Kirkenes",
   "minne": "a Kirkenes",
   "kenen": "Kirkenes"
  }
 },
 "otsikko": "{x} {missa}",
 "otsikkoKk": "{x} {missa} {kk}",
 "lahto": "salida desde {p}",
 "pilkku": ", ",
 "lista": {
  "title": "Excursiones en Laponia. Compare huskies, renos y auroras",
  "description": "Busque excursiones en Laponia por tipo, lugar, mes y precio. Huskies, renos, motos de nieve, auroras boreales y pesca en una sola lista.",
  "h1": "Excursiones en Laponia",
  "lead": "Filtre las excursiones por tipo, lugar, mes y precio."
 },
 "opas": {
  "valinta": "Cómo elegir",
  "milloin": "¿Cuándo ir?",
  "mukaan": "Qué llevar",
  "kalastus": "Ver permisos y normas de pesca"
 },
 "oppaat": {
  "otsikko": "Guías por tipo",
  "johdanto": "Lea antes de reservar qué ocurre en la excursión y cuándo conviene ir."
 },
 "mitaHuomenna": "¿Qué hacer mañana?",
 "seuraavatVapaat": "Próximas excursiones disponibles",
 "vapaana": {
  "yksi": "{n} salida disponible {paikka}, precio {x}",
  "monta": "{n} salidas disponibles {paikka} desde {x}"
 },
 "eiLahtoja": "No vemos salidas disponibles {missa}. El lugar más cercano donde sí las vemos es {lahin}.",
 "tuisku": {
  "teksti": "Compare los precios de las excursiones con huskies y reserve enseguida.",
  "nappi": "Ver excursiones con huskies",
  "huom": "Tuisku es un personaje de LaplandVibes creado con IA."
 },
 "missat": {
  "Ivalo": "Ivalo",
  "Kirkkoniemi": "Kirkenes",
  "Kirkkoniemi, Norja": "Kirkenes, Noruega",
  "Inari": "Inari",
  "Luosto": "Luosto",
  "Kemi": "Kemi",
  "Tornio ja Haaparanta": "Tornio y Haparanda",
  "Posio": "Posio",
  "Ranua": "Ranua"
 },
 "ryhmat": {
  "adventure": {
   "kelkka": {
    "nimi": "Motos de nieve",
    "lause": "Conduce usted detrás del guía por bosques o montes.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión en moto de nieve",
     "monta": "{n} excursiones en moto de nieve"
    }
   },
   "pilkki": {
    "nimi": "Pesca en hielo",
    "lause": "El guía perfora el agujero y prepara café en la hoguera.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión de pesca en hielo",
     "monta": "{n} excursiones de pesca en hielo"
    }
   },
   "murtaja": {
    "nimi": "Rompehielos y flotación",
    "lause": "Flota seco entre el hielo con traje de supervivencia.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión entre el hielo",
     "monta": "{n} excursiones entre el hielo"
    }
   },
   "putous": {
    "nimi": "Cascadas heladas de Korouoma",
    "lause": "Camina por un cañón con cascadas congeladas.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión a las cascadas heladas",
     "monta": "{n} excursiones a las cascadas heladas"
    }
   },
   "karting": {
    "nimi": "Karting sobre hielo",
    "lause": "Neumáticos con clavos en una pista helada.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} sesión de karting sobre hielo",
     "monta": "{n} sesiones de karting sobre hielo"
    }
   }
  },
  "animals": {
   "husky": {
    "nimi": "Huskies",
    "lause": "Conduzca usted o déjese llevar.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión con huskies",
     "monta": "{n} excursiones con huskies"
    }
   },
   "poro": {
    "nimi": "Renos",
    "lause": "Granjas de renos y paseos en trineo.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión con renos",
     "monta": "{n} excursiones con renos"
    }
   },
   "elainpuisto": {
    "nimi": "Parque de Ranua",
    "lause": "Osos polares, linces y glotones.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión al parque de fauna",
     "monta": "{n} excursiones al parque de fauna"
    }
   }
  },
  "northern-lights": {
   "auto": {
    "nimi": "En coche o autobús",
    "lause": "El guía busca el mejor lugar de la noche.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión en coche o autobús",
     "monta": "{n} excursiones en coche o autobús"
    }
   },
   "kamera": {
    "nimi": "Con cámara",
    "lause": "Una excursión fotográfica con guía.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión fotográfica",
     "monta": "{n} excursiones fotográficas"
    }
   },
   "kelkka": {
    "nimi": "En moto de nieve",
    "lause": "Un safari nocturno por bosques y montes.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión de auroras en moto",
     "monta": "{n} excursiones de auroras en moto"
    }
   },
   "rauhassa": {
    "nimi": "Con calma",
    "lause": "Junto al fuego, en la sauna, en trineo o con raquetas.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} noche tranquila de auroras",
     "monta": "{n} noches tranquilas de auroras"
    }
   }
  },
  "winter-sports": {
   "rinteet": {
    "nimi": "Esquí alpino",
    "lause": "Las estaciones de esquí de Laponia.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} estación de esquí",
     "monta": "{n} estaciones de esquí"
    }
   },
   "lumikengat": {
    "nimi": "Raquetas de nieve",
    "lause": "Con guía por bosques y montes.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión con raquetas",
     "monta": "{n} excursiones con raquetas"
    }
   },
   "hiihto": {
    "nimi": "Esquí de fondo",
    "lause": "Primeros pasos o un día en la naturaleza.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión de esquí",
     "monta": "{n} excursiones de esquí"
    }
   },
   "pyora": {
    "nimi": "Fatbike",
    "lause": "Ruedas anchas por el bosque nevado.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión en bici",
     "monta": "{n} excursiones en bici"
    }
   }
  },
  "wellness": {
   "sauna": {
    "nimi": "Sauna y baño helado",
    "lause": "Sauna de humo, sauna de hielo o sauna privada.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} experiencia de sauna",
     "monta": "{n} experiencias de sauna"
    }
   },
   "kellunta": {
    "nimi": "Flotación en hielo",
    "lause": "Con traje de supervivencia entre el hielo.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión de flotación",
     "monta": "{n} excursiones de flotación"
    }
   }
  },
  "culture": {
   "joulupukki": {
    "nimi": "Papá Noel",
    "lause": "Su pueblo con guía, huskies o renos.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión al pueblo de Papá Noel",
     "monta": "{n} excursiones al pueblo de Papá Noel"
    }
   },
   "lumi": {
    "nimi": "Hecho de nieve",
    "lause": "Un hotel de nieve y Snowman World.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} atracción de nieve",
     "monta": "{n} atracciones de nieve"
    }
   },
   "museo": {
    "nimi": "Museos y amatistas",
    "lause": "Arktikum, Korundi, Siida y la mina de Luosto.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} museo o visita",
     "monta": "{n} museos y visitas"
    }
   },
   "kohteet": {
    "nimi": "Por su cuenta",
    "lause": "Lugares para los que no necesita excursión.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} lugar",
     "monta": "{n} lugares"
    }
   }
  },
  "food": {
   "tuli": {
    "nimi": "Comer en la naturaleza",
    "lause": "Cena o degustación en plena naturaleza.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} comida en la naturaleza",
     "monta": "{n} comidas en la naturaleza"
    }
   },
   "poyta": {
    "nimi": "A la mesa",
    "lause": "Una cena o una ruta por restaurantes.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} experiencia gastronómica",
     "monta": "{n} experiencias gastronómicas"
    }
   },
   "rapu": {
    "nimi": "Cangrejo real",
    "lause": "En Kirkenes, en el lado noruego.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión de cangrejo real",
     "monta": "{n} excursiones de cangrejo real"
    }
   }
  },
  "summer": {
   "puistot": {
    "nimi": "Parques nacionales",
    "lause": "Camine, pedalee o juegue al golf por su cuenta.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} lugar",
     "monta": "{n} lugares"
    }
   },
   "vesi": {
    "nimi": "En el agua",
    "lause": "Reme o salga en barco a por cangrejos.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión en el agua",
     "monta": "{n} excursiones en el agua"
    }
   },
   "patikka": {
    "nimi": "Senderismo",
    "lause": "Korouoma y Auttiköngäs con guía.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} caminata guiada",
     "monta": "{n} caminatas guiadas"
    }
   }
  },
  "fishing": {
   "pilkki": {
    "nimi": "Pesca en hielo",
    "lause": "El guía lleva el equipo al lago.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión de pesca en hielo",
     "monta": "{n} excursiones de pesca en hielo"
    }
   },
   "kelkka": {
    "nimi": "Pescar en moto de nieve",
    "lause": "Una excursión en moto con parada para pescar.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión de moto y pesca",
     "monta": "{n} excursiones de moto y pesca"
    }
   },
   "rapu": {
    "nimi": "Cangrejo real",
    "lause": "En Kirkenes, en el lado noruego.",
    "nappi": "Ver {x}",
    "retkia": {
     "yksi": "{n} excursión de cangrejo real",
     "monta": "{n} excursiones de cangrejo real"
    }
   }
  }
 },
 "paikatTeksti": {
  "winter-sports": {
   "otsikko": "Las estaciones de esquí de Laponia",
   "johdanto": "Las pistas abiertas, los pases de esquí y el alquiler están en la web de cada estación."
  },
  "culture": {
   "otsikko": "Visitas por su cuenta",
   "johdanto": "Los horarios y las entradas están en la web de cada lugar."
  },
  "summer": {
   "otsikko": "Verano sin guía",
   "johdanto": "La entrada a los parques nacionales es gratuita. Los precios del golf y del bike park están en sus webs."
  }
 },
 "nimet": {
  "462526": "Paseo con huskies en el pueblo de Papá Noel",
  "462648": "Paseo con huskies de 5 km y visita al criadero",
  "437502": "Safari con huskies de día",
  "654057": "Paseo con huskies de 5 km en Levi",
  "1107156": "Safari con huskies y tentempié junto al fuego",
  "1107191": "Paseo con huskies en familia, 2,5 km",
  "331216": "Aventura con huskies de 6 km, usted conduce",
  "239642": "Safari con huskies de 1 a 20 km, elija la distancia",
  "404447": "Safari con huskies de 7 km, usted conduce",
  "453311": "Safari con huskies y guía, usted conduce",
  "510769": "Safari con huskies por los bosques de Levi",
  "853272": "Safari con huskies de 10 km y visita al criadero",
  "673126": "Safari con huskies de 5 km y visita a la granja",
  "901372": "Paseo con huskies y bebida caliente",
  "828814": "Huskies y renos en el pueblo de Papá Noel",
  "503967": "Huskies y renos en una sola excursión",
  "986260": "Husky, reno y moto de nieve en una excursión",
  "320613": "Huskies, renos y paseo en moto de nieve",
  "1272707": "Riisitunturi, 10 km con huskies y almuerzo",
  "300556": "Granja de renos y paseo en trineo",
  "1106609": "Paseo con renos, tentempié y cuentos",
  "908250": "Visita a una granja de renos",
  "805244": "Auroras boreales en trineo de renos",
  "301148": "Renos, huskies y el pueblo de Papá Noel",
  "509765": "Día completo en moto de nieve por la naturaleza",
  "1107299": "Safari en moto de nieve y tentempié junto al fuego",
  "790865": "Safari en moto de nieve por los montes",
  "96006": "Safari en moto de nieve en Ylläs, día completo",
  "699161": "Safari en motos de nieve nuevas",
  "330931": "Safari en moto de nieve por la naturaleza, día completo",
  "54455": "Safari fácil en moto de nieve en Rovaniemi",
  "527869": "Aventura guiada en moto de nieve",
  "404705": "Safari en moto de nieve, pesca en hielo y almuerzo",
  "404689": "Safari fácil en moto de nieve por la naturaleza",
  "478499": "Safari en moto de nieve por la naturaleza de Levi",
  "593867": "Safari en moto de nieve por los montes de Levi",
  "997691": "Safari en moto de nieve a pueblos de Laponia",
  "1289642": "Safari familiar en moto de nieve y pesca en hielo",
  "476219": "Aventura en moto de nieve y pesca en hielo",
  "1163689": "Moto de nieve por el bosque en grupo pequeño",
  "514130": "Paseo en moto de nieve y bebidas calientes",
  "516799": "Noche en moto de nieve, hoguera y tentempié",
  "1139451": "En moto de nieve a pescar al lago Inari",
  "788580": "Safari en moto de nieve a la triple frontera",
  "606672": "Safari panorámico en moto de nieve",
  "1385664": "Dos días en moto de nieve con noche en la naturaleza",
  "1120706": "En busca de auroras en moto de nieve",
  "672280": "Fotografía de auroras boreales en Ylläs",
  "1134130": "Auroras boreales con raquetas de nieve",
  "492901": "Auroras boreales desde Rovaniemi",
  "693623": "Auroras boreales desde Levi",
  "600186": "Auroras boreales y estrellas con telescopio",
  "1220978": "Fotografía de auroras boreales en Levi",
  "762238": "Auroras boreales y tentempié junto al fuego",
  "826892": "Fotografía de auroras boreales en Saariselkä",
  "820274": "Caza de auroras en moto de nieve",
  "863793": "Auroras boreales desde Inari",
  "407158": "Auroras boreales en moto de nieve",
  "301248": "Safari de auroras en moto de nieve y hoguera",
  "192594": "Auroras boreales, sauna y comida a la brasa",
  "97047": "Con raquetas por un bosque antiguo",
  "183797": "Raquetas de nieve por la naturaleza de Rovaniemi",
  "1100044": "Raquetas hasta Kellostapuli y almuerzo",
  "800450": "Raquetas en el parque nacional Urho Kekkonen",
  "1167711": "Raquetas de nieve en Muotkatunturi",
  "521039": "Esquí de fondo para principiantes",
  "97059": "Esquí con guía por la naturaleza y almuerzo",
  "195392": "Pesca en hielo en Rovaniemi",
  "468799": "Pesca en hielo en un lago helado",
  "539112": "Excursión de pesca sobre el lago",
  "865688": "Pesca en hielo en Saariselkä",
  "1187391": "Pesca en hielo en Ruka",
  "896901": "Pesca en hielo en moto de nieve",
  "1158887": "Safari de cangrejo real a Kirkenes",
  "1200620": "Cangrejo real en barco en Kirkenes",
  "540471": "Sauna tradicional y baño helado",
  "1167518": "Sauna de humo y sauna de hielo",
  "675809": "Sauna privada, baño helado y cena en la naturaleza",
  "454802": "Arctic SnowHotel y sauna de nieve",
  "1101825": "Ruta gastronómica por Rovaniemi, cuatro degustaciones",
  "834694": "Cena del chef en la naturaleza",
  "823102": "Degustación junto al fuego en una kota",
  "1205230": "Cena de tres platos silvestres de Kuusamo",
  "672688": "Cena en un iglú de cristal",
  "404948": "Snowman World, entrada",
  "302863": "Visita al Arctic SnowHotel",
  "833435": "Arktikum, entrada",
  "434430": "Pueblo de Papá Noel con guía y almuerzo",
  "1074394": "Una noche en el Arctic SnowHotel",
  "833481": "Museo de arte Korundi, entrada",
  "1205565": "El Rovaniemi de Alvar Aalto con guía",
  "1391922": "Museo sami Siida y el pueblo de Inari",
  "1073428": "Excursión a la mina de amatistas de Luosto",
  "486232": "Flotación en hielo en Rovaniemi",
  "311913": "Karting sobre hielo en Rovaniemi",
  "495459": "Karting sobre hielo en Levi",
  "97086": "Flotación en hielo en el lago Ylläsjärvi",
  "504004": "Rompehielos Sampo y flotación en hielo",
  "727868": "Rompehielos Sampo desde Tornio o Haparanda",
  "727384": "Rompehielos Arktis y flotación en hielo",
  "349531": "Cañón y cascadas heladas de Korouoma",
  "495118": "Cascadas heladas de Korouoma y barbacoa",
  "462678": "Cascadas heladas de Korouoma con fotos profesionales",
  "830206": "Cascadas heladas de Korouoma y almuerzo al fuego",
  "439000": "Un día en Riisitunturi con almuerzo",
  "786889": "Parque de fauna de Ranua con transporte",
  "515201": "Fatbike por el bosque nevado",
  "388479": "Día completo en canoa",
  "1231030": "Caminata a Korouoma y Auttiköngäs",
  "1391700": "Kayak, Auttiköngäs y Korouoma"
 },
 "tanaan": {
  "otsikko": "¿Qué hacer hoy?",
  "johdanto": "Tres excursiones con plazas. Elija un lugar o use su ubicación.",
  "paikat": {
   "rovaniemi": {
    "nimi": "Rovaniemi",
    "missa": "en Rovaniemi",
    "mista": "el centro de Rovaniemi"
   },
   "levi": {
    "nimi": "Levi",
    "missa": "en Levi",
    "mista": "el centro de Levi"
   },
   "yllas": {
    "nimi": "Ylläs",
    "missa": "en Ylläs",
    "mista": "Äkäslompolo"
   },
   "ruka": {
    "nimi": "Ruka",
    "missa": "en Ruka",
    "mista": "el centro de Ruka"
   },
   "pyha": {
    "nimi": "Pyhä",
    "missa": "en Pyhä",
    "mista": "Pyhätunturi"
   }
  },
  "valitse": "Elija un lugar",
  "lahella": "Cerca de mí",
  "haetaan": "Buscando su ubicación",
  "eiLupaa": "No encontramos su ubicación. Elija un lugar.",
  "kaukana": "No hay puntos de salida cerca de usted. Elija un lugar.",
  "syy": {
   "edullisin": "Mejor precio",
   "saa": "Va con este tiempo",
   "lapset": "Con niños",
   "ensin": "Sale primero"
  },
  "halvin": "La excursión disponible más barata",
  "kaikenikaisille": "Apta para todas las edades",
  "ikaraja": "Desde {n} años",
  "tyyni": "Calma y {x}",
  "eiTuulta": "Sin viento fuerte, {x}",
  "selkea": "Despejado y {x}",
  "pakkanen": "Mucho frío, {x}",
  "tuuli": "Viento de {n} m/s y {x}",
  "tuuliMetsa": "Viento de {n} m/s, la ruta va al abrigo del bosque",
  "sade": "Se espera nieve o lluvia, {x}",
  "revontulet": "{n} % de probabilidad de auroras",
  "pakkasta": {
   "yksi": "{n} grado bajo cero",
   "monta": "{n} grados bajo cero"
  },
  "lamminta": {
   "yksi": "{n} grado sobre cero",
   "monta": "{n} grados sobre cero"
  },
  "nolla": "cero grados",
  "taivas": {
   "selkea": "despejado",
   "puoli": "parcialmente nublado",
   "pilvi": "nublado"
  },
  "nyt": "Ahora hay {x} {paikka}.",
  "nytTaivas": "Ahora hay {x} {paikka} y está {taivas}.",
  "tanaan": "Hoy",
  "huomenna": "Mañana",
  "klo": "a las {x}",
  "kestoJaMatka": "Dura {x}, {matka}",
  "vapaana": "Disponible",
  "paikkaa": {
   "yksi": "{n} plaza",
   "monta": "{n} plazas"
  },
  "paikkoja": "Plazas",
  "tilaa": "disponibles",
  "lahtoKeskustasta": "salida desde {x}",
  "matkaPaikasta": "a unos {matka} desde {x}",
  "matkaSinusta": "a unos {matka} de usted",
  "tarjollaTanaanYksi": "Hoy hay {n} salida disponible.",
  "tarjollaTanaan": "Hoy hay {n} salidas disponibles.",
  "tarjollaHuomenna": "Hoy ya no hay salidas disponibles, mañana hay {n}.",
  "tarjollaMyohemmin": "No hay salidas disponibles ni hoy ni mañana. Estas son las siguientes.",
  "eiMitaan": "No hay salidas disponibles aquí en una semana.",
  "virhe": "Ahora mismo no se pudieron leer las salidas disponibles.",
  "listaan": "Ver todas las excursiones",
  "luettu": "Las plazas disponibles se leyeron en los calendarios de los organizadores {x}. Reserva en GetYourGuide y allí ve el precio final y los horarios disponibles antes de pagar. Previsión del Instituto Meteorológico de Finlandia.",
  "saannot": [
   "Incluimos excursiones cuyo calendario muestra plazas disponibles. El dato tiene 15 minutos como máximo y falta al menos una hora y media para la salida.",
   "El precio aparece cuando es el mismo en el calendario del organizador y en la página de reserva. El mejor precio es el más bajo de ellos.",
   "Con niños significa una edad mínima de 6 años o menos, 3 horas como máximo y salida de día.",
   "Lo que va con el tiempo se elige según la previsión a la hora de la excursión. Con viento o mucho frío van primero las excursiones cortas por el bosque. Una excursión de auroras solo aparece si la probabilidad es de al menos el 25 por ciento.",
   "En esta sección no se puede comprar un puesto."
  ],
  "naotsikko": "Cómo elegimos",
  "hintaVaraussivulla": "El precio está en la página de reserva.",
  "nosto": "Tres excursiones disponibles para el tiempo, el precio y los niños",
  "henkilo": "por persona",
  "varaa": "Reservar",
  "varaaNimi": "Reservar en GetYourGuide, {nimi}",
  "nostoTanaan": {
   "yksi": "{n} salida disponible {paikka}, precio {x}",
   "monta": "{n} salidas disponibles {paikka} desde {x}"
  },
  "nostoHuomenna": {
   "yksi": "{n} salida disponible {paikka}, precio {x}",
   "monta": "{n} salidas disponibles {paikka} desde {x}"
  }
 },
 "rivit": {
  "rovaniemi": [
   "Huskies, renos, motos de nieve y auroras boreales de noviembre a marzo.",
   "Las noches son claras. En septiembre llegan los colores de otoño y vuelven las auroras.",
   "El vuelo desde Helsinki dura 1 h 20 min. El tren nocturno llega por la mañana.",
   "2–3 noches bastan para el pueblo de Papá Noel, una excursión larga y las auroras."
  ],
  "levi": [
   "44 pistas, huskies, motos de nieve y granjas de renos. La Copa del Mundo de eslalon es en noviembre.",
   "La telecabina sube a ciclistas y senderistas al monte. Se puede jugar al golf de noche.",
   "A 15 min del aeropuerto de Kittilä. En el pueblo se va a pie a todas partes.",
   "3–5 noches si quiere esquiar y hacer una excursión."
  ],
  "yllas": [
   "63 pistas y unos 300 km de pistas de fondo. Los pueblos son oscuros y las auroras se ven bien.",
   "Camine por el parque nacional. En septiembre llegan los colores de otoño.",
   "Del aeropuerto de Kittilä, 35 min hasta Ylläsjärvi y 50 min hasta Äkäslompolo.",
   "Al menos 3 noches. En marzo hay mucha nieve y días largos."
  ],
  "saariselka": [
   "Auroras boreales, excursiones en moto de nieve y una sauna de humo en Kiilopää.",
   "El parque nacional empieza al borde del pueblo. En Tankavaara puede buscar oro.",
   "A 25 km del aeropuerto de Ivalo. En el pueblo se va a pie a todas partes.",
   "3 noches bastan para una excursión larga, las auroras y la sauna de humo."
  ],
  "inari": [
   "Cielo oscuro para las auroras.",
   "Paseos en barco por el lago Inari de junio a septiembre.",
   "A 45 min del aeropuerto de Ivalo. Un coche resulta útil.",
   "El museo Siida lleva medio día. Mucha gente visita también Saariselkä en el mismo viaje."
  ],
  "ruka": [
   "41 pistas, normalmente abiertas de octubre a mayo.",
   "Los osos se observan desde un refugio, y el sendero Karhunkierros mide 81 km.",
   "A 27 km del aeropuerto de Kuusamo, media hora en coche.",
   "La ruta de 12 km del Karhunkierros lleva un día. Reserve el refugio de osos con meses de antelación."
  ],
  "posio": [
   "Los árboles de Riisitunturi están cubiertos de nieve de enero a marzo.",
   "Camine por Korouoma o suba a Riisitunturi para ver los lagos.",
   "Necesita coche. Unas 2 h desde Rovaniemi y 1 h desde Ruka.",
   "Un día basta. Lleve comida y agua, porque hay pocas cafeterías."
  ],
  "tornio": [
   "El rompehielos Sampo navega de diciembre a abril.",
   "En Kukkolankoski se pesca corégono con red de mano, y se juega al golf en dos países.",
   "Del aeropuerto de Kemi-Tornio, 10 min hasta Kemi y 25 min hasta Tornio.",
   "1–2 noches bastan. Desde Tornio se cruza a pie la frontera con Suecia."
  ],
  "pyha-luosto": [
   "Pyhä tiene pistas empinadas y suaves. En Luosto un tren de nieve lleva a la mina de amatistas.",
   "Baje al cañón de Isokuru, de unos 220 m de profundidad.",
   "A unas 1,5 h del aeropuerto de Rovaniemi. Entre los pueblos hay media hora en coche.",
   "2–3 noches bastan. Elija Pyhä para esquiar y Luosto para caminar."
  ]
 },
 "nahtavat": {
  "rov-santa-village": {
   "nimi": "Pueblo de Papá Noel",
   "tieto": "Conoce a Papá Noel y cruza el círculo polar. Para todas las edades."
  },
  "rov-arktikum": {
   "nimi": "Arktikum",
   "tieto": "Museo y centro de ciencia sobre la historia de Laponia y la naturaleza ártica."
  },
  "rov-santapark": {
   "nimi": "SantaPark",
   "tieto": "Un parque navideño en una cueva subterránea. Ideal para familias."
  },
  "rov-ounasvaara-ski": {
   "nimi": "Pistas de Ounasvaara",
   "tieto": "10 pistas y pistas de fondo junto al centro de Rovaniemi. El precio es del pase de un día."
  },
  "lev-ski-resort": {
   "nimi": "Pistas de Levi",
   "tieto": "44 pistas y 230 km de pistas de fondo. Algunas abren por la noche."
  },
  "lev-bike-park": {
   "nimi": "Levi Bike Park",
   "tieto": "El remonte sube la bici. Hay rutas para principiantes y expertos."
  },
  "yll-ski-resort": {
   "nimi": "Pistas de Ylläs",
   "tieto": "63 pistas, la más larga de 3 km. Hay unos 300 km de pistas de fondo."
  },
  "yll-pallas-hike": {
   "nimi": "Parque nacional Pallas-Yllästunturi",
   "tieto": "Senderos señalizados por montes, bosques y turberas."
  },
  "saa-gold-panning": {
   "nimi": "Museo del Oro en Tankavaara",
   "tieto": "Busca oro y se queda con lo que encuentre."
  },
  "saa-uk-national-park": {
   "nimi": "Parque nacional Urho Kekkonen",
   "tieto": "Rutas de un día y travesías largas. Los refugios abiertos son gratuitos."
  },
  "ina-siida-museum": {
   "nimi": "Museo sami Siida",
   "tieto": "El museo trata de los sami y la naturaleza del norte. Cuente con medio día."
  },
  "ina-pielpajärvi": {
   "nimi": "Iglesia de Pielpajärvi",
   "tieto": "La iglesia es de 1760. Se llega a pie o esquiando, 4,5 km por el bosque."
  },
  "ruk-ski-resort": {
   "nimi": "Pistas de Ruka",
   "tieto": "41 pistas y 22 remontes. Algunas pistas abren por la noche."
  },
  "ruk-karhunkierros": {
   "nimi": "Karhunkierros",
   "tieto": "Una ruta de 81 km en el parque nacional de Oulanka. La vuelta de 12 km lleva un día."
  },
  "pos-riisitunturi": {
   "nimi": "Parque nacional Riisitunturi",
   "tieto": "Los árboles nevados se ven mejor de enero a marzo."
  },
  "pos-korouoma": {
   "nimi": "Cañón de Korouoma",
   "tieto": "En invierno cuelgan de las paredes cascadas heladas de hasta 40 m."
  },
  "pos-pentik": {
   "nimi": "Centro cultural Pentik-mäki",
   "tieto": "Cerámica, museos y cafetería en el centro de Posio."
  },
  "tor-snowcastle": {
   "nimi": "Sala de nieve de Kemi",
   "tieto": "Esculturas y tobogán de hielo en el interior. Abierta todo el año."
  },
  "tor-whitefish-festival": {
   "nimi": "Rápidos de Kukkolankoski",
   "tieto": "En verano se ve cómo se pesca el corégono con red de mano."
  },
  "tor-green-zone": {
   "nimi": "Green Zone Golf",
   "tieto": "En una misma ronda juega en Finlandia y en Suecia."
  },
  "pyh-amethyst-mine": {
   "nimi": "Mina de amatistas de Lampivaara",
   "tieto": "Excava usted mismo y se queda con una piedra. El precio es desde la entrada de la mina."
  },
  "pyh-national-park": {
   "nimi": "Parque nacional Pyhä-Luosto",
   "tieto": "El cañón de Isokuru tiene unos 220 m de profundidad. Hay escaleras y pasarelas."
  },
  "pyh-ski-resort": {
   "nimi": "Pistas de Pyhä",
   "tieto": "El desnivel es de 280 m. Pistas suaves para niños y baches para expertos."
  },
  "kem-suomu-ski": {
   "nimi": "Pistas de Suomu",
   "tieto": "10 pistas a unos 40 minutos de Kemijärvi. El precio es del pase de un día."
  },
  "kem-santas-village": {
   "nimi": "Santa’s Little Village",
   "tieto": "Papá Noel y un pequeño hotel de troncos junto al lago en Kemijärvi."
  }
 },
 "maksuton": "Entrada gratuita"
};
export default t;
