import type { KalastusTekstit } from '../../components/kalastus/tekstit';

const uusi: KalastusTekstit = {
  heratys: {
    otsikko: 'D’abord la redevance et le permis',
    maksu: {
      nimi: 'Redevance de pêche',
      kenelle: 'Elle concerne les personnes de 18 ans ou plus, nées en 1959 ou après, qui pêchent au leurre.',
      hinnat: [['6 €', 'par jour'], ['16 €', 'par semaine'], ['47 €', 'par an']],
      nappi: 'Payer la redevance', hinta: 'à partir de 6 €',
    },
    lupa: {
      nimi: 'Permis de pêche',
      kenelle: 'Il vous le faut en plus pour les rapides, les rivières à saumon et la pêche à plusieurs cannes.',
      hinnat: [['15 €', 'lac Inari'], ['20 €', 'Tornio'], ['25 €', 'Ivalojoki']],
      nappi: 'Acheter un permis', hinta: 'prix selon le lieu',
    },
    vapaaOtsikko: 'Qui ne paie pas la redevance',
    vapaa: ['Les personnes qui pêchent au coup ou sur glace avec une canne', 'Les moins de 18 ans', 'Les personnes nées en 1958 ou avant'],
  },
  mitat: {
    otsikko: 'Taille minimale des poissons en Laponie',
    johdanto: 'En Laponie, on mesure le poisson du bout de la mâchoire au bout de la queue. S’il est trop petit, relâchez-le. La limite entre nord et sud est le 67e parallèle.',
    raja: [['Au nord', 'Inari, Utsjoki, Sodankylä, Kittilä et Kolari'], ['Au sud', 'Rovaniemi, Kemijärvi, Pello, Tornio et Ranua']],
    eiMittaa: 'Pas de minimum', rauhoitettu: 'Pêche interdite', eiRauhoitusta: 'Ouverte toute l’année',
    lajit: {
      lohi: { nimi: 'Saumon', mitat: [{ cm: 50, missa: 'Tornio et Simojoki' }, { cm: 60, missa: 'règle générale' }], rauhoitus: 'en rivière du 1/9 au 30/11', lisa: 'Sur le Teno, la pêche au saumon était interdite à l’été 2026.' },
      taimen: { nimi: 'Truite', mitat: [{ cm: 50, missa: 'au nord' }, { cm: 60, missa: 'au sud' }], rauhoitus: 'en rivière du 1/9 au 30/11', lisa: 'Si la nageoire adipeuse est coupée, 50 cm suffisent. Sur le Tornio, toute truite est relâchée.' },
      harjus: { nimi: 'Ombre', mitat: [{ cm: 30, missa: 'au nord' }, { cm: 35, missa: 'au sud' }], rauhoitus: 'du 1/4 au 31/5 dans le sud', lisa: 'Sur tout le Tornio, 35 cm et la même période d’interdiction.' },
      nieria: { nimi: 'Omble chevalier', mitat: [{ cm: 45, missa: 'dans le lac Inari' }], rauhoitus: '', lisa: 'Ailleurs en Laponie, il n’y a pas de taille minimale générale.' },
      kuha: { nimi: 'Sandre', mitat: [{ cm: 42, missa: 'dans toute la Finlande' }], rauhoitus: '', lisa: 'La taille est la même en lac et en mer.' },
      siika: { nimi: 'Corégone', mitat: [], rauhoitus: 'du 1/9 au 30/11 dans les cours d’eau qui vont à la mer', lisa: 'Le Tornio en fait partie.' },
      hauki: { nimi: 'Brochet', mitat: [], rauhoitus: '', lisa: 'Vérifiez quand même la limite sur place.' },
      ahven: { nimi: 'Perche', mitat: [], rauhoitus: '', lisa: 'Très recherchée en pêche blanche sur le lac Inari.' },
    },
    muistaOtsikko: 'Trois choses avant de partir',
    muista: [
      { otsikko: 'La limite locale peut être plus stricte', teksti: 'Regardez sur la carte ce qui est permis dans votre rivière ou votre lac.', linkki: 'Ouvrir la carte' },
      { otsikko: 'Déclarez saumons et truites', teksti: 'Faites la déclaration dans les 14 jours, même pour un poisson relâché.', linkki: 'Ouvrir Omakala' },
      { otsikko: 'Ne relâchez pas le saumon rose', teksti: 'Cette espèce exotique remonte le Teno les années impaires, donc aussi en 2027.', linkki: 'Reconnaître le saumon rose' },
    ],
  },
  joet: {
    otsikko: 'Rivières à saumon et à ombre',
    johdanto: 'Les règles d’été du Tornio et du Teno sont fixées chaque printemps. Sur les autres rivières, elles changent rarement.',
    tornio: {
      nimi: 'Tornio', merkki: 'Règles 2027 attendues au printemps',
      teksti: 'À l’été 2026, on pouvait pêcher le saumon du 8 juin au 25 août. Les permis 2027 devraient être en vente en avril.',
      luvut: [['1', 'saumon par jour'], ['2', 'saumons pour tout l’été'], ['50 cm', 'taille minimale du saumon'], ['20 €', 'permis à la journée']],
      saannot: [
        ['Fermeture hebdo', 'Pêche au saumon interdite du dimanche 19 h au lundi 19 h.'],
        ['16–25 août', 'Uniquement une mouche ou un leurre avec hameçon sans ardillon. Un saumon de plus de 65 cm est relâché.'],
        ['Truite', 'Toute truite est relâchée.'],
        ['Ombre', 'Au moins 35 cm. Pêche interdite du 1er avril au 31 mai.'],
      ],
      lupa: 'Voir permis et règles',
    },
    teno: {
      nimi: 'Teno', merkki: 'Règles de l’été 2027 pas encore fixées',
      teksti: 'Le saumon du Teno a tellement diminué que la Finlande et la Norvège en ont interdit la pêche en 2021. L’interdiction valait encore à l’été 2026, et de nouvelles règles sont fixées chaque printemps.',
      luvut: [['2021', 'début de l’interdiction'], ['20 €', 'permis d’un jour en 2026'], ['10 €', 'moins de 18 ans en 2026']],
      kohdat: [
        ['Été 2026', 'On pouvait pêcher l’ombre, le corégone et la truite à la mouche depuis la rive du 10 juin au 10 août, et jusqu’au 20 août sur une partie du fleuve.'],
        ['Permis 2027', 'Pas encore en vente. Les permis finlandais sont vendus uniquement sur tenonkalaluvat.fi.'],
      ],
      saannot: 'Voir les règles du Teno', kauppa: 'Boutique des permis du Teno',
    },
    muut: {
      ounasjoki: { nimi: 'Ounasjoki', kalat: 'Ombre et truite', teksti: 'La rivière coule sur 300 kilomètres, d’Enontekiö à Rovaniemi. Le permis coûte 10 € par jour.', nappi: 'Voir les permis' },
      ivalojoki: { nimi: 'Ivalojoki', kalat: 'Ombre et truite', teksti: 'En amont, on peut pêcher du 17 juin au 31 août, sauf le lundi. Le permis coûte 25 € par jour.', nappi: 'Acheter un permis' },
      simojoki: { nimi: 'Simojoki', kalat: 'Saumon et truite', teksti: 'Vous pouvez garder un saumon par jour. En été, la rivière est fermée du lundi 19 h au mardi 19 h.', nappi: 'Acheter un permis' },
      eramaa: { nimi: 'Rivières sauvages', kalat: 'Ombre et truite', teksti: 'Lutto et Suomujoki se trouvent dans un parc national. On y va à pied, et seule la pêche à la mouche est permise.', nappi: 'Acheter un permis' },
    },
    majoitus: 'Hébergements, {paikka}',
  },
  talviJaJarvet: {
    pilkki: {
      otsikko: 'Pêche sur glace sans permis',
      teksti: 'Il vous suffit d’une tarière, d’une canne courte et de quoi vous asseoir. La pêche sur glace est interdite dans les rapides et les zones fermées.',
      luvut: [['0 €', 'pour tous'], ['1 canne', 'sans permis'], ['4 mois', 'de pleine saison']],
      jaaOtsikko: 'La glace est-elle sûre ?',
      jaa: 'Mesurez vous-même l’épaisseur. Évitez les embouchures, les rapides et les lacs de retenue, et n’allez pas sur la glace sans compagnie.',
      nappi: 'Réserver une sortie guidée',
    },
    jarvet: {
      otsikko: 'Les lacs',
      teksti: 'Avec une canne et un leurre, la redevance suffit. La pêche au coup est gratuite.',
      paikat: [['Lac Inari', 'Ombre, perche, corégone et omble chevalier. Le lac est grand et venteux, partez donc avec un guide.'], ['Ounasjärvi', 'Perche, corégone et ombre au bord du village de Hetta.'], ['Lacs de Levi', 'Un endroit facile pour débuter, près des hôtels.']],
      nappi: 'Voir les sorties de pêche',
    },
  },
  norja: {
    otsikko: 'Crabe royal et pêche en mer en Norvège',
    rapuOtsikko: 'Le crabe royal avec un guide',
    rapu: 'Les visiteurs ne peuvent pas pêcher le crabe royal seuls. Les sorties sont organisées par des entreprises agréées. Une sortie vers Kirkenes part de Saariselkä.',
    rapuNappi: 'Voir la sortie crabe royal', veneNappi: 'Sortie en bateau en été',
    turska: { nimi: 'Cabillaud', mitat: [{ cm: 44, missa: 'au large' }, { cm: 55, missa: 'près de la côte' }], teksti: 'La limite est à quatre milles marins de la côte.' },
    pallas: { nimi: 'Flétan', mitat: [{ cm: 84, missa: 'partout' }], teksti: 'Un flétan de plus de 2 mètres est relâché.' },
    koti: { otsikko: 'Rapporter du poisson', luku: '10 kg', selite: 'deux fois par an', johdanto: 'Vous pouvez rapporter du poisson si', ehdot: ['vous avez pêché avec une entreprise enregistrée', 'vous avez son attestation pour la douane', 'vous avez au moins 12 ans'] },
    meri: 'En mer, la pêche à la canne et à la ligne à main est gratuite. Restez à plus de 100 mètres des élevages de poissons et portez un gilet de sauvetage.',
  },
  matka: {
    otsikko: 'Voiture et matériel',
    auto: [['RVN', 'Rovaniemi', 'Tornio et Simojoki'], ['KTT', 'Kittilä', 'Muonionjoki et Ounasjoki'], ['IVL', 'Ivalo', 'Inari, Teno et Kirkenes']],
    autoNappi: 'Louer une voiture', autoVinkki: 'Les rivières sont loin des aéroports. Si vous allez en Norvège, prévenez le loueur à l’avance.',
    kesa: 'À emporter en été', kesaLista: ['Waders', 'Antimoustique', 'Canne et leurres', 'Mètre ruban'],
    talvi: 'À emporter en hiver', talviLista: ['Tarière et siège', 'Canne courte et leurre', 'Vêtements chauds', 'Thermos'],
  },
  lisaa: { otsikko: 'Lire la suite', retket: 'Toutes les sorties de pêche', vedet: 'Rivières et lacs de Laponie', norja: 'Nord de la Norvège' },
  lahteet: {
    otsikko: 'Sources', tarkistettu: 'Vérifié le 1er janvier 2027. Les règles peuvent changer en cours d’année. Lisez les conditions de votre permis avant de pêcher.',
    lista: ['Redevance de pêche, Eräluvat', 'Permis de pêche, Eräluvat', 'Tailles minimales et périodes d’interdiction, Eräluvat', 'Décret sur la pêche, Finlex', 'Tailles minimales par rivière, fédération finlandaise de pêche de loisir', 'Règles du Tornio 2026, gouvernement finlandais', 'Zone de permis du Tornio, Eräluvat', 'Décision sur le Teno 2026, gouvernement finlandais', 'Règlement de pêche du Teno, région de pêche du Teno', 'Zone de permis de l’Ivalojoki, Eräluvat', 'Zone de permis du lac Inari, Eräluvat', 'Permis de l’Ounasjoki, région de pêche de l’Ounasjoki', 'Règles du Simojoki, Simojoki', 'Déclaration des captures, gouvernement finlandais', 'Saumon rose, Vieraslajit', 'Pêche en mer, Direction norvégienne des pêches', 'Exportation de poisson, Direction norvégienne des pêches', 'Crabe royal, Direction norvégienne des pêches', 'Tailles des poissons de mer, réglementation norvégienne', 'Exportation de poisson, douanes norvégiennes'],
  },
  mainoslinkki: 'Lien publicitaire',
  kuvat: { pilkki: 'Un pêcheur tient une canne courte au-dessus de la glace', jarvi: 'Bateau de pêche à un ponton du lac Inari en automne', rapu: 'Crabe royal sur une table en Norvège', tornio: 'Pêcheur au bord des rapides de Kukkolankoski sur le Tornio', teno: 'Le fleuve Teno et les fjälls à Utsjoki', piirros: 'Dessin' },
};

export default uusi;
