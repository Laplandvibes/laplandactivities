import type { SectionCopy } from './types'
import uusi from './kalastus/fr'

const fr: SectionCopy = {
  fishing: {
    uusi,
    chooser: { kicker: 'Choisissez votre pêche', ice: 'Pêche sur glace', iceSub: 'C’est gratuit et vous n’avez pas besoin de permis. Prenez une tarière et une canne courte.', rivers: 'Rivières à saumon et à ombre', riversSub: 'Il vous faut un permis. À l’été 2026, on pouvait pêcher le saumon sur le Tornio, mais pas sur le Teno.', norway: 'Mer et crabe royal', norwaySub: 'En mer, vous pouvez pêcher par vos propres moyens. Le crabe royal se pêche uniquement avec un guide.' },
    metaTitle: "Pêche en Laponie et en Arctique",
    metaDescription: "La pêche blanche est gratuite, les rivières à saumon comme le Tornio exigent un permis et le crabe royal se pêche en Norvège avec un guide. Règles et tarifs.",
    verifyBanner: 'Les règles changent chaque année. Vérifiez les conditions de votre permis avant de pêcher. Les sources sont à côté des textes.',
    readMore: "Lire la suite",
    hero: {
      eyebrow: 'Laponie finlandaise, Norvège arctique',
      title: 'Pêche en Laponie et dans l\'océan Arctique',
      sub: 'La pêche blanche est gratuite et sans permis. Pour les rivières à saumon, il vous faut un permis. Le crabe royal se pêche en Norvège avec un guide. Ici, vous trouvez les rivières, les tarifs et les règles.',
      ctaBook: 'Réserver une sortie guidée de pêche blanche',
      ctaRules: 'Permis et règles →',
      trustLine: 'Les informations viennent des sites eräluvat.fi et fiskeridir.no et du ministère finlandais de l’Agriculture et des Forêts. Vérifiez les règles de votre lieu de pêche avant de partir.',
    },
    eyebrows: {
      eco: 'Stocks de poissons',
      freshwater: 'Rivières et lacs',
      legal: 'Permis',
      liability: "Règles 2026",
      explore: 'Lire la suite',
    },
    imageAlts: {
      river: 'Large rivière à saumon en Laponie sous le soleil de minuit',
      ice: 'Trou de pêche et tarière sur un lac gelé en Laponie',
      kingCrab: 'Casiers à crabes sur un ponton en bois au bord d’un fjord enneigé en Norvège',
    },
    eco: {
      title: 'Le poisson passe d\'abord',
      lead: 'Dans certaines rivières, il y a trop peu de saumons. C’est pourquoi la pêche y est interdite ou strictement limitée.',
      stories: [
        {
          title: 'Trop peu de saumons dans le Teno',
          body: 'Le Teno était autrefois l’un des plus grands fleuves à saumon du monde. Le saumon a tellement diminué que la Finlande et la Norvège ont interdit sa pêche en 2021. L’interdiction a été maintenue à l’été 2026. Les règles de l’été 2027 ne sont pas encore décidées. À l’été 2026, on pouvait pêcher l’ombre et le corégone avec un permis.',
        },
        {
          title: 'Le saumon rose n’a pas sa place ici',
          body: 'Le saumon rose est un poisson du Pacifique. Il a été introduit en Russie dans les années 1950 et remonte maintenant le Teno et le Näätämö les années impaires. En Finlande, c’est une espèce exotique. Si vous prenez un saumon rose, ne le relâchez pas. Déclarez votre prise.',
        },
        {
          title: 'Le crabe royal a gagné la Norvège',
          body: 'Le crabe royal a été introduit du Pacifique dans la mer de Barents, puis il s’est répandu le long de la côte norvégienne. À l’est, un quota limite sa pêche. À l’ouest, on peut le pêcher librement pour qu’il ne se répande pas davantage.',
        },
        {
          title: 'Le saumon est de retour dans le Tornio',
          body: 'Le Tornio coule librement, sans barrages. C’est pourquoi le saumon s’est rétabli. À l’été 2026, un pêcheur pouvait garder au maximum deux saumons sur toute la saison.',
        },
      ],
    },
    firstThings: {
      title: 'Deux choses à régler d\'abord',
      body1: "Toute personne de 18 ans ou plus, née en 1959 ou après, qui pêche au leurre doit payer la redevance nationale de pêche. En 2026 et en 2027, elle coûte 47 € par an, 16 € par semaine ou 6 € par jour. Les autres ne la paient pas. La redevance vous permet de pêcher au leurre avec une seule canne. Pour les rapides, les sites spéciaux et plusieurs cannes, il vous faut en plus un permis.",
      body2: 'La pêche au flotteur et la pêche blanche sont autorisées sans redevance ni permis. Cela ne vaut pas pour les rapides des rivières à saumon ni pour les endroits interdits. Les tailles minimales sont différentes dans le sud et dans le nord de la Laponie. Vérifiez votre lieu de pêche sur la carte.',
      feeLink: 'Payer la redevance nationale de pêche, eräluvat.fi',
      mapLink: 'Voir les restrictions sur la carte, kalastusrajoitus.fi',
    },
    rivers: {
      title: 'Les rivières',
      lead: 'Voici six endroits. Les chiffres datent de l’été 2026 et sont fixés à nouveau chaque année. Avant de pêcher, vérifiez-les avec le lien de chaque fiche.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Règles 2027 à venir',
          body: 'À l’été 2026, on pouvait pêcher le saumon ici alors que c’était interdit sur le Teno. Le fleuve suit la frontière entre la Finlande et la Suède. Il y a de bons endroits à Pello, Kolari, Muonio et Enontekiö. À l’été 2026, on pouvait pêcher le saumon du 8 juin au 25 août, avec des règles plus strictes à partir du 16 août.',
          crNote: 'Relâchez toutes les truites. Quand vous avez pris deux saumons, arrêtez de pêcher le saumon.',
          officialLabel: 'Acheter un permis, eräluvat.fi zone 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Règles 2027 à venir',
          body: 'Les règles de l’été 2027 ne sont pas encore décidées. À l’été 2026, la pêche au saumon était interdite, mais on pouvait pêcher l’ombre, le corégone et la truite à la mouche. Le permis coûtait 20 € par jour. Achetez-le uniquement sur tenonkalaluvat.fi.',
          crNote: 'Vous n’avez pas le droit de garder un saumon ou un omble chevalier. Si vous prenez un saumon par accident, relâchez-le aussitôt.',
          officialLabel: 'Acheter un permis, tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Ombre et truite',
          body: 'La rivière coule sur environ 300 km, d’Enontekiö à Rovaniemi. Vous pouvez y prendre des ombres et des truites, mais pas de saumon. Dans les rapides, il est interdit de pêcher à la canne ou sous la glace sans permis. Vous devez payer la redevance nationale de pêche et avoir un permis de Metsähallitus.',
          crNote: 'La truite est protégée du 1er septembre au 30 novembre. L’ombre est protégé du 1er avril au 31 mai dans la partie sud de la rivière, au sud du 67e parallèle.',
          officialLabel: 'Acheter un permis, eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Ombre et truite, fermé le lundi',
          body: 'La rivière se jette dans le lac Inari, et on y cherche aussi de l’or. À l’été 2026, on pouvait pêcher entre Toloskoski et Appisjokisuu du 17 juin au 31 août. La pêche était interdite le lundi.',
          crNote: 'Si une truite a une nageoire adipeuse et mesure moins de 50 cm, relâchez-la. La truite est protégée du 1er septembre au 30 novembre.',
          officialLabel: 'Acheter un permis, eräluvat.fi zone 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Saumon et truite',
          body: 'Une rivière à saumon du sud de la Laponie. Vous pouvez garder par jour un saumon et au maximum trois salmonidés en tout. En été, la pêche est interdite du lundi 19 h au mardi 19 h. En automne, la rivière est fermée du 1er septembre au 30 novembre.',
          crNote: 'Ne gardez que ce que vous mangez. Relâchez le reste.',
          officialLabel: 'Lire les règles, simojoki.com',
        },
        {
          name: 'Rivières sauvages',
          badge: 'Ombre et truite',
          body: 'Le Lutto et le Suomujoki se trouvent dans le secteur du parc national Urho Kekkonen. Le Käkkälö et le Pöyris se trouvent dans le haut bassin de l’Ounasjoki. Il faut y aller à pied. Seule la pêche à la mouche est autorisée, avec un permis de Metsähallitus. Vérifiez la zone du permis avant de partir.',
          crNote: 'Il y a peu de poissons, et ils grandissent lentement. Relâchez-en la plupart.',
          officialLabel: 'Acheter un permis, eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'Les lacs',
      body: 'Le lac Inari est le troisième plus grand lac de Finlande. On y prend des ombres, des perches et des corégones. Un omble chevalier doit mesurer au moins 45 cm. Le lac est grand et venteux, allez-y donc avec un guide. L’Ounasjärvi et les lacs de Levi sont plus faciles. Sur tous ces lacs, la pêche blanche est gratuite.',
    },
    tornioBox: {
      title: 'Saumon du Tornio, avant de lancer',
      facts: [
        { value: "8 juin–25 août", label: "Pêche au saumon à l’été 2026, début à 19 h" },
        { value: "1", label: "saumon par jour" },
        { value: "2", label: "saumons sur tout l’été" },
        { value: "50 cm", label: "taille minimale du saumon" },
      ],
      items: [
        { label: "Deux saumons pris", text: "La pêche au saumon est finie pour cette année." },
        { label: "Fermeture hebdomadaire", text: "Du dimanche 19 h au lundi 19 h." },
        { label: "16–25 août", text: "Utilisez uniquement une mouche ou un leurre et un hameçon sans ardillon. Relâchez aussitôt tout saumon de plus de 65 cm." },
        { label: "Truite", text: "Relâchez toutes les truites, vivantes ou mortes." },
        { label: "Ombre", text: "Au moins 35 cm sur tout le fleuve. Pêche interdite du 1er avril au 31 mai." },
        { label: "Depuis un bateau", text: "Quatre cannes au maximum. La gaffe est interdite." },
        { label: "Déclaration de capture", text: "Faites la déclaration dans les 14 jours. Indiquez aussi les poissons que vous avez relâchés." },
        { label: "Permis", text: "Il vous faut le permis de la zone 2502 et la redevance nationale de pêche." },
      ],
      verifyLine: 'Ces règles ont été établies pour l’été 2026 et sont en vigueur jusqu’au 31 mai 2027. Les règles de l’été 2027 sont fixées au printemps. Vérifiez-les sur eräluvat.fi avant le voyage.',
      ctaStay: 'Voir les hébergements à Pello',
    },
    iceFishing: {
      title: 'La pêche blanche, pour débuter en douceur',
      body: 'La pêche blanche est facile. Il vous faut une seule canne courte et vous ne payez rien. Elle convient à tous les âges. Il est interdit de pêcher sous la glace dans les rapides et dans les zones fermées. Si vous utilisez plusieurs cannes ou un filet, il vous faut un permis. Dans le lac Inari, l’Ounasjärvi et les lacs de Levi, vous pouvez prendre des perches, des corégones et des ombres.',
      safetyTitle: 'Savoir si la glace est sûre',
      safetyBody: 'La glace est fragile à l’embouchure des rivières, près des rapides et sur les lacs de barrage. Mesurez l’épaisseur de la glace avant de marcher dessus. Sur un grand lac, allez-y avec un guide. N’allez pas seul sur la glace.',
      cta: 'Réserver une sortie guidée de pêche blanche',
    },
    licenses: {
      title: 'Licences et permis',
      fee: "En 2026 et en 2027, la redevance nationale de pêche coûte 47 € par an, 16 € par semaine ou 6 € par jour. Elle est due par toute personne de 18 ans ou plus qui pêche au leurre. Les personnes nées en 1958 ou avant ne la paient pas. Gardez le reçu sur vous.",
      freeRights: 'La pêche au flotteur, la pêche blanche et la pêche du hareng à la dandinette sont gratuites pour tous. Dans les rapides et dans les endroits interdits, elles ne sont pas autorisées sans permis.',
      waterPermits: "Avec la redevance nationale de pêche, vous pouvez pêcher au leurre avec une seule canne. Pour les rapides, les sites spéciaux et plusieurs cannes, il vous faut un permis à part. Les permis pour les eaux de l’État sont sur eräluvat.fi. Ailleurs, c’est l’association de pêche locale qui vend le permis. Le Teno et le Tornio ont chacun leur permis.",
      sizesTitle: 'Taille minimale des poissons',
      sizes: [
        'Saumon 60 cm, 50 cm dans le nord de la baie de Botnie. Protégé dans les rivières du 1er septembre au 30 novembre.',
        'Truite avec une nageoire adipeuse 50 cm au nord du 67e parallèle et 60 cm au sud. Entièrement protégée en mer.',
        'Ombre 30 cm au nord du 67e parallèle et 35 cm au sud. Dans le sud, protégé du 1er avril au 31 mai.',
        'Sandre 42 cm. Pas de taille minimale pour le brochet et la perche.',
        'Omble chevalier 45 cm dans le lac Inari. Pas de taille minimale pour le corégone.',
        'L’autorité régionale (elinvoimakeskus) peut fixer une limite plus stricte pour une rivière ou un lac. C’est alors cette limite qui s’applique.',
      ],
      alwaysCheck: 'Consultez toutes les restrictions et les décisions des autorités régionales sur la carte du site kalastusrajoitus.fi.',
    },
    teno: {
      title: 'Le Teno, en détail',
      body: 'Le Teno forme la frontière entre la Finlande et la Norvège. La pêche au saumon y est interdite depuis 2021, et la décision est prise chaque année. Il n’y a pas encore de décision pour l’été 2027. Consultez tenonkalatalousalue.fi avant le voyage.',
      whatYouCan: 'À l’été 2026, on pouvait pêcher l’ombre, le corégone et la truite à la mouche du 10 juin au 10 août, et jusqu’au 20 août dans des zones indiquées à part. Le permis coûtait 20 € par jour pour un adulte et 10 € pour les moins de 18 ans. Il fallait aussi payer la redevance nationale de pêche.',
      warnThirdParty: 'Achetez le permis uniquement sur tenonkalaluvat.fi. Un permis acheté ailleurs n’est pas valable.',
    },
    norway: {
      title: 'Pêche en mer et crabe royal en Norvège',
      seaBody: 'En Norvège, vous pouvez pêcher gratuitement en mer à la canne ou à la ligne à main. Les filets et les casiers sont interdits. Il est interdit de vendre ses prises. Le cabillaud doit mesurer au moins 44 cm au large et 55 cm près de la côte. Le flétan doit mesurer au moins 84 cm, et un flétan de plus de 2 mètres doit être relâché. Restez à 100 mètres des fermes piscicoles et portez un gilet de sauvetage.',
      exportTitle: 'Rapporter le poisson chez soi',
      exportBody: "Vous pouvez manger le poisson en Norvège. Vous ne pouvez le rapporter chez vous que si vous avez pêché avec une entreprise enregistrée. La limite est de 10 kg, deux fois par an. Vous ne pouvez pas emporter un poisson trophée en plus de la limite. L’entreprise vous donne un document pour la frontière. Il faut avoir au moins 12 ans pour pêcher.",
      crabTitle: 'Crabe royal uniquement avec un guide',
      crabBody: 'Les visiteurs n’ont pas le droit de pêcher eux-mêmes le crabe royal. Réservez une sortie auprès d’une entreprise agréée. Il y en a à Kirkenes et dans le Varanger. Le guide vous dit quelle taille de crabe on peut prendre.',
      cta: 'Voir les sorties au crabe royal',
      ribLabel: 'Sortie en bateau en été',
      carNote: 'Si vous allez en Norvège avec une voiture de location, demandez l’autorisation au loueur à l’avance. Elle peut être payante.',
    },
    gettingThere: {
      title: 'S\'y rendre et louer une voiture',
      body: 'Il vous faut une voiture, car les rivières sont loin des aéroports. Prenez l’avion pour Rovaniemi si vous allez au bord du Tornio. Prenez l’avion pour Kittilä si vous allez à Kolari ou à Muonio. Depuis Ivalo, vous rejoignez en voiture Inari, Utsjoki et Kirkenes. Prévenez le loueur si vous allez en Norvège.',
      cta: 'Louer une voiture à Rovaniemi',
    },
    gear: {
      title: 'Qu\'emporter',
      body: 'En été, il vous faut des waders, car l’eau est froide tout l’été, et un répulsif contre les moustiques. En hiver, il vous faut des vêtements chauds, une tarière et de quoi vous asseoir. Pour la pêche blanche, une canne courte, quelques leurres et une bouteille thermos suffisent.',
    },
    season: {
      title: 'La saison en un coup d\'œil',
      rows: [
        { period: 'jan–avr', what: 'La meilleure saison de pêche blanche.' },
        { period: 'avr–mai', what: 'L’ombre est protégé dans le sud de la Laponie du 1er avril au 31 mai.' },
        { period: 'juin', what: 'Les rivières ouvrent. En 2026, la pêche au saumon a commencé le 8 juin sur le Tornio. Le Teno est resté fermé à la pêche au saumon.' },
        { period: 'juil–mi-août', what: 'La meilleure saison pour le saumon sur le Tornio et le Simojoki.' },
        { period: '16–25 août', what: 'Sur le Tornio, uniquement une mouche ou un leurre et un hameçon sans ardillon. Un saumon de plus de 65 cm doit être relâché.' },
        { period: '1er sept–30 nov', what: 'La truite et le saumon sont protégés dans les rivières.' },
        { period: 'Sources', what: 'Les dates sont celles de l’été 2026 et viennent des sites eräluvat.fi, valtioneuvosto.fi et simojoki.com.' },
      ],
    },
    faq: {
      title: 'Questions fréquentes sur la pêche en Laponie',
      items: [
        {
          q: 'Ai-je besoin d\'un permis pour la pêche blanche ?',
          a: 'Non, si vous pêchez avec une seule canne sur un lac ordinaire. La pêche blanche est interdite dans les rapides et dans les zones fermées. Pour un filet ou plusieurs cannes, il vous faut un permis.',
        },
        {
          q: 'Puis-je pêcher le saumon sur le Teno en 2027 ?',
          a: 'Ce n’est pas encore décidé. À l’été 2026, la pêche au saumon était interdite, et la Finlande et la Norvège l’avaient décidé au printemps. Consultez les règles de 2027 sur tenonkalatalousalue.fi avant le voyage.',
        },
        {
          q: 'Combien de saumons puis-je garder sur le Tornio ?',
          a: 'À l’été 2026, vous pouviez garder un saumon par jour et deux sur tout l’été. Le saumon devait mesurer au moins 50 cm. Vérifiez les règles de 2027 sur eräluvat.fi.',
        },
        {
          q: 'Puis-je rapporter ma prise depuis la Norvège ?',
          a: "Oui, si vous avez pêché avec une entreprise enregistrée. La limite est de 10 kg, deux fois par an. Vous ne pouvez pas passer la frontière avec du poisson de mer que vous avez pêché par vos propres moyens.",
        },
        {
          q: 'Puis-je capturer le crabe royal moi-même ?',
          a: 'Non. Réservez une sortie auprès d’une entreprise agréée. Il y en a à Kirkenes et dans le Varanger.',
        },
        {
          q: 'Qui paie la redevance nationale de pêche ?',
          a: "Toute personne de 18 ans ou plus qui pêche au leurre. En 2026 et en 2027, la redevance coûte 47 € par an, 16 € par semaine ou 6 € par jour. Les personnes nées en 1958 ou avant ne la paient pas.",
        },
        {
          q: 'Où puis-je pêcher le saumon en Laponie ?',
          a: 'Sur le Tornio et le Simojoki. À l’été 2026, la pêche au saumon était ouverte sur le Tornio du 8 juin au 25 août, avec des règles plus strictes à partir du 16 août. Le Teno était alors fermé à la pêche au saumon. Vérifiez les nouvelles règles avant le voyage.',
        },
        {
          q: 'Pourquoi la taille minimale change-t-elle selon l’endroit ?',
          a: 'Dans le nord, les poissons grandissent plus lentement. L’ombre doit mesurer au moins 30 cm au nord du 67e parallèle et au moins 35 cm au sud. Une truite avec une nageoire adipeuse doit mesurer au moins 50 cm dans le nord.',
        },
      ],
    },
    crossLinks: [
      {
        title: 'Toutes les sorties pêche',
        blurb: 'Des sorties pour la pêche blanche, le saumon et le crabe royal.',
      },
      {
        title: 'Rivières et lacs de Laponie',
        blurb: 'La nature, à lire sur LaplandNature.',
      },
      {
        title: 'Norvège du Nord',
        blurb: 'Comment aller à Kirkenes.',
      },
    ],
  },
  nav: {
    home: 'Accueil', destinations: 'Destinations', categories: 'Catégories', about: 'À propos', fishing: 'Pêche',
    bookCta: 'Voir les excursions', bookCtaShort: 'Voir les excursions', allDestinations: 'Toutes les destinations →', allCategories: 'Toutes les catégories →',
  },
  hero: {
    h1: "Réservez des activités et des safaris en Laponie.",
    sledLine: "Conduisez vous-même le traîneau.",
    eyebrowWinter: "L’hiver en Laponie finlandaise",
    leadWinter: "Huskies, motoneiges, aurores boréales et saunas. Une entreprise locale organise l’excursion.",
    eyebrow: 'L’été en Laponie finlandaise',
    lead: "Randonnez, pagayez et allez au sauna à fumée quand le soleil ne se couche pas. Une entreprise locale organise l’excursion.",
    primaryCta: 'Voir les excursions', secondaryCta: 'Choisir une destination',
    stayNearby: 'Hébergement à proximité', stayNearbyDesc: 'Hôtels et chalets',
    rentCar: 'Louer une voiture', rentCarDesc: 'Depuis l\'aéroport de Rovaniemi',
    auroraTours: 'Sorties aurores boréales', auroraToursDesc: 'En bus, en motoneige ou à pied',
    allCategories: 'Toutes les catégories', allCategoriesDesc: 'Neuf thèmes',
    huskyReindeer: "Huskies et rennes",
    huskyReindeerDesc: "Balade en traîneau ou visite de ferme",
    snowmobileTours: "Safaris en motoneige",
    snowmobileToursDesc: "Le guide roule devant",
    summerAdventures: "Aventures d'été",
    summerAdventuresDesc: "Randonnée, canoë-kayak et pêche",
    scrollAria: 'Faire défiler vers les catégories',


  },
  summerBand: {
    eyebrow: "Excursions d’été",
    h2: "Que faire en Laponie en été",
    lead: "En juin et en juillet, il fait clair toute la nuit. Vous pouvez randonner, pagayer et pêcher. En septembre, il y a les couleurs d’automne. Réservez tôt les excursions de juillet.",
    bookCta: 'Voir les excursions', browseCta: "Lire le guide de l’été",
    imageKicker: "Été", imageH3: "Voir les excursions d’été",
    highlights: [
      { title: 'Randonnée en fjäll', body: 'Pallas-Yllästunturi, Karhunkierros et l’itinéraire entre Hetta et Pallas.' },
      { title: 'Canoë-kayak', body: 'Sur le lac Inari, vous pouvez aussi pagayer la nuit.' },
      { title: 'Pêche au saumon', body: 'Sur le Tornio en juin et en juillet. Il vous faut un permis.' },
      { title: 'Excursions de nuit', body: 'Photographiez, marchez ou faites du vélo quand le soleil ne se couche pas.' },
    ],
    gygTitle: 'Excursions populaires en ce moment', gygEyebrow: 'Réservable immédiatement',
  },
  destPicks: {
    kicker: "Notre sélection",
    h2: (n, place) => `${['', '', '', 'Trois', 'Quatre', 'Cinq', 'Six'][n] || n} excursions vérifiées à ${place}`,
    lede: (date) => `Le ${date}, nous avons ouvert la page de chaque excursion pour vérifier qu'elle est toujours en vente. Le prix et les dates libres figurent sur la page du partenaire, nous ne les indiquons donc pas ici.`,
    cta: "Voir les disponibilités",
    disclosure: "Nous recevons une commission si vous réservez via le lien. Le prix est le même pour vous.",
  },
  hotelsStrip: {
    kicker: 'Où séjourner', h2: "Hébergement en Laponie",
    lead: "Voyez les igloos de verre, les chalets et les hôtels. Comparez les prix pour vos dates.",
    compareCta: 'Comparer les hôtels de Laponie',
    lodging: [
      { name: 'Igloos de verre', blurb: 'Vous voyez le ciel depuis votre lit.' },
      { name: 'Chalets au bord du lac', blurb: 'Beaucoup ont leur propre sauna et un ponton.' },
      { name: 'Au pied des pistes', blurb: 'Levi, Ylläs, Saariselkä, Pyhä et Ruka.' },
      { name: 'Hôtels en ville', blurb: 'À Rovaniemi, à Kemi et à Ivalo.' },
      { name: 'Chalets avec sauna à fumée', blurb: 'Le sauna est sombre et chaud, et la vapeur est douce.' },
    ],
    comparePrices: 'Comparer les prix',
  },
  bookingCta: {
    eyebrow: "Services d’entreprises distinctes", heading: "Hébergement et voiture de location en Laponie",
    blurb: "Vous réservez le chalet auprès de Lomarengas et la voiture auprès de DiscoverCars. LaplandVibes n’organise pas de voyages. Vous concluez le contrat directement avec l’entreprise.",
    activities: 'Activités', activitiesDesc: 'Huskies, motoneiges, aurores boréales et pêche blanche. GetYourGuide vous envoie la confirmation immédiatement.',
    browseTours: 'Voir les excursions',
    stayNearby: 'Hébergement à proximité', stayNearbyDesc: "Igloos de verre, chalets et hôtels.",
    compareHotels: "Comparer les hébergements",
    rentCar: 'Louer une voiture', rentCarDesc: 'Depuis les aéroports de Rovaniemi, Kittilä, Ivalo et Kemi. Les pneus d’hiver sont compris dans le prix.',
    findBestPrice: 'Comparer les prix',
    disclaimer: 'Cette page contient des liens partenaires. Nous recevons une commission si vous réservez via ces liens. Le prix est le même pour vous.',
  },
  newsletter: {
    eyebrow: 'La newsletter #LaplandVibes', h2: 'Sachez quand réserver vos excursions',
    lead: 'Nous vous disons quand on voit des aurores boréales et quelles excursions se remplissent en premier. Nous envoyons la newsletter quand il y a du nouveau.',
    benefits: [
      { title: 'Aurores boréales', body: "Quels mois sont bons et comment lire les prévisions." },
      { title: 'Ce qui est ouvert', body: 'La saison des huskies, des motoneiges et des saunas.' },
      { title: 'Nouvelles excursions', body: 'Ce qui est nouveau et quand vous pouvez le réserver.' },
    ],
    emailPlaceholder: 'Votre adresse e-mail', subscribeBtn: "S'abonner", subscribingBtn: 'Inscription…',
    successTitle: 'Il reste à confirmer votre inscription.', successBody: 'Nous vous avons envoyé un e-mail. Ouvrez-le et cliquez sur le lien.',
    alreadyTitle: 'Inscription déjà enregistrée', alreadyBody: "Vous recevez la newsletter quand il y a du nouveau.",
    footnote: 'Vous pouvez vous désabonner à tout moment.', errorFallback: "L’inscription n’a pas fonctionné. Réessayez.",
  },
  activityCard: { findBook: 'Voir et réserver', browseTours: 'Voir les excursions', planVisit: 'Lire la suite' },
  home: {
    metaTitle: "Activités et excursions en Laponie",
    metaDescription: "Safaris en motoneige, traîneau à chiens, chasses aux aurores et saunas à fumée à Rovaniemi, Levi, Ylläs, Saariselkä et six autres destinations.",
    ogTitle: 'LaplandActivities · Expériences arctiques choisies avec soin',
    categoriesKicker: 'Que faire', categoriesH2: 'Choisissez votre aventure',
    categoriesLead: "Choisissez un thème pour voir les excursions et les conseils.",
    activitiesLabel: 'activités', viewAllCategories: 'Voir toutes les catégories',
    gygTitle: 'Excursions bien notées', gygEyebrow: 'Réservable maintenant',
    featuredKicker: 'Nos recommandations', featuredH2: 'Expériences phares', seeAllTours: 'Voir toutes les excursions',
    seasonsKicker: 'Saisons', seasonsH2: 'Quatre saisons d\'aventure', seasonsLead: 'Selon le mois, vous pouvez faire des choses différentes.',
    seasons: [
      { name: 'Hiver', months: 'nov. – mars', blurb: 'Beaucoup de neige et des soirées sombres. Faites de la motoneige et du traîneau à chiens et guettez les aurores boréales.', temp: '-15 à -5 °C' },
      { name: 'Printemps', months: 'avr. – mai', blurb: 'Encore de la neige, mais des journées lumineuses. Faites du ski alpin et du ski de fond et voyez les petits des rennes en mai.', temp: '-5 à +5 °C' },
      { name: 'Été', months: 'juin – août', blurb: 'Le soleil ne se couche pas. Randonnez, pagayez, pêchez et faites du vélo.', temp: '+10 à +25 °C' },
      { name: 'Automne', months: 'sept. – oct.', blurb: 'Les couleurs d’automne en septembre. Cueillez des baies et des champignons et guettez les premières aurores boréales.', temp: '+5 à -5 °C' },
    ],
    destinationsKicker: 'Où aller', destinationsH2: 'Destinations', viewAll: 'Voir tout', activitiesShort: 'activités',
  },
  relatedSites: {
    kicker: 'Nos autres sites',
    h2: 'Et pour le reste du voyage ?',
    lead: 'Sur ces sites, vous trouvez un hébergement et plus d’informations.',
    links: [
      { pre: 'Si vous voulez faire du traîneau à chiens, lisez le', anchor: "guide des safaris en traîneau à huskies", post: '. Il compare les fermes et les prix.' },
      { pre: 'Si vous voulez faire de la motoneige, consultez les', anchor: 'itinéraires et prix des safaris en motoneige', post: 'en Laponie.' },
      { pre: 'Si vous voulez faire du ski alpin, voyez', anchor: 'où skier en Laponie', post: '.' },
      { pre: 'Pour aller dans la nature, lisez la page sur les', anchor: 'aurores boréales et parcs nationaux', post: '.' },
      { pre: 'Avant de réserver des excursions, voyez', anchor: 'où loger en Laponie', post: '. Vous avez le choix entre des igloos, des chalets et des hôtels.' },
    ],
  },
  faq: {
    kicker: 'Bon à savoir',
    h2: 'Activités en Laponie, vos questions',
    lead: 'Voici les questions les plus courantes des voyageurs.',
    items: [
      {
        q: 'Quelles activités peut-on faire en Laponie ?',
        a: 'En hiver, vous pouvez faire du traîneau à chiens, du traîneau à rennes et de la motoneige, skier, pêcher sous la glace et guetter les aurores boréales. En été, vous pouvez randonner, pagayer, pêcher et chercher de l’or. Les saunas et les musées sont ouverts toute l’année.',
      },
      {
        q: 'Quand venir en Laponie ?',
        a: 'Venez de novembre à mars si vous voulez de la neige et des aurores boréales. Venez de juin à août si vous voulez randonner et pagayer. En avril, il y a de la neige et beaucoup de lumière. En septembre, il y a les couleurs d’automne et des aurores boréales.',
      },
      {
        q: 'Combien coûtent les activités en Laponie ?',
        a: 'Cela dépend de l’excursion et de sa durée. Le moins cher est une courte balade en traîneau à rennes ou une excursion en bus. Une longue sortie en traîneau à chiens ou en motoneige coûte plus cher, mais les combinaisons, les bottes et le guide sont souvent compris dans le prix. Vous voyez le prix avant de payer.',
      },
      {
        q: 'Les activités en Laponie conviennent-elles aux jeunes enfants ?',
        a: 'Oui, pour beaucoup d’entre elles. Une courte balade en traîneau à rennes, une ferme de huskies, la luge et le Père Noël conviennent aux petits. Pendant une sortie en motoneige, les enfants sont assis dans un traîneau, et il y a un âge minimum pour le conducteur. Une sortie aurores boréales peut être longue et froide. Vérifiez l’âge minimum avant de réserver.',
      },
      {
        q: 'Faut-il réserver les activités en Laponie à l’avance ?',
        a: 'Oui, c’est préférable. À Noël, au Nouvel An, en février et en mars, les sorties en traîneau à chiens et en motoneige se remplissent. À d’autres moments, vous trouvez souvent une place quelques jours avant.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Activités en Laponie par thème',
    metaDescription: 'Parcourez les activités arctiques par catégorie, aventure, animaux, aurores, sports d\'hiver, bien-être, culture, été et gastronomie.',
    kicker: 'Que faire', h1: 'Activités en Laponie par thème',
    lead: "Choisissez un thème pour voir les excursions et les conseils.",
    activitiesLabel: 'activités', exploreAdventures: 'Voir les excursions', explore: 'Voir',
    gygTitle: 'Parcourez les excursions en Laponie', gygEyebrow: 'Toutes catégories',
  },
  categoryPage: {
    notFoundH1: 'Catégorie introuvable', backCategories: '← Retour aux catégories',
    allCategoriesNav: 'Toutes les catégories',
    activitiesCount: (n) => `${n} activités`,
    comingSoon: 'Il n’y a pas encore d’excursions pour ce thème.',
    gygTitlePrefix: 'Excursions populaires,', gygEyebrow: 'Réservez sur GetYourGuide',
    browseOthers: 'Parcourir les autres catégories', allCategoriesLink: 'Toutes les catégories →',
  },
  destinationsIndex: {
    metaTitle: 'Destinations en Laponie et à Kuusamo',
    metaDescription: 'Excursions et activités par destination. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio et Tornio. Choisissez la vôtre.',
    kicker: 'Où aller', h1: 'Destinations',
    lead: 'Choisissez un lieu pour voir ce que l’on peut y faire et comment y aller.',
    activitiesLabel: 'activités', explore: 'Voir',
    gygTitle: 'Excursions à réserver dans toute la Laponie', gygEyebrow: 'Toutes destinations',
  },
  destinationPage: {
    notFoundH1: 'Destination introuvable', backDestinations: '← Retour aux destinations',
    allDestinationsNav: 'Toutes les destinations', bookActivitiesIn: 'Voir les excursions à {dest}',
    stayIn: 'Séjourner à', activitiesShort: 'activités',
    mustDoKicker: 'Nos recommandations', mustDoH2: "Notre choix sur place",
    localKicker: 'Bon à savoir', localH2: 'Conseils d\'initiés',
    operatorsLabel: 'Entreprises qui organisent des excursions',
    gygTitlePrefix: 'Excursions réservables à', gygTitleSuffix: 'sélectionnées', gygEyebrow: 'Réservable maintenant',
    allActivitiesKicker: 'Toutes les activités',
    thingsToDoIn: 'Que faire à', moreSoon: 'Autres excursions bientôt à',
    sleepInPrefix: 'Dormir à', sleepInBlurb: 'Igloos de verre, chalets et hôtels. Comparez les prix sur Trip.com.',
    compareHotels: "Comparer les hébergements",
    driveYourself: 'Louer une voiture', driveYourselfBlurb: 'Les distances sont longues, et le plus simple est de se déplacer en voiture. Comparez les loueurs à l’aéroport le plus proche.',
    findBestPrice: 'Comparer les prix',
    keepExploringKicker: 'Lire la suite', otherDestinationsH2: 'Autres destinations', allDestinations: 'Toutes les destinations',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Allez au village du Père Noël le matin. Les files d’attente sont alors plus courtes.', icon: '🎅' },
        { tip: 'Vous pouvez franchir le cercle polaire gratuitement. Le certificat coûte quelques euros à l’office de tourisme.', icon: '📜' },
      ],
      levi: [
        { tip: 'Au Hullu Poro, il y a des concerts et beaucoup de monde le week-end.', icon: '🍺' },
        { tip: 'Beaucoup de pistes sont éclairées, vous pouvez donc aussi skier le soir.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'Les villages sont petits, donc le ciel est sombre. Les aurores boréales se voient bien.', icon: '✨' },
        { tip: 'Choisissez Äkäslompolo si vous voulez du calme. Il y a plus de vie nocturne à Ylläsjärvi.', icon: '🏔️' },
        { tip: 'Il y a environ 300 km de pistes de ski de fond. Mars est un bon mois pour le ski de fond, car les journées sont longues.', icon: '🎿' },
      ],
      saariselka: [
        { tip: 'Le sauna à fumée de Kiilopää est ouvert à certains horaires. Vérifiez-les avant de partir.', icon: '🧖' },
        { tip: 'À Tankavaara, vous pouvez chercher de l’or. Vous gardez tout ce que vous trouvez.', icon: '🥇' },
        { tip: 'Les cabanes ouvertes du parc national sont gratuites. Elles ne se réservent pas.', icon: '🏕️' },
      ],
      inari: [
        { tip: "Prévoyez une demi-journée pour le musée sami Siida.", icon: '🏛️' },
        { tip: 'Les sorties en bateau sur le lac Inari n’ont lieu que de juin à septembre.', icon: '⛵' },
        { tip: 'Les plaquebières mûrissent fin juillet. Il y en a le long du sentier de Pielpajärvi.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Réservez un affût à ours des mois à l’avance.', icon: '🐻' },
        { tip: 'Le petit Karhunkierros fait 12 km. Vous le parcourez à pied en une journée.', icon: '🥾' },
        { tip: 'À Ruka, on peut skier dès octobre.', icon: '⛷️' },
      ],
      posio: [
        { tip: 'Les arbres de Riisitunturi sont couverts d’une épaisse couche de neige de janvier à mars.', icon: '🌲' },
        { tip: 'Il faut marcher environ 3 km jusqu’aux cascades gelées de Korouoma.', icon: '🧊' },
        { tip: 'Au magasin d’usine Pentik, vous trouvez de la vaisselle moins chère.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'Le brise-glace Sampo ne navigue que de décembre à avril. Réservez tôt.', icon: '🚢' },
        { tip: 'En hiver, il y a un parc de neige sur le site du SnowCastle. La salle de neige est ouverte toute l’année.', icon: '❄️' },
        { tip: 'Au Green Zone Golf, vous jouez en Finlande et en Suède au cours d’un même parcours.', icon: '⛳' },
        { tip: 'En Suède, il est une heure de moins qu’en Finlande. Vérifiez les horaires des magasins.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'En hiver, un train des neiges mène à la mine d’améthyste. En été, on y va à pied.', icon: '💎' },
        { tip: 'Les escaliers d’Isokuru ne sont ouverts qu’en été. En hiver, l’itinéraire passe par Uhriharju.', icon: '🥾' },
        { tip: 'Pyhä a des pistes plus grandes et davantage de restaurants. Luosto est plus calme.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'Un train de nuit par jour va jusqu’à Kemijärvi.', icon: '🚂' },
        { tip: 'Il y a de grandes sculptures en bois dans les rues toute l’année.', icon: '🪵' },
        { tip: 'Les pistes de Pyhä sont à 50 km.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Qui je suis et comment je choisis les excursions en Laponie",
    metaDescription: "Je suis Vesa Pesola, de LaplandActivities. J'explique comment les excursions arrivent sur le site, comment réserver et quand je touche une commission.",
    eyebrow: "À propos du site",
    h1: "Qui se cache derrière LaplandActivities",
    lead: "Ce site vous montre quoi faire en Laponie et auprès de qui réserver chaque excursion.",
    whoH2: "Qui je suis",
    whoBody: "Je suis Vesa Pesola. La Laponie mérite d'être vendue au monde aussi bien qu'elle mérite d'être visitée, et c'est pourquoi je fais ce site. Je monte dans le Nord pour voir les lieux de mes propres yeux, les dernières fois en juillet et en octobre. Le site est édité par LaPeso Oy, une entreprise que j'ai fondée.",
    howH2: "Comment une excursion arrive sur le site",
    howItems: [
      "Chaque excursion a un organisateur identifié et peut être réservée. Je présente aussi des sites publics gratuits, comme les parcs nationaux.",
      "Je vérifie la saison, la durée et le contenu de chaque excursion sur la page de l'organisateur ou de GetYourGuide avant de l'ajouter ici.",
    ],
    earnH2: "Comment je gagne de l'argent",
    earnBody: "Quand vous réservez via mon lien chez GetYourGuide, Sembo, Lomarengas, Trip.com ou DiscoverCars, je touche une commission. Vous payez le même prix que sur le site du partenaire. Une entreprise peut aussi acheter un emplacement publicitaire, et les publicités sont signalées. La commission ne détermine pas l'ordre des excursions.",
    earnLocal: "Quand vous réservez l'excursion d'une entreprise locale via mon site, c'est l'entreprise qui me verse une commission.",
    notH2: "Ce que je ne fais pas",
    notItems: [
      "Je n'organise ni ne vends d'excursions. Les conditions de réservation et d'annulation sont celles de l'organisateur ou du service de réservation.",
      "Je ne décide ni des modifications ni des remboursements. Adressez-vous à celui auprès de qui vous avez réservé.",
      "Je ne vends pas votre adresse e-mail. Vous pouvez vous désabonner de la newsletter en un clic.",
    ],
    factsH2: "Coordonnées de l'entreprise",
    facts: [
      { label: "Éditeur", value: "LaPeso Oy" },
      { label: "Numéro d'entreprise (Y-tunnus)", value: "3309136-7" },
      { label: "Pays", value: "Finlande" },
      { label: "E-mail", value: "info@laplandvibes.com" },
    ],
    contactH2: "Me contacter",
    contactBody: "Que vous soyez voyageur, organisateur d'excursions ou partenaire, écrivez à info@laplandvibes.com. Je réponds en finnois ou en anglais.",
    termsLead: "L'information complète sur les liens d'affiliation et nos principes éditoriaux figurent dans nos",
    termsLink: "conditions d'utilisation",
    termsAfter: ".",
    backHome: "Retour à l'accueil",
    methodLink: "Comment je compare les excursions",
  },
  trust: {
    "toggle": "Infos et à qui l’excursion ne convient pas",
    "operator": "Opérateur",
    "price": "Prix",
    "duration": "Durée",
    "age": "Âge",
    "group": "Taille du groupe",
    "notFor": "Ne convient pas",
    "notStated": "non précisé",
    "priceAged": "voir le prix sur le site de l’opérateur",
    "priceRead": "Prix relevé le {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} par adulte (13–99 ans) pour les départs du {from} au {to}", "range": "{price} par adulte (13–99 ans) selon la date, pour les départs du {from} au {to}" },
      "ruk-husky": { "one": "{price} par personne pour les départs du {from} au {to}", "range": "{price} par personne selon la date, pour les départs du {from} au {to}" },
      "yll-snowmobile": { "one": "{base} à deux sur une motoneige. Conduire seul coûte {extra} de plus" },
      "yll-aurora-hunt": { "one": "Prix de base {base}" }
    },
    "source": "Données relevées sur la page de l'opérateur, {host}, le {date}.",
    "bookingNote": "Le bouton ouvre GetYourGuide. Le prix peut y être différent de celui du site de l’opérateur.",
    "methodLink": "Comment nous comparons",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 heures au total, dont environ 2 heures en motoneige",
        "age": "Au moins 6 ans. Le conducteur doit avoir au moins 18 ans et un permis de conduire B. Les enfants de moins de 15 ans sont assis dans le traîneau du guide. Dès 15 ans, on peut être passager de la motoneige si l’on mesure au moins 140 cm. Les moins de 18 ans doivent être accompagnés d’un adulte.",
        "group": "8 clients au maximum. Deux personnes par motoneige",
        "notFor": [
          "Enfants de moins de 6 ans",
          "Femmes enceintes et personnes qui ont des douleurs au dos ou à la nuque",
          "Conduire sans permis B ou avant 18 ans",
          "Si vous voulez voir des aurores boréales à coup sûr. L’opérateur ne les promet pas",
          "Si vous ne voulez pas payer les dommages. Le conducteur paie au maximum 950 € par motoneige. Une protection supplémentaire supprime ces frais"
        ]
      },
      "lev-husky-safari": {
        "duration": "Environ 3 heures. Le transport part du centre de Levi, Hissitie 11, et y revient",
        "age": "Au moins 4 ans. À partir de 13 ans, on paie le tarif adulte.",
        "group": null,
        "notFor": [
          "Enfants de moins de 4 ans",
          "Si vous voulez votre propre traîneau au même prix. Deux personnes partagent un traîneau et changent de place. Conduire seul coûte plus cher",
          "Si vous voulez réserver pour le jour même. Réservez au plus tard la veille à 18 h"
        ]
      },
      "ruk-husky": {
        "duration": "2 heures, dont environ 1 heure en traîneau",
        "age": "Un adulte conduit l’attelage. Les enfants et les adolescents sont passagers. Le billet enfant est pour les enfants de 1 à 14 ans",
        "group": "4–10 personnes",
        "notFor": [
          "Personnes qui n’ont pas la force de diriger les chiens",
          "Enfants et adolescents qui veulent conduire",
          "Si l’excursion doit avoir lieu à coup sûr. S’il y a moins de 4 participants, elle est annulée et on vous rembourse",
          "Personnes sans vêtements d’hiver. Les vêtements ne sont pas compris dans le prix"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 heures, dont environ 4–5 heures de conduite",
        "age": "Au moins 13 ans. Le conducteur doit avoir au moins 18 ans et un permis de conduire B. Toute personne d’au moins 140 cm paie le tarif adulte.",
        "group": "Au moins 2 adultes. Le nombre maximum n’est pas précisé",
        "notFor": [
          "Enfants de moins de 13 ans",
          "Femmes enceintes et personnes qui ont le dos ou les articulations fragiles",
          "Conduire sans permis B ou avant 18 ans",
          "Si vous ne voulez pas payer les dommages. Vous payez au maximum 990 € par motoneige. Avec une assurance de 20 €, vous payez au maximum 150 €"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 heures, environ 200 km en bus",
        "age": null,
        "group": null,
        "notFor": [
          "Si vous voulez voir des aurores boréales à coup sûr. L’opérateur ne les promet pas",
          "Jeunes enfants, car on reste longtemps dehors et l’excursion se termine tard. Les parents décident"
        ]
      }
    },
    "page": {
      "metaTitle": "Comparer les excursions en Laponie, sources et dates",
      "metaDescription": "Chaque chiffre vérifié vient de la page de l'opérateur, avec sa date de relevé. Ce que signifie « non précisé », l'ordre des cartes et nos revenus.",
      "breadcrumb": "Comment nous comparons",
      "eyebrow": "Notre façon de faire",
      "h1": "Comment nous comparons les excursions",
      "lead": "À côté de chaque chiffre, nous disons où et quand nous l’avons lu.",
      "sections": [
        {
          "q": "D'où viennent les chiffres ?",
          "a": "Du site de l'opérateur lui-même, consulté à la date indiquée.",
          "body": [
            "Nous regardons qui organise l’excursion. Sur le site de l’entreprise, nous lisons le prix, la durée, la limite d’âge et la taille du groupe.",
            "L’adresse et la date sont à côté des chiffres. Si une information ne figure pas sur le site de l’entreprise, nous ne la donnons pas."
          ]
        },
        {
          "q": "Que signifie « non précisé » ?",
          "a": "L'opérateur ne l'indique pas sur sa propre page.",
          "body": [
            "La fiche indique alors « non précisé ». Nous ne devinons pas.",
            "Demandez à l’entreprise avant de réserver."
          ]
        },
        {
          "q": "Pourquoi le prix disparaît-il parfois ?",
          "a": "Nous affichons un prix pendant sept jours seulement.",
          "body": [
            "Les prix changent souvent. Au bout d’une semaine, nous retirons le chiffre et nous vous envoyons vers le site de l’entreprise.",
            "Vous payez le prix que vous voyez sur GetYourGuide. Il peut être différent de celui du site de l’entreprise."
          ]
        },
        {
          "q": "Comment décidons-nous à qui une excursion ne convient pas ?",
          "a": "Nous le lisons dans les conditions de l’opérateur.",
          "body": [
            "Les conditions précisent les limites d’âge, le permis de conduire, la santé et la taille du groupe. Si l’opérateur donne seulement un conseil, nous le présentons comme un conseil.",
            "Nous n’ajoutons pas nos propres limites."
          ]
        },
        {
          "q": "Comment l'ordre est-il fixé ?",
          "a": "Les excursions de la saison en cours viennent en premier. La commission n’influence pas l’ordre.",
          "body": [
            "La rédaction décide dans quel ordre les excursions apparaissent.",
            "Une fiche payée porte la mention partenaire. Sa place est toujours après la première excursion."
          ]
        },
        {
          "q": "Comment gagnons-nous de l'argent ?",
          "a": "Nous recevons une commission quand vous réservez via notre lien.",
          "body": [
            "C’est GetYourGuide qui paie la commission. Vous payez le même prix que tout le monde.",
            "La commission ne change ni les chiffres ni ce que nous écrivons."
          ]
        }
      ],
      "correctionH2": "Une information sur votre excursion est erronée ?",
      "correctionA": "Signalez-le-nous et nous la vérifierons sur votre propre page.",
      "correctionPre": "Envoyez le nom de l'excursion, l'information correcte et un lien vers votre page à ",
      "correctionPost": ". Nous vérifions l’information et corrigeons la fiche.",
      "correctionForm": "Vous pouvez aussi utiliser le formulaire « Vous avez repéré une erreur ? » en bas de la page.",
      "checkedH2": "Excursions aux informations vérifiées",
      "checkedLead": "Les chiffres de ces excursions ont été lus sur le site de l’opérateur.",
      "backHome": "Retour à l'accueil"
    }
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo, observation des ours en Finlande",
    metaDescription: "Bear Kuusamo emmène en affût observer des ours bruns sauvages près de Kuusamo, aux portes de la Laponie. Sorties du soir et de nuit, mai-septembre.",
    breadcrumb: "Bear Kuusamo",
    partnershipLabel: "Partenariat commercial : Bear Kuusamo",
    anchorWatching: "observation des ours en Finlande",
    anchorTour: "circuit d'observation des ours en Finlande",
    hero: {
      eyebrow: "Faune, aux portes de la Laponie",
      title: "Bear Kuusamo, observation des ours en Finlande aux portes de la Laponie",
    },
    intro: {
      para1: "Dans les forêts frontalières à l'est de Kuusamo, où la forêt boréale se déroule sans interruption vers la frontière, les ours bruns sortent de la lisière dans le long crépuscule du nord. Bear Kuusamo guide des voyageurs dans ce calme depuis plus de vingt ans. D'après l'entreprise, c'est le plus ancien site d'observation des ours de la région de Ruka–Kuusamo, et le plus septentrional du pays.",
      para2Pre: "Il s'agit d'une ",
      para2Post: ", pas d'un zoo ni d'un spectacle. Les affûts se dressent dans une bande de forêt protégée qui jouxte le parc national de Paanajärvi, juste de l'autre côté de la frontière russe. Le fondateur Pekka Veteläinen et ses guides travaillent avec Metsähallitus et des chercheurs, et cachent la nourriture à des endroits changeants pour que les ours cherchent et se nourrissent comme ils le feraient naturellement. Les ours restent sauvages et ne s'habituent pas à l'homme ; vous avez simplement une place calme et bien située pour les observer.",
    },
    hide: {
      title: "Une nuit dans un affût",
      body: "Sept affûts en bois se tiennent à la lisière de la forêt, conçus pour garder à l'intérieur les sons et les odeurs humains. Des baies panoramiques offrent aux observateurs une vue dégagée sur la clairière, et les photographes disposent d'ouvertures dédiées avec sacs de calage et rotules vidéo, si bien que personne ne photographie à travers une vitre. L'affût principal est accessible en fauteuil roulant, et les toilettes se trouvent dans des pièces séparées. Depuis les fenêtres, vous pourrez voir des ours bruns et, au printemps, un glouton qui passe, des pygargues à queue blanche au-dessus de vous, et les grands corbeaux dont les cris préviennent les guides qu'un ours approche.",
    },
    treeCaption: "Un jeune ours brun grimpe à un pin près des affûts.",
    ways: {
      title: "Deux façons de partir",
      eveningLabel: "Sortie du soir (environ 4 heures, de 18 h à 22 h)",
      eveningBody: "Une marche guidée jusqu'à l'affût et les heures les mieux éclairées de la soirée nordique.",
      overnightLabel: "Sortie de nuit",
      overnightBody: "La soirée prolongée jusqu'au matin, et souvent le spectacle le plus riche. Les heures de nuit font généralement sortir bien plus d'ours, des gros mâles jusqu'à, même en plein été, une mère et ses petits, et les nuits d'été, les ours vont nager.",
      season: "L'encadrement et l'assurance sont inclus, et la saison va du 1er mai au 30 septembre. Le printemps amène les mères et leurs petits, et en plein été le soleil ne se couche pas du tout ici, si bien que vous pouvez observer et photographier les ours tout au long de la nuit claire. Si la forêt reste vide, la garantie originale de Bear Kuusamo vous fait revenir gratuitement pour une autre soirée.",
      bookingPre: "Les tarifs actuels, les dates et les disponibilités sont sur ",
      bookingLink: "la page de réservation de Bear Kuusamo",
      bookingPost: ".",
    },
    where: {
      title: "Où cela se trouve",
      pre: "Kuusamo se situe dans le nord-est de la Finlande, juste contre la frontière de la Laponie, parmi les collines et les forêts anciennes autour du parc national d'Oulanka. C'est la base naturelle quand vous préparez votre propre ",
      post: " . Prenez l'avion pour Kuusamo, ou venez en voiture depuis Ruka, et vous êtes aux affûts en moins d'une heure.",
    },
    cta: "Réservez directement avec Bear Kuusamo",
    imageAlts: {
      hero: "Une ourse brune sauvage avec deux oursons à la lisière de la forêt près de Kuusamo. Photo : Piritta Paija / Bear Kuusamo",
      tree: "Un jeune ours brun sauvage grimpant à un pin près des affûts de Bear Kuusamo. Photo : Piritta Paija / Bear Kuusamo",
    },
    logoAlt: "Bear Kuusamo",
    activityCardCta: "En savoir plus sur Bear Kuusamo",
    photoCredit: "Photos : Piritta Paija / Bear Kuusamo",
    card: {
      eyebrow: "Partenariat commercial",
      title: "Observation des ours sauvages avec Bear Kuusamo",
      blurb: "Les plus anciens affûts à ours de la région de Ruka–Kuusamo, aux portes de la Laponie. Sorties du soir et de nuit, du 1er mai au 30 septembre.",
      cta: "Lire le guide",
    },
  },
  privacy: {
    metaTitle: 'Politique de confidentialité',
    metaDescription: "Comment LaPeso Oy (LaplandActivities) traite vos données pour la newsletter, la mesure d'audience et les cookies d'affiliation. RGPD et ePrivacy.",
  },
  terms: {
    metaTitle: 'Conditions d\'utilisation',
    metaDescription: "Conditions d'utilisation de laplandactivities.fi, avec contenus, licences, affiliation, responsabilité et règles éditoriales. Exploité par LaPeso Oy.",
  },
  cookie: {
    metaTitle: 'Politique de cookies',
    metaDescription: 'Quels cookies laplandactivities.fi dépose, à quoi ils servent et comment modifier votre consentement. Déclaration cookies RGPD et ePrivacy de LaPeso Oy.',
  },
  notFound: {
    metaTitle: '404', h2: 'Page introuvable',
    body: 'L’adresse est fausse ou la page a été supprimée. Cherchez des excursions sur la page d’accueil.',
    backCta: 'Retour à l\'accueil',
  },
};

// ---------- ITALIAN ----------

export default fr
