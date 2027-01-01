import type { SectionCopy } from './types'
import uusi from './kalastus/en'

const en: SectionCopy = {
  nav: {
    home: 'Home',
    destinations: 'Destinations',
    categories: 'Categories',
    about: 'About',
    fishing: 'Fishing',
    bookCta: 'Browse tours',
    bookCtaShort: 'Browse tours',
    allDestinations: 'All destinations →',
    allCategories: 'All categories →',
  },
  hero: {
    h1: "Book Lapland activities and tours.",
    sledLine: "Drive the sled yourself.",
    eyebrowWinter: "Winter in Finnish Lapland",
    leadWinter: "Huskies, snowmobiles, northern lights and saunas. A local company runs your tour.",
    eyebrow: 'Summer in Finnish Lapland',
    lead: "Hike, paddle and visit a smoke sauna while the sun does not set. A local company runs your tour.",
    primaryCta: 'Browse tours',
    secondaryCta: 'Choose a destination',
    stayNearby: 'Stay nearby',
    stayNearbyDesc: 'Hotels and cabins',
    rentCar: 'Rent a car',
    rentCarDesc: 'From Rovaniemi airport',
    auroraTours: 'Aurora tours',
    auroraToursDesc: 'By bus, snowmobile or on foot',
    allCategories: 'All categories',
    allCategoriesDesc: 'Nine topics',
    huskyReindeer: "Husky and reindeer",
    huskyReindeerDesc: "Ride a sled or visit a farm",
    snowmobileTours: "Snowmobile safaris",
    snowmobileToursDesc: "A guide rides ahead",
    summerAdventures: "Summer adventures",
    summerAdventuresDesc: "Hiking, paddling and fishing",
    scrollAria: 'Scroll to categories',


  },
  summerBand: {
    eyebrow: "Summer tours",
    h2: 'What to do in Lapland in summer',
    lead: 'In June and July it is light all night. You can hike, paddle and fish. September has autumn colours. Book July tours early.',
    bookCta: 'Browse tours',
    browseCta: 'Read the summer guide',
    imageKicker: 'Summer',
    imageH3: 'See summer tours',
    highlights: [
      { title: 'Fell hiking', body: 'Pallas-Yllästunturi, Karhunkierros and the Hetta to Pallas trail.' },
      { title: 'Paddling', body: 'On Lake Inari you can paddle at night too.' },
      { title: 'Salmon fishing', body: 'On the Tornionjoki in June and July. You need a permit.' },
      { title: 'Trips at night', body: 'Take photos, walk or cycle while the sun does not set.' },
    ],
    gygTitle: "Popular tours now",
    gygEyebrow: 'You can book now',
  },
  destPicks: {
    kicker: "Our choices",
    h2: (n, place) => `${['', '', '', 'Three', 'Four', 'Five', 'Six'][n] || n} tours we checked in ${place}`,
    lede: (date) => `We opened the page of each trip on ${date} to make sure it is still on sale. Prices and free dates are on the partner's page, so we do not print them here.`,
    cta: "Check availability",
    disclosure: "We get a commission if you book through the link. The price is the same for you.",
  },
  hotelsStrip: {
    kicker: 'Where to stay',
    h2: "Stays in Lapland",
    lead: "See glass igloos, cabins and hotels. Compare prices for your dates.",
    compareCta: 'Compare Lapland hotels',
    lodging: [
      { name: 'Glass Igloos', blurb: 'You see the sky from your bed.' },
      { name: 'Lakeside cabins', blurb: 'Many have their own sauna and jetty.' },
      { name: 'Next to the slopes', blurb: 'Levi, Ylläs, Saariselkä, Pyhä and Ruka.' },
      { name: 'City hotels', blurb: 'In Rovaniemi, Kemi and Ivalo.' },
      { name: 'Cabins with a smoke sauna', blurb: 'The sauna is dark and hot, and the steam is soft.' },
    ],
    comparePrices: 'Compare prices',
  },
  bookingCta: {
    eyebrow: "Services from separate companies",
    heading: "Stays and car rental in Lapland",
    blurb: "You book the cabin from Lomarengas and the car from DiscoverCars. LaplandVibes does not organise trips. Your contract is directly with the company.",
    activities: 'Activities',
    activitiesDesc: 'Huskies, snowmobiles, northern lights and ice fishing. You get confirmation at once from GetYourGuide.',
    browseTours: 'Browse tours',
    stayNearby: 'Stay nearby',
    stayNearbyDesc: "Glass igloos, cabins and hotels.",
    compareHotels: "Compare places to stay",
    rentCar: 'Rent a car',
    rentCarDesc: 'From Rovaniemi, Kittilä, Ivalo and Kemi airports. Winter tyres are included.',
    findBestPrice: 'Compare prices',
    disclaimer: 'This page has partner links. We get a commission if you book through them. The price is the same for you.',
  },
  newsletter: {
    eyebrow: 'The #LaplandVibes newsletter',
    h2: 'Find out when to book tours',
    lead: 'We tell you when to see the northern lights and which tours fill up first. We write when there is news.',
    benefits: [
      { title: 'Northern lights', body: 'Which months are good and how to read the forecast.' },
      { title: 'What is open now', body: 'When huskies, snowmobiles and saunas are open.' },
      { title: 'New tours', body: 'What is new and when you can book it.' },
    ],
    emailPlaceholder: 'Your email address',
    subscribeBtn: 'Subscribe',
    subscribingBtn: 'Subscribing…',
    successTitle: 'Now confirm your subscription.',
    successBody: 'We sent you an email. Open it and click the link.',
    alreadyTitle: 'You are already subscribed',
    alreadyBody: 'You get a letter when there is news.',
    footnote: 'You can unsubscribe at any time.',
    errorFallback: 'The subscription did not go through. Please try again.',
  },
  activityCard: {
    findBook: 'See and book',
    browseTours: 'Browse tours',
    planVisit: 'Read more',
  },
  home: {
    metaTitle: "Lapland Activities and Tours",
    metaDescription: "Snowmobile safaris, husky sledding, aurora hunts and smoke saunas in Rovaniemi, Levi, Ylläs, Saariselkä and six more destinations.",
    ogTitle: 'LaplandActivities · Hand-Picked Arctic Experiences',
    categoriesKicker: 'What to Do',
    categoriesH2: 'Choose Your Adventure',
    categoriesLead: "Choose a topic to see tours and tips.",
    activitiesLabel: 'activities',
    viewAllCategories: 'View all categories',
    gygTitle: 'Well-reviewed tours',
    gygEyebrow: 'Bookable now',
    featuredKicker: 'We recommend',
    featuredH2: 'Top Experiences',
    seeAllTours: 'See all tours',
    seasonsKicker: 'Seasons',
    seasonsH2: 'Four Seasons of Adventure',
    seasonsLead: 'Each season has different things to do.',
    seasons: [
      { name: 'Winter', months: 'Nov – Mar', blurb: 'Plenty of snow and dark evenings. Go snowmobiling and husky sledding and look for the northern lights.', temp: '-15 to -5°C' },
      { name: 'Spring', months: 'Apr – May', blurb: 'Still snow, but bright days. Ski and see reindeer calves in May.', temp: '-5 to +5°C' },
      { name: 'Summer', months: 'Jun – Aug', blurb: 'The sun does not set. Hike, paddle, fish and cycle.', temp: '+10 to +25°C' },
      { name: 'Autumn', months: 'Sep – Oct', blurb: 'Autumn colours in September. Pick berries and mushrooms and see the first northern lights.', temp: '+5 to -5°C' },
    ],
    destinationsKicker: 'Where to Go',
    destinationsH2: 'Destinations',
    viewAll: 'View all',
    activitiesShort: 'activities',
  },
  relatedSites: {
    kicker: 'Our other sites',
    h2: 'What else do you need for your trip?',
    lead: 'These sites help you find a place to stay and more information.',
    links: [
      { pre: 'If you want to go husky sledding, read the', anchor: "husky safari guide", post: '. It compares farms and prices.' },
      { pre: 'If you want to ride a snowmobile, see', anchor: 'snowmobile safari routes & prices', post: 'in Lapland.' },
      { pre: 'If you want to ski, see', anchor: 'where to ski in Lapland', post: '.' },
      { pre: 'If you want to be in nature, read about', anchor: 'northern lights & national parks', post: '.' },
      { pre: 'Before you book tours, see', anchor: 'where to stay in Lapland', post: '. You can choose igloos, cabins or hotels.' },
    ],
  },
  faq: {
    kicker: 'Good to know',
    h2: 'Lapland activities, answered',
    lead: 'These are the questions travellers ask most.',
    items: [
      {
        q: 'What activities can you do in Lapland?',
        a: 'In winter you can go husky, reindeer and snowmobile riding, ski, ice fish and look for the northern lights. In summer you can hike, paddle, fish and pan for gold. Saunas and museums are open all year.',
      },
      {
        q: 'When should I come to Lapland?',
        a: 'Come from November to March for snow and northern lights. Come from June to August for hiking and paddling. April has snow and plenty of light. September has autumn colours and northern lights.',
      },
      {
        q: 'How much do Lapland activities cost?',
        a: 'It depends on the tour and its length. A short reindeer ride or a bus tour is the cheapest. A long husky or snowmobile tour costs more, but overalls, boots and a guide are often included. You see the price before you pay.',
      },
      {
        q: 'Are Lapland activities suitable for young children?',
        a: 'Many do. A short reindeer ride, a husky farm, sledging and Santa Claus suit small children. On a snowmobile tour children sit in a sled, and there is an age limit for the driver. A northern lights trip can be long and cold. Check the age limit before you book.',
      },
      {
        q: 'Do you need to book Lapland activities in advance?',
        a: 'Yes. At Christmas, New Year and in February and March husky and snowmobile tours fill up. At other times you often find a place a few days ahead.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Lapland Activities by Type',
    metaDescription: 'Browse Arctic activities by category. Adventure, animal experiences, northern lights, winter sports, wellness, culture, summer adventures and food experiences.',
    kicker: 'What to Do',
    h1: 'Lapland Activities by Type',
    lead: "Choose a topic to see tours and tips.",
    activitiesLabel: 'activities',
    exploreAdventures: 'See tours',
    explore: 'See',
    gygTitle: 'Browse Lapland tours',
    gygEyebrow: 'Across all categories',
  },
  categoryPage: {
    notFoundH1: 'Category Not Found',
    backCategories: '← Back to Categories',
    allCategoriesNav: 'All Categories',
    activitiesCount: (n) => `${n} activities`,
    comingSoon: 'There are no tours on this topic yet.',
    gygTitlePrefix: 'Popular tours,',
    gygEyebrow: 'Book on GetYourGuide',
    browseOthers: 'Browse other categories',
    allCategoriesLink: 'All categories →',
  },
  destinationsIndex: {
    metaTitle: 'Destinations in Lapland & Kuusamo',
    metaDescription: 'Tours and activities by destination. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio and Tornio. Pick where you are going.',
    kicker: 'Where to Go',
    h1: 'Destinations',
    lead: 'Choose a place to see what to do there and how to get there.',
    activitiesLabel: 'activities',
    explore: 'See',
    gygTitle: 'Bookable tours across Lapland',
    gygEyebrow: 'Across all destinations',
  },
  destinationPage: {
    notFoundH1: 'Destination Not Found',
    backDestinations: '← Back to Destinations',
    allDestinationsNav: 'All Destinations',
    bookActivitiesIn: 'Browse {dest} tours',
    stayIn: 'Stay in',
    activitiesShort: 'activities',
    mustDoKicker: 'We recommend',
    mustDoH2: "Our pick in this destination",
    localKicker: 'Good to know',
    localH2: 'Insider tips',
    operatorsLabel: 'Companies that run tours',
    gygTitlePrefix: 'Bookable',
    gygTitleSuffix: 'tours',
    gygEyebrow: 'Bookable now',
    allActivitiesKicker: 'All Activities',
    thingsToDoIn: 'Things to Do in',
    moreSoon: 'More tours coming,',
    sleepInPrefix: 'Sleep in',
    sleepInBlurb: 'Glass igloos, cabins and hotels. Compare prices on Sembo.',
    compareHotels: "Compare places to stay",
    driveYourself: 'Rent a car',
    driveYourselfBlurb: 'Distances are long, and a car makes it easier. Compare rental companies at the nearest airport.',
    findBestPrice: 'Compare prices',
    keepExploringKicker: 'Read more',
    otherDestinationsH2: 'Other Destinations',
    allDestinations: 'All destinations',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Go to Santa Claus Village in the morning. The queues are shorter then.', icon: '🎅' },
        { tip: 'You can cross the Arctic Circle for free. A certificate costs a few euros at the tourist information.', icon: '📜' },
      ],
      levi: [
        { tip: 'Hullu Poro has concerts and is busy at weekends.', icon: '🍺' },
        { tip: 'Many slopes have lights, so you can also ski in the evening.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'The villages are small, so the sky is dark. The northern lights show well.', icon: '✨' },
        { tip: 'Choose Äkäslompolo if you want quiet. Ylläsjärvi has more nightlife.', icon: '🏔️' },
        { tip: "There are about 300 km of ski trails. March is a good time to ski, because the days are long.", icon: '🎿' },
      ],
      saariselka: [
        { tip: 'The smoke sauna at Kiilopää is open at certain times. Check them before you go.', icon: '🧖' },
        { tip: 'In Tankavaara you can pan for gold. You keep everything you find.', icon: '🥇' },
        { tip: 'The wilderness huts in the national park are free. You cannot book them.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Allow half a day for the Sámi museum Siida.', icon: '🏛️' },
        { tip: 'Boat trips on Lake Inari run only from June to September.', icon: '⛵' },
        { tip: 'Cloudberries ripen in late July. You find them along the Pielpajärvi trail.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Book a bear hide months ahead.', icon: '🐻' },
        { tip: "The Little Bear's Ring trail is 12 km long. You can walk it in a day.", icon: '🥾' },
        { tip: "You can ski in Ruka as early as October.", icon: '⛷️' },
      ],
      posio: [
        { tip: 'The trees on Riisitunturi are covered in thick snow from January to March.', icon: '🌲' },
        { tip: 'It is a walk of about 3 km to the frozen waterfalls in Korouoma.', icon: '🧊' },
        { tip: 'At the Pentik factory shop you can buy tableware for less.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'The icebreaker Sampo sails only from December to April. Book early.', icon: '🚢' },
        { tip: "There is a snow park in the SnowCastle area in winter. The indoor snow hall is open all year.", icon: '❄️' },
        { tip: 'At Green Zone Golf you play in Finland and Sweden during one round.', icon: '⛳' },
        { tip: 'In Sweden the time is one hour behind Finland. Check the shop opening hours.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'In winter a snow train takes you to the amethyst mine. In summer you walk.', icon: '💎' },
        { tip: 'The stairs in Isokuru are open only in summer. In winter the route goes via Uhriharju.', icon: '🥾' },
        { tip: 'Pyhä has bigger slopes and more restaurants. Luosto is quieter.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'One night train a day runs all the way to Kemijärvi.', icon: '🚂' },
        { tip: 'There are big wooden sculptures in the streets all year.', icon: '🪵' },
        { tip: 'The slopes at Pyhä are 50 km away.', icon: '⛷️' },
      ],
    },
  },
  about: {
    metaTitle: "Who I am and how I choose Lapland tours",
    metaDescription: "I'm Vesa Pesola and I run LaplandActivities. Here's how Lapland tours get onto the site, how you book them and how I earn commission.",
    eyebrow: "About the site",
    h1: "Who's behind LaplandActivities",
    lead: "On this site you can see what there is to do in Lapland and who you can book each tour with.",
    whoH2: "Who I am",
    whoBody: "I'm Vesa Pesola. Lapland is well worth visiting and deserves to be sold to the world just as well, and that's why I make this site. I travel north to see places with my own eyes, most recently in July and October. The site is published by LaPeso Oy, a company I founded.",
    howH2: "How a tour gets onto the site",
    howItems: [
      "Every tour has a named provider and can be booked. I also show free public places, such as national parks.",
      "I check each tour's season, duration and what's included on the provider's or GetYourGuide's page before I add it here.",
    ],
    earnH2: "How I make money",
    earnBody: "When you book through my link on GetYourGuide, Sembo, Lomarengas, Trip.com or DiscoverCars, I earn a commission. You pay the same price as on the partner's own site. Companies can also buy advertising space, and ads are labelled. Commission doesn't decide the order of the tours.",
    earnLocal: "When you book a local company's tour through my site, the company pays me a commission.",
    notH2: "What I don't do",
    notItems: [
      "I don't organise or sell tours. Booking and cancellation terms come from the provider or the booking service.",
      "I don't decide on changes or refunds. Contact whoever you booked with.",
      "I don't sell your email address. You can unsubscribe from the newsletter with one click.",
    ],
    factsH2: "Company details",
    facts: [
      { label: "Publisher", value: "LaPeso Oy" },
      { label: "Business ID", value: "3309136-7" },
      { label: "Country", value: "Finland" },
      { label: "Email", value: "info@laplandvibes.com" },
    ],
    contactH2: "Get in touch",
    contactBody: "Whether you're a traveller, a tour provider or a partner, write to info@laplandvibes.com. I reply in Finnish or English.",
    termsLead: "The full affiliate disclosure and our editorial standards are in our",
    termsLink: "Terms of Use",
    termsAfter: ".",
    backHome: "Back to home",
    methodLink: "How I compare tours",
  },
  trust: {
    "toggle": "Details and who the tour is not for",
    "operator": "Operator",
    "price": "Price",
    "duration": "Duration",
    "age": "Age",
    "group": "Group size",
    "notFor": "Not for",
    "notStated": "not stated",
    "priceAged": "see the price on the operator's site",
    "priceRead": "Price checked on {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} per adult (ages 13–99) for departures between {from} and {to}", "range": "{price} per adult (ages 13–99) depending on the date, for departures between {from} and {to}" },
      "ruk-husky": { "one": "{price} per person for departures between {from} and {to}", "range": "{price} per person depending on the date, for departures between {from} and {to}" },
      "yll-snowmobile": { "one": "{base} with two people on a snowmobile. Riding alone costs {extra} more" },
      "yll-aurora-hunt": { "one": "{base} base price" }
    },
    "source": "Source: the operator's own website, {host}, read on {date}.",
    "bookingNote": "The button opens GetYourGuide. The price there can differ from the operator's own price.",
    "methodLink": "How we compare",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 hours in total, about 2 hours on the snowmobile",
        "age": "At least 6 years. The driver must be 18 and have a B driving licence. Under-15s sit in the guide's sled. From 15 you can ride as a passenger if you are at least 140 cm tall. Under-18s must have an adult with them.",
        "group": "Up to 8 guests. Two people share a snowmobile",
        "notFor": [
          "Children under 6",
          "Pregnant guests and people with back or neck problems",
          "Driving without a B licence or under 18",
          "You, if you want to be certain of seeing the northern lights. The operator does not promise them",
          "You, if you do not want to pay for damage. The driver pays up to €950 per snowmobile. Extra cover removes this"
        ]
      },
      "lev-husky-safari": {
        "duration": "About 3 hours. Transport leaves from the centre of Levi, Hissitie 11, and returns there",
        "age": "At least 4 years. From 13 you pay the adult price.",
        "group": null,
        "notFor": [
          "Children under 4",
          "You, if you want your own sled for the same price. Two people share a sled and change places. Driving alone costs more",
          "You, if you want to book for the same day. Book by 18:00 the day before"
        ]
      },
      "ruk-husky": {
        "duration": "2 hours, of which about 1 hour on the sled",
        "age": "An adult drives the team. Children and teenagers sit in the sled. The child ticket is for ages 1–14",
        "group": "4–10 people",
        "notFor": [
          "People who are not fit enough to drive the dogs",
          "Children and teenagers who want to drive",
          "You, if the tour must run for certain. If there are fewer than 4 guests, it is cancelled and you get your money back",
          "People without winter clothes. Clothes are not included"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 hours, including about 4–5 hours of driving",
        "age": "At least 13 years. The driver must be 18 and have a B driving licence. Anyone at least 140 cm tall pays the adult price.",
        "group": "At least 2 adults. No maximum is given",
        "notFor": [
          "Children under 13",
          "Pregnant guests and people with a weak back or joints",
          "Driving without a B licence or under 18",
          "You, if you do not want to pay for damage. You pay up to €990 per snowmobile. With a €20 insurance you pay up to €150"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 hours, about 200 km by bus",
        "age": null,
        "group": null,
        "notFor": [
          "You, if you want to be certain of seeing the northern lights. The operator does not promise them",
          "Small children, because you are outside for a long time and the tour ends late. Parents decide"
        ]
      }
    },
    "page": {
      "metaTitle": "How we compare Lapland tours, sources and dates",
      "metaDescription": "Every figure on a checked tour comes from the operator's own page, with the date we read it. What “not stated” means, how we order tours and how we make money.",
      "breadcrumb": "How we compare",
      "eyebrow": "How we do it",
      "h1": "How we compare tours",
      "lead": "Next to every figure we say where and when we read it.",
      "sections": [
        {
          "q": "Where do the figures come from?",
          "a": "From the operator's own website, read on the date shown.",
          "body": [
            "We check who runs the tour. From the company's own site we read the price, length, age limit and group size.",
            "The address and date are next to the figures. If the company's site does not give a detail, we leave it out."
          ]
        },
        {
          "q": "What does “not stated” mean?",
          "a": "The operator does not say it on their own page.",
          "body": [
            "The card then says “not stated”. We do not guess.",
            "Ask the company before you book."
          ]
        },
        {
          "q": "Why does the price sometimes disappear?",
          "a": "We show a price for only seven days.",
          "body": [
            "Prices change often. After a week we remove the figure and send you to the company's site.",
            "You pay the price shown on GetYourGuide. It can differ from the company's own site."
          ]
        },
        {
          "q": "How do you decide who a tour is not for?",
          "a": "We read it in the operator's terms.",
          "body": [
            "The terms give age limits, driving licence, health and group size. If the operator only advises, we say it is advice.",
            "We do not add limits of our own."
          ]
        },
        {
          "q": "How is the order decided?",
          "a": "Tours for this season come first. Our commission does not affect the order.",
          "body": [
            "Our team decides the order of the tours.",
            "A paid card is marked as a partner. Its place is always after the first tour."
          ]
        },
        {
          "q": "How do you earn money?",
          "a": "We get a commission when you book through our link.",
          "body": [
            "GetYourGuide pays the commission. You pay the same price as everyone else.",
            "The commission does not change the figures or what we write."
          ]
        }
      ],
      "correctionH2": "Is a detail about your tour wrong?",
      "correctionA": "Tell us, and we will check it against your own page.",
      "correctionPre": "Send the tour name, the correct detail and a link to your page to ",
      "correctionPost": ". We check it and correct the card.",
      "correctionForm": "You can also use the form “Spotted an error?” at the bottom of the page.",
      "checkedH2": "Tours with checked facts",
      "checkedLead": "The figures for these tours are read from the operator's own site.",
      "backHome": "Back to home"
    }
  },
  fishing: {
    uusi,
    chooser: { kicker: 'Pick your way', ice: 'Ice fishing', iceSub: 'It is free and you do not need a permit. Bring a drill and a short rod.', rivers: 'Salmon & grayling rivers', riversSub: 'You need a permit. In summer 2026 salmon fishing was open on the Tornionjoki and closed on the Teno.', norway: 'Sea & king crab', norwaySub: 'At sea you can fish on your own. King crab only with a guide.' },
    metaTitle: 'Fishing in Lapland & the Arctic Ocean',
    metaDescription: "Ice fishing is free, salmon rivers like the Tornio need a permit, and king crab is caught in Norway with a guide. Rules, fees and official permit links.",
    verifyBanner: 'The rules change every year. Check the terms of your own permit before you fish. The sources are next to the texts.',
    readMore: 'Read more',
    hero: {
      eyebrow: 'Finnish Lapland, Arctic Norway',
      title: 'Fishing in Lapland & the Arctic Ocean',
      sub: 'Ice fishing is free and needs no permit. For salmon rivers you need a permit. King crab is caught in Norway with a guide. Here you see the rivers, fees and rules.',
      ctaBook: 'Book a guided ice-fishing trip',
      ctaRules: 'Licences & rules →',
      trustLine: 'The information is from eräluvat.fi, fiskeridir.no and the Finnish Ministry of Agriculture and Forestry. Check the rules for your own place before you go.',
    },
    eyebrows: {
      eco: 'Fish stocks',
      freshwater: 'Rivers and lakes',
      legal: 'Permits',
      liability: "Rules for 2026",
      explore: 'Read more',
    },
    imageAlts: {
      river: 'A wide salmon river in Lapland in the midnight sun',
      ice: 'A fishing hole and a drill on a frozen lake in Lapland',
      kingCrab: 'Crab pots on a wooden pier by a snowy fjord in Norway',
    },
    eco: {
      title: 'The fish come first',
      lead: 'Some rivers have too few salmon. That is why fishing there is banned or strictly limited.',
      stories: [
        {
          title: 'Too few salmon in the Teno',
          body: 'The Teno used to be one of the biggest salmon rivers in the world. Salmon declined so much that Finland and Norway banned salmon fishing in 2021. The ban continued in summer 2026. The rules for summer 2027 have not been decided yet. In summer 2026 you could fish for grayling and whitefish with a permit.',
        },
        {
          title: 'Pink salmon does not belong here',
          body: 'Pink salmon is a Pacific fish. It was brought to Russia in the 1950s and now swims up the Teno and Näätämö rivers in odd years. In Finland it is an alien species. If you catch one, do not release it. Report your catch.',
        },
        {
          title: 'King crab spread to Norway',
          body: 'King crab was brought to the Barents Sea from the Pacific, and it spread along the Norwegian coast. In the east a quota limits the catch. In the west it can be caught freely, so it does not spread further.',
        },
        {
          title: 'Salmon are back in the Tornionjoki',
          body: 'The Tornionjoki flows freely without dams. That is why the salmon have recovered. In summer 2026 each person could keep no more than two salmon in the whole season.',
        },
      ],
    },
    firstThings: {
      title: 'Two things to sort out first',
      body1: 'If you fish with a lure, are 18 or older and were born in 1959 or later, you pay the national fishing fee. In 2026 and 2027 it is €47 a year, €16 a week or €6 a day. Others do not pay it. The fee lets you fish with a lure and one rod. For rapids, special sites and several rods you also need a permit.',
      body2: 'You can angle and ice fish without a fee or a permit. This does not apply to rapids in salmon rivers or to closed areas. Minimum sizes differ between the south and the north of Lapland. Check your place on the map.',
      feeLink: 'Pay the fishing fee at eräluvat.fi',
      mapLink: 'See restrictions on the map at kalastusrajoitus.fi',
    },
    rivers: {
      title: 'The rivers',
      lead: 'Here are six places. The figures are from summer 2026, and they are set again every year. Check them from the link on the card before you fish.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Rules for 2027 to come',
          body: 'In summer 2026 you could fish for salmon here while it was banned on the Teno. The river is on the border between Finland and Sweden. Pello, Kolari, Muonio and Enontekiö have good spots. In summer 2026 salmon fishing was open from 8 June to 25 August, with stricter rules from 16 August.',
          crNote: 'Release every trout. When you have caught two salmon, stop fishing for salmon.',
          officialLabel: 'Buy a permit, eräluvat.fi area 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Rules for 2027 to come',
          body: 'The rules for summer 2027 have not been decided yet. In summer 2026 salmon fishing was banned, but you could fly fish for grayling, whitefish and trout. The permit cost €20 a day. Buy it only at tenonkalaluvat.fi.',
          crNote: 'You may not keep salmon or Arctic char. If you catch a salmon by accident, release it at once.',
          officialLabel: 'Buy a permit, tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Grayling & trout',
          body: 'The river runs about 300 km from Enontekiö to Rovaniemi. You can catch grayling and trout here, but not salmon. You may not angle or ice fish in the rapids without a permit. You need the national fee and a Metsähallitus permit.',
          crNote: 'Trout are protected from 1 September to 30 November. Grayling are protected from 1 April to 31 May in the southern part of the river, south of 67°N.',
          officialLabel: 'Buy a permit, eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Grayling and trout, closed on Mondays',
          body: 'The river flows into Lake Inari, and people also pan for gold here. In summer 2026 fishing was open between Toloskoski and Appisjokisuu from 17 June to 31 August. Fishing was banned on Mondays.',
          crNote: 'If a trout has an adipose fin and is under 50 cm, release it. Trout are protected from 1 September to 30 November.',
          officialLabel: 'Buy a permit, eräluvat.fi area 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Salmon & trout',
          body: 'A salmon river in southern Lapland. You can keep one salmon a day and no more than three salmonids in total. In summer fishing is banned from Monday 19:00 to Tuesday 19:00. In autumn the river is closed from 1 September to 30 November.',
          crNote: 'Keep only what you eat. Release the rest.',
          officialLabel: 'Read the rules, simojoki.com',
        },
        {
          name: 'Wilderness rivers',
          badge: 'Grayling and trout',
          body: 'Lutto and Suomujoki are in the Urho Kekkonen National Park area. Käkkälö and Pöyris are in the upper Ounasjoki. You have to walk there. Only fly fishing is allowed, with a Metsähallitus permit. Check the permit area before you go.',
          crNote: 'There are few fish, and they grow slowly. Release most of them.',
          officialLabel: 'Buy a permit, eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'The lakes',
      body: "Lake Inari is Finland's third-largest lake. You can catch grayling, perch and whitefish. Arctic char must be at least 45 cm. The lake is big and windy, so go with a guide. Ounasjärvi and the lakes in Levi are easier. You can ice fish on all of them for free.",
    },
    tornioBox: {
      title: 'Tornio salmon, before you cast',
      facts: [
        { value: "8 Jun–25 Aug", label: "Salmon fishing in summer 2026, start at 19:00" },
        { value: "1", label: "salmon a day" },
        { value: "2", label: "salmon in the whole summer" },
        { value: "50 cm", label: "salmon minimum size" },
      ],
      items: [
        { label: "Two salmon caught", text: "You must stop fishing for salmon this year." },
        { label: "Weekly closure", text: "From Sunday 19:00 to Monday 19:00." },
        { label: "16–25 Aug", text: "Use only a fly or a lure and a barbless hook. Release a salmon over 65 cm at once." },
        { label: "Trout", text: "Release every trout, alive or dead." },
        { label: "Grayling", text: "At least 35 cm on the whole river. Protected 1 April–31 May." },
        { label: "From a boat", text: "No more than four rods. You may not use a gaff." },
        { label: "Catch report", text: "Report within 14 days. Include the fish you released." },
        { label: "Permits", text: "You need the area 2502 permit and the national fee." },
      ],
      verifyLine: 'These rules were made for summer 2026 and are in force until 31 May 2027. The rules for summer 2027 are set in spring. Check them at eräluvat.fi before your trip.',
      ctaStay: 'See places to stay in Pello',
    },
    iceFishing: {
      title: 'Ice fishing, the easy way in',
      body: 'Ice fishing is easy. You need one short rod, and you pay nothing. It suits all ages. You may not ice fish in rapids or closed areas. If you use several rods or a net, you need a permit. In Lake Inari, Ounasjärvi and the lakes in Levi you can catch perch, whitefish and grayling.',
      safetyTitle: 'Is the ice safe',
      safetyBody: 'The ice is weak near river mouths, rapids and on reservoirs. Measure the ice before you walk. On a big lake go with a guide. Do not go on the ice alone.',
      cta: 'Book a guided ice-fishing trip',
    },
    licenses: {
      title: 'Licences & permits',
      fee: 'In 2026 and 2027 the national fee is €47 a year, €16 a week or €6 a day. It is paid by everyone aged 18 or older who fishes with a lure. If you were born in 1958 or earlier, you do not pay. Keep the receipt with you.',
      freeRights: 'Angling, ice fishing and herring jigging are free for everyone. You may not do them in rapids or closed areas without a permit.',
      waterPermits: 'With the national fee you can fish with a lure and one rod. For rapids, special sites and several rods you need a separate permit. Permits for state waters are at eräluvat.fi. Elsewhere the local fishing association sells them. The Teno and the Tornionjoki have their own permits.',
      sizesTitle: 'How big the fish must be',
      sizes: [
        'Salmon 60 cm, in the northern Bothnian Bay 50 cm. Protected in rivers from 1 September to 30 November.',
        'Trout with an adipose fin 50 cm north of 67°N and 60 cm south of it. Fully protected at sea.',
        'Grayling 30 cm north of 67°N and 35 cm south of it. In the south protected from 1 April to 31 May.',
        'Pikeperch 42 cm. There is no minimum size for pike and perch.',
        'Arctic char 45 cm in Lake Inari. There is no minimum size for whitefish.',
        'The regional authority (elinvoimakeskus) can set a stricter limit for a river or lake. Then that limit applies.',
      ],
      alwaysCheck: 'See all restrictions and regional authority decisions on the map at kalastusrajoitus.fi.',
    },
    teno: {
      title: 'The Teno, in detail',
      body: 'The Teno is the border between Finland and Norway. Salmon fishing has been banned since 2021, and the decision is made every year. There is no decision for summer 2027 yet. Check tenonkalatalousalue.fi before your trip.',
      whatYouCan: 'In summer 2026 you could fly fish for grayling, whitefish and trout from 10 June to 10 August, and until 20 August in separately marked areas. The permit cost €20 a day for adults and €10 for under-18s. The national fee was also needed.',
      warnThirdParty: 'Buy the permit only at tenonkalaluvat.fi. Permits from other sites are not valid.',
    },
    norway: {
      title: 'Sea fishing and king crab across the border in Norway',
      seaBody: 'In Norway you can fish at sea for free with a rod or a hand line. You may not use nets or pots. You may not sell your catch. Cod must be at least 44 cm at sea and 55 cm near the coast. Halibut must be at least 84 cm, and halibut over 2 metres must be released. Stay 100 metres from fish farms and wear a life jacket.',
      exportTitle: 'Can you take the fish home',
      exportBody: 'You can eat the fish in Norway. You may take it home only if you fished with a registered company. The limit is 10 kg twice a year. You cannot take a trophy fish on top of the limit. The company gives you a document for the border. You must be at least 12 years old.',
      crabTitle: 'King crab only with a guide',
      crabBody: 'Visitors may not catch king crab on their own. Book a trip with a licensed company. They are in Kirkenes and Varanger. The guide tells you which crabs you can keep.',
      cta: 'See king crab trips',
      ribLabel: 'Boat trip in summer',
      carNote: 'If you drive to Norway in a rental car, ask the company for permission ahead. You may have to pay for it.',
    },
    gettingThere: {
      title: 'Getting there & renting a car',
      body: 'You need a car, because the rivers are far from the airports. Fly to Rovaniemi if you are going to the Tornionjoki. Fly to Kittilä for Kolari or Muonio. From Ivalo you can drive to Inari, Utsjoki and Kirkenes. Tell the rental company if you drive to Norway.',
      cta: 'Rent a car in Rovaniemi',
    },
    gear: {
      title: 'What to pack',
      body: 'In summer you need waders and mosquito repellent, because the water is cold all summer. In winter you need warm clothes, a drill and something to sit on. For ice fishing a short rod, a few lures and a thermos are enough.',
    },
    season: {
      title: 'Season at a glance',
      rows: [
        { period: 'Jan–Apr', what: 'The best time for ice fishing.' },
        { period: 'Apr–May', what: 'Grayling are protected in southern Lapland from 1 April to 31 May.' },
        { period: 'June', what: 'The rivers open. In 2026 salmon fishing started on the Tornionjoki on 8 June. Salmon fishing stayed banned on the Teno.' },
        { period: 'Jul–mid-Aug', what: 'The best time for salmon on the Tornionjoki and the Simojoki.' },
        { period: '16–25 Aug', what: 'On the Tornionjoki only a fly or lure and a barbless hook. Salmon over 65 cm must be released.' },
        { period: '1 Sep–30 Nov', what: 'Trout and salmon are protected in rivers.' },
        { period: 'Sources', what: 'Dates are from summer 2026, from eräluvat.fi, valtioneuvosto.fi and simojoki.com.' },
      ],
    },
    faq: {
      title: 'Fishing in Lapland FAQ',
      items: [
        {
          q: 'Do I need a licence to ice fish?',
          a: 'No, if you ice fish with one rod on an ordinary lake. You may not ice fish in rapids or closed areas. For a net or several rods you need a permit.',
        },
        {
          q: 'Can I fish for salmon on the Teno in 2027?',
          a: 'It has not been decided yet. Salmon fishing was banned in summer 2026, and Finland and Norway made that decision in spring. Check the 2027 rules at tenonkalatalousalue.fi before your trip.',
        },
        {
          q: 'How many salmon can I keep on the Tornio?',
          a: 'In summer 2026 you could keep one salmon a day and two in the whole summer. The salmon had to be at least 50 cm. Check the 2027 rules at eräluvat.fi.',
        },
        {
          q: 'Can I bring my catch home from Norway?',
          a: 'Yes, if you fished with a registered company. The limit is 10 kg twice a year. You may not take sea fish you caught on your own across the border.',
        },
        {
          q: 'Can I catch king crab myself?',
          a: 'No. Book a trip with a licensed company. They are in Kirkenes and Varanger.',
        },
        {
          q: 'Who pays the national fishing fee?',
          a: 'Everyone aged 18 or older who fishes with a lure. In 2026 and 2027 it is €47 a year, €16 a week or €6 a day. If you were born in 1958 or earlier, you do not pay.',
        },
        {
          q: 'Where can I fish for salmon in Lapland?',
          a: 'On the Tornionjoki and the Simojoki. In summer 2026 the Tornionjoki was open for salmon from 8 June to 25 August, with stricter rules from 16 August. Salmon fishing was banned on the Teno then. Check the new rules before your trip.',
        },
        {
          q: 'Why does the minimum size vary?',
          a: 'In the north fish grow more slowly. Grayling must be 30 cm north of 67°N and 35 cm south of it. Trout with an adipose fin must be 50 cm in the north.',
        },
      ],
    },
    crossLinks: [
      {
        title: 'All fishing tours',
        blurb: 'Trips for ice fishing, salmon and king crab.',
      },
      {
        title: 'Rivers and lakes of Lapland',
        blurb: 'Read about nature on LaplandNature.',
      },
      {
        title: 'Northern Norway',
        blurb: 'How to get to Kirkenes.',
      },
    ],
  },
  bearKuusamo: {
    metaTitle: "Bear Kuusamo, ethical bear watching in Finland",
    metaDescription: "Bear Kuusamo runs guided hides for wild brown bears in the border forests east of Kuusamo, on the edge of Lapland.",
    breadcrumb: 'Bear Kuusamo',
    partnershipLabel: 'Commercial partnership · Bear Kuusamo',
    anchorWatching: 'bear watching in Finland',
    anchorTour: 'bear tour in Finland',
    hero: {
      eyebrow: 'Wildlife, on the edge of Lapland',
      title: 'Bear Kuusamo, bear watching in Finland on the edge of Lapland',
    },
    intro: {
      para1: 'In the border forests east of Kuusamo, where the boreal forest runs unbroken towards the frontier, brown bears step out of the treeline in the long northern dusk. Bear Kuusamo has guided travellers into that quiet for more than twenty years. By its own account it is the oldest bear-watching operation in the Ruka–Kuusamo region and the northernmost in the country.',
      para2Pre: 'This is ',
      para2Post: ', not a zoo or a show. The hides stand in a protected stretch of forest that joins Paanajärvi National Park just across the Russian border. Founder Pekka Veteläinen and his guides work with Metsähallitus and researchers, and hide the food in changing spots so the bears forage and search the way they naturally would. The bears stay wild and unhabituated; you simply get a still, well-placed seat to watch them.',
    },
    hide: {
      title: 'A night in a hide',
      body: 'Seven timber hides sit at the forest edge, built to keep human sound and scent inside. Panoramic windows give watchers a clear view of the clearing, and photographers have dedicated camera openings with bean bags and video heads, so nobody shoots through glass. The main hide is wheelchair-accessible, and the toilets sit in their own separate rooms. From the windows you may see brown bears, and in spring a wolverine slipping past, white-tailed sea eagles overhead, and the ravens whose calls tell the guides a bear is close.',
    },
    treeCaption: 'A young brown bear climbs a pine near the hides.',
    ways: {
      title: 'Two ways to go',
      eveningLabel: 'Evening tour (about 4 hours, 6–10 pm)',
      eveningBody: 'A guided walk to the hide and the best-lit hours of the northern evening.',
      overnightLabel: 'Overnight tour',
      overnightBody: 'The evening extended until morning, and often the richer show. The night hours tend to bring out considerably more bears, from big males to, even at midsummer, a mother with her cubs, and on summer nights the bears go swimming.',
      season: 'Guiding and insurance are included, and the season runs 1 May to 30 September. Spring brings mothers with cubs, and at midsummer the sun does not set here at all, so you can watch and photograph bears right through the bright night. If the forest stays empty, the Original Bear Guarantee brings you back for another evening free.',
      bookingPre: 'Current prices, dates and availability are on ',
      bookingLink: "Bear Kuusamo's own booking page",
      bookingPost: '.',
    },
    where: {
      title: 'Where it is',
      pre: "Kuusamo sits in Finland's north-east, right against the Lapland border, among the fells and old-growth forests around Oulanka National Park. It is the natural base for a ",
      post: '. Fly to Kuusamo, or drive over from Ruka, and you are at the hides within the hour.',
    },
    cta: 'Book directly with Bear Kuusamo',
    imageAlts: {
      hero: 'A wild female brown bear with two cubs at the forest edge near Kuusamo. Photo: Piritta Paija / Bear Kuusamo',
      tree: 'A young wild brown bear climbing a pine tree near the Bear Kuusamo hides. Photo: Piritta Paija / Bear Kuusamo',
    },
    logoAlt: 'Bear Kuusamo',
    activityCardCta: 'Read about Bear Kuusamo',
    photoCredit: 'Photos: Piritta Paija / Bear Kuusamo',
    card: {
      eyebrow: 'Commercial partnership',
      title: 'Wild bear watching with Bear Kuusamo',
      blurb: 'The oldest bear hides in the Ruka–Kuusamo region, on the edge of Lapland. Evening and overnight tours, 1 May to 30 September.',
      cta: 'Read the guide',
    },
  },
  privacy: {
    metaTitle: 'Privacy Policy',
    metaDescription: 'How LaPeso Oy (LaplandActivities) processes personal data in newsletter sign-ups, analytics and affiliate cookies. GDPR and ePrivacy compliant.',
  },
  terms: {
    metaTitle: 'Terms of Use',
    metaDescription: 'Terms of use for laplandactivities.fi, covering content and licensing, affiliate disclosure, liability and editorial standards. Operated by LaPeso Oy, Finland.',
  },
  cookie: {
    metaTitle: 'Cookie Policy',
    metaDescription: 'Which cookies laplandactivities.fi sets, what they are used for and how to change your consent. GDPR and ePrivacy cookie disclosure from LaPeso Oy.',
  },
  notFound: {
    metaTitle: '404',
    h2: 'Page not found',
    body: 'The address is wrong or the page has been removed. Find tours on the home page.',
    backCta: 'Back to Home',
  },
};

// ---------- FINNISH ----------

export default en
