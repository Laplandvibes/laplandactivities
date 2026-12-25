// Guia de temporada e planejamento em português do Brasil para as páginas de
// destino e categoria. Escrito em português, não traduzido por máquina. Base
// factual: src/data/destinations.ts, categories.ts e activities.ts — sem preços,
// número de visitantes ou temperaturas inventados.

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi estação por estação',
      seasonWinter: "De novembro a março, você pode andar de moto de neve e de trenó com huskies ou renas, pescar no gelo e sair para ver a aurora boreal. Em dezembro o dia é muito curto, então há muitas horas de escuridão. Natal e Ano-Novo são as semanas mais movimentadas do ano.",
      seasonSummer: 'No verão, fica claro a noite toda. Nos canis de huskies, você pode conhecer os cães e os filhotes. O Arktikum abre o ano todo. O SantaPark abre no verão do início de julho a meados de agosto. Setembro tem as cores do outono, e já dá para ver a aurora boreal de novo.',
      planTitle: 'Planejando uma viagem a Rovaniemi',
      planGetting: "O voo de Helsinque leva pouco mais de uma hora. O trem noturno chega de manhã. Muitas empresas de huskies e renas ficam a cerca de 20 minutos de carro e buscam você no hotel. Por isso, talvez você não precise de carro.",
      planStay: "Duas ou três noites bastam. Dá tempo de visitar a Vila do Papai Noel, fazer um passeio longo e sair uma noite para ver a aurora boreal. Reserve cedo os passeios de dezembro, fevereiro e março. Cruzar o Círculo Polar Ártico é grátis. O certificado custa alguns euros.",
    },
    levi: {
      seasonsTitle: 'Levi estação por estação',
      seasonWinter: "Levi tem 44 pistas e 26 teleféricos. Dois deles são gôndolas. Em novembro acontece aqui o slalom da Copa do Mundo. Você também pode andar de trenó com huskies e de moto de neve, visitar uma fazenda de renas e sair para ver a aurora boreal.",
      seasonSummer: "No verão, a gôndola leva ciclistas e caminhantes para o alto do monte. Dá para jogar golfe no meio da noite, porque o sol não se põe. As pistas de esqui cross-country do inverno viram trilhas de caminhada e corrida no verão.",
      planTitle: 'Planejando uma viagem a Levi',
      planGetting: 'Do aeroporto de Kittilä até Levi são cerca de 15 minutos. Na vila, dá para ir a pé a todos os lugares. Você só precisa de carro se quiser visitar, por exemplo, Ylläs.',
      planStay: "Reserve de três a cinco noites se quiser esquiar e fazer um passeio. Os quartos ao lado das pistas e os passeios com huskies lotam primeiro no Natal e nas férias de esqui de março. O passe de esqui e os esquis são fáceis de conseguir no local.",
    },
    yllas: {
      seasonsTitle: 'Ylläs estação por estação',
      seasonWinter: 'Ylläs tem 63 pistas, e a mais longa tem três quilômetros. Há cerca de 300 quilômetros de pistas de esqui cross-country. As vilas são pequenas, então o céu é escuro e a aurora boreal fica bem visível.',
      seasonSummer: "No verão, você pode fazer trilhas no Parque Nacional Pallas-Yllästunturi. As trilhas passam pelos montes, pela floresta e por passarelas de madeira sobre as turfeiras. No fim do verão, há frutas silvestres e cogumelos na floresta, e em setembro chegam as cores do outono.",
      planTitle: 'Planejando uma viagem a Ylläs',
      planGetting: "Do aeroporto de Kittilä são cerca de 35 minutos até Ylläsjärvi e 50 minutos até Äkäslompolo. As vilas ficam em lados diferentes do monte, então escolha a vila antes de reservar. Äkäslompolo é mais tranquila. De carro é mais fácil circular.",
      planStay: 'Escolha Ylläs se quiser sossego, céu escuro e longas pistas de esqui cross-country. Reserve pelo menos três noites. Em março há muita neve e dias claros.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä estação por estação',
      seasonWinter: "Dá para ver a aurora boreal de setembro a abril. No meio do inverno, o dia é curto. Você pode andar de moto de neve em áreas selvagens, esquiar e visitar a sauna de fumaça de Kiilopää. Ao lado da sauna há um buraco no gelo para o banho.",
      seasonSummer: 'O Parque Nacional Urho Kekkonen começa na beira da vila. As trilhas e as cabanas abertas são gratuitas. Em Tankavaara, você pode garimpar ouro e ficar com as pepitas que encontrar. Em Kirkenes, na Noruega, você pode sair para pescar caranguejo-real.',
      planTitle: 'Planejando uma viagem a Saariselkä',
      planGetting: "Voe até Ivalo. De lá são 25 quilômetros. Na vila, dá para ir a pé a todos os lugares. Para Tankavaara e Kiilopää, você precisa de carro ou de um passeio com transporte incluído. Dá para visitar Inari em um bate-volta.",
      planStay: 'Em três noites, dá tempo de fazer uma trilha longa ou um passeio de moto de neve, ver a aurora boreal e visitar a sauna de fumaça. Reserve um dia inteiro para o passeio de caranguejo-real. As cabanas abertas não podem ser reservadas. Quem chega primeiro fica com o lugar.',
    },
    inari: {
      seasonsTitle: 'Inari estação por estação',
      seasonWinter: "O inverno é silencioso e escuro, então a aurora boreal fica bem visível. O museu sámi Siida ocupa meio dia. Você pode visitar uma família que cria renas e ouvir sobre o trabalho dela.",
      seasonSummer: "No verão, você pode sair de barco no lago Inari e ver Ukonsaari, um lugar sagrado para o povo sámi. Também dá para remar à noite, porque o sol não se põe. Até a igreja de Pielpajärvi, em meio à natureza, você caminha por uma floresta antiga. As amoras-árticas amadurecem no fim de julho.",
      planTitle: 'Planejando uma viagem a Inari',
      planGetting: 'Do aeroporto de Ivalo são cerca de 45 minutos. Na vila dá para andar a pé, mas muitos lugares ficam mais longe, na beira do lago. Um carro ajuda. Muita gente visita também Saariselkä na mesma viagem.',
      planStay: 'Reserve pelo menos meio dia para o Siida. De outubro a maio, o museu fecha aos domingos. Os passeios de barco acontecem só de junho a setembro. Inari é para você se quiser conhecer a cultura sámi e ter sossego. Aqui não há estação de esqui.',
    },
    ruka: {
      seasonsTitle: 'Ruka estação por estação',
      seasonWinter: 'Em Ruka geralmente dá para esquiar de outubro a maio, porque a neve é guardada durante o verão. São 41 pistas e 22 teleféricos, e a vila fica ao lado das pistas. Você também pode andar de moto de neve e de trenó com huskies. Em Korouoma, as pessoas escalam cachoeiras congeladas.',
      seasonSummer: 'No verão, você pode observar ursos de um esconderijo e fazer rafting no rio Kitkajoki. Karhunkierros é uma trilha de 81 quilômetros no Parque Nacional de Oulanka. Nas pistas dá para andar de mountain bike.',
      planTitle: 'Planejando uma viagem a Ruka',
      planGetting: 'Do aeroporto de Kuusamo até Ruka são 27 quilômetros, cerca de meia hora de carro. Ruka fica em Kuusamo, logo ao sul do limite da Lapônia. Alugue um carro se quiser visitar Oulanka, Korouoma ou os esconderijos de observação de ursos.',
      planStay: 'Se você vai esquiar, hospede-se ao lado das pistas. Assim, não precisa de carro. Reserve o esconderijo de observação de ursos com meses de antecedência. Karhunkierros também tem uma trilha de 12 quilômetros, que você faz a pé em um dia.',
    },
    posio: {
      seasonsTitle: 'Posio estação por estação',
      seasonWinter: 'De janeiro a março, as árvores de Riisitunturi ficam cobertas por uma camada grossa de neve. No cânion de Korouoma há cachoeiras congeladas, e as mais altas têm cerca de 40 metros. Dá para ir a pé a qualquer um dos dois em um dia. Saia de manhã, porque o dia é curto.',
      seasonSummer: 'No verão, você pode fazer trilhas em Korouoma e subir a pé até Riisitunturi para ver os lagos. Se chover, visite a galeria e a loja de fábrica da Pentik.',
      planTitle: 'Planejando uma viagem a Posio',
      planGetting: 'Você precisa de carro. De Rovaniemi são cerca de duas horas, e de Ruka, cerca de uma hora. Dá para fazer um bate-volta a partir de qualquer uma das duas.',
      planStay: "Um dia basta para o parque nacional ou o cânion e a loja da Pentik. Leve comida e água, porque há poucos cafés. A melhor época para ver as árvores cobertas de neve é de janeiro a março.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haparanda e Kemi estação por estação',
      seasonWinter: 'Em Kemi, você pode embarcar no quebra-gelo Sampo. Quem tem pelo menos 140 cm de altura pode flutuar no mar com um macacão de sobrevivência. Na área do SnowCastle há um salão de neve aberto o ano todo e, no inverno, um parque de neve. O castelo de neve não é mais construído.',
      seasonSummer: "Em Kukkolankoski, você vê como o coregono é tirado da água com um puçá de cabo longo. No rio Tornio, pesca-se salmão. No Green Zone Golf, você joga na Finlândia e na Suécia durante a mesma volta.",
      planTitle: 'Planejando uma viagem a Tornio',
      planGetting: "Do aeroporto de Kemi-Tornio são cerca de 10 minutos até Kemi e cerca de 25 minutos até Tornio. De Tornio, você atravessa a fronteira a pé até Haparanda, na Suécia.",
      planStay: 'Uma ou duas noites bastam. No inverno, dá tempo de conhecer o quebra-gelo e o parque de neve. No verão, você pode ir ao rio e jogar golfe. A IKEA de Haparanda fica bem ao lado da fronteira.',
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto estação por estação',
      seasonWinter: 'Pyhä tem pistas íngremes e pistas suaves para crianças. De Luosto, um trem da neve leva à mina de ametista de Lampivaara. Entre as vilas há um parque nacional onde dá para fazer esqui cross-country.',
      seasonSummer: "No verão, você pode caminhar até a garganta de Isokuru, que tem cerca de 220 metros de profundidade. A trilha tem passarelas de madeira e escadas. Na mina de ametista, você pode escavar e ficar com uma pedra.",
      planTitle: 'Planejando uma viagem a Pyhä-Luosto',
      planGetting: "Do aeroporto de Rovaniemi é cerca de 1,5 hora. Pyhä e Luosto são duas vilas diferentes e ficam a cerca de meia hora de carro uma da outra. Escolha a vila antes de reservar.",
      planStay: 'Escolha Pyhä se quiser esquiar. Escolha Luosto se quiser caminhar e escavar ametistas. Duas ou três noites bastam. Das duas vilas saem trilhas sinalizadas para o parque nacional.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi estação por estação',
      seasonWinter: 'Você pode pescar no gelo no lago, perto do centro, e conduzir seu próprio trenó de huskies. Na Pequena Vila do Papai Noel, você encontra o Papai Noel. As pistas de Suomu ficam a cerca de 40 minutos de carro.',
      seasonSummer: "Nas ruas da cidade há grandes esculturas de madeira. Elas são feitas desde 1985 na semana internacional de escultura em madeira. No lago, você pode andar de barco e pescar.",
      planTitle: 'Planejando uma viagem a Kemijärvi',
      planGetting: "Um trem noturno por dia vai de Helsinque até Kemijärvi. De Rovaniemi, é cerca de uma hora de carro. Pyhä fica a 50 quilômetros.",
      planStay: 'Kemijärvi é para você se vier de trem e quiser sossego. Pyhä e Suomu ficam a uma curta viagem de carro. Uma ou duas noites bastam.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'O que aventura ártica significa aqui',
      covers: "Você pode andar de moto de neve por algumas horas ou por um dia inteiro. Pode dirigir um kart em um lago congelado, escalar uma cachoeira congelada em Korouoma ou dormir em um hotel de neve. Em Kemi, pode embarcar em um quebra-gelo. No verão, pode fazer rafting no rio Kitkajoki.",
      whenToGo: 'A maioria dos passeios acontece de novembro a março, quando há neve e gelo suficientes. O rafting vai da primavera ao outono. Os hotéis de neve abrem só no inverno.',
      chooseTitle: 'Escolhendo um passeio de aventura',
      choosing: 'Escolha primeiro a duração. Um passeio curto é uma boa opção se você nunca dirigiu uma moto de neve. Em um passeio longo, você vai mais longe. Quem dirige a moto de neve precisa de carteira de habilitação. As crianças costumam ir no trenó do guia. Na escalada no gelo há um guia e o equipamento está incluído no preço, mas você precisa de bom preparo físico.',
      bring: "Você recebe macacão, botas, luvas e capacete. Por baixo, use segunda pele de lã ou de tecido técnico e uma blusa quente. Leve um gorro fino que caiba sob o capacete. Não esqueça a carteira de habilitação se for dirigir. Guarde o celular em um bolso interno, porque a bateria acaba rápido no frio.",
    },
    animals: {
      coversTitle: 'Encontrar os animais do Ártico',
      covers: 'Você pode andar de trenó com huskies, visitar um canil ou uma fazenda de renas ou observar ursos de um esconderijo em Kuusamo. No parque de animais de Ranua, você vê ursos-polares, linces e glutões. Em Inari, pode visitar uma família sámi que cria renas.',
      whenToGo: "Os passeios de trenó vão de novembro a abril, quando há neve no chão. Os canis também abrem no verão. Os ursos são observados da primavera até o começo do outono.",
      chooseTitle: 'Escolhendo uma experiência com animais',
      choosing: 'Decida primeiro se quer conduzir ou ir de carona no trenó. Se conduzir, em geral duas pessoas dividem o trenó e trocam de lugar no caminho. Um passeio curto e uma visita à fazenda são bons para crianças pequenas. O passeio com renas é lento e tranquilo.',
      bring: 'Você recebe um macacão para o passeio de trenó. Leve luvas que permitam usar a câmera. No esconderijo de observação, você passa muitas horas sentado sem se mexer, então se agasalhe bem. É proibido usar flash.',
    },
    'northern-lights': {
      coversTitle: 'Como funciona a caça à aurora boreal na Lapônia',
      covers: "O guia olha a previsão e leva você a um lugar com céu limpo. Você pode ir de ônibus, de moto de neve ou com raquetes de neve. Em um passeio de fotografia, o guia ajuda com a câmera.",
      whenToGo: "Dá para ver a aurora boreal de setembro a abril. O céu precisa estar escuro e limpo. Nem sempre ela aparece em uma noite só, então reserve duas ou três noites da viagem.",
      chooseTitle: 'Escolhendo um passeio de aurora boreal',
      choosing: "Escolha o ônibus se o tempo estiver instável. Com ele, o guia pode ir longe atrás de céu limpo. Escolha um passeio de fotografia se quiser boas fotos. Com raquetes de neve ou moto de neve, você chega a um lugar silencioso, mas não vai tão longe.",
      bring: "Você fica muito tempo em pé ao ar livre, então vista mais roupa do que de dia. Pergunte se o macacão é fornecido. Leve meias de lã, luvas quentes e uma bateria extra. A câmera precisa de tripé. Não use lanterna forte, porque ela atrapalha os outros.",
    },
    'winter-sports': {
      coversTitle: 'Esqui e esportes de neve na Lapônia',
      covers: "Você pode fazer esqui alpino em Levi, Ylläs, Saariselkä, Ruka, Pyhä, Luosto, Suomu e Ounasvaara, em Rovaniemi. Também pode fazer esqui cross-country, caminhar com raquetes de neve e andar de fatbike.",
      whenToGo: 'Ruka e Levi geralmente abrem pistas já em outubro. Na maioria dos lugares, dá para esquiar de novembro ou dezembro até abril. Março e abril têm muita neve e dias claros.',
      chooseTitle: 'Escolhendo uma estação',
      choosing: 'Levi fica a quinze minutos do aeroporto e é a estação com mais vida noturna. Ylläs tem pistas longas e muitas pistas de cross-country. Em Ruka, você se hospeda ao lado das pistas. Pyhä é boa para famílias. Do centro de Rovaniemi se chega a Ounasvaara, e Suomu é tranquila.',
      bring: "Você pode alugar esquis ou prancha em todas as estações. Leve óculos de esqui e proteção para o rosto, porque venta no monte. Confira a condição das pistas de cross-country antes de sair.",
    },
    wellness: {
      coversTitle: 'Sauna e bem-estar ártico',
      covers: 'A sauna de fumaça de Kiilopää é aquecida por horas, e o vapor é suave. Depois da sauna, você pode entrar no buraco no gelo. Na flutuação, você recebe um macacão de sobrevivência e flutua no meio do gelo sem se molhar.',
      whenToGo: "Dá para ir à sauna o ano todo. O banho no gelo e a flutuação são no inverno. A sauna de fumaça abre só em horários determinados, então confira antes de sair.",
      chooseTitle: 'Escolhendo uma experiência de sauna',
      choosing: 'Escolha a sauna de fumaça se quiser experimentar o jeito antigo de fazer sauna. Não é obrigatório entrar no buraco no gelo. Escolha a flutuação se quiser entrar na água gelada, mas não quiser se molhar.',
      bring: 'Leve roupa de banho e toalha. Muitas vezes também dá para alugar. Pergunte se as pessoas usam roupa de banho na sauna. Reserve tempo para se refrescar com calma.',
    },
    culture: {
      coversTitle: 'Herança sámi, Papai Noel e a narrativa ártica',
      covers: "Em Inari, você pode visitar o museu sámi Siida e, em Levi, o Samiland. Em Rovaniemi ficam a Vila do Papai Noel, o SantaPark e o Arktikum. No inverno, você pode visitar uma vila de neve.",
      whenToGo: 'Os museus abrem o ano todo, mas o Siida fecha aos domingos de outubro a maio. O SantaPark abre até 23 de janeiro de 2027 e de novo de 2 de julho a 14 de agosto de 2027. As vilas de neve abrem de dezembro a abril. Em Tankavaara, você pode garimpar ouro, e a mina de ametista de Lampivaara recebe visitas no verão e no inverno.',
      chooseTitle: 'Escolhendo uma visita cultural',
      choosing: 'Se quiser aprender sobre o povo sámi, vá ao Siida e visite uma família que cria renas em Inari. Com crianças, vá à Vila do Papai Noel ou ao SantaPark. O Arktikum fala da aurora boreal e da vida no norte.',
      bring: 'Reserve pelo menos meio dia para o Siida. Na vila de neve faz temperatura negativa também do lado de dentro, então fique com a roupa de frio. Em Tankavaara, você pode ficar com o ouro que encontrar. Em Lampivaara, pode ficar com uma ametista.',
    },
    summer: {
      coversTitle: 'A Lapônia nos meses de luz',
      covers: 'Você pode fazer trilhas nos parques nacionais, de rotas curtas até os 81 quilômetros de Karhunkierros. Pode remar no lago Inari à noite, andar de mountain bike em Levi e jogar golfe enquanto o sol não se põe.',
      whenToGo: 'O verão vai de junho a agosto. No solstício de verão, o sol não se põe. As amoras-árticas amadurecem no fim de julho. Setembro tem cores de outono e poucos mosquitos, e já dá para ver a aurora boreal de novo.',
      chooseTitle: 'Escolhendo uma viagem de verão',
      choosing: 'Para uma caminhada de um dia, você pode sair da vila sem licença. Para uma trilha longa, precisa de mapa e de um plano. As cabanas abertas são gratuitas, mas não podem ser reservadas. Para o rafting e o primeiro passeio de caiaque, vale a pena ir com guia.',
      bring: 'Julho é o mês com mais mosquitos. Leve repelente e uma tela de proteção para a cabeça. Leve uma máscara de dormir, porque à noite fica claro. O calçado precisa resistir à água, porque as passarelas de madeira podem estar molhadas.',
    },
    food: {
      coversTitle: 'Comer no norte',
      covers: "Em uma cabana kota, a comida é feita em fogo aberto. Muitas vezes há rena, peixe e pão. Você também pode sair com um guia para colher frutas silvestres e cogumelos. Em Kukkolankoski, você come coregono tirado da corredeira.",
      whenToGo: "Dá para comer junto à fogueira o ano todo. Há frutas silvestres a partir de julho e cogumelos a partir de agosto. O coregono é pescado em Kukkolankoski no verão.",
      chooseTitle: 'Escolhendo uma experiência gastronômica',
      choosing: 'Em um jantar na kota, todos costumam comer a mesma comida, e a noite dura algumas horas. Em um passeio para colher frutas silvestres, o guia explica o que se pode comer com segurança. Nenhum dos dois exige bom preparo físico.',
      bring: "Informe suas alergias ao reservar. Agasalhe-se bem, porque faz frio na kota se você se sentar longe do fogo. Você pode colher frutas silvestres e cogumelos na floresta sem licença.",
    },
    fishing: {
      coversTitle: 'Pescar em três tipos de água',
      covers: "No inverno, você pode pescar no gelo em um lago. No verão, pode pescar salmão no Tornio, mas precisa de licença. Em Kirkenes, na Noruega, pode sair para pescar caranguejo-real. As licenças e as regras estão no nosso guia de pesca.",
      whenToGo: "Dá para pescar no gelo de dezembro a abril. A pesca de salmão só é permitida em parte do verão, e as datas são definidas todo ano. Há passeios de caranguejo-real no verão e no inverno.",
      chooseTitle: 'Escolhendo um passeio de pesca',
      choosing: "O passeio de pesca no gelo é o mais fácil. O guia faz o buraco no gelo, leva o equipamento e muitas vezes oferece comida na fogueira. A pesca de salmão exige licença e experiência. No passeio de caranguejo-real, você vai de barco ou de moto de neve e come o caranguejo no final.",
      bring: 'Em um passeio com guia, você recebe o equipamento. Se for pescar por conta própria, confira as regras antes de sair. Elas mudam todo ano. Sem guia, só vá para o gelo se souber que ele aguenta.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'No que os dez destinos se diferenciam',
      lead: 'Rovaniemi tem mais passeios, e dá para chegar lá de avião e de trem noturno. Em Levi e Ruka, você se hospeda perto das pistas. Ylläs e Saariselkä são mais tranquilas. Em Inari, você pode conhecer a cultura sámi. Posio, Tornio e Kemijärvi são boas opções se quiser evitar multidões.',
      note: "As distâncias são longas. Entre dois lugares pode haver duas horas de estrada. Em férias curtas, escolha um lugar. Em uma semana, dá tempo de visitar dois.",
    },
    catList: {
      leadTitle: 'Escolher pela atividade em vez do lugar',
      lead: 'Escolha primeiro a atividade e depois o lugar. Cada página explica quando há passeios, no que eles se diferenciam e o que levar.',
      note: 'Há neve e gelo de novembro a abril. Dá para fazer trilhas e remar de junho a agosto. Dá para ver a aurora boreal de setembro a abril. Os ursos são observados no verão.',
    },
  },
};

export default guides;
