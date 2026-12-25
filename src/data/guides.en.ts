// English base for the destination + category guides. See guideI18n.ts for why
// this exists and how the per-language overlays hook in.
//
// Facts here come from src/data/destinations.ts, src/data/categories.ts and
// src/data/activities.ts. Nothing is invented: no prices, no visitor numbers,
// no temperatures beyond the season bands the home page already publishes
// (winter Nov-Mar, spring Apr-May, summer Jun-Aug, autumn Sep-Oct).

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi season by season',
      seasonWinter: "From November to March you can go snowmobiling, husky and reindeer sledding, ice fishing and northern lights hunting. In December the days are very short, so there is plenty of darkness. Christmas and New Year are the busiest weeks of the year.",
      seasonSummer: 'In summer it is light all night. At the husky farms you can meet the dogs and puppies. Arktikum is open all year. SantaPark is open in summer from early July to mid-August. September has autumn colours, and you may see the northern lights again.',
      planTitle: 'Planning a Rovaniemi trip',
      planGetting: "The flight from Helsinki takes just over an hour. The night train arrives in the morning. Many husky and reindeer companies are about 20 minutes away by car and collect you from your hotel. You may not need a car.",
      planStay: 'Two or three nights is enough. You have time for Santa Claus Village, one long trip and a northern lights evening. Book December, February and March trips early. You can cross the Arctic Circle for free. A certificate costs a few euros.',
    },
    levi: {
      seasonsTitle: 'Levi season by season',
      seasonWinter: "Levi has 44 slopes and 26 lifts. Two of them are gondolas. In November the World Cup slalom is held here. You can also go husky sledding and snowmobiling, visit a reindeer farm and look for the northern lights.",
      seasonSummer: "In summer the gondola takes cyclists and hikers up the fell. You can play golf in the middle of the night, because the sun does not set. The winter ski trails become walking and running routes.",
      planTitle: 'Planning a Levi trip',
      planGetting: 'Levi is about 15 minutes from Kittilä Airport. You can walk everywhere in the village. You need a car only if you want to visit places such as Ylläs.',
      planStay: "Book three to five nights if you want to ski and go on a trip. Rooms next to the slopes and husky trips fill up first at Christmas and in the March holidays. A ski pass and skis are easy to get when you arrive.",
    },
    yllas: {
      seasonsTitle: 'Ylläs season by season',
      seasonWinter: 'Ylläs has 63 slopes, and the longest is three kilometres. There are about 300 km of ski trails. The villages are small, so the sky is dark and the northern lights show well.',
      seasonSummer: "In summer you can hike in Pallas-Yllästunturi National Park. The trails run over fells, through forest and across bogs on boardwalks. In late summer there are berries and mushrooms, and in September autumn colours.",
      planTitle: 'Planning an Ylläs trip',
      planGetting: "From Kittilä Airport it is about 35 minutes to Ylläsjärvi and 50 minutes to Äkäslompolo. The villages are on different sides of the fell, so choose one before you book. Äkäslompolo is quieter. A car makes it easier to get around.",
      planStay: 'Choose Ylläs if you want quiet, a dark sky and long ski trails. Book at least three nights. In March there is plenty of snow and daylight.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä season by season',
      seasonWinter: "You may see the northern lights from September to April. In midwinter the days are short. You can go snowmobiling in the wilderness, ski and visit the smoke sauna at Kiilopää. There is an ice hole next to the sauna.",
      seasonSummer: 'Urho Kekkonen National Park starts at the edge of the village. The trails and open wilderness huts are free. In Tankavaara you can pan for gold and keep what you find. From Kirkenes in Norway you can go fishing for king crab.',
      planTitle: 'Planning a Saariselkä trip',
      planGetting: 'Fly to Ivalo. It is 25 km away. You can walk everywhere in the village. For Tankavaara and Kiilopää you need a car or a trip with transport. You can visit Inari on a day trip.',
      planStay: 'In three nights you have time for a long hike or a snowmobile trip, the northern lights and the smoke sauna. Allow a full day for a king crab trip. You cannot book a wilderness hut. Whoever comes first gets the place.',
    },
    inari: {
      seasonsTitle: 'Inari season by season',
      seasonWinter: "Winter is quiet and dark, so the northern lights show well. The Sámi museum Siida takes half a day. You can visit a reindeer herding family and hear about their work.",
      seasonSummer: "In summer you can take a boat on Lake Inari and see Ukonsaari, a sacred place of the Sámi. You can also paddle at night, because the sun does not set. You walk to Pielpajärvi Wilderness Church through old forest. Cloudberries ripen in late July.",
      planTitle: 'Planning an Inari trip',
      planGetting: 'It is about 45 minutes from Ivalo Airport. You can walk in the village, but many places are further away by the lake. A car is useful. Many people visit Saariselkä on the same trip.',
      planStay: 'Allow at least half a day for Siida. It is closed on Sundays from October to May. Boat trips run only from June to September. Inari suits you if you want to learn about Sámi culture and enjoy the quiet. There is no ski resort here.',
    },
    ruka: {
      seasonsTitle: 'Ruka season by season',
      seasonWinter: 'You can usually ski in Ruka from October to May, because snow is stored over the summer. There are 41 slopes and 22 lifts, and the village is next to them. You can also go snowmobiling and husky sledding. In Korouoma people climb frozen waterfalls.',
      seasonSummer: 'In summer you can watch bears from a hide and go rafting on the Kitkajoki river. Karhunkierros is an 81 km hiking trail in Oulanka National Park. You can ride a mountain bike on the slopes.',
      planTitle: 'Planning a Ruka trip',
      planGetting: 'From Kuusamo Airport it is 27 kilometres to Ruka, about half an hour by car. Ruka is in Kuusamo, just south of the Lapland border. Rent a car if you want to visit Oulanka, Korouoma or the bear hides.',
      planStay: 'If you ski, stay next to the slopes. Then you do not need a car. Book a bear hide months ahead. Karhunkierros also has a 12 km route that you can walk in a day.',
    },
    posio: {
      seasonsTitle: 'Posio season by season',
      seasonWinter: 'From January to March the trees on Riisitunturi are covered in thick snow. The Korouoma canyon has frozen waterfalls, the highest about 40 metres. You can walk to either in a day. Start in the morning, because the days are short.',
      seasonSummer: "In summer you can hike in Korouoma and walk up Riisitunturi to see the lakes. On a rainy day visit Pentik's gallery and factory shop.",
      planTitle: 'Planning a Posio trip',
      planGetting: 'You need a car. It is about two hours from Rovaniemi and about an hour from Ruka. You can make a day trip from either.',
      planStay: "One day is enough for the national park or the canyon and the Pentik shop. Bring food and water, because there are few cafés. January to March is the best time for the snowy trees.",
    },
    tornio: {
      seasonsTitle: 'Tornio, Haparanda and Kemi season by season',
      seasonWinter: 'In Kemi you can board the icebreaker Sampo. You can float in the sea in a survival suit if you are at least 140 cm tall. In the SnowCastle area there is an indoor snow hall that is open all year, and a snow park in winter. The snow castle itself is no longer built.',
      seasonSummer: 'At Kukkolankoski you can see whitefish lifted from the rapids with a long-handled net. People fish for salmon in the Tornionjoki river. At Green Zone Golf you play in Finland and Sweden during one round.',
      planTitle: 'Planning a Tornio trip',
      planGetting: "From Kemi-Tornio Airport it is about 10 minutes to Kemi and about 25 minutes to Tornio. From Tornio you can walk across the border to Haparanda in Sweden.",
      planStay: 'One or two nights is enough. In winter you have time for the icebreaker and the snow park. In summer you can visit the river and play golf. The IKEA in Haparanda is right by the border.',
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto season by season',
      seasonWinter: 'Pyhä has steep slopes and gentle ones for children. From Luosto a snow train takes you to the Lampivaara amethyst mine. Between the villages there is a national park where you can ski.',
      seasonSummer: "In summer you can walk to the Isokuru gorge, which is about 220 metres deep. The trail has boardwalks and stairs. At the amethyst mine you can dig yourself and keep one stone.",
      planTitle: 'Planning a Pyhä-Luosto trip',
      planGetting: 'It is about 1.5 hours from Rovaniemi Airport. Pyhä and Luosto are two separate villages, about half an hour apart by car. Choose one before you book.',
      planStay: 'Choose Pyhä if you want to ski. Choose Luosto if you want to walk and dig for amethysts. Two or three nights is enough. Marked trails lead into the national park from both villages.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi season by season',
      seasonWinter: "You can ice fish on the lake near the centre and drive your own husky team. At Santa's Little Village you can meet Santa Claus. The slopes at Suomu are about 40 minutes away by car.",
      seasonSummer: "There are big wooden sculptures in the streets. They have been made at the international wood carving week since 1985. You can go boating and fishing on the lake.",
      planTitle: 'Planning a Kemijärvi trip',
      planGetting: "One night train a day runs from Helsinki all the way to Kemijärvi. From Rovaniemi it is about an hour by car. Pyhä is 50 km away.",
      planStay: 'Kemijärvi suits you if you come by train and want quiet. Pyhä and Suomu are a short drive away. One or two nights is enough.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'What Arctic adventure means here',
      covers: "You can ride a snowmobile from a couple of hours to a full day. You can drive ice karts on a frozen lake, climb a frozen waterfall in Korouoma or sleep in a snow hotel. In Kemi you can board an icebreaker. In summer you can go rafting on the Kitkajoki river.",
      whenToGo: 'Most trips run from November to March, when there is enough snow and ice. Rafting is from spring to autumn. Snow hotels are open only in winter.',
      chooseTitle: 'Choosing an adventure tour',
      choosing: "Choose the length first. A short trip is good if you have not driven a snowmobile before. A long trip takes you further. The driver needs a driving licence. Children often sit in the guide's sled. On an ice climb there is a guide and equipment is included, but you need to be fit.",
      bring: "You get overalls, boots, gloves and a helmet. Wear woollen or technical base layers and a warm top underneath. Bring a thin hat that fits under the helmet. Remember your driving licence if you drive. Keep your phone in an inside pocket, because the battery runs down fast in the cold.",
    },
    animals: {
      coversTitle: 'Meeting the animals of the Arctic',
      covers: 'You can go husky sledding, visit a husky or reindeer farm, or watch bears from a hide in Kuusamo. At Ranua Wildlife Park you see polar bears, lynx and wolverines. In Inari you can visit a Sámi reindeer herding family.',
      whenToGo: "Sled rides run from November to April, when there is snow. Husky farms are open in summer too. Bears are watched from spring to early autumn.",
      chooseTitle: 'Choosing an animal experience',
      choosing: 'First decide if you want to drive or sit in the sled. If you drive, two people usually share a sled and change places. A short ride and a farm visit suit small children. Reindeer rides are slow and calm.',
      bring: 'You get overalls for a sled ride. Bring gloves that let you use a camera. In a bear hide you sit still for many hours, so dress warmly. Flash is not allowed.',
    },
    'northern-lights': {
      coversTitle: 'How aurora hunting works in Lapland',
      covers: "The guide checks the forecast and takes you to a place with a clear sky. You can go by bus, snowmobile or on snowshoes. On a photo trip the guide helps you with your camera.",
      whenToGo: "You may see the northern lights from September to April. The sky must be dark and clear. They do not appear every evening, so allow two or three evenings.",
      chooseTitle: 'Choosing an aurora tour',
      choosing: "Choose a bus if the weather is uncertain. The guide can drive far to find a clear sky. Choose a photo trip if you want good pictures. Snowshoes and snowmobiles take you to a quiet place, but not as far.",
      bring: "You stand outside for a long time, so wear more than in the daytime. Ask if you get overalls. Bring woollen socks, warm gloves and a spare battery. A camera needs a tripod. Do not use a bright torch, because it disturbs others.",
    },
    'winter-sports': {
      coversTitle: 'Skiing and snow sports in Lapland',
      covers: "You can ski downhill at Levi, Ylläs, Saariselkä, Ruka, Pyhä, Luosto, Suomu and Ounasvaara in Rovaniemi. You can also cross-country ski, go snowshoeing and ride a fat bike.",
      whenToGo: 'Ruka and Levi usually open slopes as early as October. In most places you can ski from November or December to April. March and April have plenty of snow and daylight.',
      chooseTitle: 'Choosing a resort',
      choosing: 'Levi is fifteen minutes from the airport and has the most nightlife. Ylläs has long slopes and many ski trails. In Ruka you stay next to the slopes. Pyhä suits families. Ounasvaara is easy to reach from the centre of Rovaniemi, and Suomu is quiet.',
      bring: "You can rent skis or a board at every resort. Bring goggles and a face cover, because it is windy on the fell. Check the condition of the ski trails before you go.",
    },
    wellness: {
      coversTitle: 'Sauna and Arctic wellness',
      covers: 'The smoke sauna at Kiilopää is heated for hours, and the steam is soft. After the sauna you can dip in the ice hole. For floating you get a survival suit and stay dry among the ice.',
      whenToGo: "You can go to the sauna all year. The ice hole and floating are in winter. The smoke sauna is open only at certain times, so check them before you go.",
      chooseTitle: 'Choosing a sauna experience',
      choosing: 'Choose the smoke sauna if you want to try the old way of taking a sauna. You do not have to go in the ice hole. Choose floating if you want to be in icy water but stay dry.',
      bring: 'Bring a swimsuit and a towel. You can often rent them. Ask if people wear swimsuits in the sauna. Allow time to cool down.',
    },
    culture: {
      coversTitle: 'Sámi heritage, Santa and the Arctic story',
      covers: "In Inari you can visit the Sámi museum Siida, and in Levi Samiland. Rovaniemi has Santa Claus Village, SantaPark and Arktikum. In winter you can visit a snow village.",
      whenToGo: 'Museums are open all year, but Siida is closed on Sundays from October to May. SantaPark is open until 23 January 2027 and again from 2 July to 14 August 2027. Snow villages are open from December to April. In Tankavaara you can pan for gold, and you can visit the Lampivaara amethyst mine in summer and winter.',
      chooseTitle: 'Choosing a cultural visit',
      choosing: 'If you want to learn about the Sámi, go to Siida and visit a reindeer family in Inari. With children go to Santa Claus Village or SantaPark. Arktikum tells about the northern lights and life in the north.',
      bring: 'Allow at least half a day for Siida. It is below zero inside a snow village, so keep your outdoor clothes on. In Tankavaara you can keep the gold you find. In Lampivaara you can keep one amethyst.',
    },
    summer: {
      coversTitle: 'Lapland in the light months',
      covers: 'You can hike in national parks, from short routes to the 81 km Karhunkierros. You can paddle on Lake Inari at night, ride a mountain bike in Levi and play golf while the sun does not set.',
      whenToGo: 'Summer is from June to August. At Midsummer the sun does not set. Cloudberries ripen in late July. September has autumn colours and few mosquitoes, and you may see the northern lights again.',
      chooseTitle: 'Choosing a summer trip',
      choosing: 'You can go on a day hike from the village without a permit. For a long hike you need a map and a plan. Wilderness huts are free, but you cannot book them. Take a guide for rafting and your first paddling trip.',
      bring: 'There are most mosquitoes in July. Bring repellent and a head net. Bring a sleep mask, because the nights are light. Your shoes should be waterproof, because boardwalks can be wet.',
    },
    food: {
      coversTitle: 'Eating in the north',
      covers: "In a kota hut the food is cooked over an open fire. There is often reindeer, fish and bread. You can also pick berries and mushrooms with a guide. At Kukkolankoski you can eat whitefish caught in the rapids.",
      whenToGo: "You can eat by the fire all year. Berries start in July and mushrooms in August. Whitefish is caught at Kukkolankoski in summer.",
      chooseTitle: 'Choosing a food experience',
      choosing: 'At a kota dinner everyone usually eats the same food, and it takes a few hours. On a berry trip the guide tells you what is safe to eat. You do not need to be fit for either.',
      bring: "Tell them about allergies when you book. Dress warmly, because a kota is cold if you sit far from the fire. You can pick berries and mushrooms in the forest without a permit.",
    },
    fishing: {
      coversTitle: 'Fishing across three kinds of water',
      covers: "In winter you can ice fish on a lake. In summer you can fish for salmon in the Tornionjoki river, but you need a permit. In Kirkenes, Norway, you can go fishing for king crab. Permits and rules are in our fishing guide.",
      whenToGo: "You can ice fish from December to April. Salmon fishing is allowed only for part of the summer, and the dates are set every year. King crab trips run in summer and winter.",
      chooseTitle: 'Choosing a fishing trip',
      choosing: "An ice fishing trip is the easiest. The guide makes the hole, brings the gear and often serves food by the fire. Salmon fishing needs a permit and experience. On a king crab trip you travel by boat or snowmobile and eat the crab at the end.",
      bring: 'On a guided trip you get the gear. If you fish on your own, check the rules before you go. They change every year. Without a guide, go on the ice only if you know it is safe.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'How the ten destinations differ',
      lead: 'Rovaniemi has the most tours, and you can get there by plane and night train. In Levi and Ruka you stay close to the slopes. Ylläs and Saariselkä are quieter. In Inari you can learn about Sámi culture. Posio, Tornio and Kemijärvi are good if you want to avoid crowds.',
      note: "Distances are long. It can be a two-hour drive between two places. On a short holiday choose one place. In a week you have time for two.",
    },
    catList: {
      leadTitle: 'Choosing by activity instead of by place',
      lead: 'Choose the activity first and then the place. Each page tells you when the tours run, how they differ and what to bring.',
      note: 'There is snow and ice from November to April. You can hike and paddle from June to August. You may see the northern lights from September to April. Bears are watched in summer.',
    },
  },
};

export default guides;
