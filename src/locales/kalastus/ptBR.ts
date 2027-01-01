import type { KalastusTekstit } from '../../components/kalastus/tekstit';

const uusi: KalastusTekstit = {
  heratys: {
    otsikko: 'Primeiro a taxa e a licença',
    maksu: {
      nimi: 'Taxa de pesca',
      kenelle: 'Você precisa dela se pesca com isca artificial, tem 18 anos ou mais e nasceu em 1959 ou depois.',
      hinnat: [['€ 6', 'por dia'], ['€ 16', 'por semana'], ['€ 47', 'por ano']],
      nappi: 'Pagar a taxa', hinta: 'a partir de € 6',
    },
    lupa: {
      nimi: 'Licença de pesca',
      kenelle: 'Você também precisa dela em corredeiras, em rios de salmão e para pescar com várias varas.',
      hinnat: [['€ 15', 'lago Inari'], ['€ 20', 'Tornio'], ['€ 25', 'Ivalojoki']],
      nappi: 'Comprar licença', hinta: 'preço conforme o local',
    },
    vapaaOtsikko: 'Quem não paga a taxa',
    vapaa: ['Quem pesca com isca natural ou no gelo com uma vara', 'Quem tem menos de 18 anos', 'Quem nasceu em 1958 ou antes'],
  },
  mitat: {
    otsikko: 'Tamanho mínimo dos peixes na Lapônia',
    johdanto: 'Na Lapônia, o peixe é medido da ponta da mandíbula até a ponta da cauda. Se for curto demais, solte. O limite entre norte e sul é o paralelo 67.',
    raja: [['No norte', 'Inari, Utsjoki, Sodankylä, Kittilä e Kolari'], ['No sul', 'Rovaniemi, Kemijärvi, Pello, Tornio e Ranua']],
    eiMittaa: 'Sem mínimo', rauhoitettu: 'Pesca proibida', eiRauhoitusta: 'Liberada o ano todo',
    lajit: {
      lohi: { nimi: 'Salmão', mitat: [{ cm: 50, missa: 'Tornio e Simojoki' }, { cm: 60, missa: 'limite geral' }], rauhoitus: 'em rios de 1/9 a 30/11', lisa: 'No Teno, a pesca de salmão estava proibida no verão de 2026.' },
      taimen: { nimi: 'Truta', mitat: [{ cm: 50, missa: 'no norte' }, { cm: 60, missa: 'no sul' }], rauhoitus: 'em rios de 1/9 a 30/11', lisa: 'Se a nadadeira adiposa foi cortada, 50 cm bastam. No Tornio, toda truta é solta.' },
      harjus: { nimi: 'Tímalo', mitat: [{ cm: 30, missa: 'no norte' }, { cm: 35, missa: 'no sul' }], rauhoitus: 'no sul de 1/4 a 31/5', lisa: 'Em todo o Tornio valem 35 cm e o mesmo período de proibição.' },
      nieria: { nimi: 'Truta-ártica', mitat: [{ cm: 45, missa: 'no lago Inari' }], rauhoitus: '', lisa: 'No resto da Lapônia não há tamanho mínimo geral.' },
      kuha: { nimi: 'Lucioperca', mitat: [{ cm: 42, missa: 'em toda a Finlândia' }], rauhoitus: '', lisa: 'O tamanho é o mesmo em lagos e no mar.' },
      siika: { nimi: 'Corégono', mitat: [], rauhoitus: 'de 1/9 a 30/11 em rios que correm para o mar', lisa: 'O Tornio é um desses rios.' },
      hauki: { nimi: 'Lúcio', mitat: [], rauhoitus: '', lisa: 'Mesmo assim, confira o limite do local.' },
      ahven: { nimi: 'Perca', mitat: [], rauhoitus: '', lisa: 'Muito procurada na pesca no gelo no lago Inari.' },
    },
    muistaOtsikko: 'Três coisas antes de ir',
    muista: [
      { otsikko: 'O limite local pode ser mais rígido', teksti: 'Veja no mapa o que é permitido no seu rio ou lago.', linkki: 'Abrir o mapa' },
      { otsikko: 'Declare salmões e trutas', teksti: 'Envie a declaração em até 14 dias, também dos peixes que soltou.', linkki: 'Abrir o Omakala' },
      { otsikko: 'Não solte o salmão-rosa', teksti: 'Essa espécie exótica sobe o Teno em anos ímpares, portanto também em 2027.', linkki: 'Reconhecer o salmão-rosa' },
    ],
  },
  joet: {
    otsikko: 'Rios de salmão e tímalo',
    johdanto: 'As regras de verão do Tornio e do Teno são definidas a cada primavera. Nos outros rios, elas costumam ficar iguais.',
    tornio: {
      nimi: 'Tornio', merkki: 'Regras do verão de 2027 saem na primavera',
      teksti: 'No verão de 2026, era permitido pescar salmão de 8 de junho a 25 de agosto. A venda de licenças para 2027 começa por volta de abril.',
      luvut: [['1', 'salmão por dia'], ['2', 'salmões no verão todo'], ['50 cm', 'tamanho mínimo do salmão'], ['€ 20', 'licença de um dia']],
      saannot: [
        ['Fechamento semanal', 'Sem pesca de salmão das 19h de domingo às 19h de segunda-feira.'],
        ['16–25/8', 'Só mosca ou isca artificial com anzol sem farpa. Salmão com mais de 65 cm é solto.'],
        ['Truta', 'Toda truta é solta.'],
        ['Tímalo', 'No mínimo 35 cm. Pesca proibida de 1/4 a 31/5.'],
      ],
      lupa: 'Ver licenças e regras',
    },
    teno: {
      nimi: 'Teno', merkki: 'Regras do verão de 2027 ainda não definidas',
      teksti: 'O salmão do Teno diminuiu tanto que a Finlândia e a Noruega proibiram a pesca dele em 2021. A proibição continuou no verão de 2026, e novas regras são combinadas a cada primavera.',
      luvut: [['2021', 'início da proibição'], ['€ 20', 'licença diária em 2026'], ['€ 10', 'menores de 18 em 2026']],
      kohdat: [
        ['Verão de 2026', 'Era permitido pescar tímalo, corégono e truta com mosca, da margem, de 10 de junho a 10 de agosto, e em partes do rio até 20 de agosto.'],
        ['Licenças 2027', 'Ainda não estão à venda. As licenças finlandesas são vendidas só em tenonkalaluvat.fi.'],
      ],
      saannot: 'Ver as regras do Teno', kauppa: 'Licenças para o Teno',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: 'Tímalo e truta', teksti: 'O rio corre por 300 quilômetros, de Enontekiö a Rovaniemi. A licença custa € 10 por dia.', nappi: 'Ver licenças' },
      ivalojoki: { nimi: 'Ivalojoki', kalat: 'Tímalo e truta', teksti: 'No trecho superior, é permitido pescar de 17 de junho a 31 de agosto, mas não às segundas. A licença custa € 25 por dia.', nappi: 'Comprar licença' },
      simojoki: { nimi: 'Simojoki', kalat: 'Salmão e truta', teksti: 'Você pode ficar com um salmão por dia. No verão, o rio fecha das 19h de segunda às 19h de terça-feira.', nappi: 'Comprar licença' },
      eramaa: { nimi: 'Rios em áreas selvagens', kalat: 'Tímalo e truta', teksti: 'Lutto e Suomujoki ficam em um parque nacional. Chega-se a pé, e só é permitida a pesca com mosca.', nappi: 'Comprar licença' },
    },
    majoitus: 'Hospedagens, {paikka}',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: 'Pesca no gelo sem licença',
      teksti: 'Você só precisa de um trado, uma vara curta e algo para se sentar. É proibido em corredeiras e em áreas fechadas.',
      luvut: [['€ 0', 'para todos'], ['1 vara', 'sem licença'], ['4 meses', 'de alta temporada']],
      jaaOtsikko: 'O gelo aguenta?',
      jaa: 'Meça a espessura por conta própria. Evite a foz dos rios, corredeiras e represas, e não vá ao gelo sem companhia.',
      nappi: 'Reservar pescaria com guia',
    },
    jarvet: {
      otsikko: 'Lagos',
      teksti: 'Com uma vara e isca artificial, basta a taxa de pesca. Pescar com isca natural é grátis.',
      paikat: [['Lago Inari', 'Tímalo, perca, corégono e truta-ártica. O lago é grande e tem muito vento, então vá com guia.'], ['Ounasjärvi', 'Perca, corégono e tímalo perto da vila de Hetta.'], ['Lagos de Levi', 'Um lugar fácil para começar, perto dos hotéis.']],
      nappi: 'Ver passeios de pesca',
    },
  },
  norja: {
    otsikko: 'Caranguejo-real e pesca no mar na Noruega',
    rapuOtsikko: 'Caranguejo-real com guia',
    rapu: 'Visitantes não podem pegar caranguejo-real por conta própria. Os passeios são feitos por empresas licenciadas. De Saariselkä sai um passeio para Kirkenes.',
    rapuNappi: 'Ver o passeio', veneNappi: 'Passeio de barco no verão',
    turska: { nimi: 'Bacalhau', mitat: [{ cm: 44, missa: 'em alto-mar' }, { cm: 55, missa: 'perto da costa' }], teksti: 'O limite fica a quatro milhas náuticas da costa.' },
    pallas: { nimi: 'Halibute', mitat: [{ cm: 84, missa: 'em todo lugar' }], teksti: 'Halibute com mais de 2 metros é solto.' },
    koti: { otsikko: 'Levar peixe para casa', luku: '10 kg', selite: 'duas vezes por ano', johdanto: 'Você pode levar peixe se', ehdot: ['pescou com uma empresa registrada', 'tem o documento dela para a alfândega', 'tem pelo menos 12 anos'] },
    meri: 'No mar, você pode pescar de graça com vara e linha de mão. Fique a mais de 100 metros das fazendas de peixe e use colete salva-vidas.',
  },
  matka: {
    otsikko: 'Carro e equipamento',
    auto: [['RVN', 'Rovaniemi', 'Tornio e Simojoki'], ['KTT', 'Kittilä', 'Muonionjoki e Ounasjoki'], ['IVL', 'Ivalo', 'Inari, Teno e Kirkenes']],
    autoNappi: 'Alugar carro', autoVinkki: 'Os rios ficam longe dos aeroportos. Se você for à Noruega, avise a locadora antes.',
    kesa: 'Para o verão', kesaLista: ['Macacão de pesca', 'Repelente de mosquitos', 'Vara e iscas', 'Fita métrica'],
    talvi: 'Para o inverno', talviLista: ['Trado e assento', 'Vara curta e isca', 'Roupas quentes', 'Garrafa térmica'],
  },
  lisaa: { otsikko: 'Leia mais', retket: 'Todos os passeios de pesca', vedet: 'Rios e lagos da Lapônia', norja: 'Norte da Noruega' },
  lahteet: {
    otsikko: 'Fontes', tarkistettu: 'Conferido em 1º de janeiro de 2027. As regras podem mudar durante o ano. Leia as condições da sua licença antes de pescar.',
    lista: ['Taxa de pesca, Eräluvat', 'Licenças de pesca, Eräluvat', 'Tamanhos mínimos e períodos de proibição, Eräluvat', 'Decreto sobre a pesca, Finlex', 'Tamanhos mínimos por rio, federação finlandesa de pesca recreativa', 'Regras do Tornio 2026, governo da Finlândia', 'Área de licença do Tornio, Eräluvat', 'Decisão sobre o Teno 2026, governo da Finlândia', 'Regulamento de pesca do Teno, região de pesca do Teno', 'Área de licença do Ivalojoki, Eräluvat', 'Área de licença do lago Inari, Eräluvat', 'Licenças do Ounasjoki, região de pesca do Ounasjoki', 'Regras do Simojoki, Simojoki', 'Declaração de captura, governo da Finlândia', 'Salmão-rosa, Vieraslajit', 'Pesca no mar, Diretoria de Pesca da Noruega', 'Exportação de peixe, Diretoria de Pesca da Noruega', 'Caranguejo-real, Diretoria de Pesca da Noruega', 'Tamanhos de peixes do mar, normas da Noruega', 'Exportação de peixe, alfândega da Noruega'],
  },
  mainoslinkki: 'Link de publicidade',
  kuvat: { pilkki: 'Um pescador segura uma vara curta sobre o gelo', jarvi: 'Barco de pesca em um píer no lago Inari no outono', rapu: 'Caranguejo-real sobre uma mesa na Noruega', tornio: 'Pescador nas corredeiras de Kukkolankoski, no Tornio', teno: 'O rio Teno e as montanhas em Utsjoki', piirros: 'Desenho' },
};

export default uusi;
