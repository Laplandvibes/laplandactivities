// Guía de temporada y planificación en español para las páginas de destino y categoría.
// Redactada en español, no traducida automáticamente. Base factual:
// src/data/destinations.ts, categories.ts y activities.ts — sin precios,
// cifras de visitantes ni temperaturas inventadas. Tratamiento: usted, como en copy.es.ts.

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi temporada a temporada',
      seasonWinter: "De noviembre a marzo puede ir en moto de nieve y en trineo de huskies o de renos, pescar en hielo y salir a ver auroras boreales. En diciembre el día es muy corto, así que hay muchas horas de oscuridad. Navidad y Año Nuevo son las semanas con más gente del año.",
      seasonSummer: 'En verano hay luz toda la noche. En las granjas de huskies puede conocer a los perros y a los cachorros. El Arktikum abre todo el año. SantaPark abre en verano desde principios de julio hasta mediados de agosto. En septiembre llegan los colores de otoño y se pueden volver a ver auroras boreales.',
      planTitle: 'Planificar un viaje a Rovaniemi',
      planGetting: "El vuelo desde Helsinki dura algo más de una hora. El tren nocturno llega por la mañana. Muchas empresas de huskies y renos están a unos 20 minutos en coche y le recogen en el hotel. Por eso es posible que no necesite coche.",
      planStay: "Bastan dos o tres noches. Le da tiempo a visitar el Pueblo de Papá Noel, hacer una excursión larga y salir una noche a ver auroras boreales. Reserve con tiempo las excursiones de diciembre, febrero y marzo. Cruzar el Círculo Polar Ártico es gratis. El certificado cuesta unos pocos euros.",
    },
    levi: {
      seasonsTitle: 'Levi temporada a temporada',
      seasonWinter: "Levi tiene 44 pistas y 26 remontes. Dos de ellos son telecabinas. En noviembre se corre aquí el eslalon de la Copa del Mundo. También puede ir en trineo de huskies y en moto de nieve, visitar una granja de renos y salir a ver auroras boreales.",
      seasonSummer: "En verano la telecabina sube a ciclistas y senderistas al fjell. Se puede jugar al golf en plena noche, porque el sol no se pone. Las pistas de esquí de fondo del invierno son en verano rutas para caminar y correr.",
      planTitle: 'Planificar un viaje a Levi',
      planGetting: 'Del aeropuerto de Kittilä a Levi hay unos 15 minutos. En el pueblo puede ir a pie a todas partes. Solo necesita coche si quiere visitar, por ejemplo, Ylläs.',
      planStay: "Reserve de tres a cinco noches si quiere esquiar y hacer alguna excursión. Las habitaciones junto a las pistas y las excursiones con huskies se llenan primero en Navidad y en las vacaciones de esquí de marzo. El pase de esquí y los esquís se consiguen fácilmente al llegar.",
    },
    yllas: {
      seasonsTitle: 'Ylläs temporada a temporada',
      seasonWinter: 'Ylläs tiene 63 pistas, y la más larga mide tres kilómetros. Hay unos 300 kilómetros de pistas de esquí de fondo. Los pueblos son pequeños, así que el cielo es oscuro y las auroras boreales se ven bien.',
      seasonSummer: "En verano puede hacer senderismo en el parque nacional Pallas-Yllästunturi. Las rutas van por el fjell, por el bosque y por pasarelas de madera sobre las turberas. A finales del verano hay bayas y setas en el bosque, y en septiembre llegan los colores de otoño.",
      planTitle: 'Planificar un viaje a Ylläs',
      planGetting: "Desde el aeropuerto de Kittilä hay unos 35 minutos hasta Ylläsjärvi y 50 minutos hasta Äkäslompolo. Los pueblos están en lados distintos del fjell, así que elija el pueblo antes de reservar. Äkäslompolo es más tranquilo. Con coche es más fácil moverse.",
      planStay: 'Elija Ylläs si quiere tranquilidad, un cielo oscuro y largas pistas de esquí de fondo. Reserve al menos tres noches. En marzo hay mucha nieve y días luminosos.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä temporada a temporada',
      seasonWinter: "Se pueden ver auroras boreales de septiembre a abril. En pleno invierno el día es corto. Puede ir en moto de nieve por la naturaleza salvaje, esquiar y visitar la sauna de humo de Kiilopää. Junto a la sauna hay un agujero en el hielo para bañarse.",
      seasonSummer: 'El parque nacional Urho Kekkonen empieza en el borde del pueblo. Las rutas y los refugios abiertos son gratuitos. En Tankavaara puede buscar oro y quedarse con las pepitas que encuentre. Desde Kirkenes, en Noruega, puede salir a pescar cangrejo real.',
      planTitle: 'Planificar un viaje a Saariselkä',
      planGetting: "Vuele a Ivalo. Desde allí hay 25 kilómetros. En el pueblo puede ir a pie a todas partes. Para ir a Tankavaara y Kiilopää necesita coche o una excursión con transporte incluido. Puede visitar Inari en un día.",
      planStay: 'En tres noches le da tiempo a hacer una caminata larga o una excursión en moto de nieve, ver auroras boreales y visitar la sauna de humo. Reserve un día entero para la salida de cangrejo real. Los refugios abiertos no se pueden reservar. Quien llega primero se queda con el sitio.',
    },
    inari: {
      seasonsTitle: 'Inari temporada a temporada',
      seasonWinter: "El invierno es tranquilo y oscuro, así que las auroras boreales se ven bien. El museo sami Siida lleva medio día. Puede visitar a una familia que cría renos y escuchar cómo es su trabajo.",
      seasonSummer: "En verano puede salir en barco por el lago Inari y ver Ukonsaari, un lugar sagrado del pueblo sami. También puede remar de noche, porque el sol no se pone. A la iglesia de Pielpajärvi, en plena naturaleza, se llega a pie por un bosque antiguo. Los camemoros maduran a finales de julio.",
      planTitle: 'Planificar un viaje a Inari',
      planGetting: 'Desde el aeropuerto de Ivalo hay unos 45 minutos. Por el pueblo puede ir a pie, pero muchos lugares están más lejos, a orillas del lago. Un coche resulta útil. Muchos viajeros visitan también Saariselkä en el mismo viaje.',
      planStay: 'Reserve al menos medio día para Siida. De octubre a mayo el museo cierra los domingos. Solo hay excursiones en barco de junio a septiembre. Inari es para usted si quiere conocer la cultura sami y estar en calma. Aquí no hay estación de esquí.',
    },
    ruka: {
      seasonsTitle: 'Ruka temporada a temporada',
      seasonWinter: 'En Ruka se suele poder esquiar de octubre a mayo, porque la nieve se guarda durante el verano. Hay 41 pistas y 22 remontes, y el pueblo está junto a las pistas. También puede ir en moto de nieve y en trineo de huskies. En Korouoma se escalan cascadas heladas.',
      seasonSummer: 'En verano puede observar osos desde un puesto de observación y hacer rafting en el río Kitkajoki. Karhunkierros es una ruta de senderismo de 81 kilómetros en el parque nacional de Oulanka. En las pistas se puede montar en bicicleta de montaña.',
      planTitle: 'Planificar un viaje a Ruka',
      planGetting: 'Desde el aeropuerto de Kuusamo hay 27 kilómetros hasta Ruka, una media hora en coche. Ruka está en Kuusamo, justo al sur del límite de Laponia. Alquile un coche si quiere ir a Oulanka, a Korouoma o a los puestos de observación de osos.',
      planStay: 'Si va a esquiar, alójese junto a las pistas. Así no necesita coche. Reserve el puesto de observación de osos con meses de antelación. Karhunkierros tiene también una ruta de 12 kilómetros que se hace a pie en un día.',
    },
    posio: {
      seasonsTitle: 'Posio temporada a temporada',
      seasonWinter: 'De enero a marzo los árboles de Riisitunturi están cubiertos de una gruesa capa de nieve. En el cañón de Korouoma hay cascadas heladas, y las más altas miden unos 40 metros. A cualquiera de los dos lugares se puede ir a pie en un día. Salga por la mañana, porque el día es corto.',
      seasonSummer: 'En verano puede hacer senderismo en Korouoma y subir a pie a Riisitunturi para ver los lagos. Si llueve, puede visitar la galería y la tienda de fábrica de Pentik.',
      planTitle: 'Planificar un viaje a Posio',
      planGetting: 'Necesita coche. Desde Rovaniemi hay unas dos horas y desde Ruka cerca de una hora. Puede ir y volver en el día desde cualquiera de los dos.',
      planStay: "Basta un día para el parque nacional o el cañón y la tienda de Pentik. Lleve comida y agua, porque hay pocas cafeterías. Los árboles nevados se ven mejor de enero a marzo.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haparanda y Kemi temporada a temporada',
      seasonWinter: 'En Kemi puede subir a bordo del rompehielos Sampo. Se puede flotar en el mar con un traje de supervivencia si se mide al menos 140 cm. En el recinto del SnowCastle hay una sala de nieve abierta todo el año y, en invierno, un parque de nieve. El castillo de nieve ya no se construye.',
      seasonSummer: "En Kukkolankoski puede ver cómo se saca el corégono con un salabre de mango largo. En el río Tornio se pesca salmón. En Green Zone Golf juega en Finlandia y en Suecia durante la misma vuelta.",
      planTitle: 'Planificar un viaje a Tornio',
      planGetting: "Desde el aeropuerto de Kemi-Tornio hay unos 10 minutos hasta Kemi y unos 25 minutos hasta Tornio. Desde Tornio puede cruzar la frontera a pie hasta Haparanda, en Suecia.",
      planStay: 'Bastan una o dos noches. En invierno le da tiempo a ver el rompehielos y el parque de nieve. En verano puede ir al río y jugar al golf. El IKEA de Haparanda está justo al lado de la frontera.',
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto temporada a temporada',
      seasonWinter: 'Pyhä tiene pistas empinadas y también pistas suaves para niños. Desde Luosto, un tren de nieve lleva a la mina de amatista de Lampivaara. Entre los dos pueblos hay un parque nacional donde se puede hacer esquí de fondo.',
      seasonSummer: "En verano puede caminar hasta la garganta de Isokuru, que tiene unos 220 metros de profundidad. En la ruta hay pasarelas de madera y escaleras. En la mina de amatista puede excavar y quedarse con una piedra.",
      planTitle: 'Planificar un viaje a Pyhä-Luosto',
      planGetting: "Desde el aeropuerto de Rovaniemi hay unas 1,5 horas. Pyhä y Luosto son dos pueblos distintos, y en coche hay cerca de media hora entre ellos. Elija el pueblo antes de reservar.",
      planStay: 'Elija Pyhä si quiere esquiar. Elija Luosto si quiere caminar y cavar en busca de amatistas. Bastan dos o tres noches. De los dos pueblos salen rutas señalizadas hacia el parque nacional.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi temporada a temporada',
      seasonWinter: 'Puede pescar en hielo en el lago, cerca del centro, y conducir su propio trineo de huskies. En la pequeña aldea de Papá Noel puede conocer a Papá Noel. Las pistas de Suomu están a unos 40 minutos en coche.',
      seasonSummer: "En las calles de la ciudad hay grandes esculturas de madera. Se hacen desde 1985 en la semana internacional de talla en madera. En el lago puede salir en barca y pescar.",
      planTitle: 'Planificar un viaje a Kemijärvi',
      planGetting: "Un tren nocturno al día va desde Helsinki hasta Kemijärvi. Desde Rovaniemi hay cerca de una hora en coche. Pyhä está a 50 kilómetros.",
      planStay: 'Kemijärvi es para usted si viaja en tren y quiere tranquilidad. Pyhä y Suomu están a poca distancia en coche. Bastan una o dos noches.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'Qué significa aquí la aventura ártica',
      covers: "Puede ir en moto de nieve desde un par de horas hasta un día entero. Puede conducir un kart sobre un lago helado, escalar una cascada helada en Korouoma o dormir en un hotel de nieve. En Kemi puede subir a bordo de un rompehielos. En verano puede hacer rafting en el río Kitkajoki.",
      whenToGo: 'La mayoría de las excursiones son de noviembre a marzo, cuando hay suficiente nieve y hielo. El rafting se hace de primavera a otoño. Los hoteles de nieve solo abren en invierno.',
      chooseTitle: 'Elegir una excursión de aventura',
      choosing: 'Elija primero la duración. Una excursión corta es buena opción si no ha conducido antes una moto de nieve. Con una larga llega más lejos. Quien conduce la moto de nieve necesita carnet de conducir. Los niños suelen ir en el trineo del guía. En la escalada en hielo hay guía y el equipo está incluido en el precio, pero necesita estar en buena forma.',
      bring: "Le dan mono, botas, guantes y casco. Debajo lleve ropa interior térmica de lana o técnica y una capa de abrigo. Lleve un gorro fino que quepa debajo del casco. No olvide el carnet de conducir si va a conducir. Guarde el teléfono en un bolsillo interior, porque con el frío la batería se agota pronto.",
    },
    animals: {
      coversTitle: 'Encontrarse con los animales del Ártico',
      covers: 'Puede ir en trineo de huskies, visitar una granja de huskies o de renos u observar osos desde un puesto de observación en Kuusamo. En el parque de animales de Ranua verá osos polares, linces y glotones. En Inari puede visitar a una familia sami que cría renos.',
      whenToGo: "Los paseos en trineo son de noviembre a abril, cuando hay nieve. Las granjas de huskies abren también en verano. Los osos se observan desde la primavera hasta principios de otoño.",
      chooseTitle: 'Elegir una experiencia con animales',
      choosing: 'Decida primero si quiere conducir o ir sentado. Si conduce, lo normal es que dos personas compartan el trineo y se turnen. Un paseo corto y una visita a una granja van bien para niños pequeños. Con renos se avanza despacio y con calma.',
      bring: 'Le dan un mono para el paseo en trineo. Lleve guantes con los que pueda usar la cámara. En el puesto de observación de osos pasará muchas horas sentado sin moverse, así que abríguese bien. Está prohibido usar flash.',
    },
    'northern-lights': {
      coversTitle: 'Cómo funciona la caza de auroras boreales en Laponia',
      covers: "El guía mira la previsión y le lleva a un lugar con el cielo despejado. Puede ir en autobús, en moto de nieve o con raquetas. En una excursión de fotografía el guía le ayuda con la cámara.",
      whenToGo: "Se pueden ver auroras boreales de septiembre a abril. El cielo tiene que estar oscuro y despejado. No siempre se ven en una sola noche, así que reserve dos o tres noches del viaje.",
      chooseTitle: 'Elegir una salida para ver auroras boreales',
      choosing: "Elija el autobús si el tiempo es inestable. Con él, el guía puede ir lejos en busca de cielo despejado. Elija una excursión de fotografía si quiere buenas fotos. Con raquetas o en moto de nieve llega a un lugar tranquilo, pero no tan lejos.",
      bring: "Pasará mucho tiempo de pie al aire libre, así que abríguese más que de día. Pregunte si le dan un mono. Lleve calcetines de lana, guantes de abrigo y una batería de repuesto. La cámara necesita trípode. No use una linterna potente, porque molesta a los demás.",
    },
    'winter-sports': {
      coversTitle: 'Esquí y deportes de nieve en Laponia',
      covers: "Puede hacer esquí alpino en Levi, Ylläs, Saariselkä, Ruka, Pyhä, Luosto, Suomu y Ounasvaara, en Rovaniemi. También puede hacer esquí de fondo, caminar con raquetas y montar en fatbike.",
      whenToGo: 'Ruka y Levi suelen abrir pistas ya en octubre. En la mayoría de los lugares se puede esquiar desde noviembre o diciembre hasta abril. En marzo y abril hay mucha nieve y días luminosos.',
      chooseTitle: 'Elegir estación',
      choosing: 'Levi está a un cuarto de hora del aeropuerto y es la estación con más vida nocturna. Ylläs tiene pistas largas y mucho esquí de fondo. En Ruka se aloja junto a las pistas. Pyhä va bien para familias. A Ounasvaara se llega desde el centro de Rovaniemi, y Suomu es tranquila.',
      bring: "Puede alquilar esquís o tabla en todas las estaciones. Lleve gafas de esquí y protección para la cara, porque en el fjell hace viento. Consulte el estado de las pistas de fondo antes de salir.",
    },
    wellness: {
      coversTitle: 'Sauna y bienestar ártico',
      covers: 'La sauna de humo de Kiilopää se calienta durante horas y el vapor es suave. Después de la sauna puede bañarse en un agujero en el hielo. Para la flotación le dan un traje de supervivencia y flota entre el hielo sin mojarse.',
      whenToGo: "A la sauna puede ir todo el año. El baño en el hielo y la flotación son en invierno. La sauna de humo solo abre en horarios concretos, así que consúltelos antes de salir.",
      chooseTitle: 'Elegir una experiencia de sauna',
      choosing: 'Elija la sauna de humo si quiere probar la forma antigua de tomar la sauna. No es obligatorio bañarse en el agujero en el hielo. Elija la flotación si quiere entrar en el agua helada pero no quiere mojarse.',
      bring: 'Lleve bañador y toalla. A menudo también se pueden alquilar. Pregunte si en la sauna se usa bañador. Vaya con tiempo para refrescarse con calma.',
    },
    culture: {
      coversTitle: 'Herencia sami, Papá Noel y el relato ártico',
      covers: "En Inari puede visitar el museo sami Siida y en Levi, Samiland. En Rovaniemi están el Pueblo de Papá Noel, SantaPark y el Arktikum. En invierno puede visitar una aldea de nieve.",
      whenToGo: 'Los museos abren todo el año, pero Siida cierra los domingos de octubre a mayo. SantaPark abre hasta el 23 de enero de 2027 y de nuevo del 2 de julio al 14 de agosto de 2027. Las aldeas de nieve abren de diciembre a abril. En Tankavaara puede buscar oro, y la mina de amatista de Lampivaara se visita en verano y en invierno.',
      chooseTitle: 'Elegir una visita cultural',
      choosing: 'Si quiere aprender sobre el pueblo sami, vaya a Siida y visite a una familia que cría renos en Inari. Con niños, vaya al Pueblo de Papá Noel o a SantaPark. El Arktikum habla de las auroras boreales y de la vida en el norte.',
      bring: 'Reserve al menos medio día para Siida. En la aldea de nieve hay temperaturas bajo cero también dentro, así que no se quite la ropa de abrigo. En Tankavaara puede quedarse con el oro que encuentre. En Lampivaara puede quedarse con una amatista.',
    },
    summer: {
      coversTitle: 'Laponia en los meses de luz',
      covers: 'Puede hacer senderismo en los parques nacionales, desde rutas cortas hasta los 81 kilómetros de Karhunkierros. Puede remar de noche en el lago Inari, montar en bicicleta de montaña en Levi y jugar al golf mientras el sol no se pone.',
      whenToGo: 'El verano va de junio a agosto. En San Juan el sol no se pone. Los camemoros maduran a finales de julio. En septiembre hay colores de otoño y pocos mosquitos, y se pueden volver a ver auroras boreales.',
      chooseTitle: 'Elegir un viaje de verano',
      choosing: 'Para una excursión de un día puede salir desde el pueblo sin permiso. Para una caminata larga necesita un mapa y un plan. Los refugios abiertos son gratuitos, pero no se pueden reservar. Para el rafting y para la primera salida en kayak conviene ir con guía.',
      bring: 'Julio es el mes con más mosquitos. Lleve repelente y una mosquitera para la cabeza. Lleve un antifaz para dormir, porque de noche hay luz. El calzado tiene que resistir el agua, porque las pasarelas de madera pueden estar mojadas.',
    },
    food: {
      coversTitle: 'Comer en el norte',
      covers: "En una cabaña kota la comida se hace sobre el fuego. A menudo hay reno, pescado y pan. También puede salir con un guía a recoger bayas y setas. En Kukkolankoski puede comer corégono sacado del rápido.",
      whenToGo: "Junto a la hoguera se come todo el año. Hay bayas desde julio y setas desde agosto. En Kukkolankoski el corégono se pesca en verano.",
      chooseTitle: 'Elegir una experiencia gastronómica',
      choosing: 'En una cena en la kota todos suelen comer lo mismo, y la velada dura unas horas. En una salida para recoger bayas el guía explica qué se puede comer sin peligro. Para ninguna de las dos necesita estar en buena forma.',
      bring: "Informe de sus alergias al reservar. Abríguese bien, porque en la kota hace frío si se sienta lejos del fuego. Puede recoger bayas y setas en el bosque sin permiso.",
    },
    fishing: {
      coversTitle: 'Pescar en tres clases de agua',
      covers: "En invierno puede pescar en hielo en un lago. En verano puede pescar salmón en el Tornio, pero necesita un permiso. En Kirkenes, Noruega, puede salir a pescar cangrejo real. Los permisos y las normas están en nuestra guía de pesca.",
      whenToGo: "Se puede pescar en hielo de diciembre a abril. El salmón solo se puede pescar durante una parte del verano, y las fechas se fijan cada año. Hay salidas de cangrejo real en verano y en invierno.",
      chooseTitle: 'Elegir una salida de pesca',
      choosing: "La salida de pesca en hielo es la más fácil. El guía hace el agujero en el hielo, lleva el equipo y a menudo ofrece comida junto a la hoguera. La pesca de salmón exige permiso y experiencia. En la salida de cangrejo real va en barco o en moto de nieve y al final se come el cangrejo.",
      bring: 'En una salida guiada le dan el equipo. Si pesca por su cuenta, compruebe las normas antes de salir. Cambian cada año. Sin guía, vaya al hielo solo si sabe que aguanta.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'En qué se diferencian los diez destinos',
      lead: 'Rovaniemi es el lugar con más excursiones, y se llega en avión y en tren nocturno. En Levi y Ruka se aloja cerca de las pistas. Ylläs y Saariselkä son más tranquilos. En Inari puede conocer la cultura sami. Posio, Tornio y Kemijärvi van bien si quiere evitar las aglomeraciones.',
      note: "Las distancias son largas. Entre dos lugares puede haber dos horas en coche. Para unas vacaciones cortas elija un solo lugar. En una semana le da tiempo a visitar dos.",
    },
    catList: {
      leadTitle: 'Elegir por actividad en lugar de por lugar',
      lead: 'Elija primero la actividad y después el lugar. En cada página se explica cuándo hay excursiones, en qué se diferencian y qué llevar.',
      note: 'Hay nieve y hielo de noviembre a abril. El senderismo y el kayak se pueden hacer de junio a agosto. Se pueden ver auroras boreales de septiembre a abril. Los osos se observan en verano.',
    },
  },
};

export default guides;
