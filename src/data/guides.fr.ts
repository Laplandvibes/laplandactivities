// Guide saisonnier et pratique en français pour les pages destination et catégorie.
// Rédigé en français, pas traduit automatiquement. Base factuelle :
// src/data/destinations.ts, categories.ts, activities.ts — aucun prix,
// aucune fréquentation ni température inventés.

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi saison par saison',
      seasonWinter: "De novembre à mars, vous pouvez faire de la motoneige, du traîneau à chiens et du traîneau à rennes, pêcher sous la glace et partir voir des aurores boréales. En décembre, les journées sont très courtes et il fait donc nuit longtemps. Noël et le Nouvel An sont les semaines les plus chargées de l’année.",
      seasonSummer: "En été, il fait clair toute la nuit. Dans les fermes de huskies, vous pouvez rencontrer les chiens et les chiots. L’Arktikum est ouvert toute l’année. Le SantaPark ouvre en été de début juillet à mi-août. En septembre, la nature prend ses couleurs d’automne et on peut à nouveau voir des aurores boréales.",
      planTitle: 'Préparer un séjour à Rovaniemi',
      planGetting: "Le vol depuis Helsinki dure un peu plus d’une heure. Le train de nuit arrive le matin. Beaucoup d’entreprises de huskies et de rennes sont à environ 20 minutes en voiture et viennent vous chercher à l’hôtel. Vous n’avez donc pas forcément besoin d’une voiture.",
      planStay: "Deux ou trois nuits suffisent. Vous avez le temps de visiter le village du Père Noël, de faire une longue excursion et de partir un soir voir des aurores boréales. Réservez tôt les excursions de décembre, février et mars. Vous pouvez franchir le cercle polaire gratuitement. Le certificat coûte quelques euros.",
    },
    levi: {
      seasonsTitle: 'Levi saison par saison',
      seasonWinter: "Levi compte 44 pistes et 26 remontées mécaniques, dont deux télécabines. En novembre, la Coupe du monde de slalom a lieu ici. Vous pouvez aussi faire du traîneau à chiens et de la motoneige, visiter une ferme de rennes et partir voir des aurores boréales.",
      seasonSummer: "En été, la télécabine emmène les cyclistes et les randonneurs sur le fjäll. On peut jouer au golf au milieu de la nuit, car le soleil ne se couche pas. Les pistes de ski de fond de l’hiver deviennent des chemins de marche et de course.",
      planTitle: 'Préparer un séjour à Levi',
      planGetting: "Levi est à environ 15 minutes de l’aéroport de Kittilä. Dans le village, vous pouvez aller partout à pied. Vous n’avez besoin d’une voiture que si vous voulez aller, par exemple, à Ylläs.",
      planStay: "Réservez trois à cinq nuits si vous voulez skier et faire une excursion. Les chambres au pied des pistes et les sorties en traîneau à chiens se remplissent en premier à Noël et pendant les vacances de ski de mars. Le forfait et les skis se trouvent facilement sur place.",
    },
    yllas: {
      seasonsTitle: 'Ylläs saison par saison',
      seasonWinter: "Ylläs compte 63 pistes, et la plus longue fait trois kilomètres. Il y a environ 300 kilomètres de pistes de ski de fond. Les villages sont petits, donc le ciel est sombre et les aurores boréales se voient bien.",
      seasonSummer: "En été, vous pouvez randonner dans le parc national de Pallas-Yllästunturi. Les sentiers passent sur le fjäll, en forêt et sur des caillebotis à travers les tourbières. À la fin de l’été, il y a des baies et des champignons dans la forêt et, en septembre, des couleurs d’automne.",
      planTitle: 'Préparer un séjour à Ylläs',
      planGetting: "Depuis l’aéroport de Kittilä, comptez environ 35 minutes pour Ylläsjärvi et 50 minutes pour Äkäslompolo. Les villages sont de part et d’autre du fjäll, choisissez donc le vôtre avant de réserver. Äkäslompolo est plus calme. Une voiture facilite les déplacements.",
      planStay: 'Choisissez Ylläs si vous voulez du calme, un ciel sombre et de longues pistes de ski de fond. Réservez au moins trois nuits. En mars, il y a beaucoup de neige et les journées sont lumineuses.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä saison par saison',
      seasonWinter: "On peut voir des aurores boréales de septembre à avril. Au cœur de l’hiver, les journées sont courtes. Vous pouvez faire de la motoneige en pleine nature, skier et aller au sauna à fumée de Kiilopää. À côté du sauna, il y a un trou dans la glace pour se baigner.",
      seasonSummer: 'Le parc national Urho Kekkonen commence au bord du village. Les sentiers et les cabanes ouvertes sont gratuits. À Tankavaara, vous pouvez chercher de l’or et garder les paillettes que vous trouvez. Depuis Kirkenes, en Norvège, vous pouvez partir pêcher le crabe royal.',
      planTitle: 'Préparer un séjour à Saariselkä',
      planGetting: "Prenez l’avion jusqu’à Ivalo. De là, il reste 25 kilomètres. Dans le village, vous pouvez aller partout à pied. Pour Tankavaara et Kiilopää, il vous faut une voiture ou une excursion avec transport. Vous pouvez aller à Inari pour la journée.",
      planStay: "En trois nuits, vous avez le temps de faire une longue randonnée ou une sortie en motoneige, de guetter les aurores boréales et d’aller au sauna à fumée. Prévoyez une journée entière pour la sortie au crabe royal. Les cabanes ouvertes ne se réservent pas. Le premier arrivé a la place.",
    },
    inari: {
      seasonsTitle: 'Inari saison par saison',
      seasonWinter: "L’hiver est calme et sombre, donc les aurores boréales se voient bien. Le musée sami Siida prend une demi-journée. Vous pouvez rendre visite à une famille d’éleveurs de rennes et l’écouter parler de son travail.",
      seasonSummer: "En été, vous pouvez partir en bateau sur le lac Inari et voir Ukonsaari, un lieu sacré pour les Samis. Vous pouvez aussi pagayer la nuit, car le soleil ne se couche pas. On rejoint à pied l’église isolée de Pielpajärvi à travers une vieille forêt. Les plaquebières mûrissent fin juillet.",
      planTitle: 'Préparer un séjour à Inari',
      planGetting: "Depuis l’aéroport d’Ivalo, comptez environ 45 minutes. Dans le village, vous pouvez vous déplacer à pied, mais beaucoup d’endroits sont plus loin, au bord du lac. Une voiture est utile. Beaucoup de gens visitent aussi Saariselkä pendant le même voyage.",
      planStay: "Prévoyez au moins une demi-journée pour Siida. D’octobre à mai, le musée est fermé le dimanche. Les sorties en bateau n’ont lieu que de juin à septembre. Inari vous convient si vous voulez découvrir la culture sami et être au calme. Il n’y a pas de station de ski ici.",
    },
    ruka: {
      seasonsTitle: 'Ruka saison par saison',
      seasonWinter: "À Ruka, on peut en général skier d’octobre à mai, car la neige est conservée pendant l’été. Il y a 41 pistes et 22 remontées mécaniques, et le village est juste à côté des pistes. Vous pouvez aussi faire de la motoneige et du traîneau à chiens. À Korouoma, on grimpe sur des cascades gelées.",
      seasonSummer: 'En été, vous pouvez observer des ours depuis un affût et descendre les rapides de la rivière Kitkajoki en raft. Le Karhunkierros est un sentier de randonnée de 81 kilomètres dans le parc national d’Oulanka. On peut faire du VTT sur les pistes.',
      planTitle: 'Préparer un séjour à Ruka',
      planGetting: 'Depuis l’aéroport de Kuusamo, Ruka est à 27 kilomètres, soit environ une demi-heure en voiture. Ruka se trouve à Kuusamo, juste au sud de la limite de la Laponie. Louez une voiture si vous voulez aller à Oulanka, à Korouoma ou aux affûts à ours.',
      planStay: "Si vous skiez, logez au pied des pistes. Vous n’avez alors pas besoin de voiture. Réservez un affût à ours des mois à l’avance. Le Karhunkierros a aussi un parcours de 12 kilomètres, que vous faites à pied en une journée.",
    },
    posio: {
      seasonsTitle: 'Posio saison par saison',
      seasonWinter: 'De janvier à mars, les arbres de Riisitunturi sont couverts d’une épaisse couche de neige. Dans le canyon de Korouoma, il y a des cascades gelées, dont les plus hautes font environ 40 mètres. Chacun des deux sites se visite à pied en une journée. Partez le matin, car les journées sont courtes.',
      seasonSummer: 'En été, vous pouvez randonner à Korouoma et monter à pied à Riisitunturi pour voir les lacs. S’il pleut, vous pouvez visiter la galerie et le magasin d’usine de Pentik.',
      planTitle: 'Préparer un séjour à Posio',
      planGetting: 'Il vous faut une voiture. Posio est à environ deux heures de Rovaniemi et à environ une heure de Ruka. Vous pouvez y aller pour la journée depuis l’une ou l’autre.',
      planStay: "Une journée suffit pour le parc national ou le canyon et le magasin de Pentik. Emportez de quoi manger et boire, car il y a peu de cafés. C’est de janvier à mars que vous verrez le mieux les arbres enneigés.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haparanda et Kemi saison par saison',
      seasonWinter: "À Kemi, vous pouvez monter à bord du brise-glace Sampo. On peut flotter dans la mer en combinaison de survie, à condition de mesurer au moins 140 cm. Sur le site du SnowCastle, il y a une salle de neige ouverte toute l’année et, en hiver, un parc de neige. Le château de neige lui-même n’est plus construit.",
      seasonSummer: "À Kukkolankoski, vous voyez comment on sort les corégones de l’eau avec une épuisette à long manche. On pêche le saumon dans le Tornio. Au Green Zone Golf, vous jouez en Finlande et en Suède au cours d’un même parcours.",
      planTitle: 'Préparer un séjour à Tornio',
      planGetting: "Depuis l’aéroport de Kemi-Tornio, comptez environ 10 minutes pour Kemi et environ 25 minutes pour Tornio. À Tornio, vous passez la frontière à pied pour aller à Haparanda, en Suède.",
      planStay: 'Une ou deux nuits suffisent. En hiver, vous avez le temps de voir le brise-glace et le parc de neige. En été, vous pouvez aller au bord du fleuve et jouer au golf. L’IKEA de Haparanda est juste à côté de la frontière.',
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto saison par saison',
      seasonWinter: 'Pyhä a des pistes raides et des pistes douces pour les enfants. À Luosto, un train des neiges mène à la mine d’améthyste de Lampivaara. Entre les deux villages, il y a un parc national où l’on peut faire du ski de fond.',
      seasonSummer: "En été, vous pouvez marcher jusqu’à la gorge d’Isokuru, qui fait environ 220 mètres de profondeur. Le sentier comporte des caillebotis et des escaliers. À la mine d’améthyste, vous pouvez creuser vous-même et garder une pierre.",
      planTitle: 'Préparer un séjour à Pyhä-Luosto',
      planGetting: "Depuis l’aéroport de Rovaniemi, comptez environ 1,5 heure. Pyhä et Luosto sont deux villages différents, à environ une demi-heure de voiture l’un de l’autre. Choisissez le village avant de réserver.",
      planStay: 'Choisissez Pyhä si vous voulez skier. Choisissez Luosto si vous voulez marcher et chercher des améthystes. Deux ou trois nuits suffisent. Des sentiers balisés partent des deux villages vers le parc national.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi saison par saison',
      seasonWinter: 'Vous pouvez pêcher sous la glace sur le lac, près du centre, et conduire vous-même un traîneau à chiens. Au petit village du Père Noël, vous rencontrez le Père Noël. Les pistes de Suomu sont à environ 40 minutes en voiture.',
      seasonSummer: "Dans les rues de la ville, il y a de grandes sculptures en bois. Elles sont réalisées depuis 1985 pendant la semaine internationale de sculpture sur bois. Sur le lac, vous pouvez faire du bateau et pêcher.",
      planTitle: 'Préparer un séjour à Kemijärvi',
      planGetting: "Un train de nuit par jour va d’Helsinki jusqu’à Kemijärvi. Depuis Rovaniemi, comptez environ une heure en voiture. Pyhä est à 50 kilomètres.",
      planStay: 'Kemijärvi vous convient si vous venez en train et si vous cherchez le calme. Pyhä et Suomu sont à une courte distance en voiture. Une ou deux nuits suffisent.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'Ce que signifie « aventure arctique » ici',
      covers: "Les sorties en motoneige durent d’environ deux heures à une journée entière. Vous pouvez faire du karting sur un lac gelé, grimper sur une cascade gelée à Korouoma ou dormir dans un hôtel de neige. À Kemi, vous pouvez monter à bord d’un brise-glace. En été, vous pouvez descendre les rapides de la rivière Kitkajoki en raft.",
      whenToGo: "La plupart des excursions ont lieu de novembre à mars, quand il y a assez de neige et de glace. Le rafting se pratique du printemps à l’automne. Les hôtels de neige ne sont ouverts qu’en hiver.",
      chooseTitle: 'Choisir sa sortie aventure',
      choosing: 'Choisissez d’abord la durée. Une sortie courte convient si vous n’avez jamais conduit de motoneige. Une longue sortie vous emmène plus loin. Le conducteur de la motoneige doit avoir un permis de conduire. Les enfants sont souvent assis dans le traîneau du guide. Pour l’escalade sur glace, un guide vous accompagne et le matériel est compris dans le prix, mais il vous faut une bonne condition physique.',
      bring: "On vous donne une combinaison, des bottes, des gants et un casque. En dessous, portez des sous-vêtements en laine ou techniques et un haut chaud. Prenez un bonnet fin qui tient sous le casque. N’oubliez pas votre permis de conduire si vous conduisez. Gardez votre téléphone dans une poche intérieure, car la batterie se vide vite dans le froid.",
    },
    animals: {
      coversTitle: 'Rencontrer les animaux de l\'Arctique',
      covers: 'Vous pouvez faire du traîneau à chiens, visiter une ferme de huskies ou de rennes, ou observer des ours depuis un affût à Kuusamo. Au parc animalier de Ranua, vous voyez des ours polaires, des lynx et des gloutons. À Inari, vous pouvez rendre visite à une famille sami d’éleveurs de rennes.',
      whenToGo: "Les sorties en traîneau ont lieu de novembre à avril, quand il y a de la neige au sol. Les fermes de huskies sont aussi ouvertes en été. On observe les ours du printemps au début de l’automne.",
      chooseTitle: 'Choisir sa rencontre animalière',
      choosing: 'Décidez d’abord si vous voulez conduire vous-même ou être passager. Si vous conduisez, deux personnes partagent en général le traîneau et changent de place en route. Une courte balade et une visite de ferme conviennent aux jeunes enfants. Le traîneau à rennes avance lentement et calmement.',
      bring: "Pour la balade en traîneau, on vous donne une combinaison. Prenez des gants avec lesquels vous pouvez utiliser un appareil photo. Dans un affût à ours, vous restez assis sans bouger pendant plusieurs heures, habillez-vous donc chaudement. Le flash est interdit.",
    },
    'northern-lights': {
      coversTitle: 'Comment fonctionne la chasse aux aurores en Laponie',
      covers: "Le guide consulte les prévisions et vous emmène là où le ciel est dégagé. Vous pouvez partir en bus, en motoneige ou en raquettes. Pendant une sortie photo, le guide vous aide avec votre appareil.",
      whenToGo: "On peut voir des aurores boréales de septembre à avril. Le ciel doit être sombre et dégagé. Elles n’apparaissent pas tous les soirs, prévoyez donc deux ou trois soirées dans votre voyage.",
      chooseTitle: 'Choisir sa sortie aurores',
      choosing: "Choisissez le bus si la météo est incertaine. En bus, le guide peut rouler loin pour trouver un ciel dégagé. Choisissez une sortie photo si vous voulez de belles images. En raquettes et en motoneige, vous arrivez dans un endroit calme, mais vous allez moins loin.",
      bring: "Vous restez longtemps dehors, habillez-vous donc plus chaudement qu’en journée. Demandez si une combinaison est fournie. Prenez des chaussettes en laine, des gants chauds et une batterie de rechange. Un appareil photo a besoin d’un trépied. N’utilisez pas de lampe puissante, car elle gêne les autres.",
    },
    'winter-sports': {
      coversTitle: 'Ski et sports de neige en Laponie',
      covers: "Vous pouvez faire du ski alpin à Levi, Ylläs, Saariselkä, Ruka, Pyhä, Luosto et Suomu, ainsi qu’à Ounasvaara, à Rovaniemi. Vous pouvez aussi faire du ski de fond, marcher en raquettes et rouler en fatbike.",
      whenToGo: 'Ruka et Levi ouvrent en général des pistes dès octobre. Dans la plupart des stations, on peut skier de novembre ou décembre à avril. En mars et en avril, il y a beaucoup de neige et les journées sont lumineuses.',
      chooseTitle: 'Choisir sa station',
      choosing: "Levi est à un quart d’heure de l’aéroport, et c’est là qu’il y a le plus de vie nocturne. Ylläs a de longues descentes et beaucoup de pistes de ski de fond. À Ruka, vous logez au pied des pistes. Pyhä convient aux familles. Ounasvaara est facile d’accès depuis le centre de Rovaniemi, et Suomu est calme.",
      bring: "Vous pouvez louer des skis ou une planche dans chaque station. Prenez un masque de ski et une protection pour le visage, car il y a du vent sur le fjäll. Vérifiez l’état des pistes de ski de fond avant de partir.",
    },
    wellness: {
      coversTitle: 'Sauna et bien-être arctique',
      covers: 'Le sauna à fumée de Kiilopää chauffe pendant des heures, et la vapeur est douce. Après le sauna, vous pouvez vous baigner dans un trou dans la glace. Pour la flottaison, on vous donne une combinaison de survie et vous flottez au sec au milieu des glaces.',
      whenToGo: "On peut aller au sauna toute l’année. Le bain glacé et la flottaison ont lieu en hiver. Le sauna à fumée n’est ouvert qu’à certains horaires, vérifiez-les donc avant de partir.",
      chooseTitle: 'Choisir son expérience de sauna',
      choosing: 'Choisissez le sauna à fumée si vous voulez essayer l’ancienne façon de prendre le sauna. Le bain glacé n’est pas obligatoire. Choisissez la flottaison si vous voulez être dans l’eau glacée sans vous mouiller.',
      bring: "Prenez un maillot de bain et une serviette. Souvent, on peut aussi les louer. Demandez si l’on porte un maillot dans le sauna. Prévoyez du temps pour vous refroidir tranquillement.",
    },
    culture: {
      coversTitle: 'Héritage sami, Père Noël et récit arctique',
      covers: "Vous pouvez visiter le musée sami Siida à Inari et Samiland à Levi. À Rovaniemi, il y a le village du Père Noël, SantaPark et l’Arktikum. En hiver, vous pouvez visiter un village de neige.",
      whenToGo: 'Les musées sont ouverts toute l’année, mais Siida est fermé le dimanche d’octobre à mai. Le SantaPark est ouvert jusqu’au 23 janvier 2027, puis du 2 juillet au 14 août 2027. Les villages de neige sont ouverts de décembre à avril. À Tankavaara, vous pouvez chercher de l’or, et la mine d’améthyste de Lampivaara se visite en été et en hiver.',
      chooseTitle: 'Choisir sa visite culturelle',
      choosing: "Si vous voulez en savoir plus sur les Samis, allez à Siida et chez une famille d’éleveurs de rennes à Inari. Avec des enfants, allez au village du Père Noël ou à SantaPark. L’Arktikum parle des aurores boréales et de la vie dans le Nord.",
      bring: "Prévoyez au moins une demi-journée pour Siida. Dans un village de neige, il gèle aussi à l’intérieur, gardez donc vos vêtements d’extérieur. À Tankavaara, vous pouvez garder l’or que vous trouvez. À Lampivaara, vous pouvez garder une améthyste.",
    },
    summer: {
      coversTitle: 'La Laponie pendant les mois clairs',
      covers: 'Dans les parcs nationaux, vous pouvez randonner sur des sentiers courts ou sur les 81 kilomètres du Karhunkierros. Vous pouvez pagayer la nuit sur le lac Inari, faire du VTT à Levi et jouer au golf quand le soleil ne se couche pas.',
      whenToGo: 'L’été va de juin à août. À la Saint-Jean, le soleil ne se couche pas. Les plaquebières mûrissent fin juillet. En septembre, il y a les couleurs d’automne et peu de moustiques, et on peut à nouveau voir des aurores boréales.',
      chooseTitle: 'Choisir son séjour d\'été',
      choosing: 'Vous pouvez partir du village pour une randonnée à la journée sans autorisation. Pour une longue randonnée, il vous faut une carte et un itinéraire préparé. Les cabanes ouvertes sont gratuites, mais elles ne se réservent pas. Pour les rapides et pour une première sortie en canoë-kayak, mieux vaut prendre un guide.',
      bring: "C’est en juillet qu’il y a le plus de moustiques. Prenez un répulsif et une moustiquaire de tête. Prenez un masque de sommeil, car il fait clair la nuit. Vos chaussures doivent résister à l’eau, car les caillebotis peuvent être mouillés.",
    },
    food: {
      coversTitle: 'Manger dans le Nord',
      covers: "Dans la hutte appelée kota, on cuisine sur un feu ouvert. Il y a souvent du renne, du poisson et du pain. Vous pouvez aussi partir avec un guide cueillir des baies et des champignons. À Kukkolankoski, vous pouvez manger du corégone pêché dans les rapides.",
      whenToGo: "On peut manger au feu de camp toute l’année. Il y a des baies à partir de juillet et des champignons à partir d’août. À Kukkolankoski, on pêche le corégone en été.",
      chooseTitle: 'Choisir son expérience culinaire',
      choosing: "Lors d’un dîner en kota, tout le monde mange en général la même chose, et la soirée dure quelques heures. Pendant une sortie de cueillette de baies, le guide vous dit ce que l’on peut manger sans danger. Ni l’un ni l’autre ne demande une bonne condition physique.",
      bring: "Signalez vos allergies au moment de réserver. Habillez-vous chaudement, car il fait froid dans une kota si vous êtes assis loin du feu. Vous pouvez cueillir des baies et des champignons dans la forêt sans autorisation.",
    },
    fishing: {
      coversTitle: 'Pêcher dans trois types d\'eaux',
      covers: "En hiver, vous pouvez pêcher sous la glace sur un lac. En été, vous pouvez pêcher le saumon dans le Tornio, mais il vous faut un permis. À Kirkenes, en Norvège, vous pouvez partir pêcher le crabe royal. Les permis et les règles sont dans notre guide de pêche.",
      whenToGo: "On peut pêcher sous la glace de décembre à avril. La pêche au saumon n’est autorisée qu’une partie de l’été, et les dates sont fixées chaque année. Les sorties au crabe royal ont lieu en été et en hiver.",
      chooseTitle: 'Choisir sa sortie pêche',
      choosing: "La sortie de pêche blanche est la plus facile. Le guide perce le trou dans la glace, apporte le matériel et sert souvent un repas au feu de camp. La pêche au saumon demande un permis et de l’expérience. Pendant une sortie au crabe royal, vous vous déplacez en bateau ou en motoneige et vous mangez les crabes à la fin.",
      bring: "Pour une sortie guidée, le matériel est fourni. Si vous pêchez par vos propres moyens, vérifiez les règles avant de partir. Elles changent chaque année. Sans guide, n’allez sur la glace que si vous savez qu’elle est assez solide.",
    },
  },

  indexes: {
    destList: {
      leadTitle: 'Ce qui distingue les dix destinations',
      lead: 'C’est à Rovaniemi qu’il y a le plus d’excursions, et on y va en avion ou en train de nuit. À Levi et à Ruka, vous logez près des pistes. Ylläs et Saariselkä sont plus calmes. À Inari, vous pouvez découvrir la culture sami. Posio, Tornio et Kemijärvi conviennent si vous voulez éviter la foule.',
      note: "Les distances sont longues. Il peut y avoir deux heures de route entre deux endroits. Pour un séjour court, choisissez un seul endroit. En une semaine, vous avez le temps d’en voir deux.",
    },
    catList: {
      leadTitle: 'Choisir par activité plutôt que par lieu',
      lead: "Choisissez d’abord l’activité, puis le lieu. Chaque page indique quand les excursions ont lieu, ce qui les distingue et ce qu’il faut emporter.",
      note: "Il y a de la neige et de la glace de novembre à avril. On peut randonner et pagayer de juin à août. On peut voir des aurores boréales de septembre à avril. On observe les ours en été.",
    },
  },
};

export default guides;
