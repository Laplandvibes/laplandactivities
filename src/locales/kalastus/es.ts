import type { KalastusTekstit } from '../../components/kalastus/tekstit';

const uusi: KalastusTekstit = {
  heratys: {
    otsikko: 'Primero la tasa y el permiso',
    maksu: {
      nimi: 'Tasa de pesca',
      kenelle: 'La necesita si pesca con señuelo, tiene 18 años o más y nació en 1959 o después.',
      hinnat: [['6 €', 'al día'], ['16 €', 'a la semana'], ['47 €', 'al año']],
      nappi: 'Pagar la tasa', hinta: 'desde 6 €',
    },
    lupa: {
      nimi: 'Permiso de pesca',
      kenelle: 'Lo necesita además en rápidos, en ríos salmoneros y para pescar con varias cañas.',
      hinnat: [['15 €', 'lago Inari'], ['20 €', 'Tornio'], ['25 €', 'Ivalojoki']],
      nappi: 'Comprar permiso', hinta: 'precio según el lugar',
    },
    vapaaOtsikko: 'Quién no paga la tasa',
    vapaa: ['Quien pesca con cebo o en hielo con una caña', 'Los menores de 18 años', 'Las personas nacidas en 1958 o antes'],
  },
  mitat: {
    otsikko: 'Tallas mínimas de los peces en Laponia',
    johdanto: 'En Laponia el pez se mide desde la punta de la mandíbula hasta la punta de la cola. Si es demasiado corto, suéltelo. El límite entre norte y sur es el paralelo 67.',
    raja: [['En el norte', 'Inari, Utsjoki, Sodankylä, Kittilä y Kolari'], ['En el sur', 'Rovaniemi, Kemijärvi, Pello, Tornio y Ranua']],
    eiMittaa: 'Sin talla mínima', rauhoitettu: 'Vedado', eiRauhoitusta: 'Abierto todo el año',
    lajit: {
      lohi: { nimi: 'Salmón', mitat: [{ cm: 50, missa: 'Tornio y Simojoki' }, { cm: 60, missa: 'límite general' }], rauhoitus: 'en ríos del 1/9 al 30/11', lisa: 'En el Teno la pesca de salmón estuvo prohibida en el verano de 2026.' },
      taimen: { nimi: 'Trucha', mitat: [{ cm: 50, missa: 'en el norte' }, { cm: 60, missa: 'en el sur' }], rauhoitus: 'en ríos del 1/9 al 30/11', lisa: 'Si la aleta adiposa está cortada, bastan 50 cm. En el Tornio se suelta toda trucha.' },
      harjus: { nimi: 'Tímalo', mitat: [{ cm: 30, missa: 'en el norte' }, { cm: 35, missa: 'en el sur' }], rauhoitus: 'en el sur del 1/4 al 31/5', lisa: 'En todo el Tornio rigen 35 cm y la misma veda.' },
      nieria: { nimi: 'Salvelino', mitat: [{ cm: 45, missa: 'en el lago Inari' }], rauhoitus: '', lisa: 'En el resto de Laponia no hay una talla mínima general.' },
      kuha: { nimi: 'Lucioperca', mitat: [{ cm: 42, missa: 'en toda Finlandia' }], rauhoitus: '', lisa: 'La talla es la misma en lagos y en el mar.' },
      siika: { nimi: 'Corégono', mitat: [], rauhoitus: 'del 1/9 al 30/11 en ríos que desembocan en el mar', lisa: 'El Tornio es uno de esos ríos.' },
      hauki: { nimi: 'Lucio', mitat: [], rauhoitus: '', lisa: 'Compruebe de todos modos el límite del lugar.' },
      ahven: { nimi: 'Perca', mitat: [], rauhoitus: '', lisa: 'Muy buscada en la pesca en hielo del lago Inari.' },
    },
    muistaOtsikko: 'Tres cosas antes de salir',
    muista: [
      { otsikko: 'El límite local puede ser más estricto', teksti: 'Mire en el mapa qué se permite en su río o lago.', linkki: 'Abrir el mapa' },
      { otsikko: 'Declare salmones y truchas', teksti: 'Presente el parte en 14 días, también de los peces que soltó.', linkki: 'Abrir Omakala' },
      { otsikko: 'No suelte el salmón rosado', teksti: 'Esta especie exótica sube por el Teno en años impares, también en 2027.', linkki: 'Reconocer el salmón rosado' },
    ],
  },
  joet: {
    otsikko: 'Ríos de salmón y tímalo',
    johdanto: 'Las normas de verano del Tornio y el Teno se deciden cada primavera. En los demás ríos suelen mantenerse.',
    tornio: {
      nimi: 'Tornio', merkki: 'Normas del verano de 2027 en primavera',
      teksti: 'En el verano de 2026 se podía pescar salmón del 8 de junio al 25 de agosto. La venta de permisos para 2027 empieza hacia abril.',
      luvut: [['1', 'salmón al día'], ['2', 'salmones en todo el verano'], ['50 cm', 'talla mínima del salmón'], ['20 €', 'permiso de un día']],
      saannot: [
        ['Cierre semanal', 'Prohibido pescar salmón del domingo a las 19:00 al lunes a las 19:00.'],
        ['16–25 ago', 'Solo mosca o señuelo con anzuelo sin arponcillo. Se sueltan los salmones de más de 65 cm.'],
        ['Trucha', 'Se suelta toda trucha.'],
        ['Tímalo', 'Al menos 35 cm. Vedado del 1/4 al 31/5.'],
      ],
      lupa: 'Ver permisos y normas',
    },
    teno: {
      nimi: 'Teno', merkki: 'Normas del verano de 2027 sin decidir',
      teksti: 'El salmón del Teno disminuyó tanto que Finlandia y Noruega prohibieron su pesca en 2021. La prohibición siguió en el verano de 2026, y cada primavera se acuerdan nuevas normas.',
      luvut: [['2021', 'inicio de la prohibición'], ['20 €', 'permiso de un día en 2026'], ['10 €', 'menores de 18 en 2026']],
      kohdat: [
        ['Verano de 2026', 'Se podía pescar tímalo, corégono y trucha con mosca desde la orilla del 10 de junio al 10 de agosto, y en parte del río hasta el 20 de agosto.'],
        ['Permisos 2027', 'Aún no están a la venta. Los permisos finlandeses se venden solo en tenonkalaluvat.fi.'],
      ],
      saannot: 'Ver las normas del Teno', kauppa: 'Permisos para el Teno',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: 'Tímalo y trucha', teksti: 'El río recorre 300 kilómetros de Enontekiö a Rovaniemi. El permiso cuesta 10 € al día.', nappi: 'Ver permisos' },
      ivalojoki: { nimi: 'Ivalojoki', kalat: 'Tímalo y trucha', teksti: 'En el curso alto se puede pescar del 17 de junio al 31 de agosto, pero no los lunes. El permiso cuesta 25 € al día.', nappi: 'Comprar permiso' },
      simojoki: { nimi: 'Simojoki', kalat: 'Salmón y trucha', teksti: 'Puede quedarse un salmón al día. En verano el río cierra del lunes a las 19:00 al martes a las 19:00.', nappi: 'Comprar permiso' },
      eramaa: { nimi: 'Ríos en plena naturaleza', kalat: 'Tímalo y trucha', teksti: 'Lutto y Suomujoki están en un parque nacional. Se llega a pie y solo se permite la pesca con mosca.', nappi: 'Comprar permiso' },
    },
    majoitus: 'Alojamientos, {paikka}',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: 'Pesca en hielo sin permiso',
      teksti: 'Solo necesita una barrena, una caña corta y algo donde sentarse. No se permite en rápidos ni en zonas cerradas.',
      luvut: [['0 €', 'para todos'], ['1 caña', 'sin permiso'], ['4 meses', 'de buena temporada']],
      jaaOtsikko: '¿Aguanta el hielo?',
      jaa: 'Mida el grosor personalmente. Evite las desembocaduras, los rápidos y los embalses, y no salga al hielo sin compañía.',
      nappi: 'Reservar una salida guiada',
    },
    jarvet: {
      otsikko: 'Lagos',
      teksti: 'Con una caña y señuelo basta la tasa de pesca. Pescar con cebo es gratis.',
      paikat: [['Lago Inari', 'Tímalo, perca, corégono y salvelino. El lago es grande y ventoso, así que vaya con guía.'], ['Ounasjärvi', 'Perca, corégono y tímalo junto al pueblo de Hetta.'], ['Lagos de Levi', 'Un sitio fácil para empezar, cerca de los hoteles.']],
      nappi: 'Ver salidas de pesca',
    },
  },
  norja: {
    otsikko: 'Cangrejo real y pesca en el mar en Noruega',
    rapuOtsikko: 'Cangrejo real con guía',
    rapu: 'Los visitantes no pueden capturar cangrejo real por su cuenta. Las salidas las hacen empresas con licencia. Desde Saariselkä hay una salida a Kirkenes.',
    rapuNappi: 'Ver la salida', veneNappi: 'Paseo en barco en verano',
    turska: { nimi: 'Bacalao', mitat: [{ cm: 44, missa: 'en alta mar' }, { cm: 55, missa: 'cerca de la costa' }], teksti: 'El límite está a cuatro millas náuticas de la costa.' },
    pallas: { nimi: 'Fletán', mitat: [{ cm: 84, missa: 'en todas partes' }], teksti: 'Se suelta el fletán de más de 2 metros.' },
    koti: { otsikko: 'Llevarse el pescado', luku: '10 kg', selite: 'dos veces al año', johdanto: 'Puede llevarse pescado si', ehdot: ['pescó con una empresa registrada', 'tiene el certificado de la empresa para la aduana', 'tiene al menos 12 años'] },
    meri: 'En el mar puede pescar gratis con caña y línea de mano. Manténgase a más de 100 metros de las piscifactorías y use chaleco salvavidas.',
  },
  matka: {
    otsikko: 'Coche y equipo',
    auto: [['RVN', 'Rovaniemi', 'Tornio y Simojoki'], ['KTT', 'Kittilä', 'Muonionjoki y Ounasjoki'], ['IVL', 'Ivalo', 'Inari, Teno y Kirkenes']],
    autoNappi: 'Alquilar coche', autoVinkki: 'Los ríos están lejos de los aeropuertos. Si va a Noruega, avise antes a la empresa de alquiler.',
    kesa: 'Para el verano', kesaLista: ['Vadeadores', 'Repelente de mosquitos', 'Caña y señuelos', 'Cinta métrica'],
    talvi: 'Para el invierno', talviLista: ['Barrena y asiento', 'Caña corta y señuelo', 'Ropa de abrigo', 'Termo'],
  },
  lisaa: { otsikko: 'Leer más', retket: 'Todas las salidas de pesca', vedet: 'Ríos y lagos de Laponia', norja: 'Norte de Noruega' },
  lahteet: {
    otsikko: 'Fuentes', tarkistettu: 'Revisado el 1 de enero de 2027. Las normas pueden cambiar durante el año. Lea las condiciones de su permiso antes de pescar.',
    lista: ['Tasa de pesca, Eräluvat', 'Permisos de pesca, Eräluvat', 'Tallas mínimas y vedas, Eräluvat', 'Decreto de pesca, Finlex', 'Tallas mínimas por río, federación finlandesa de pesca recreativa', 'Normas del Tornio 2026, Gobierno de Finlandia', 'Zona de permiso del Tornio, Eräluvat', 'Decisión sobre el Teno 2026, Gobierno de Finlandia', 'Reglamento de pesca del Teno, región pesquera del Teno', 'Zona de permiso del Ivalojoki, Eräluvat', 'Zona de permiso del lago Inari, Eräluvat', 'Permisos del Ounasjoki, región pesquera del Ounasjoki', 'Normas del Simojoki, Simojoki', 'Parte de capturas, Gobierno de Finlandia', 'Salmón rosado, Vieraslajit', 'Pesca en el mar, Dirección de Pesca de Noruega', 'Exportación de pescado, Dirección de Pesca de Noruega', 'Cangrejo real, Dirección de Pesca de Noruega', 'Tallas de peces de mar, normativa noruega', 'Exportación de pescado, aduana de Noruega'],
  },
  mainoslinkki: 'Enlace publicitario',
  kuvat: { pilkki: 'Un pescador sujeta una caña corta sobre el hielo', jarvi: 'Barco de pesca en un muelle del lago Inari en otoño', rapu: 'Cangrejo real sobre una mesa en Noruega', tornio: 'Pescador junto a los rápidos de Kukkolankoski en el Tornio', teno: 'El río Teno y los fells en Utsjoki', piirros: 'Dibujo' },
};

export default uusi;
