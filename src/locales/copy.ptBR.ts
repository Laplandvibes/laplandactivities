import type { SectionCopy } from './types'
import uusi from './kalastus/ptBR'

const ptBR: SectionCopy = {
  fishing: {
    uusi,
    chooser: { kicker: 'Escolha o seu jeito', ice: 'Pesca no gelo', iceSub: 'Não custa nada, e você não precisa de licença. Leve um trado e uma vara curta.', rivers: 'Rios de salmão e tímalo', riversSub: 'Você precisa de licença. No verão de 2026, era permitido pescar salmão no Tornio, mas não no Teno.', norway: 'Mar e caranguejo-real', norwaySub: 'No mar, você pode pescar por conta própria. O caranguejo-real só se pesca com guia.' },
    metaTitle: "Pesca na Lapônia e no Oceano Ártico",
    metaDescription: "A pesca no gelo é gratuita, rios de salmão como o Tornio exigem licença e o caranguejo-real se pesca na Noruega com guia. Regras, taxas e links oficiais.",
    verifyBanner: "As regras mudam todo ano. Confira as condições da sua licença antes de pescar. As fontes estão ao lado dos textos.",
    readMore: "Ler mais",
    hero: {
      eyebrow: "Lapônia finlandesa, Noruega Ártica",
      title: "Pesca na Lapônia e no Oceano Ártico",
      sub: "Dá para pescar no gelo de graça e sem licença. Para os rios de salmão, você precisa de licença. O caranguejo-real é pescado na Noruega com guia. Aqui você vê os rios, as taxas e as regras.",
      ctaBook: "Reserve uma pescaria no gelo com guia",
      ctaRules: 'Licenças e regras →',
      trustLine: "Os dados foram consultados nos sites eräluvat.fi e fiskeridir.no e no Ministério da Agricultura e Florestas da Finlândia. Confira as regras do seu lugar de pesca antes de sair.",
    },
    eyebrows: {
      eco: "Populações de peixes",
      freshwater: "Rios e lagos",
      legal: "Licenças",
      liability: "Regras 2026",
      explore: "Ler mais",
    },
    imageAlts: {
      river: 'Um rio largo de salmão na Lapônia sob o sol da meia-noite',
      ice: 'Buraco de pesca e trado em um lago congelado na Lapônia',
      kingCrab: 'Armadilhas para caranguejo em um píer de madeira, à beira de um fiorde nevado na Noruega',
    },
    eco: {
      title: "Os peixes vêm primeiro",
      lead: "Em alguns rios há muito pouco salmão. Por isso, neles a pesca é proibida ou rigorosamente limitada.",
      stories: [
        {
          title: "Falta salmão no Teno",
          body: "O Teno já foi um dos maiores rios de salmão do mundo. O salmão diminuiu tanto que a Finlândia e a Noruega proibiram a pesca de salmão em 2021. A proibição continuou no verão de 2026. As regras do verão de 2027 ainda não foram decididas. No verão de 2026, era permitido pescar tímalo e corégono com licença.",
        },
        {
          title: "O salmão-rosa não é daqui",
          body: "O salmão-rosa é um peixe do Pacífico. Ele foi levado para a Rússia na década de 1950 e agora sobe o Teno e o Näätämö nos anos ímpares. Na Finlândia, é uma espécie exótica. Se pescar um salmão-rosa, não solte. Informe a captura.",
        },
        {
          title: "O caranguejo-real se espalhou até a Noruega",
          body: "O caranguejo-real foi levado do Pacífico para o mar de Barents e se espalhou pela costa da Noruega. No leste, a captura é limitada por uma cota. No oeste, a captura é livre, para que ele não se espalhe mais.",
        },
        {
          title: "O salmão voltou ao Tornio",
          body: "O Tornio corre livre, sem barragens. Por isso a população de salmão se recuperou. No verão de 2026, cada pessoa podia ficar com no máximo dois salmões na temporada inteira.",
        },
      ],
    },
    firstThings: {
      title: "Duas coisas a resolver primeiro",
      body1: "Se você pesca com isca artificial, tem 18 anos ou mais e nasceu em 1959 ou depois, precisa pagar a taxa nacional de pesca. Em 2026 e 2027, ela custa € 47 por ano, € 16 por semana ou € 6 por dia. Os outros não pagam. Com a taxa, você pode pescar com isca artificial e uma só vara. Para corredeiras, áreas especiais e várias varas, você também precisa de licença.",
      body2: "É permitido pescar com vara e boia e pescar no gelo sem taxa e sem licença. Isso não vale para as corredeiras dos rios de salmão nem para os lugares proibidos. Os tamanhos mínimos são diferentes no sul e no norte da Lapônia. Confira o seu lugar no mapa.",
      feeLink: "Pagar a taxa nacional de pesca, eräluvat.fi",
      mapLink: "Ver as restrições no mapa, kalastusrajoitus.fi",
    },
    rivers: {
      title: "Os rios",
      lead: "Aqui estão seis lugares. Os números são do verão de 2026 e são definidos de novo todo ano. Confira antes de pescar, pelo link de cada cartão.",
      cards: [
        {
          name: "Tornio–Muonio–Könkämäeno",
          badge: "Regras de 2027 a definir",
          body: "No verão de 2026, era permitido pescar salmão aqui, enquanto no Teno estava proibido. O rio fica na fronteira entre a Finlândia e a Suécia. Há bons pontos em Pello, Kolari, Muonio e Enontekiö. No verão de 2026, era permitido pescar salmão de 8 de junho a 25 de agosto, com regras mais rígidas a partir de 16 de agosto.",
          crNote: "Solte todas as trutas. Quando tiver pescado dois salmões, pare de pescar salmão.",
          officialLabel: "Comprar licença, eräluvat.fi área 2502",
        },
        {
          name: "Teno / Tana",
          badge: "Regras de 2027 a definir",
          body: "As regras do verão de 2027 ainda não foram decididas. No verão de 2026, a pesca de salmão estava proibida, mas era permitido pescar tímalo, corégono e truta com mosca. A licença custava € 20 por dia. Compre só no site tenonkalaluvat.fi.",
          crNote: "Não é permitido ficar com salmão nem com truta-ártica. Se pescar um salmão por acidente, solte na hora.",
          officialLabel: "Comprar licença, tenonkalaluvat.fi",
        },
        {
          name: "Ounasjoki",
          badge: "Tímalo e truta",
          body: "O rio corre por cerca de 300 km, de Enontekiö a Rovaniemi. Aqui você pesca tímalo e truta, mas não salmão. Nas corredeiras, é proibido pescar com vara ou no gelo sem licença. Você precisa pagar a taxa nacional de pesca e ter uma licença da Metsähallitus.",
          crNote: "A truta é protegida de 1º de setembro a 30 de novembro. O tímalo é protegido de 1º de abril a 31 de maio na parte sul do rio, ao sul do paralelo 67.",
          officialLabel: "Comprar licença, eräluvat.fi (Ounasjoki)",
        },
        {
          name: "Ivalojoki",
          badge: "Tímalo e truta, fechado às segundas",
          body: "O rio deságua no lago Inari, e aqui também se garimpa ouro. No verão de 2026, era permitido pescar entre Toloskoski e Appisjokisuu de 17 de junho a 31 de agosto. Às segundas-feiras, a pesca era proibida.",
          crNote: "Se a truta tiver nadadeira adiposa e menos de 50 cm, solte. A truta é protegida de 1º de setembro a 30 de novembro.",
          officialLabel: "Comprar licença, eräluvat.fi área 1581",
        },
        {
          name: "Simojoki",
          badge: "Salmão e truta",
          body: "Um rio de salmão no sul da Lapônia. Por dia, você pode ficar com um salmão e com no máximo três salmonídeos no total. No verão, a pesca é proibida das 19h de segunda-feira às 19h de terça-feira. No outono, o rio fica fechado de 1º de setembro a 30 de novembro.",
          crNote: "Fique só com o que vai comer. Solte o resto.",
          officialLabel: "Ler as regras, simojoki.com",
        },
        {
          name: "Rios em áreas selvagens",
          badge: "Tímalo e truta",
          body: "O Lutto e o Suomujoki ficam na área do Parque Nacional Urho Kekkonen. O Käkkälö e o Pöyris ficam na parte alta do Ounasjoki. É preciso chegar a pé. Só é permitida a pesca com mosca, com uma licença da Metsähallitus. Confira a área da licença antes de sair.",
          crNote: "Há poucos peixes, e eles crescem devagar. Solte a maioria.",
          officialLabel: "Comprar licença, eräluvat.fi",
        },
      ],
    },
    lakes: {
      title: "Os lagos",
      body: "O lago Inari é o terceiro maior da Finlândia. Nele você pesca tímalo, perca e corégono. A truta-ártica precisa ter pelo menos 45 cm. O lago é grande e venta muito, então vá com um guia. O Ounasjärvi e os lagos de Levi são mais fáceis. Em todos eles é permitido pescar no gelo de graça.",
    },
    tornioBox: {
      title: "Salmão do Tornio, antes de lançar",
      facts: [
        { value: "8/6–25/8", label: "Pesca de salmão no verão de 2026, início às 19h" },
        { value: "1", label: "salmão por dia" },
        { value: "2", label: "salmões no verão inteiro" },
        { value: "50 cm", label: "tamanho mínimo do salmão" },
      ],
      items: [
        { label: "Dois salmões pescados", text: "A pesca de salmão acaba neste ano." },
        { label: "Fechamento semanal", text: "Das 19h de domingo às 19h de segunda-feira." },
        { label: "16–25/8", text: "Use só mosca ou isca artificial e um anzol sem farpa. Solte na hora qualquer salmão com mais de 65 cm." },
        { label: "Truta", text: "Solte todas as trutas, vivas ou mortas." },
        { label: "Tímalo", text: "No mínimo 35 cm em todo o rio. Pesca proibida de 1º de abril a 31 de maio." },
        { label: "De barco", text: "No máximo quatro varas. O bicheiro é proibido." },
        { label: "Declaração de captura", text: "Envie a declaração em até 14 dias. Inclua também os peixes que você soltou." },
        { label: "Licenças", text: "Você precisa da licença da área 2502 e de pagar a taxa nacional de pesca." },
      ],
      verifyLine: "Estas regras foram definidas para o verão de 2026 e valem até 31 de maio de 2027. As regras do verão de 2027 são definidas na primavera. Confira no site eräluvat.fi antes da viagem.",
      ctaStay: "Ver hospedagens em Pello",
    },
    iceFishing: {
      title: "Pesca no gelo, o jeito mais fácil de começar",
      body: "Pescar no gelo é fácil. Basta uma vara curta, e você não paga nada. Serve para todas as idades. Nas corredeiras e nas áreas proibidas, não é permitido pescar no gelo. Se usar várias varas ou rede, você precisa de licença. No lago Inari, no Ounasjärvi e nos lagos de Levi, você pesca perca, corégono e tímalo.",
      safetyTitle: "Como saber se o gelo é seguro",
      safetyBody: "O gelo é fraco na foz dos rios, perto das corredeiras e em represas. Meça a espessura do gelo antes de andar sobre ele. Em um lago grande, vá com um guia. Não vá para o gelo sem companhia.",
      cta: "Reserve uma pescaria no gelo com guia",
    },
    licenses: {
      title: "Licenças e permissões",
      fee: "Em 2026 e 2027, a taxa nacional de pesca custa € 47 por ano, € 16 por semana ou € 6 por dia. Quem tem 18 anos ou mais e pesca com isca artificial precisa pagar. Quem nasceu em 1958 ou antes não paga. Leve o recibo com você.",
      freeRights: "A pesca com vara e boia, a pesca no gelo e a pesca do arenque do Báltico com linha de vários anzóis são gratuitas para todos. Nas corredeiras e nos lugares proibidos, elas não são permitidas sem licença.",
      waterPermits: "Com a taxa nacional de pesca, você pode pescar com isca artificial e uma só vara. Para corredeiras, áreas especiais e várias varas, você precisa de uma licença à parte. As licenças para as águas do Estado estão no site eräluvat.fi. Nos outros lugares, quem vende a licença é a associação local de pesca. O Teno e o Tornio têm licença própria.",
      sizesTitle: "Que tamanho o peixe precisa ter",
      sizes: [
        "Salmão 60 cm, no norte da baía de Bótnia 50 cm. Nos rios, é protegido de 1º de setembro a 30 de novembro.",
        "Truta com nadadeira adiposa 50 cm ao norte do paralelo 67 e 60 cm ao sul. No mar, é totalmente protegida.",
        "Tímalo 30 cm ao norte do paralelo 67 e 35 cm ao sul. No sul, é protegido de 1º de abril a 31 de maio.",
        "Lucioperca 42 cm. Lúcio e perca não têm tamanho mínimo.",
        "Truta-ártica 45 cm no lago Inari. O corégono não tem tamanho mínimo.",
        "A autoridade regional (elinvoimakeskus) pode definir um limite mais rigoroso para um rio ou lago. Nesse caso, é ele que vale.",
      ],
      alwaysCheck: "Veja todas as restrições e as decisões das autoridades regionais no mapa do site kalastusrajoitus.fi.",
    },
    teno: {
      title: "O Teno, em detalhe",
      body: "O Teno é a fronteira entre a Finlândia e a Noruega. A pesca de salmão está proibida desde 2021, e a decisão é tomada todo ano. Para o verão de 2027 ainda não há decisão. Confira em tenonkalatalousalue.fi antes da viagem.",
      whatYouCan: "No verão de 2026, era permitido pescar tímalo, corégono e truta com mosca de 10 de junho a 10 de agosto, e até 20 de agosto em áreas indicadas à parte. A licença custava € 20 por dia para adultos e € 10 para menores de 18 anos. Além disso, era preciso pagar a taxa nacional de pesca.",
      warnThirdParty: "Compre a licença só no site tenonkalaluvat.fi. Licença comprada em outro lugar não vale.",
    },
    norway: {
      title: "Pesca no mar e caranguejo-real na Noruega",
      seaBody: "Na Noruega, você pode pescar no mar de graça com vara ou linha de mão. Redes e armadilhas não são permitidas. É proibido vender o que você pescar. O bacalhau precisa ter pelo menos 44 cm em mar aberto e 55 cm perto da costa. O halibute precisa ter pelo menos 84 cm, e o halibute com mais de 2 metros precisa ser solto. Fique a 100 metros das fazendas de peixes e use colete salva-vidas.",
      exportTitle: "Quando é permitido levar o peixe para casa",
      exportBody: "Você pode comer o peixe na Noruega. Só pode levar para casa se pescou com uma empresa registrada. O limite é de 10 kg, duas vezes por ano. Um peixe-troféu não pode ser levado além do limite. A empresa entrega um documento para a fronteira. Para pescar, é preciso ter pelo menos 12 anos.",
      crabTitle: "Caranguejo-real só com guia",
      crabBody: "O viajante não pode capturar caranguejo-real por conta própria. Reserve um passeio com uma empresa licenciada. Elas ficam em Kirkenes e Varanger. O guia explica qual tamanho de caranguejo pode ser capturado.",
      cta: "Ver passeios de caranguejo-real",
      ribLabel: "Passeio de barco no verão",
      carNote: "Se você for à Noruega com carro alugado, peça antes a autorização da locadora. Pode haver cobrança por isso.",
    },
    gettingThere: {
      title: "Como chegar e alugar um carro",
      body: "Você precisa de carro, porque os rios ficam longe dos aeroportos. Voe para Rovaniemi se for ao Tornio. Voe para Kittilä se for a Kolari ou Muonio. De Ivalo, você vai de carro a Inari, Utsjoki e Kirkenes. Avise a locadora se for dirigir até a Noruega.",
      cta: "Alugar carro em Rovaniemi",
    },
    gear: {
      title: "O que levar",
      body: "No verão, você precisa de macacão impermeável de pesca e repelente de mosquitos, porque a água é fria o verão todo. No inverno, precisa de roupas quentes, um trado e algo para se sentar. Para pescar no gelo, bastam uma vara curta, algumas iscas artificiais e uma garrafa térmica.",
    },
    season: {
      title: "Resumo da temporada",
      rows: [
        { period: "jan–abr", what: "A melhor época para pescar no gelo." },
        { period: "abr–mai", what: "O tímalo é protegido no sul da Lapônia de 1º de abril a 31 de maio." },
        { period: "junho", what: "Os rios abrem. Em 2026, a pesca de salmão começou no Tornio em 8 de junho. O Teno continuou fechado para a pesca de salmão." },
        { period: "jul–meados de ago", what: "A melhor época para o salmão no Tornio e no Simojoki." },
        { period: "16–25 ago", what: "No Tornio, só mosca ou isca artificial e anzol sem farpa. Salmão com mais de 65 cm precisa ser solto." },
        { period: "1 set–30 nov", what: "A truta e o salmão são protegidos nos rios." },
        { period: "Fontes", what: "As datas são do verão de 2026 e vêm dos sites eräluvat.fi, valtioneuvosto.fi e simojoki.com." },
      ],
    },
    faq: {
      title: "Perguntas frequentes sobre pesca na Lapônia",
      items: [
        {
          q: "Preciso de licença para pescar no gelo?",
          a: "Não, se você pescar só com uma vara em um lago comum. Nas corredeiras e nas áreas proibidas, não é permitido pescar no gelo. Para usar rede ou várias varas, você precisa de licença.",
        },
        {
          q: "Posso pescar salmão no Teno em 2027?",
          a: "Ainda não foi decidido. No verão de 2026, a pesca de salmão estava proibida, e a Finlândia e a Noruega decidiram isso na primavera. Confira as regras de 2027 em tenonkalatalousalue.fi antes da viagem.",
        },
        {
          q: "Quantos salmões posso guardar no Tornio?",
          a: "No verão de 2026, você podia ficar com um salmão por dia e dois no verão inteiro. O salmão precisava ter pelo menos 50 cm. Confira as regras de 2027 no site eräluvat.fi.",
        },
        {
          q: "Posso levar para casa o peixe que pesquei na Noruega?",
          a: "Sim, se você pescou com uma empresa registrada. O limite é de 10 kg, duas vezes por ano. Não é permitido atravessar a fronteira com peixe do mar que você pescou por conta própria.",
        },
        {
          q: "Posso capturar caranguejo-real por conta própria?",
          a: "Não. Reserve um passeio com uma empresa licenciada. Elas ficam em Kirkenes e Varanger.",
        },
        {
          q: "Quem paga a taxa nacional de pesca?",
          a: "Quem tem 18 anos ou mais e pesca com isca artificial. Em 2026 e 2027, a taxa custa € 47 por ano, € 16 por semana ou € 6 por dia. Quem nasceu em 1958 ou antes não paga.",
        },
        {
          q: "Onde posso pescar salmão na Lapônia?",
          a: "No Tornio e no Simojoki. No verão de 2026, era permitido pescar salmão no Tornio de 8 de junho a 25 de agosto, com regras mais rígidas a partir de 16 de agosto. O Teno estava então fechado para a pesca de salmão. Confira as novas regras antes da viagem.",
        },
        {
          q: "Por que o tamanho mínimo muda de um lugar para outro?",
          a: "No norte, os peixes crescem mais devagar. O tímalo precisa ter pelo menos 30 cm ao norte do paralelo 67 e pelo menos 35 cm ao sul. A truta com nadadeira adiposa precisa ter pelo menos 50 cm no norte.",
        },
      ],
    },
    crossLinks: [
      {
        title: "Todos os passeios de pesca",
        blurb: "Passeios de pesca no gelo, de salmão e de caranguejo-real.",
      },
      {
        title: "Rios e lagos da Lapônia",
        blurb: "Leia sobre a natureza no LaplandNature.",
      },
      {
        title: "Norte da Noruega",
        blurb: "Como chegar a Kirkenes.",
      },
    ],
  },
  nav: {
    home: 'Início',
    destinations: 'Destinos',
    categories: 'Categorias',
    about: 'Sobre', fishing: 'Pesca',
    bookCta: 'Ver tours',
    bookCtaShort: 'Ver tours',
    allDestinations: 'Todos os destinos →',
    allCategories: 'Todas as categorias →',
  },
  hero: {
    h1: "Reserve atividades e passeios na Lapônia.",
    sledLine: "Conduza seu próprio trenó.",
    eyebrowWinter: "Inverno na Lapônia finlandesa",
    leadWinter: "Huskies, motos de neve, aurora boreal e saunas. Quem organiza o passeio é uma empresa local.",
    eyebrow: 'Verão na Lapônia finlandesa',
    lead: "Faça trilhas, reme e visite uma sauna de fumaça enquanto o sol não se põe. Quem organiza o passeio é uma empresa local.",
    primaryCta: 'Ver tours',
    secondaryCta: 'Escolher destino',
    stayNearby: 'Hospede-se perto',
    stayNearbyDesc: 'Hotéis e cabanas',
    rentCar: 'Alugue um carro',
    rentCarDesc: 'Saindo do aeroporto de Rovaniemi',
    auroraTours: 'Tours de aurora boreal',
    auroraToursDesc: 'De ônibus, de moto de neve ou a pé',
    allCategories: 'Todas as categorias',
    allCategoriesDesc: 'Nove temas',
    huskyReindeer: "Huskies e renas",
    huskyReindeerDesc: "Ande de trenó ou visite uma fazenda",
    snowmobileTours: "Safáris de moto de neve",
    snowmobileToursDesc: "O guia vai na frente",
    summerAdventures: "Aventuras de verão",
    summerAdventuresDesc: "Trilhas, canoagem e pesca",
    scrollAria: 'Rolar até as categorias',


  },
  summerBand: {
    eyebrow: "Passeios de verão",
    h2: 'O que fazer na Lapônia no verão',
    lead: 'Em junho e julho, fica claro a noite toda. Você pode fazer trilhas, remar e pescar. Setembro tem as cores do outono. Reserve cedo os passeios de julho.',
    bookCta: 'Ver tours',
    browseCta: 'Ler o guia de verão',
    imageKicker: 'Verão',
    imageH3: 'Ver os passeios de verão',
    highlights: [
      { title: 'Trilhas em montes', body: 'Pallas-Yllästunturi, Karhunkierros e a trilha de Hetta a Pallas.' },
      { title: 'Canoagem', body: 'No lago Inari, dá para remar à noite também.' },
      { title: 'Pesca de salmão', body: 'No Tornio, em junho e julho. Você precisa de licença.' },
      { title: 'Passeios à noite', body: 'Fotografe, caminhe ou pedale enquanto o sol não se põe.' },
    ],
    gygTitle: 'Passeios populares agora',
    gygEyebrow: 'Dá para reservar agora',
  },
  destPicks: {
    kicker: "Nossa seleção",
    h2: (n, place) => `${['', '', '', 'Três', 'Quatro', 'Cinco', 'Seis'][n] || n} passeios conferidos em ${place}`,
    lede: (date) => `Em ${date}, abrimos a página de cada passeio para confirmar que continua à venda. Preço e datas livres ficam na página do parceiro, por isso não os informamos aqui.`,
    cta: "Ver disponibilidade",
    disclosure: "Recebemos uma comissão se você reservar pelo link. O preço para você é o mesmo.",
  },
  hotelsStrip: {
    kicker: 'Onde se hospedar',
    h2: "Hospedagem na Lapônia",
    lead: "Veja iglus de vidro, cabanas e hotéis. Compare os preços para as suas datas.",
    compareCta: 'Comparar hotéis da Lapônia',
    lodging: [
      { name: 'Iglus de vidro', blurb: 'Você vê o céu da cama.' },
      { name: 'Cabanas à beira do lago', blurb: 'Muitas têm sauna e deque próprios.' },
      { name: 'Ao lado das pistas', blurb: 'Levi, Ylläs, Saariselkä, Pyhä e Ruka.' },
      { name: 'Hotéis na cidade', blurb: 'Em Rovaniemi, Kemi e Ivalo.' },
      { name: 'Cabanas com sauna de fumaça', blurb: 'A sauna é escura e quente, e o vapor é suave.' },
    ],
    comparePrices: 'Comparar preços',
  },
  bookingCta: {
    eyebrow: "Serviços de empresas diferentes",
    heading: "Hospedagem e carro alugado na Lapônia",
    blurb: "Você reserva a cabana na Lomarengas e o carro na DiscoverCars. O LaplandVibes não organiza viagens. O contrato é feito direto com a empresa.",
    activities: 'Atividades',
    activitiesDesc: 'Huskies, motos de neve, aurora boreal e pesca no gelo. O GetYourGuide confirma na hora.',
    browseTours: 'Ver tours',
    stayNearby: 'Hospede-se perto',
    stayNearbyDesc: "Iglus de vidro, cabanas e hotéis.",
    compareHotels: "Comparar hospedagens",
    rentCar: 'Alugue um carro',
    rentCarDesc: 'Nos aeroportos de Rovaniemi, Kittilä, Ivalo e Kemi. Os pneus de inverno estão incluídos no preço.',
    findBestPrice: 'Comparar preços',
    disclaimer: 'Esta página tem links de parceiros. Recebemos uma comissão se você reservar por eles. O preço para você é o mesmo.',
  },
  newsletter: {
    eyebrow: 'Newsletter #LaplandVibes',
    h2: 'Avisamos quando vale a pena reservar',
    lead: 'Contamos quando a aurora boreal aparece e quais passeios lotam primeiro. Escrevemos quando há novidades.',
    benefits: [
      { title: 'Aurora boreal', body: 'Quais meses são bons e como ler a previsão.' },
      { title: 'O que está aberto agora', body: 'Quando há passeios com huskies e motos de neve e quando as saunas abrem.' },
      { title: 'Novos passeios', body: 'O que há de novo e quando dá para reservar.' },
    ],
    emailPlaceholder: 'Seu e-mail',
    subscribeBtn: 'Assinar',
    subscribingBtn: 'Entrando…',
    successTitle: 'Agora confirme a inscrição.',
    successBody: 'Enviamos um e-mail para você. Abra e clique no link.',
    alreadyTitle: 'Você já recebe a newsletter',
    alreadyBody: 'Você recebe a newsletter quando há novidades.',
    footnote: 'Você pode cancelar a inscrição quando quiser.',
    errorFallback: 'A inscrição não deu certo. Tente de novo.',
  },
  activityCard: {
    findBook: 'Ver e reservar',
    browseTours: 'Ver tours',
    planVisit: 'Ler mais',
  },
  home: {
    metaTitle: "Atividades e passeios na Lapônia",
    metaDescription: "Safáris de moto de neve, passeios de trenó com huskies, caça à aurora boreal e saunas de fumaça em Rovaniemi, Levi, Ylläs, Saariselkä e mais seis destinos.",
    ogTitle: 'LaplandActivities · Experiências árticas escolhidas a dedo',
    categoriesKicker: 'O que fazer',
    categoriesH2: 'Escolha sua aventura',
    categoriesLead: "Escolha um tema e veja os passeios e as dicas.",
    activitiesLabel: 'atividades',
    viewAllCategories: 'Ver todas as categorias',
    gygTitle: 'Passeios bem avaliados',
    gygEyebrow: 'Disponível para reserva',
    featuredKicker: 'Recomendamos',
    featuredH2: 'Experiências principais',
    seeAllTours: 'Ver todos os passeios',
    seasonsKicker: 'Estações do ano',
    seasonsH2: 'Quatro estações de aventura',
    seasonsLead: 'Conforme o mês, você pode fazer coisas diferentes.',
    seasons: [
      { name: 'Inverno', months: 'Nov – Mar', blurb: 'Muita neve e noites escuras. Ande de moto de neve e de trenó com huskies e saia para ver a aurora boreal.', temp: '-15 a -5°C' },
      { name: 'Primavera', months: 'Abr – Mai', blurb: 'Ainda há neve, mas os dias são claros. Faça esqui alpino ou cross-country e veja filhotes de rena em maio.', temp: '-5 a +5°C' },
      { name: 'Verão', months: 'Jun – Ago', blurb: 'O sol não se põe. Faça trilhas, reme, pesque e pedale.', temp: '+10 a +25°C' },
      { name: 'Outono', months: 'Set – Out', blurb: 'Cores do outono em setembro. Colha frutas silvestres e cogumelos e veja as primeiras auroras boreais.', temp: '+5 a -5°C' },
    ],
    destinationsKicker: 'Para onde ir',
    destinationsH2: 'Destinos',
    viewAll: 'Ver todos',
    activitiesShort: 'atividades',
  },
  relatedSites: {
    kicker: 'Nossos outros sites',
    h2: 'Do que mais você precisa para a viagem?',
    lead: 'Nestes sites você encontra hospedagem e mais informações.',
    links: [
      { pre: 'Se quiser andar de trenó com huskies, leia o', anchor: "guia de safáris com huskies", post: '. Ele compara canis e preços.' },
      { pre: 'Se quiser andar de moto de neve, veja as', anchor: 'rotas e preços de safáris de moto de neve', post: 'na Lapônia.' },
      { pre: 'Se quiser esquiar, veja', anchor: 'onde esquiar na Lapônia', post: '.' },
      { pre: 'Se quiser aproveitar a natureza, leia sobre', anchor: 'aurora boreal e parques nacionais', post: '.' },
      { pre: 'Antes dos passeios, veja', anchor: 'onde se hospedar na Lapônia', post: '. Você pode escolher entre iglus, cabanas e hotéis.' },
    ],
  },
  faq: {
    kicker: 'É bom saber',
    h2: 'Perguntas sobre atividades na Lapônia',
    lead: 'Estas são as perguntas mais comuns dos viajantes.',
    items: [
      {
        q: 'Quais atividades dá para fazer na Lapônia?',
        a: 'No inverno, você pode andar de trenó com huskies ou renas e de moto de neve, esquiar, pescar no gelo e ver a aurora boreal. No verão, pode fazer trilhas, remar, pescar e garimpar ouro. Dá para ir à sauna e aos museus o ano todo.',
      },
      {
        q: 'Quando vale a pena vir à Lapônia?',
        a: 'Venha de novembro a março se quiser neve e aurora boreal. Venha de junho a agosto se quiser fazer trilhas e remar. Abril tem neve e muita luz. Setembro tem cores de outono e aurora boreal.',
      },
      {
        q: 'Quanto custam as atividades na Lapônia?',
        a: 'Depende do passeio e da duração. Um passeio curto com renas ou um passeio de ônibus é o mais barato. Um passeio longo com huskies ou de moto de neve custa mais, mas o preço costuma incluir macacão, botas e guia. Você vê o preço antes de pagar.',
      },
      {
        q: 'As atividades da Lapônia são adequadas para crianças pequenas?',
        a: 'Muitas são. Para os pequenos, são boas opções um passeio curto com renas, um canil de huskies, descer um morro de trenó e conhecer o Papai Noel. No passeio de moto de neve, as crianças vão sentadas em um trenó, e há idade mínima para dirigir. O passeio para ver a aurora boreal pode ser longo e frio. Confira a idade mínima antes de reservar.',
      },
      {
        q: 'Precisa reservar as atividades da Lapônia com antecedência?',
        a: 'Sim, vale a pena. No Natal, no Ano-Novo e em fevereiro e março, os passeios com huskies e de moto de neve lotam. Em outras épocas, muitas vezes você encontra vaga alguns dias antes.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Atividades na Lapônia por tipo',
    metaDescription: 'Veja atividades árticas por categoria, de aventura e experiências com animais a aurora boreal, esportes de inverno, bem-estar, cultura, verão e gastronomia.',
    kicker: 'O que fazer',
    h1: 'Atividades na Lapônia por tipo',
    lead: "Escolha um tema e veja os passeios e as dicas.",
    activitiesLabel: 'atividades',
    exploreAdventures: 'Ver passeios',
    explore: 'Ver',
    gygTitle: 'Veja passeios na Lapônia',
    gygEyebrow: 'Em todas as categorias',
  },
  categoryPage: {
    notFoundH1: 'Categoria não encontrada',
    backCategories: '← Voltar para Categorias',
    allCategoriesNav: 'Todas as categorias',
    activitiesCount: (n) => `${n} atividades`,
    comingSoon: 'Ainda não há passeios neste tema.',
    gygTitlePrefix: 'Passeios populares,',
    gygEyebrow: 'Reservar no GetYourGuide',
    browseOthers: 'Ver outras categorias',
    allCategoriesLink: 'Todas as categorias →',
  },
  destinationsIndex: {
    metaTitle: 'Destinos da Lapônia e Kuusamo',
    metaDescription: 'Passeios e atividades por destino. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio e Tornio. Escolha para onde vai.',
    kicker: 'Para onde ir',
    h1: 'Destinos',
    lead: 'Escolha um lugar e veja o que dá para fazer lá e como chegar.',
    activitiesLabel: 'atividades',
    explore: 'Ver',
    gygTitle: 'Passeios para reservar em toda a Lapônia',
    gygEyebrow: 'Em todos os destinos',
  },
  destinationPage: {
    notFoundH1: 'Destino não encontrado',
    backDestinations: '← Voltar aos destinos',
    allDestinationsNav: 'Todos os destinos',
    bookActivitiesIn: 'Ver tours',
    stayIn: 'Hospedagem em',
    activitiesShort: 'atividades',
    mustDoKicker: 'Recomendamos',
    mustDoH2: "A nossa escolha neste destino",
    localKicker: 'É bom saber',
    localH2: 'Dicas de quem mora ali',
    operatorsLabel: 'Empresas que organizam passeios',
    gygTitlePrefix: 'Para reservar em',
    gygTitleSuffix: '',
    gygEyebrow: 'Disponível para reserva',
    allActivitiesKicker: 'Todas as atividades',
    thingsToDoIn: 'O que fazer em',
    moreSoon: 'Em breve, mais passeios em',
    sleepInPrefix: 'Dormir em',
    sleepInBlurb: 'Iglus de vidro, cabanas e hotéis. Compare os preços no Trip.com.',
    compareHotels: "Comparar hospedagens",
    driveYourself: 'Alugar carro',
    driveYourselfBlurb: 'As distâncias são longas, e o mais fácil é ir de carro. Compare locadoras no aeroporto mais próximo.',
    findBestPrice: 'Comparar preços',
    keepExploringKicker: 'Ler mais',
    otherDestinationsH2: 'Outros destinos',
    allDestinations: 'Todos os destinos',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Vá à Vila do Papai Noel de manhã. As filas são menores nesse horário.', icon: '🎅' },
        { tip: 'Você pode cruzar o Círculo Polar Ártico de graça. O certificado custa alguns euros no posto de informações turísticas.', icon: '📜' },
      ],
      levi: [
        { tip: 'O Hullu Poro tem shows e fica cheio nos fins de semana.', icon: '🍺' },
        { tip: 'Muitas pistas são iluminadas, então dá para esquiar à noite também.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'As vilas são pequenas, então o céu é escuro. A aurora boreal fica bem visível.', icon: '✨' },
        { tip: 'Escolha Äkäslompolo se quiser sossego. Ylläsjärvi tem mais vida noturna.', icon: '🏔️' },
        { tip: 'Há cerca de 300 km de pistas de esqui cross-country. Março é bom para esquiar, porque o dia é longo.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'A sauna de fumaça de Kiilopää abre em horários determinados. Confira antes de sair.', icon: '🧖' },
        { tip: 'Em Tankavaara, você pode garimpar ouro. Pode ficar com tudo o que encontrar.', icon: '🥇' },
        { tip: 'As cabanas abertas do parque nacional são gratuitas. Elas não podem ser reservadas.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Reserve meio dia para o museu sámi Siida.', icon: '🏛️' },
        { tip: 'Os passeios de barco no lago Inari acontecem só de junho a setembro.', icon: '⛵' },
        { tip: 'As amoras-árticas amadurecem no fim de julho. Você as encontra ao longo da trilha de Pielpajärvi.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Reserve o esconderijo de observação de ursos com meses de antecedência.', icon: '🐻' },
        { tip: 'A trilha Pequeno Karhunkierros tem 12 km. Você faz a pé em um dia.', icon: '🥾' },
        { tip: 'Em Ruka dá para esquiar já em outubro.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'As árvores de Riisitunturi ficam cobertas por uma camada grossa de neve de janeiro a março.', icon: '🌲' },
        { tip: 'Até as cachoeiras congeladas de Korouoma são cerca de 3 km a pé.', icon: '🧊' },
        { tip: 'Na loja de fábrica da Pentik, você compra louça mais barata.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'O quebra-gelo Sampo navega só de dezembro a abril. Reserve cedo.', icon: '🚢' },
        { tip: 'No inverno há um parque de neve na área do SnowCastle. O salão de neve coberto abre o ano todo.', icon: '❄️' },
        { tip: 'No Green Zone Golf, você joga na Finlândia e na Suécia durante a mesma volta.', icon: '⛳' },
        { tip: 'Na Suécia é uma hora a menos do que na Finlândia. Confira o horário das lojas.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'No inverno, um trem da neve leva à mina de ametista. No verão, vai-se a pé.', icon: '💎' },
        { tip: 'As escadas de Isokuru ficam abertas só no verão. No inverno, a trilha dá a volta por Uhriharju.', icon: '🥾' },
        { tip: 'Pyhä tem pistas maiores e mais restaurantes. Luosto é mais tranquila.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'Um trem noturno por dia vai até Kemijärvi.', icon: '🚂' },
        { tip: 'Nas ruas há grandes esculturas de madeira o ano todo.', icon: '🪵' },
        { tip: 'As pistas de Pyhä ficam a 50 km.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Quem sou e como escolho os passeios na Lapônia",
    metaDescription: "Sou Vesa Pesola e faço o LaplandActivities. Explico como os passeios na Lapônia chegam ao site, como reservar e quando ganho comissão.",
    eyebrow: "Sobre o site",
    h1: "Quem está por trás do LaplandActivities",
    lead: "Neste site você vê o que fazer na Lapônia e com quem reservar cada passeio.",
    whoH2: "Quem sou eu",
    whoBody: "Sou Vesa Pesola. A Lapônia merece ser vendida ao mundo tão bem quanto merece ser visitada, e é por isso que faço este site. Viajo para o norte para ver os lugares com meus próprios olhos, mais recentemente em julho e em outubro. O site é publicado pela LaPeso Oy, uma empresa que eu fundei.",
    howH2: "Como um passeio chega ao site",
    howItems: [
      "Cada passeio tem um organizador identificado e pode ser reservado. Também mostro lugares públicos gratuitos, como os parques nacionais.",
      "Confiro a temporada, a duração e o que está incluído em cada passeio na página do organizador ou do GetYourGuide antes de colocar o passeio aqui.",
    ],
    earnH2: "Como ganho dinheiro",
    earnBody: "Quando você reserva pelo meu link no GetYourGuide, Sembo, Lomarengas, Trip.com ou DiscoverCars, eu recebo uma comissão. O preço para você é o mesmo da página do próprio parceiro. As empresas também podem comprar um espaço publicitário, e os anúncios são identificados. A comissão não define a ordem dos passeios.",
    earnLocal: "Quando você reserva pelo meu site o passeio de uma empresa local, é a empresa que me paga uma comissão.",
    notH2: "O que eu não faço",
    notItems: [
      "Não organizo nem vendo passeios. As condições de reserva e cancelamento são do organizador ou do serviço de reservas.",
      "Não decido sobre alterações nem reembolsos. Fale com a empresa onde você fez a reserva.",
      "Não vendo seu e-mail. Você pode cancelar a newsletter com um clique.",
    ],
    factsH2: "Dados da empresa",
    facts: [
      { label: "Publicado por", value: "LaPeso Oy" },
      { label: "Número da empresa (Y-tunnus)", value: "3309136-7" },
      { label: "País", value: "Finlândia" },
      { label: "E-mail", value: "info@laplandvibes.com" },
    ],
    contactH2: "Fale comigo",
    contactBody: "Se você viaja, organiza passeios ou quer ser parceiro, escreva para info@laplandvibes.com. Respondo em finlandês ou em inglês.",
    termsLead: "A divulgação completa dos links de afiliados e nossos critérios editoriais estão nos",
    termsLink: "termos de uso",
    termsAfter: ".",
    backHome: "Voltar ao início",
    methodLink: "Como comparo os passeios",
  },
  trust: {
    "toggle": "Dados e para quem não serve",
    "operator": "Operadora",
    "price": "Preço",
    "duration": "Duração",
    "age": "Idade",
    "group": "Tamanho do grupo",
    "notFor": "Não serve para",
    "notStated": "não informado",
    "priceAged": "veja o preço na página da operadora",
    "priceRead": "Preço consultado em {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} por adulto (13–99 anos) para saídas entre {from} e {to}", "range": "{price} por adulto (13–99 anos) conforme a data, para saídas entre {from} e {to}" },
      "ruk-husky": { "one": "{price} por pessoa para saídas entre {from} e {to}", "range": "{price} por pessoa conforme a data, para saídas entre {from} e {to}" },
      "yll-snowmobile": { "one": "{base} com duas pessoas na moto de neve. Dirigir sem acompanhante custa {extra} a mais" },
      "yll-aurora-hunt": { "one": "Preço base {base}" }
    },
    "source": "Dados consultados na página da própria operadora, {host}, em {date}.",
    "bookingNote": "O botão abre o GetYourGuide. Lá o preço pode ser diferente do que aparece na página da operadora.",
    "methodLink": "Como comparamos",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 horas no total, cerca de 2 horas na moto de neve",
        "age": "Mínimo de 6 anos. Quem dirige precisa ter 18 anos completos e carteira de habilitação categoria B. Menores de 15 anos vão no trenó do guia. Quem já tem 15 anos pode ir na moto de neve como passageiro se tiver pelo menos 140 cm de altura. Menores de 18 anos precisam ir com um adulto.",
        "group": "No máximo 8 clientes. Vão duas pessoas em cada moto de neve",
        "notFor": [
          "Crianças com menos de 6 anos",
          "Gestantes e pessoas com dor nas costas ou no pescoço",
          "Dirigir sem carteira de habilitação categoria B ou com menos de 18 anos",
          "Quem quer ter certeza de ver a aurora boreal. A operadora não promete isso",
          "Quem não quer pagar por danos. O condutor paga no máximo € 950 por moto de neve. Uma proteção extra elimina esse pagamento"
        ]
      },
      "lev-husky-safari": {
        "duration": "Cerca de 3 horas. O transporte sai do centro de Levi, Hissitie 11, e volta para lá",
        "age": "Mínimo de 4 anos. A partir de 13 anos, paga-se o preço de adulto.",
        "group": null,
        "notFor": [
          "Crianças com menos de 4 anos",
          "Quem quer um trenó só para si pelo mesmo preço. Duas pessoas dividem o trenó e trocam de lugar. Conduzir sem acompanhante custa mais",
          "Quem quer reservar para o mesmo dia. Reserve no máximo até as 18h do dia anterior"
        ]
      },
      "ruk-husky": {
        "duration": "2 horas, das quais cerca de 1 hora no trenó",
        "age": "Quem conduz é um adulto. Crianças e adolescentes vão sentados no trenó. O ingresso infantil é para crianças de 1 a 14 anos",
        "group": "4–10 pessoas",
        "notFor": [
          "Quem não tem força para conduzir os cães",
          "Crianças e adolescentes que querem conduzir",
          "Quem precisa ter certeza de que o passeio vai acontecer. Se houver menos de 4 participantes, o passeio é cancelado e você recebe o dinheiro de volta",
          "Quem não tem roupa de inverno. As roupas não estão incluídas no preço"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 horas, das quais cerca de 4–5 horas dirigindo",
        "age": "Mínimo de 13 anos. Quem dirige precisa ter 18 anos completos e carteira de habilitação categoria B. Quem tem pelo menos 140 cm de altura paga o preço de adulto.",
        "group": "No mínimo 2 adultos. O máximo não é informado",
        "notFor": [
          "Crianças com menos de 13 anos",
          "Gestantes e pessoas com as costas ou as articulações frágeis",
          "Dirigir sem carteira de habilitação categoria B ou com menos de 18 anos",
          "Quem não quer pagar por danos. Você paga no máximo € 990 por moto de neve. Com um seguro de € 20, paga no máximo € 150"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 horas, cerca de 200 km de ônibus",
        "age": null,
        "group": null,
        "notFor": [
          "Quem quer ter certeza de ver a aurora boreal. A operadora não promete isso",
          "Crianças pequenas, porque se fica muito tempo ao ar livre e o passeio termina tarde. Os pais decidem"
        ]
      }
    },
    "page": {
      "metaTitle": "Como comparamos passeios na Lapônia, fontes e datas",
      "metaDescription": "Cada número de um passeio verificado vem do site da operadora, com a data da consulta. O que significa “não informado”, como ordenamos e como ganhamos dinheiro.",
      "breadcrumb": "Como comparamos",
      "eyebrow": "Como fazemos",
      "h1": "Como comparamos os passeios",
      "lead": "Ao lado de cada número, dizemos onde e quando o lemos.",
      "sections": [
        {
          "q": "De onde vêm os números?",
          "a": "Do site da própria operadora, consultado na data indicada.",
          "body": [
            "Verificamos quem organiza o passeio. Na página da própria empresa, lemos o preço, a duração, a idade mínima e o tamanho do grupo.",
            "O endereço e a data ficam ao lado dos números. Se uma informação não está na página da empresa, nós a deixamos de fora."
          ]
        },
        {
          "q": "O que significa “não informado”?",
          "a": "A operadora não informa isso na própria página.",
          "body": [
            "Nesse caso, o cartão diz “não informado”. Não tentamos adivinhar.",
            "Pergunte à empresa antes de reservar."
          ]
        },
        {
          "q": "Por que o preço às vezes some?",
          "a": "Porque mostramos um preço por apenas sete dias.",
          "body": [
            "Os preços mudam com frequência. Depois de uma semana, tiramos o número e levamos você à página da empresa.",
            "Você paga o preço que vê no GetYourGuide. Ele pode ser diferente do que aparece na página da própria empresa."
          ]
        },
        {
          "q": "Como decidimos para quem um passeio não serve?",
          "a": "Lemos isso nas condições da operadora.",
          "body": [
            "As condições informam as idades mínimas, a carteira de habilitação, a saúde e o tamanho do grupo. Se a operadora só dá um conselho, dizemos que é um conselho.",
            "Não acrescentamos limites nossos."
          ]
        },
        {
          "q": "Como a ordem é definida?",
          "a": "Primeiro vêm os passeios desta temporada. A comissão não influencia a ordem.",
          "body": [
            "Nossa equipe editorial decide em que ordem os passeios aparecem.",
            "Um cartão pago é marcado como parceiro. O lugar dele é sempre depois do primeiro passeio."
          ]
        },
        {
          "q": "Como ganhamos dinheiro?",
          "a": "Recebemos uma comissão quando você reserva pelo nosso link.",
          "body": [
            "Quem paga a comissão é o GetYourGuide. Você paga o mesmo preço que os outros.",
            "A comissão não muda os números nem o que escrevemos."
          ]
        }
      ],
      "correctionH2": "Alguma informação do seu passeio está errada?",
      "correctionA": "Avise-nos e vamos conferir com a sua própria página.",
      "correctionPre": "Envie o nome do passeio, a informação correta e o link da sua página para ",
      "correctionPost": ". Conferimos e corrigimos o cartão.",
      "correctionForm": "Você também pode usar o formulário “Encontrou um erro?” na parte de baixo da página.",
      "checkedH2": "Passeios com dados verificados",
      "checkedLead": "Os números destes passeios foram lidos na página da própria operadora.",
      "backHome": "Voltar ao início"
    }
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo, observação ética de ursos",
    metaDescription: "A Bear Kuusamo leva você a esconderijos para ver ursos-pardos selvagens a leste de Kuusamo, na borda da Lapônia. De 1º de maio a 30 de setembro.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Parceria comercial: Bear Kuusamo",
    anchorWatching: "observação de ursos na Finlândia",
    anchorTour: "tour de observação de ursos na Finlândia",
    hero: {
      eyebrow: "Vida selvagem, na borda da Lapônia",
      title: "Bear Kuusamo, observação de ursos na Finlândia na borda da Lapônia",
    },
    intro: {
      para1: "Nas florestas de fronteira a leste de Kuusamo, onde a floresta boreal segue ininterrupta rumo à fronteira, os ursos-pardos saem da linha das árvores no longo crepúsculo do norte. A Bear Kuusamo guia viajantes para essa quietude há mais de vinte anos. Segundo a própria Bear Kuusamo, é a empresa de observação de ursos mais antiga da região de Ruka–Kuusamo e a mais setentrional do país.",
      para2Pre: "Isto é ",
      para2Post: " em plena natureza, não num zoológico nem num show. Os esconderijos ficam num trecho protegido de floresta que faz fronteira com o Parque Nacional de Paanajärvi, logo do outro lado da fronteira russa. O fundador Pekka Veteläinen e seus guias trabalham com a Metsähallitus e com pesquisadores, e escondem a comida em pontos que mudam, para que os ursos procurem e se alimentem como fariam naturalmente. Os ursos continuam selvagens e não se habituam; você apenas ganha um lugar tranquilo e bem posicionado para observá-los.",
    },
    hide: {
      title: "Uma noite num esconderijo",
      body: "Sete esconderijos de madeira ficam na borda da floresta, construídos para manter o som e o cheiro humanos do lado de dentro. Janelas panorâmicas dão a quem observa uma vista limpa da clareira, e os fotógrafos têm aberturas de câmera próprias, com sacos de apoio e cabeças de vídeo, então ninguém fotografa através do vidro. O esconderijo principal é acessível para cadeira de rodas, e os banheiros ficam em salas separadas. Das janelas você pode ver ursos-pardos e, na primavera, um carcaju passando de mansinho, águias-rabalvas lá no alto e os corvos cujos grasnados avisam aos guias que um urso está perto.",
    },
    treeCaption: "Um jovem urso-pardo sobe num pinheiro perto dos esconderijos.",
    ways: {
      title: "Dois jeitos de ir",
      eveningLabel: "Passeio ao entardecer (cerca de 4 horas, das 18h às 22h)",
      eveningBody: "Uma caminhada guiada até o esconderijo e as horas de melhor luz do entardecer nórdico.",
      overnightLabel: "Passeio de noite inteira",
      overnightBody: "O entardecer estendido até a manhã e, muitas vezes, o espetáculo mais rico. As horas da noite costumam trazer bem mais ursos, de grandes machos até, mesmo em pleno verão, uma mãe com seus filhotes, e nas noites de verão os ursos vão nadar.",
      season: "O guia e o seguro estão incluídos, e a temporada vai de 1º de maio a 30 de setembro. A primavera traz mães com filhotes e, em pleno verão, o sol não se põe aqui, então dá para observar e fotografar ursos pela noite clara inteira. Se a floresta ficar vazia, a Garantia Original do Urso traz você de volta para outra noite sem custo.",
      bookingPre: "Preços atuais, datas e disponibilidade estão na ",
      bookingLink: "própria página de reservas da Bear Kuusamo",
      bookingPost: ".",
    },
    where: {
      title: "Onde fica",
      pre: "Kuusamo fica no nordeste da Finlândia, bem ao lado da fronteira da Lapônia, entre as colinas e as florestas antigas ao redor do Parque Nacional de Oulanka. É a base natural quando você planeja o seu próprio ",
      post: ". Voe até Kuusamo ou dirija a partir de Ruka e você estará nos esconderijos em menos de uma hora.",
    },
    cta: "Reserve direto com a Bear Kuusamo",
    imageAlts: {
      hero: "Uma ursa-parda selvagem com dois filhotes na borda da floresta perto de Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
      tree: "Um jovem urso-pardo selvagem subindo num pinheiro perto dos esconderijos da Bear Kuusamo. Foto: Piritta Paija / Bear Kuusamo",
    },
    logoAlt: "Bear Kuusamo",
    activityCardCta: "Saiba mais sobre a Bear Kuusamo",
    photoCredit: "Fotos: Piritta Paija / Bear Kuusamo",
    card: {
      eyebrow: "Parceria comercial",
      title: "Observação de ursos selvagens com a Bear Kuusamo",
      blurb: "Os esconderijos de observação de ursos mais antigos da região de Ruka–Kuusamo, na borda da Lapônia. Passeios ao entardecer e de noite inteira, de 1º de maio a 30 de setembro.",
      cta: "Ler o guia",
    },
  },
  privacy: {
    metaTitle: 'Política de privacidade',
    metaDescription: "Como a LaPeso Oy (LaplandActivities) trata seus dados na newsletter, na análise de uso e nos cookies de afiliação. Conforme GDPR e ePrivacy.",
  },
  terms: {
    metaTitle: 'Termos de uso',
    metaDescription: "Termos de uso do laplandactivities.fi, com conteúdo, licenças, afiliação, responsabilidade e padrões editoriais. Operado pela LaPeso Oy, Finlândia.",
  },
  cookie: {
    metaTitle: 'Política de cookies',
    metaDescription: 'Quais cookies o laplandactivities.fi utiliza, para que servem e como alterar seu consentimento. Aviso de cookies da LaPeso Oy conforme GDPR e ePrivacy.',
  },
  notFound: {
    metaTitle: '404',
    h2: 'Página não encontrada',
    body: 'O endereço está errado ou a página foi removida. Procure passeios na página inicial.',
    backCta: 'Voltar para o início',
  },
};

// ---------- 简体中文 ----------

export default ptBR
