import type { SectionCopy } from './types'
import uusi from './kalastus/es'

const es: SectionCopy = {
  fishing: {
    uusi,
    chooser: { kicker: 'Elija su modalidad', ice: 'Pesca en hielo', iceSub: 'Es gratis y no necesita permiso. Lleve una barrena y una caña corta.', rivers: 'Ríos de salmón y tímalo', riversSub: 'Necesita permiso. En el verano de 2026 se podía pescar salmón en el Tornio, pero no en el Teno.', norway: 'Mar y cangrejo real', norwaySub: 'En el mar puede pescar por su cuenta. El cangrejo real solo se pesca con guía.' },
    metaTitle: 'Pesca en Laponia y el océano Ártico',
    metaDescription: "La pesca en hielo es gratuita, los ríos salmoneros como el Tornio exigen permiso y el cangrejo real se pesca en Noruega con guía. Normas, tasas y enlaces.",
    verifyBanner: 'Las normas cambian cada año. Compruebe las condiciones de su permiso antes de pescar. Las fuentes están junto a los textos.',
    readMore: "Leer más",
    hero: {
      eyebrow: 'Laponia finlandesa, Noruega ártica',
      title: 'Pesca en Laponia y el océano Ártico',
      sub: 'Se puede pescar en hielo gratis y sin permiso. Para los ríos salmoneros necesita permiso. El cangrejo real se pesca en Noruega con guía. Aquí tiene los ríos, las tasas y las normas.',
      ctaBook: 'Reserve una salida guiada de pesca en hielo',
      ctaRules: 'Licencias y normas →',
      trustLine: 'Los datos se han consultado en eräluvat.fi, en fiskeridir.no y en el Ministerio de Agricultura y Silvicultura de Finlandia. Compruebe las normas de su lugar de pesca antes de salir.',
    },
    eyebrows: {
      eco: 'Poblaciones de peces',
      freshwater: 'Ríos y lagos',
      legal: 'Permisos',
      liability: "Normas 2026",
      explore: 'Leer más',
    },
    imageAlts: {
      river: 'Un río salmonero ancho en Laponia bajo el sol de medianoche',
      ice: 'Agujero de pesca y barrena en un lago helado de Laponia',
      kingCrab: 'Nasas para cangrejo en un muelle de madera, a orillas de un fiordo nevado en Noruega',
    },
    eco: {
      title: 'Los peces son lo primero',
      lead: 'En algunos ríos hay muy poco salmón. Por eso allí la pesca está prohibida o estrictamente limitada.',
      stories: [
        {
          title: 'En el Teno hay muy poco salmón',
          body: 'El Teno fue uno de los mayores ríos salmoneros del mundo. El salmón disminuyó tanto que Finlandia y Noruega prohibieron su pesca en 2021. La prohibición continuó en el verano de 2026. Las normas del verano de 2027 todavía no se han decidido. En el verano de 2026 se podía pescar tímalo y corégono con permiso.',
        },
        {
          title: 'El salmón rosado no es de aquí',
          body: 'El salmón rosado es un pez del Pacífico. Se llevó a Rusia en la década de 1950 y ahora remonta el Teno y el Näätämö en los años impares. En Finlandia es una especie exótica. Si pesca un salmón rosado, no lo suelte. Comunique la captura.',
        },
        {
          title: 'El cangrejo real se extendió a Noruega',
          body: 'El cangrejo real se llevó del Pacífico al mar de Barents y se extendió por la costa de Noruega. En el este su captura está limitada por una cuota. En el oeste se puede capturar libremente para que no se extienda más.',
        },
        {
          title: 'El salmón ha vuelto al Tornio',
          body: 'El Tornio corre libre, sin presas. Por eso la población de salmón se ha recuperado. En el verano de 2026 cada persona podía quedarse con un máximo de dos salmones en toda la temporada.',
        },
      ],
    },
    firstThings: {
      title: 'Dos cosas que resolver primero',
      body1: 'Si pesca con señuelo, tiene 18 años o más y nació en 1959 o después, debe pagar la tasa nacional de pesca. En 2026 y 2027 cuesta 47 € al año, 16 € a la semana o 6 € al día. Los demás no la pagan. Con la tasa puede pescar con señuelo y una sola caña. Para los rápidos, las zonas especiales y varias cañas necesita además un permiso.',
      body2: 'Se puede pescar con caña y flotador y pescar en hielo sin tasa ni permiso. Esto no vale para los rápidos de los ríos salmoneros ni para los lugares prohibidos. Las tallas mínimas son distintas en el sur y en el norte de Laponia. Compruebe su lugar en el mapa.',
      feeLink: 'Pagar la tasa nacional de pesca, eräluvat.fi',
      mapLink: 'Ver las restricciones en el mapa, kalastusrajoitus.fi',
    },
    rivers: {
      title: 'Los ríos',
      lead: 'Aquí tiene seis lugares. Los datos son del verano de 2026 y se vuelven a fijar cada año. Compruébelos antes de pescar en el enlace de cada ficha.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Normas de 2027 pendientes',
          body: 'En el verano de 2026 aquí se podía pescar salmón mientras en el Teno estaba prohibido. El río está en la frontera entre Finlandia y Suecia. Hay buenos sitios en Pello, Kolari, Muonio y Enontekiö. En el verano de 2026 se podía pescar salmón del 8 de junio al 25 de agosto, con normas más estrictas desde el 16 de agosto.',
          crNote: 'Suelte todas las truchas. Cuando haya sacado dos salmones, deje de pescar salmón.',
          officialLabel: 'Comprar permiso, eräluvat.fi zona 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Normas de 2027 pendientes',
          body: 'Las normas del verano de 2027 todavía no se han decidido. En el verano de 2026 la pesca de salmón estaba prohibida, pero se podía pescar tímalo, corégono y trucha con mosca. El permiso costaba 20 € al día. Cómprelo solo en tenonkalaluvat.fi.',
          crNote: 'No está permitido quedarse con salmones ni con salvelinos. Si pesca un salmón por accidente, suéltelo de inmediato.',
          officialLabel: 'Comprar permiso, tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Tímalo y trucha',
          body: 'El río recorre unos 300 km desde Enontekiö hasta Rovaniemi. Aquí puede sacar tímalos y truchas, pero no salmón. En los rápidos está prohibido pescar con caña o en hielo sin permiso. Necesita pagar la tasa nacional de pesca y tener un permiso de Metsähallitus.',
          crNote: 'La trucha está protegida del 1 de septiembre al 30 de noviembre. El tímalo está protegido del 1 de abril al 31 de mayo en la parte sur del río, al sur del paralelo 67.',
          officialLabel: 'Comprar permiso, eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Tímalo y trucha, lunes cerrado',
          body: 'El río desemboca en el lago Inari, y aquí también se busca oro. En el verano de 2026 se podía pescar entre Toloskoski y Appisjokisuu del 17 de junio al 31 de agosto. Los lunes la pesca estaba prohibida.',
          crNote: 'Si una trucha tiene aleta adiposa y mide menos de 50 cm, suéltela. La trucha está protegida del 1 de septiembre al 30 de noviembre.',
          officialLabel: 'Comprar permiso, eräluvat.fi zona 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Salmón y trucha',
          body: 'Un río salmonero en el sur de Laponia. Cada día puede quedarse con un salmón y con un máximo de tres salmónidos en total. En verano la pesca está prohibida desde el lunes a las 19:00 hasta el martes a las 19:00. En otoño el río está cerrado del 1 de septiembre al 30 de noviembre.',
          crNote: 'Quédese solo con lo que vaya a comer. Suelte el resto.',
          officialLabel: 'Leer las normas, simojoki.com',
        },
        {
          name: 'Ríos en plena naturaleza',
          badge: 'Tímalo y trucha',
          body: 'El Lutto y el Suomujoki están en la zona del parque nacional Urho Kekkonen. El Käkkälö y el Pöyris están en la parte alta del Ounasjoki. Hay que llegar a pie. Solo se permite la pesca con mosca y con un permiso de Metsähallitus. Compruebe la zona del permiso antes de salir.',
          crNote: 'Hay pocos peces y crecen despacio. Suelte la mayoría.',
          officialLabel: 'Comprar permiso, eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'Los lagos',
      body: 'El lago Inari es el tercero más grande de Finlandia. Allí puede sacar tímalo, perca y corégono. El salvelino debe medir al menos 45 cm. El lago es grande y ventoso, así que vaya con guía. El Ounasjärvi y los lagos de Levi son más fáciles. En todos ellos se puede pescar en hielo gratis.',
    },
    tornioBox: {
      title: 'Salmón del Tornio, antes de lanzar',
      facts: [
        { value: "8 jun–25 ago", label: "Pesca de salmón en verano de 2026, inicio a las 19:00" },
        { value: "1", label: "salmón al día" },
        { value: "2", label: "salmones en todo el verano" },
        { value: "50 cm", label: "talla mínima del salmón" },
      ],
      items: [
        { label: "Dos salmones pescados", text: "La pesca de salmón termina por este año." },
        { label: "Cierre semanal", text: "Del domingo a las 19:00 al lunes a las 19:00." },
        { label: "16–25 ago", text: "Use solo mosca o señuelo y un anzuelo sin arponcillo. Suelte de inmediato los salmones de más de 65 cm." },
        { label: "Trucha", text: "Suelte todas las truchas, vivas o muertas." },
        { label: "Tímalo", text: "Al menos 35 cm en todo el río. Vedado del 1 de abril al 31 de mayo." },
        { label: "Desde una embarcación", text: "Cuatro cañas como máximo. El bichero está prohibido." },
        { label: "Parte de capturas", text: "Presente el parte en un plazo de 14 días. Incluya también los peces que haya soltado." },
        { label: "Permisos", text: "Necesita el permiso de la zona 2502 y pagar la tasa nacional de pesca." },
      ],
      verifyLine: 'Estas normas se aprobaron para el verano de 2026 y siguen en vigor hasta el 31 de mayo de 2027. Las del verano de 2027 se fijan en primavera. Compruébelas en eräluvat.fi antes del viaje.',
      ctaStay: 'Ver alojamientos en Pello',
    },
    iceFishing: {
      title: 'Pesca en hielo, la forma fácil de empezar',
      body: 'Pescar en hielo es fácil. Necesita una sola caña corta y no paga nada. Es para todas las edades. En los rápidos y en las zonas cerradas no se puede pescar en hielo. Si usa varias cañas o una red, necesita permiso. En el lago Inari, en el Ounasjärvi y en los lagos de Levi puede sacar perca, corégono y tímalo.',
      safetyTitle: 'Cómo saber si el hielo es seguro',
      safetyBody: 'El hielo es débil en la desembocadura de los ríos, cerca de los rápidos y en los embalses. Mida el grosor del hielo antes de caminar sobre él. En un lago grande vaya con guía. No vaya al hielo sin compañía.',
      cta: 'Reserve una salida guiada de pesca en hielo',
    },
    licenses: {
      title: 'Licencias y permisos',
      fee: 'En 2026 y 2027 la tasa nacional de pesca cuesta 47 € al año, 16 € a la semana o 6 € al día. La pagan las personas de 18 años o más que pescan con señuelo. Quienes nacieron en 1958 o antes no la pagan. Lleve el recibo consigo.',
      freeRights: 'La pesca con caña y flotador, la pesca en hielo y la pesca del arenque del Báltico con aparejo de varios anzuelos son gratuitas para todos. En los rápidos y en los lugares prohibidos no se pueden practicar sin permiso.',
      waterPermits: 'Con la tasa nacional de pesca puede pescar con señuelo y una sola caña. Para los rápidos, las zonas especiales y varias cañas necesita un permiso aparte. Los permisos para las aguas del Estado están en eräluvat.fi. En los demás lugares el permiso lo vende la asociación local de pesca. El Teno y el Tornio tienen su propio permiso.',
      sizesTitle: 'Cuánto debe medir el pez',
      sizes: [
        'Salmón 60 cm, en el norte de la bahía de Botnia 50 cm. En los ríos está protegido del 1 de septiembre al 30 de noviembre.',
        'Trucha con aleta adiposa 50 cm al norte del paralelo 67 y 60 cm al sur. En el mar está totalmente protegida.',
        'Tímalo 30 cm al norte del paralelo 67 y 35 cm al sur. En el sur está protegido del 1 de abril al 31 de mayo.',
        'Lucioperca 42 cm. El lucio y la perca no tienen talla mínima.',
        'Salvelino 45 cm en el lago Inari. El corégono no tiene talla mínima.',
        'La autoridad regional (elinvoimakeskus) puede fijar un límite más estricto para un río o un lago. En ese caso vale ese límite.',
      ],
      alwaysCheck: 'Vea todas las restricciones y las decisiones de las autoridades regionales en el mapa de kalastusrajoitus.fi.',
    },
    teno: {
      title: 'El Teno, en detalle',
      body: 'El Teno es la frontera entre Finlandia y Noruega. La pesca de salmón está prohibida desde 2021, y se decide cada año. Para el verano de 2027 todavía no hay decisión. Consulte tenonkalatalousalue.fi antes del viaje.',
      whatYouCan: 'En el verano de 2026 se podía pescar tímalo, corégono y trucha con mosca del 10 de junio al 10 de agosto, y hasta el 20 de agosto en zonas señaladas aparte. El permiso costaba 20 € al día para adultos y 10 € para menores de 18 años. Además había que pagar la tasa nacional de pesca.',
      warnThirdParty: 'Compre el permiso solo en tenonkalaluvat.fi. Un permiso comprado en otro sitio no vale.',
    },
    norway: {
      title: 'Pesca de mar y cangrejo real en Noruega',
      seaBody: 'En Noruega puede pescar gratis en el mar con caña o con línea de mano. No puede usar redes ni nasas. Está prohibido vender la captura. El bacalao debe medir al menos 44 cm en mar abierto y 55 cm cerca de la costa. El fletán debe medir al menos 84 cm, y los de más de 2 metros hay que soltarlos. Manténgase a 100 metros de las piscifactorías y use chaleco salvavidas.',
      exportTitle: 'Cuándo se puede llevar el pescado a casa',
      exportBody: 'Puede comer el pescado en Noruega. Solo puede llevárselo a casa si pescó con una empresa registrada. El límite es de 10 kg dos veces al año. No puede llevarse un pez trofeo además del límite. La empresa le da un documento para la frontera. Para pescar hay que tener al menos 12 años.',
      crabTitle: 'Cangrejo real solo con guía',
      crabBody: 'Los viajeros no pueden capturar cangrejo real por su cuenta. Reserve una salida con una empresa autorizada. Las hay en Kirkenes y Varanger. El guía le dirá qué tamaño de cangrejo se puede capturar.',
      cta: 'Ver salidas de cangrejo real',
      ribLabel: 'Paseo en barco en verano',
      carNote: 'Si va a Noruega con un coche de alquiler, pida permiso antes a la empresa de alquiler. Puede que tenga que pagar por ello.',
    },
    gettingThere: {
      title: 'Cómo llegar y alquilar un coche',
      body: 'Necesita coche, porque los ríos están lejos de los aeropuertos. Vuele a Rovaniemi si va al Tornio. Vuele a Kittilä si va a Kolari o Muonio. Desde Ivalo puede ir en coche a Inari, Utsjoki y Kirkenes. Avise a la empresa de alquiler si va a conducir a Noruega.',
      cta: 'Alquilar coche en Rovaniemi',
    },
    gear: {
      title: 'Qué llevar',
      body: 'En verano necesita vadeadores y repelente de mosquitos, porque el agua está fría todo el verano. En invierno necesita ropa de abrigo, una barrena y algo donde sentarse. Para pescar en hielo bastan una caña corta, unos cuantos señuelos y un termo.',
    },
    season: {
      title: 'La temporada de un vistazo',
      rows: [
        { period: 'Ene–Abr', what: 'La mejor época para pescar en hielo.' },
        { period: 'Abr–May', what: 'El tímalo está protegido en el sur de Laponia del 1 de abril al 31 de mayo.' },
        { period: 'Junio', what: 'Se abren los ríos. En 2026 la pesca de salmón empezó en el Tornio el 8 de junio. El Teno siguió cerrado a la pesca de salmón.' },
        { period: 'Jul–mediados de ago', what: 'La mejor época para el salmón en el Tornio y el Simojoki.' },
        { period: '16–25 ago', what: 'En el Tornio, solo mosca o señuelo y anzuelo sin arponcillo. Hay que soltar los salmones de más de 65 cm.' },
        { period: '1 sep–30 nov', what: 'La trucha y el salmón están protegidos en los ríos.' },
        { period: 'Fuentes', what: 'Las fechas son del verano de 2026 y vienen de eräluvat.fi, valtioneuvosto.fi y simojoki.com.' },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes sobre la pesca en Laponia',
      items: [
        {
          q: '¿Necesito licencia para pescar en hielo?',
          a: 'No, si pesca con una sola caña en un lago normal. En los rápidos y en las zonas cerradas no se puede pescar en hielo. Para usar red o varias cañas necesita un permiso.',
        },
        {
          q: '¿Puedo pescar salmón en el Teno en 2027?',
          a: 'Todavía no está decidido. En el verano de 2026 la pesca de salmón estaba prohibida, y Finlandia y Noruega lo decidieron en primavera. Consulte las normas de 2027 en tenonkalatalousalue.fi antes del viaje.',
        },
        {
          q: '¿Cuántos salmones puedo quedarme en el Tornio?',
          a: 'En el verano de 2026 podía quedarse con un salmón al día y con dos en todo el verano. El salmón debía medir al menos 50 cm. Compruebe las normas de 2027 en eräluvat.fi.',
        },
        {
          q: '¿Puedo llevarme mi captura a casa desde Noruega?',
          a: 'Sí, si pescó con una empresa registrada. El límite es de 10 kg dos veces al año. No puede pasar la frontera con pescado de mar que haya capturado por su cuenta.',
        },
        {
          q: '¿Puedo capturar cangrejo real yo mismo?',
          a: 'No. Reserve una salida con una empresa autorizada. Las hay en Kirkenes y Varanger.',
        },
        {
          q: '¿Quién paga la tasa nacional de pesca?',
          a: 'Todas las personas de 18 años o más que pescan con señuelo. En 2026 y 2027 la tasa cuesta 47 € al año, 16 € a la semana o 6 € al día. Quienes nacieron en 1958 o antes no la pagan.',
        },
        {
          q: '¿Dónde puedo pescar salmón en Laponia?',
          a: 'En el Tornio y en el Simojoki. En el verano de 2026 se podía pescar salmón en el Tornio del 8 de junio al 25 de agosto, con normas más estrictas desde el 16 de agosto. El Teno estaba entonces cerrado a la pesca de salmón. Compruebe las nuevas normas antes del viaje.',
        },
        {
          q: '¿Por qué la talla mínima cambia según el lugar?',
          a: 'En el norte los peces crecen más despacio. El tímalo debe medir al menos 30 cm al norte del paralelo 67 y al menos 35 cm al sur. La trucha con aleta adiposa debe medir al menos 50 cm en el norte.',
        },
      ],
    },
    crossLinks: [
      {
        title: 'Todos los tours de pesca',
        blurb: 'Salidas de pesca en hielo, de salmón y de cangrejo real.',
      },
      {
        title: 'Ríos y lagos de Laponia',
        blurb: 'Lea sobre la naturaleza en LaplandNature.',
      },
      {
        title: 'Norte de Noruega',
        blurb: 'Cómo llegar a Kirkenes.',
      },
    ],
  },
  nav: {
    home: 'Inicio',
    destinations: 'Destinos',
    categories: 'Categorías',
    about: 'Acerca de', fishing: 'Pesca',
    bookCta: 'Ver tours',
    bookCtaShort: 'Ver tours',
    allDestinations: 'Todos los destinos →',
    allCategories: 'Todas las categorías →',
  },
  hero: {
    h1: "Reserve actividades y excursiones en Laponia.",
    sledLine: "Conduzca su propio trineo.",
    eyebrowWinter: "Invierno en la Laponia finlandesa",
    leadWinter: "Huskies, motos de nieve, auroras boreales y saunas. La excursión la organiza una empresa local.",
    eyebrow: 'Verano en la Laponia finlandesa',
    lead: "Haga senderismo, reme y visite una sauna de humo mientras el sol no se pone. La excursión la organiza una empresa local.",
    primaryCta: 'Ver tours',
    secondaryCta: 'Elegir destino',
    stayNearby: 'Alójese cerca',
    stayNearbyDesc: 'Hoteles y cabañas',
    rentCar: 'Alquilar coche',
    rentCarDesc: 'Desde el aeropuerto de Rovaniemi',
    auroraTours: 'Tours de auroras boreales',
    auroraToursDesc: 'En autobús, en moto de nieve o a pie',
    allCategories: 'Todas las categorías',
    allCategoriesDesc: 'Nueve temas',
    huskyReindeer: "Huskies y renos",
    huskyReindeerDesc: "Pasee en trineo o visite una granja",
    snowmobileTours: "Safaris en moto de nieve",
    snowmobileToursDesc: "El guía va delante",
    summerAdventures: "Aventuras de verano",
    summerAdventuresDesc: "Senderismo, kayak y pesca",
    scrollAria: 'Bajar a categorías',


  },
  summerBand: {
    eyebrow: "Excursiones de verano",
    h2: 'Qué hacer en Laponia en verano',
    lead: 'En junio y julio hay luz toda la noche. Puede hacer senderismo, remar y pescar. En septiembre llegan los colores de otoño. Reserve con tiempo las excursiones de julio.',
    bookCta: 'Ver tours',
    browseCta: 'Leer la guía de verano',
    imageKicker: 'Verano',
    imageH3: 'Ver las excursiones de verano',
    highlights: [
      { title: 'Senderismo en fjells', body: 'Pallas-Yllästunturi, Karhunkierros y la ruta de Hetta a Pallas.' },
      { title: 'Kayak y canoa', body: 'En el lago Inari también se puede remar de noche.' },
      { title: 'Pesca de salmón', body: 'En el Tornio, en junio y julio. Necesita permiso.' },
      { title: 'Excursiones de noche', body: 'Haga fotos, camine o monte en bicicleta mientras el sol no se pone.' },
    ],
    gygTitle: 'Excursiones populares ahora',
    gygEyebrow: 'Puede reservar ya',
  },
  destPicks: {
    kicker: "Nuestra selección",
    h2: (n, place) => `${['', '', '', 'Tres', 'Cuatro', 'Cinco', 'Seis'][n] || n} excursiones comprobadas en ${place}`,
    lede: (date) => `El ${date} abrimos la página de cada excursión para confirmar que sigue a la venta. El precio y las fechas libres están en la página del socio, por eso no los indicamos aquí.`,
    cta: "Ver disponibilidad",
    disclosure: "Recibimos una comisión si reserva desde el enlace. Usted paga el mismo precio.",
  },
  hotelsStrip: {
    kicker: 'Dónde alojarse',
    h2: "Alojamiento en Laponia",
    lead: "Vea iglús de cristal, cabañas y hoteles. Compare precios para sus fechas.",
    compareCta: 'Comparar hoteles de Laponia',
    lodging: [
      { name: 'Iglús de cristal', blurb: 'Vea el cielo desde la cama.' },
      { name: 'Cabañas junto al lago', blurb: 'Muchas tienen sauna y embarcadero propios.' },
      { name: 'Junto a las pistas', blurb: 'Levi, Ylläs, Saariselkä, Pyhä y Ruka.' },
      { name: 'Hoteles en la ciudad', blurb: 'En Rovaniemi, Kemi e Ivalo.' },
      { name: 'Cabañas con sauna de humo', blurb: 'La sauna es oscura y caliente, y el vapor es suave.' },
    ],
    comparePrices: 'Comparar precios',
  },
  bookingCta: {
    eyebrow: "Servicios de empresas distintas",
    heading: "Alojamiento y coche de alquiler en Laponia",
    blurb: "Reserve la cabaña en Lomarengas y el coche en DiscoverCars. LaplandVibes no organiza viajes. El contrato lo hace directamente con la empresa.",
    activities: 'Actividades',
    activitiesDesc: 'Huskies, motos de nieve, auroras boreales y pesca en hielo. GetYourGuide le confirma la reserva al momento.',
    browseTours: 'Ver tours',
    stayNearby: 'Alójese cerca',
    stayNearbyDesc: "Iglús de cristal, cabañas y hoteles.",
    compareHotels: "Comparar alojamientos",
    rentCar: 'Alquilar coche',
    rentCarDesc: 'Desde los aeropuertos de Rovaniemi, Kittilä, Ivalo y Kemi. Los neumáticos de invierno están incluidos en el precio.',
    findBestPrice: 'Comparar precios',
    disclaimer: 'En esta página hay enlaces de socios. Recibimos una comisión si reserva desde ellos. Usted paga el mismo precio.',
  },
  newsletter: {
    eyebrow: 'Boletín #LaplandVibes',
    h2: 'Le avisamos de cuándo conviene reservar',
    lead: 'Le contamos cuándo se ven auroras boreales y qué excursiones se llenan primero. Escribimos cuando hay algo que contar.',
    benefits: [
      { title: 'Auroras boreales', body: 'Qué meses son buenos y cómo se lee la previsión.' },
      { title: 'Qué está abierto ahora', body: 'Cuándo hay excursiones con huskies y motos de nieve y cuándo abren las saunas.' },
      { title: 'Excursiones nuevas', body: 'Qué hay de nuevo y cuándo se puede reservar.' },
    ],
    emailPlaceholder: 'Su correo electrónico',
    subscribeBtn: 'Suscribirse',
    subscribingBtn: 'Suscribiendo…',
    successTitle: 'Ahora confirme la suscripción.',
    successBody: 'Le hemos enviado un correo. Ábralo y pulse el enlace.',
    alreadyTitle: 'Ya recibe el boletín',
    alreadyBody: 'Recibirá el boletín cuando haya algo que contar.',
    footnote: 'Puede cancelar la suscripción cuando quiera.',
    errorFallback: 'La suscripción no se ha completado. Vuelva a intentarlo.',
  },
  activityCard: {
    findBook: 'Ver y reservar',
    browseTours: 'Ver tours',
    planVisit: 'Leer más',
  },
  home: {
    metaTitle: "Actividades y excursiones en Laponia",
    metaDescription: "Safaris en moto de nieve, paseos en trineo de huskies, auroras boreales y saunas de humo en Rovaniemi, Levi, Ylläs, Saariselkä y otros seis destinos.",
    ogTitle: 'LaplandActivities · Experiencias árticas cuidadosamente seleccionadas',
    categoriesKicker: 'Qué hacer',
    categoriesH2: 'Elija su aventura',
    categoriesLead: "Elija un tema y verá las excursiones y los consejos.",
    activitiesLabel: 'actividades',
    viewAllCategories: 'Ver todas las categorías',
    gygTitle: 'Excursiones bien valoradas',
    gygEyebrow: 'Reservables ahora',
    featuredKicker: 'Recomendamos',
    featuredH2: 'Mejores experiencias',
    seeAllTours: 'Ver todas las excursiones',
    seasonsKicker: 'Estaciones del año',
    seasonsH2: 'Cuatro estaciones de aventura',
    seasonsLead: 'Según el mes, puede hacer cosas distintas.',
    seasons: [
      { name: 'Invierno', months: 'Nov – Mar', blurb: 'Mucha nieve y noches oscuras. Pasee en moto de nieve y en trineo de huskies y salga a ver auroras boreales.', temp: '-15 a -5°C' },
      { name: 'Primavera', months: 'Abr – May', blurb: 'Todavía hay nieve, pero los días son luminosos. Haga esquí alpino o de fondo y vea crías de reno en mayo.', temp: '-5 a +5°C' },
      { name: 'Verano', months: 'Jun – Ago', blurb: 'El sol no se pone. Haga senderismo, reme, pesque y monte en bicicleta.', temp: '+10 a +25°C' },
      { name: 'Otoño', months: 'Sep – Oct', blurb: 'Colores de otoño en septiembre. Recoja bayas y setas y vea las primeras auroras boreales.', temp: '+5 a -5°C' },
    ],
    destinationsKicker: 'Dónde ir',
    destinationsH2: 'Destinos',
    viewAll: 'Ver todo',
    activitiesShort: 'actividades',
  },
  relatedSites: {
    kicker: 'Nuestros otros sitios',
    h2: '¿Qué más necesita para el viaje?',
    lead: 'En estos sitios encontrará alojamiento y más información.',
    links: [
      { pre: 'Si quiere ir en trineo de huskies, lea la', anchor: "guía de safaris con huskies", post: '. En ella se comparan granjas y precios.' },
      { pre: 'Si quiere ir en moto de nieve, vea las', anchor: 'rutas y precios de safaris en moto de nieve', post: 'en Laponia.' },
      { pre: 'Si quiere esquiar, vea', anchor: 'dónde esquiar en Laponia', post: '.' },
      { pre: 'Si quiere salir a la naturaleza, lea sobre', anchor: 'auroras boreales y parques nacionales', post: '.' },
      { pre: 'Antes de las excursiones, vea', anchor: "dónde alojarse en Laponia", post: '. Puede elegir entre iglús, cabañas y hoteles.' },
    ],
  },
  faq: {
    kicker: 'Conviene saber',
    h2: 'Preguntas y respuestas sobre actividades en Laponia',
    lead: 'Estas son las preguntas más habituales de los viajeros.',
    items: [
      {
        q: '¿Qué actividades se pueden hacer en Laponia?',
        a: 'En invierno puede ir en trineo de huskies o de renos y en moto de nieve, esquiar, pescar en hielo y ver auroras boreales. En verano puede hacer senderismo, remar, pescar y buscar oro. A la sauna y a los museos puede ir todo el año.',
      },
      {
        q: '¿Cuándo conviene venir a Laponia?',
        a: 'Venga de noviembre a marzo si quiere nieve y auroras boreales. Venga de junio a agosto si quiere hacer senderismo y remar. En abril hay nieve y mucha luz. En septiembre hay colores de otoño y auroras boreales.',
      },
      {
        q: '¿Cuánto cuestan las actividades en Laponia?',
        a: 'Depende de la excursión y de su duración. Lo más barato es un paseo corto con renos o una excursión en autobús. Una excursión larga con huskies o en moto de nieve cuesta más, pero el precio suele incluir mono, botas y guía. Verá el precio antes de pagar.',
      },
      {
        q: '¿Las actividades de Laponia son adecuadas para niños pequeños?',
        a: 'Muchas sí. Para los pequeños van bien un paseo corto con renos, una granja de huskies, bajar en trineo por una cuesta y conocer a Papá Noel. En las excursiones en moto de nieve los niños van sentados en un trineo, y hay una edad mínima para conducir. La salida para ver auroras boreales puede ser larga y fría. Compruebe la edad mínima antes de reservar.',
      },
      {
        q: '¿Hay que reservar las actividades de Laponia con antelación?',
        a: 'Sí, conviene. En Navidad, Año Nuevo, febrero y marzo las excursiones con huskies y en moto de nieve se llenan. En otras épocas a menudo encontrará plaza unos días antes.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Actividades en Laponia por tipo',
    metaDescription: "Explore actividades árticas por categoría. Aventura, animales, aurora boreal, deportes de invierno, bienestar, cultura, verano y gastronomía.",
    kicker: 'Qué hacer',
    h1: 'Actividades en Laponia por tipo',
    lead: "Elija un tema y verá las excursiones y los consejos.",
    activitiesLabel: 'actividades',
    exploreAdventures: 'Ver excursiones',
    explore: 'Ver',
    gygTitle: 'Explore excursiones en Laponia',
    gygEyebrow: 'En todas las categorías',
  },
  categoryPage: {
    notFoundH1: 'Categoría no encontrada',
    backCategories: '← Volver a categorías',
    allCategoriesNav: 'Todas las categorías',
    activitiesCount: (n) => `${n} actividades`,
    comingSoon: 'Todavía no hay excursiones sobre este tema.',
    gygTitlePrefix: 'Excursiones populares,',
    gygEyebrow: 'Reservar en GetYourGuide',
    browseOthers: 'Explorar otras categorías',
    allCategoriesLink: 'Todas las categorías →',
  },
  destinationsIndex: {
    metaTitle: 'Destinos de Laponia y Kuusamo',
    metaDescription: 'Excursiones y actividades por destino. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio y Tornio. Elija adónde viaja.',
    kicker: 'Dónde ir',
    h1: 'Destinos',
    lead: 'Elija un lugar y verá qué se puede hacer allí y cómo llegar.',
    activitiesLabel: 'actividades',
    explore: 'Ver',
    gygTitle: 'Excursiones para reservar en toda Laponia',
    gygEyebrow: 'En todos los destinos',
  },
  destinationPage: {
    notFoundH1: 'Destino no encontrado',
    backDestinations: '← Volver a destinos',
    allDestinationsNav: 'Todos los destinos',
    bookActivitiesIn: 'Ver tours',
    stayIn: 'Alojarse en',
    activitiesShort: 'actividades',
    mustDoKicker: 'Recomendamos',
    mustDoH2: "Nuestra elección en este destino",
    localKicker: 'Conviene saber',
    localH2: 'Consejos de la gente de aquí',
    operatorsLabel: 'Empresas que organizan excursiones',
    gygTitlePrefix: 'Para reservar en',
    gygTitleSuffix: 'tours',
    gygEyebrow: 'Reservables ahora',
    allActivitiesKicker: 'Todas las actividades',
    thingsToDoIn: 'Qué hacer en',
    moreSoon: 'Pronto habrá más excursiones en',
    sleepInPrefix: 'Dormir en',
    sleepInBlurb: 'Iglús de cristal, cabañas y hoteles. Compare precios en Trip.com.',
    compareHotels: "Comparar alojamientos",
    driveYourself: 'Alquilar coche',
    driveYourselfBlurb: 'Las distancias son largas, y lo más fácil es ir en coche. Compare empresas de alquiler en el aeropuerto más cercano.',
    findBestPrice: 'Comparar precios',
    keepExploringKicker: 'Leer más',
    otherDestinationsH2: 'Otros destinos',
    allDestinations: 'Todos los destinos',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Vaya al Pueblo de Papá Noel por la mañana. A esa hora hay menos cola.', icon: '🎅' },
        { tip: 'Puede cruzar el Círculo Polar Ártico gratis. El certificado cuesta unos pocos euros en la oficina de turismo.', icon: '📜' },
      ],
      levi: [
        { tip: 'En el Hullu Poro hay conciertos, y los fines de semana va mucha gente.', icon: '🍺' },
        { tip: 'Muchas pistas están iluminadas, así que también puede esquiar por la noche.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'Los pueblos son pequeños, así que el cielo es oscuro. Las auroras boreales se ven bien.', icon: '✨' },
        { tip: 'Elija Äkäslompolo si quiere tranquilidad. En Ylläsjärvi hay más vida nocturna.', icon: '🏔️' },
        { tip: 'Hay unos 300 km de pistas de esquí de fondo. Marzo es buen momento para esquiar, porque el día es largo.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'La sauna de humo de Kiilopää abre en horarios concretos. Consúltelos antes de salir.', icon: '🧖' },
        { tip: 'En Tankavaara puede buscar oro. Puede quedarse con todo lo que encuentre.', icon: '🥇' },
        { tip: 'Los refugios abiertos del parque nacional son gratuitos. No se pueden reservar.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Reserve medio día para el museo sami Siida.', icon: '🏛️' },
        { tip: 'Solo hay excursiones en barco por el lago Inari de junio a septiembre.', icon: '⛵' },
        { tip: 'Los camemoros maduran a finales de julio. Los hay a lo largo del sendero de Pielpajärvi.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Reserve el puesto de observación de osos con meses de antelación.', icon: '🐻' },
        { tip: 'La ruta Pequeño Karhunkierros mide 12 km. Se hace a pie en un día.', icon: '🥾' },
        { tip: 'En Ruka se puede esquiar ya en octubre.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'Los árboles de Riisitunturi están cubiertos de una gruesa capa de nieve de enero a marzo.', icon: '🌲' },
        { tip: 'Hasta las cascadas heladas de Korouoma hay que caminar unos 3 km.', icon: '🧊' },
        { tip: 'En la tienda de fábrica de Pentik puede comprar vajilla más barata.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'El rompehielos Sampo solo navega de diciembre a abril. Reserve con tiempo.', icon: '🚢' },
        { tip: 'En invierno hay un parque de nieve en el recinto del SnowCastle. La sala de nieve interior abre todo el año.', icon: '❄️' },
        { tip: 'En Green Zone Golf juega en Finlandia y en Suecia durante la misma vuelta.', icon: '⛳' },
        { tip: 'En Suecia es una hora menos que en Finlandia. Compruebe el horario de las tiendas.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'En invierno un tren de nieve lleva a la mina de amatista. En verano se va a pie.', icon: '💎' },
        { tip: 'Las escaleras de Isokuru solo están abiertas en verano. En invierno la ruta da un rodeo por Uhriharju.', icon: '🥾' },
        { tip: 'Pyhä tiene pistas más grandes y más restaurantes. Luosto es más tranquilo.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'Un tren nocturno al día llega hasta Kemijärvi.', icon: '🚂' },
        { tip: 'En las calles hay grandes esculturas de madera todo el año.', icon: '🪵' },
        { tip: 'Las pistas de Pyhä están a 50 km.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Quién soy y cómo elijo las excursiones en Laponia",
    metaDescription: "Soy Vesa Pesola y hago LaplandActivities. Explico cómo llegan las excursiones de Laponia al sitio, cómo se reservan y cuándo cobro comisión.",
    eyebrow: "Sobre el sitio",
    h1: "Quién está detrás de LaplandActivities",
    lead: "En este sitio puede ver qué hacer en Laponia y con quién reservar cada excursión.",
    whoH2: "Quién soy",
    whoBody: "Soy Vesa Pesola. Laponia merece que se la venda al mundo tan bien como merece que la visiten, y por eso hago este sitio. Viajo al norte para ver los lugares con mis propios ojos, las últimas veces en julio y en octubre. El sitio lo publica LaPeso Oy, una empresa que fundé yo.",
    howH2: "Cómo llega una excursión al sitio",
    howItems: [
      "Cada excursión tiene un organizador con nombre y se puede reservar. También muestro lugares públicos gratuitos, como los parques nacionales.",
      "Compruebo la temporada, la duración y el contenido de cada excursión en la página del organizador o de GetYourGuide antes de añadirla aquí.",
    ],
    earnH2: "Cómo gano dinero",
    earnBody: "Cuando reserva a través de mi enlace en GetYourGuide, Sembo, Lomarengas, Trip.com o DiscoverCars, recibo una comisión. Usted paga el mismo precio que en la página del propio socio. Las empresas también pueden comprar un espacio publicitario, y los anuncios están identificados. La comisión no decide el orden de las excursiones.",
    earnLocal: "Cuando reserva a través de mi sitio la excursión de una empresa local, la empresa me paga una comisión.",
    notH2: "Lo que no hago",
    notItems: [
      "No organizo ni vendo excursiones. Las condiciones de reserva y cancelación son las del organizador o del servicio de reservas.",
      "No decido sobre cambios ni reembolsos. Diríjase a quien le hizo la reserva.",
      "No vendo su dirección de correo. Puede darse de baja del boletín con un clic.",
    ],
    factsH2: "Datos de la empresa",
    facts: [
      { label: "Editor", value: "LaPeso Oy" },
      { label: "Número de empresa (Y-tunnus)", value: "3309136-7" },
      { label: "País", value: "Finlandia" },
      { label: "Correo", value: "info@laplandvibes.com" },
    ],
    contactH2: "Contacto",
    contactBody: "Tanto si viaja como si organiza excursiones o quiere colaborar, escriba a info@laplandvibes.com. Respondo en finés o en inglés.",
    termsLead: "La información completa sobre enlaces de afiliación y nuestros criterios editoriales están en las",
    termsLink: "condiciones de uso",
    termsAfter: ".",
    backHome: "Volver al inicio",
    methodLink: "Cómo comparo las excursiones",
  },
  trust: {
    "toggle": "Datos y para quién no es",
    "operator": "Operador",
    "price": "Precio",
    "duration": "Duración",
    "age": "Edad",
    "group": "Tamaño del grupo",
    "notFor": "No es para",
    "notStated": "no indicado",
    "priceAged": "consulte el precio en la página del operador",
    "priceRead": "Precio consultado el {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} por adulto (13–99 años) para salidas entre el {from} y el {to}", "range": "{price} por adulto (13–99 años) según la fecha, para salidas entre el {from} y el {to}" },
      "ruk-husky": { "one": "{price} por persona para salidas entre el {from} y el {to}", "range": "{price} por persona según la fecha, para salidas entre el {from} y el {to}" },
      "yll-snowmobile": { "one": "{base} con dos personas por moto de nieve. Conducir en solitario cuesta {extra} más" },
      "yll-aurora-hunt": { "one": "Precio base {base}" }
    },
    "source": "Datos consultados en la página del propio operador, {host}, el {date}.",
    "bookingNote": "El botón abre GetYourGuide. Allí el precio puede ser distinto del que figura en la página del operador.",
    "methodLink": "Cómo comparamos",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 horas en total, unas 2 horas en moto de nieve",
        "age": "Mínimo 6 años. Quien conduce debe tener 18 años cumplidos y carnet de conducir de clase B. Los menores de 15 años van en el trineo del guía. A partir de 15 años se puede ir como pasajero en la moto de nieve si se mide al menos 140 cm. Los menores de 18 años deben ir con un adulto.",
        "group": "Máximo 8 clientes. Van dos personas por moto de nieve",
        "notFor": [
          "Niños menores de 6 años",
          "Embarazadas y personas con dolor de espalda o de cuello",
          "Conducir sin carnet de clase B o con menos de 18 años",
          "Quien quiera tener la certeza de ver auroras boreales. El operador no las promete",
          "Quien no quiera pagar por daños. El conductor paga un máximo de 950 € por moto de nieve. Un seguro adicional elimina este pago"
        ]
      },
      "lev-husky-safari": {
        "duration": "Unas 3 horas. El transporte sale del centro de Levi, Hissitie 11, y vuelve allí",
        "age": "Mínimo 4 años. A partir de los 13 años se paga el precio de adulto.",
        "group": null,
        "notFor": [
          "Niños menores de 4 años",
          "Quien quiera un trineo propio por el mismo precio. Dos personas comparten el trineo y se turnan. Conducir en solitario cuesta más",
          "Quien quiera reservar para el mismo día. Reserve como muy tarde el día anterior a las 18:00"
        ]
      },
      "ruk-husky": {
        "duration": "2 horas, con cerca de 1 hora en el trineo",
        "age": "Conduce un adulto. Los niños y adolescentes van sentados en el trineo. El billete infantil es para niños de 1 a 14 años",
        "group": "4–10 personas",
        "notFor": [
          "Quien no tenga fuerzas para dirigir a los perros",
          "Niños y adolescentes que quieran conducir",
          "Quien necesite tener la certeza de que la excursión se hará. Si hay menos de 4 participantes, la excursión se cancela y se le devuelve el dinero",
          "Quien no tenga ropa de invierno. La ropa no está incluida en el precio"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 horas, de las cuales unas 4–5 horas de conducción",
        "age": "Mínimo 13 años. Quien conduce debe tener 18 años cumplidos y carnet de conducir de clase B. Quien mide al menos 140 cm paga el precio de adulto.",
        "group": "Mínimo 2 adultos. No se indica el máximo",
        "notFor": [
          "Niños menores de 13 años",
          "Embarazadas y personas con la espalda o las articulaciones débiles",
          "Conducir sin carnet de clase B o con menos de 18 años",
          "Quien no quiera pagar por daños. Usted paga un máximo de 990 € por moto de nieve. Con un seguro de 20 € paga un máximo de 150 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 horas, unos 200 km en autobús",
        "age": null,
        "group": null,
        "notFor": [
          "Quien quiera tener la certeza de ver auroras boreales. El operador no las promete",
          "Niños pequeños, porque se pasa mucho tiempo al aire libre y la excursión termina tarde. Deciden los padres"
        ]
      }
    },
    "page": {
      "metaTitle": "Cómo comparamos excursiones en Laponia, fuentes y fechas",
      "metaDescription": "Cada cifra de una excursión verificada sale del sitio del operador, con su fecha de consulta. Qué significa «no indicado», cómo se ordena y cómo ganamos dinero.",
      "breadcrumb": "Cómo comparamos",
      "eyebrow": "Cómo lo hacemos",
      "h1": "Cómo comparamos las excursiones",
      "lead": "Junto a cada cifra decimos dónde y cuándo la hemos leído.",
      "sections": [
        {
          "q": "¿De dónde salen las cifras?",
          "a": "Del sitio web del propio operador, consultado en la fecha indicada.",
          "body": [
            "Miramos quién organiza la excursión. En la página de la propia empresa leemos el precio, la duración, la edad mínima y el tamaño del grupo.",
            "La dirección y la fecha están junto a las cifras. Si un dato no aparece en la página de la empresa, no lo ponemos."
          ]
        },
        {
          "q": "¿Qué significa «no indicado»?",
          "a": "El operador no lo dice en su propia página.",
          "body": [
            "En ese caso la ficha dice «no indicado». No hacemos suposiciones.",
            "Pregunte a la empresa antes de reservar."
          ]
        },
        {
          "q": "¿Por qué a veces desaparece el precio?",
          "a": "Porque solo mostramos un precio durante siete días.",
          "body": [
            "Los precios cambian a menudo. Pasada una semana quitamos la cifra y le dirigimos a la página de la empresa.",
            "Usted paga el precio que ve en GetYourGuide. Puede ser distinto del que figura en la página de la propia empresa."
          ]
        },
        {
          "q": "¿Cómo decidimos para quién no es cada excursión?",
          "a": "Lo leemos en las condiciones del operador.",
          "body": [
            "Las condiciones indican las edades mínimas, el carnet de conducir, la salud y el tamaño del grupo. Si el operador solo da un consejo, lo presentamos como consejo.",
            "No añadimos límites propios."
          ]
        },
        {
          "q": "¿Cómo se decide el orden?",
          "a": "Primero van las excursiones de esta temporada. La comisión no influye en el orden.",
          "body": [
            "Nuestra redacción decide en qué orden aparecen las excursiones.",
            "Una ficha pagada lleva la marca de socio. Su lugar está siempre después de la primera excursión."
          ]
        },
        {
          "q": "¿Cómo ganamos dinero?",
          "a": "Recibimos una comisión cuando usted reserva desde nuestro enlace.",
          "body": [
            "La comisión la paga GetYourGuide. Usted paga el mismo precio que los demás.",
            "La comisión no cambia las cifras ni lo que escribimos."
          ]
        }
      ],
      "correctionH2": "¿Hay un dato incorrecto sobre su excursión?",
      "correctionA": "Avísenos y lo comprobaremos con su propia página.",
      "correctionPre": "Envíe el nombre de la excursión, el dato correcto y un enlace a su página a ",
      "correctionPost": ". Lo comprobamos y corregimos la ficha.",
      "correctionForm": "También puede usar el formulario «¿Ha detectado un error?» de la parte inferior de la página.",
      "checkedH2": "Excursiones con datos verificados",
      "checkedLead": "Las cifras de estas excursiones se han leído en la página del propio operador.",
      "backHome": "Volver al inicio"
    }
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo, observación ética de osos",
    metaDescription: "Bear Kuusamo lleva a puestos de observación de osos pardos salvajes cerca de Kuusamo, al borde de Laponia. Tours de tarde y noche, 1 de mayo–30 de septiembre.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Colaboración comercial: Bear Kuusamo",
    anchorWatching: "observación de osos en Finlandia",
    anchorTour: "tour de observación de osos en Finlandia",
    hero: {
      eyebrow: "Fauna, al borde de Laponia",
      title: "Bear Kuusamo, observación de osos en Finlandia al borde de Laponia",
    },
    intro: {
      para1: "En los bosques fronterizos al este de Kuusamo, donde el bosque boreal se extiende sin cortes hacia la frontera, los osos pardos salen del límite del arbolado en el largo crepúsculo del norte. Bear Kuusamo lleva más de veinte años guiando a viajeros hacia esa quietud. Según la propia empresa, es la compañía de observación de osos más antigua de la región de Ruka–Kuusamo y la más septentrional del país.",
      para2Pre: "Esto es ",
      para2Post: ", no un zoológico ni un espectáculo. Los puestos de observación se encuentran en una franja protegida de bosque que linda con el Parque Nacional de Paanajärvi, justo al otro lado de la frontera rusa. El fundador Pekka Veteläinen y sus guías trabajan con Metsähallitus y con investigadores, y esconden la comida en lugares cambiantes para que los osos busquen y se alimenten como lo harían de forma natural. Los osos siguen siendo salvajes y no se habitúan; usted solo tiene un asiento tranquilo y bien situado para observarlos.",
    },
    hide: {
      title: "Una noche en un puesto de observación",
      body: "Siete puestos de observación de madera se alzan al borde del bosque, construidos para mantener dentro el sonido y el olor humanos. Los ventanales panorámicos ofrecen a quienes observan una vista despejada del claro, y los fotógrafos disponen de aberturas de cámara propias con sacos de apoyo y rótulas de vídeo, así que nadie fotografía a través del cristal. El puesto principal es accesible para sillas de ruedas, y los baños están en sus propias salas separadas. Desde las ventanas puede ver osos pardos y, en primavera, un glotón que pasa cerca, pigargos europeos sobre su cabeza y los cuervos cuyos graznidos avisan a los guías de que un oso está cerca.",
    },
    treeCaption: "Un joven oso pardo trepa a un pino cerca de los puestos de observación.",
    ways: {
      title: "Dos maneras de ir",
      eveningLabel: "Tour de tarde (unas 4 horas, de 18 a 22 h)",
      eveningBody: "Una caminata guiada hasta el puesto de observación y las horas mejor iluminadas de la tarde nórdica.",
      overnightLabel: "Tour de noche",
      overnightBody: "La tarde se prolonga hasta la mañana y a menudo se ve más. De noche suelen aparecer muchos más osos, desde grandes machos hasta, incluso en pleno verano, una madre con sus crías, y en las noches de verano los osos se bañan.",
      season: "El guía y el seguro están incluidos, y la temporada va del 1 de mayo al 30 de septiembre. La primavera trae madres con crías, y en pleno verano el sol no se pone aquí en absoluto, así que puede observar y fotografiar osos durante toda la noche luminosa. Si el bosque permanece vacío, la Garantía Original del Oso le trae de vuelta otra tarde sin coste.",
      bookingPre: "Los precios actuales, las fechas y la disponibilidad están en ",
      bookingLink: "la propia página de reservas de Bear Kuusamo",
      bookingPost: ".",
    },
    where: {
      title: "Dónde está",
      pre: "Kuusamo se encuentra en el noreste de Finlandia, justo pegado a la frontera de Laponia, entre las colinas y los bosques primarios que rodean el Parque Nacional de Oulanka. Es la base natural para un ",
      post: ". Vuele a Kuusamo o vaya en coche desde Ruka y estará en los puestos de observación en menos de una hora.",
    },
    cta: "Reserve directamente con Bear Kuusamo",
    imageAlts: {
      hero: "Una osa parda salvaje con dos crías al borde del bosque cerca de Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
      tree: "Un joven oso pardo salvaje trepando a un pino cerca de los puestos de observación de Bear Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
    },
    logoAlt: "Bear Kuusamo",
    activityCardCta: "Más sobre Bear Kuusamo",
    photoCredit: "Fotos: Piritta Paija / Bear Kuusamo",
    card: {
      eyebrow: "Colaboración comercial",
      title: "Observación de osos salvajes con Bear Kuusamo",
      blurb: "Los puestos de observación de osos más antiguos de la región de Ruka–Kuusamo, al borde de Laponia. Tours de tarde y de noche, del 1 de mayo al 30 de septiembre.",
      cta: "Leer la guía",
    },
  },
  privacy: {
    metaTitle: 'Política de privacidad',
    metaDescription: "Cómo LaPeso Oy (LaplandActivities) trata sus datos en el boletín, la analítica y las cookies de afiliación. Conforme al RGPD y la ePrivacy.",
  },
  terms: {
    metaTitle: 'Condiciones de uso',
    metaDescription: "Condiciones de uso de laplandactivities.fi. Contenidos, licencias, enlaces de afiliación, responsabilidad y normas editoriales. Gestionado por LaPeso Oy.",
  },
  cookie: {
    metaTitle: 'Política de cookies y consentimiento',
    metaDescription: "Qué cookies instala laplandactivities.fi, para qué sirven y cómo cambiar su consentimiento. Declaración de LaPeso Oy conforme al RGPD y la ePrivacy.",
  },
  notFound: {
    metaTitle: '404',
    h2: 'Página no encontrada',
    body: 'La dirección es incorrecta o la página se ha eliminado. Busque excursiones en la página de inicio.',
    backCta: 'Volver al inicio',
  },
};

// ---------- PORTUGUÊS (BR) ----------

export default es
