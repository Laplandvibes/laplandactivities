import type { SectionCopy } from './types'

const en: SectionCopy = {
  nav: {
    home: 'Home',
    destinations: 'Destinations',
    categories: 'Categories',
    about: 'About',
    fishing: 'Fishing guide',
    bookCta: 'Browse tours',
    bookCtaShort: 'Browse tours',
    allDestinations: 'All destinations →',
    allCategories: 'All categories →',
  },
  hero: {
    h1: "Book Lapland activities and tours.",
    sledLine: "Grab hold, you’re driving the sled.",
    eyebrowWinter: "Finnish Lapland, aurora and winter adventures",
    leadWinter: "Huskies, snowmobiles, northern lights and saunas. Each tour is run by a local company.",
    eyebrow: 'Finnish Lapland, aurora to midnight sun',
    lead: "Huskies, smoke saunas and river rafting under the midnight sun. Each tour is run by a local company.",
    primaryCta: 'Browse tours',
    secondaryCta: 'Choose a destination',
    stayNearby: 'Stay nearby',
    stayNearbyDesc: 'Rates on Sembo or Trip.com',
    rentCar: 'Rent a car',
    rentCarDesc: 'From Rovaniemi airport',
    auroraTours: 'Aurora tours',
    auroraToursDesc: 'Hand-picked operators',
    allCategories: 'All categories',
    allCategoriesDesc: 'Nine ways to experience the Arctic',
    huskyReindeer: "Husky and reindeer",
    huskyReindeerDesc: "Sled rides and farm visits",
    snowmobileTours: "Snowmobile safaris",
    snowmobileToursDesc: "Guided safaris",
    summerAdventures: "Summer adventures",
    summerAdventuresDesc: "Hikes, rivers, midnight sun",
    scrollAria: 'Scroll to categories',


  },
  summerBand: {
    eyebrow: "Summer season, booking now",
    h2: 'Summer is Lapland\'s best-kept secret.',
    lead: 'The midnight sun never sets. Forests open up. Salmon are running, and in September the fells turn red with ruska. Most operators still have wide availability through June. By July the best slots are gone.',
    bookCta: 'Browse tours',
    browseCta: 'Browse summer guide',
    imageKicker: 'Summer category',
    imageH3: 'Feel the midnight sun',
    highlights: [
      { title: 'Fell hiking', body: 'Pallas-Yllästunturi, Karhunkierros, Hetta-Pallas. Long days, no crowds.' },
      { title: 'Kayak & SUP', body: 'Lake Inari islands and midnight-sun lakes, glassy water until 1 a.m.' },
      { title: 'Salmon fly-fishing', body: 'Tornionjoki salmon runs peak June–July.' },
      { title: 'Midnight sun tours', body: 'Photography, foraging, mountain biking on the fells, all in 24-hour daylight.' },
    ],
    gygTitle: "Lapland's most-booked tours right now",
    gygEyebrow: 'Bookable now · Free cancellation',
  },
  destPicks: {
    kicker: "Our picks",
    h2: (n, place) => `${['', '', '', 'Three', 'Four', 'Five', 'Six'][n] || n} tours we checked in ${place}`,
    lede: (date) => `We opened the page of each trip on ${date} to make sure it is still on sale. Prices and free dates are on the partner's page, so we do not print them here.`,
    cta: "Check availability",
    disclosure: "These are affiliate links. Booking through them pays us a commission, at no extra cost to you.",
  },
  hotelsStrip: {
    kicker: 'Where to stay',
    h2: "Stays in Lapland",
    lead: "Glass igloos, log cabins and hotels across Lapland. Compare stays and choose where to sleep.",
    compareCta: 'Compare Lapland hotels',
    lodging: [
      { name: 'Glass Igloos', blurb: 'Watch for the northern lights through a curved glass roof.' },
      { name: 'Lakeside log cabins', blurb: 'Smoke saunas, wood-fired hot tubs, your own dock. Year-round.' },
      { name: 'Fell resorts', blurb: 'Levi, Ylläs, Saariselkä and Ruka (Kuusamo, just south of the Lapland border). Ski-in, ski-out, plus summer activities.' },
      { name: 'Boutique city hotels', blurb: 'Rovaniemi, Kemi, Ivalo. Design hotels with a kitchen, close to the centre.' },
      { name: 'Smoke sauna cabins', blurb: 'A savusauna is small, dark and ridiculously hot.' },
    ],
    comparePrices: 'Compare prices',
  },
  bookingCta: {
    eyebrow: "Services from separate companies",
    heading: "Stays and car rental in Lapland",
    blurb: "You book a cabin from Lomarengas and a car from DiscoverCars. LaplandVibes does not organise trips. Your contract is directly with the company.",
    activities: 'Activities',
    activitiesDesc: 'Husky safaris, snowmobiles, aurora tours and ice fishing, with instant confirmation via GetYourGuide.',
    browseTours: 'Browse tours',
    stayNearby: 'Stay nearby',
    stayNearbyDesc: "Glass igloos, log cabins, ski-in hotels.",
    compareHotels: "Compare places to stay",
    rentCar: 'Rent a car',
    rentCarDesc: 'Compare rental companies at Rovaniemi, Kittilä, Ivalo and Kemi airports. Winter tyres included.',
    findBestPrice: 'Find best price',
    disclaimer: 'ⓘ This page contains affiliate links. LaplandVibes may earn a commission when you book, at no extra cost to you.',
  },
  newsletter: {
    eyebrow: 'The #LaplandVibes newsletter',
    h2: 'Find out when to book the tours that always sell out.',
    lead: 'We send a short email when there is something worth knowing, such as how the aurora season is shaping up, which operators stay open between seasons and which tours sell out first.',
    benefits: [
      { title: 'Aurora know-how', body: 'When the season peaks, how to read the Kp index, and which months have the darkest skies.' },
      { title: 'What is open now', body: 'When huskies, snowmobiles and saunas are in season.' },
      { title: 'Local tips', body: 'Seasonal tours and when they open for booking.' },
    ],
    emailPlaceholder: 'Your email address',
    subscribeBtn: 'Subscribe',
    subscribingBtn: 'Subscribing…',
    successTitle: 'Almost there.',
    successBody: 'Confirm your subscription in the email we just sent you.',
    alreadyTitle: 'Already on the list!',
    alreadyBody: 'Looks like you are already subscribed. Talk soon.',
    footnote: 'Unsubscribe any time.',
    errorFallback: 'Subscription failed. Please try again.',
  },
  activityCard: {
    findBook: 'Find & Book',
    browseTours: 'Browse tours',
    planVisit: 'Plan your visit',
  },
  home: {
    metaTitle: "Lapland Activities and Tours",
    metaDescription: "Snowmobile safaris, husky sledding, aurora hunts and smoke saunas in Rovaniemi, Levi, Ylläs, Saariselkä and six more destinations.",
    ogTitle: 'LaplandActivities · Hand-Picked Arctic Experiences',
    categoriesKicker: 'What to Do',
    categoriesH2: 'Choose Your Adventure',
    categoriesLead: "Nine ways to experience the Arctic. Pick a category to see what the trips are like and where to book them.",
    activitiesLabel: 'activities',
    viewAllCategories: 'View all categories',
    gygTitle: 'Top-rated Lapland tours this week',
    gygEyebrow: 'Bookable now',
    featuredKicker: 'Handpicked',
    featuredH2: 'Top Experiences',
    seeAllTours: 'See all bookable tours',
    seasonsKicker: 'Year-Round',
    seasonsH2: 'Four Seasons of Adventure',
    seasonsLead: 'Each season turns Lapland into a different country.',
    seasons: [
      { name: 'Winter', months: 'Nov – Mar', blurb: 'Deep snow, polar night, peak aurora. Snowmobiles, huskies, smoke saunas.', temp: '-15 to -5°C' },
      { name: 'Spring', months: 'Apr – May', blurb: 'Snow plus daylight. Late-season skiing, reindeer calving, aurora to mid-April.', temp: '-5 to +5°C' },
      { name: 'Summer', months: 'Jun – Aug', blurb: 'The midnight sun never sets. Hiking, kayaking, salmon fishing, mountain biking.', temp: '+10 to +25°C' },
      { name: 'Autumn', months: 'Sep – Oct', blurb: 'Ruska colours the fells. The first auroras return. Mushroom and berry season.', temp: '+5 to -5°C' },
    ],
    destinationsKicker: 'Where to Go',
    destinationsH2: 'Destinations',
    viewAll: 'View all',
    activitiesShort: 'activities',
  },
  relatedSites: {
    kicker: 'More from #LaplandVibes',
    h2: 'Plan the rest of your Arctic trip',
    lead: 'Activities are only half the trip. These sister guides in our Lapland network go deep on the rest.',
    links: [
      { pre: 'Sledding with the dogs? Our', anchor: "husky safari guide", post: 'compares kennels, distances and prices.' },
      { pre: 'Prefer your own throttle? See the best', anchor: 'snowmobile safari routes & prices', post: 'across Lapland.' },
      { pre: 'Chasing fresh powder? Find out', anchor: 'where to ski in Lapland', post: 'with resort-by-resort comparisons.' },
      { pre: 'For the quiet side of the Arctic, read about', anchor: 'northern lights & national parks', post: 'and the best aurora skies.' },
      { pre: 'And before you book the tours, sort out', anchor: 'where to stay in Lapland', post: ', from igloos and cabins to fell resorts.' },
    ],
  },
  faq: {
    kicker: 'Good to know',
    h2: 'Lapland activities, answered',
    lead: 'The questions travellers ask most before booking an Arctic experience.',
    items: [
      {
        q: 'What activities can you do in Lapland?',
        a: 'In winter the classics are husky and reindeer sledding, snowmobile safaris, northern-lights hunts, snowshoeing, cross-country and downhill skiing, ice fishing and ice floating. In summer the same wilderness turns to hiking, kayaking and canoeing, white-water rafting, mountain biking, salmon fishing and gold panning. Year-round, the smoke sauna and Sámi-culture experiences are a different, quieter side of the Arctic.',
      },
      {
        q: 'What are the best winter vs summer activities?',
        a: 'Winter (November to March) is the season for snow and darkness, and snowmobiles, dog sledding and aurora tours all depend on them. Summer (June to August) trades the snow for light. The midnight sun shines in June and July, when hiking, paddling and fishing run almost around the clock. Spring still has snow with far more daylight, and autumn brings the ruska colours and the first auroras. Both are quieter shoulder seasons.',
      },
      {
        q: 'How much do Lapland activities cost?',
        a: 'It varies a lot by activity, length and group size. A short group outing such as a reindeer ride or an aurora bus tour sits at the lower end; longer or private trips such as a full-day husky safari or a guided snowmobile expedition cost more, partly because they include warm overalls, boots, safety gear and a guide. For current, accurate prices, open any tour through our booking partner; the live price is shown before you commit.',
      },
      {
        q: 'Are Lapland activities suitable for young children?',
        a: 'Many are, with the right choice. Reindeer sleigh rides, husky-farm visits, gentle snowshoe walks, tobogganing and meeting Santa work well for small children. Snowmobiling usually has a minimum age to drive (children ride along in a sled or trailer), and late-night aurora hunts can be long and cold for little ones. Most operators list age limits and family options on the activity page, so check before booking.',
      },
      {
        q: 'Do you need to book Lapland activities in advance?',
        a: 'Yes, for the busiest weeks, which are Christmas, New Year and the February–March aurora and ski peak. Book well ahead, as popular husky and snowmobile tours fill up. In quieter periods you have more flexibility, but the best-rated operators and small-group departures still sell out first. Booking ahead also lets you keep your aurora nights flexible and wait for a clear sky rather than competing for the last seats.',
      },
    ],
  },
  categoriesIndex: {
    metaTitle: 'Lapland Activities by Type',
    metaDescription: 'Browse Arctic activities by category. Adventure, animal experiences, northern lights, winter sports, wellness, culture, summer adventures and food experiences.',
    kicker: 'What to Do',
    h1: 'Lapland Activities by Type',
    lead: "Nine ways to experience the Arctic. Pick a category to see what the trips are like and where to book them.",
    activitiesLabel: 'activities',
    exploreAdventures: 'Explore adventures',
    explore: 'Explore',
    gygTitle: 'Browse Lapland tours',
    gygEyebrow: 'Across all categories',
  },
  categoryPage: {
    notFoundH1: 'Category Not Found',
    backCategories: '← Back to Categories',
    allCategoriesNav: 'All Categories',
    activitiesCount: (n) => `${n} activities`,
    comingSoon: 'Activities coming soon for this category.',
    gygTitlePrefix: 'Most-booked',
    gygEyebrow: 'Hand-picked operators',
    browseOthers: 'Browse other categories',
    allCategoriesLink: 'All categories →',
  },
  destinationsIndex: {
    metaTitle: 'Destinations in Lapland & Kuusamo',
    metaDescription: 'Tours and activities by destination. Rovaniemi, Levi, Ylläs, Saariselkä, Inari, Ruka, Pyhä-Luosto, Kemijärvi, Posio and Tornio. Pick where you are going.',
    kicker: 'Where to Go',
    h1: 'Destinations',
    lead: 'Ten destinations across Lapland and neighbouring Kuusamo, each with its own character and its own tours.',
    activitiesLabel: 'activities',
    explore: 'Explore',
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
    mustDoKicker: 'Must-Do',
    mustDoH2: "Our pick in this destination",
    localKicker: 'Local tips',
    localH2: 'Insider tips',
    operatorsLabel: 'Trusted operators in',
    gygTitlePrefix: 'Hand-picked',
    gygTitleSuffix: 'tours',
    gygEyebrow: 'Bookable now',
    allActivitiesKicker: 'All Activities',
    thingsToDoIn: 'Things to Do in',
    moreSoon: 'More activities coming soon for',
    sleepInPrefix: 'Sleep in',
    sleepInBlurb: 'Glass igloos, log cabins, ski-in hotels. Compare rates on Sembo or Trip.com.',
    compareHotels: "Compare places to stay",
    driveYourself: 'Drive yourself',
    driveYourselfBlurb: 'Lapland is wide open and rentals come with winter tyres already fitted. Compare rental companies at the nearest airport.',
    findBestPrice: 'Find best price',
    keepExploringKicker: 'Keep Exploring',
    otherDestinationsH2: 'Other Destinations',
    allDestinations: 'All destinations',
    tipsByDestination: {
      rovaniemi: [
        { tip: 'Visit Santa Claus Village early in the morning to avoid the cruise coach crowds.', icon: '🎅' },
        { tip: 'Crossing the Arctic Circle line is free, but the certificate is a paid souvenir from the Arctic Circle Information point.', icon: '📜' },
      ],
      levi: [
        { tip: 'Hullu Poro is the loudest après-ski in Lapland. Go on a Friday.', icon: '🍺' },
        { tip: 'Most of Levi\'s slopes are lit, so you can ski from morning to evening even in the dark of midwinter.', icon: '⛷️' },
      ],
      yllas: [
        { tip: 'Ylläs has some of the darkest, clearest aurora skies in Finland.', icon: '✨' },
        { tip: 'The Äkäslompolo side is quieter; Ylläsjärvi has the bars.', icon: '🏔️' },
        { tip: "The 300 km cross-country network is one of Finland's best; mid-March is the best time.", icon: '🎿' },
      ],
      saariselka: [
        { tip: 'The Kiilopää smoke sauna runs year-round. Book the afternoon slot.', icon: '🧖' },
        { tip: 'Pan for gold at Tankavaara and keep anything you find.', icon: '🥇' },
        { tip: 'UKK National Park wilderness huts are free, first come, first served.', icon: '🏕️' },
      ],
      inari: [
        { tip: 'Allow at least three hours for the Siida museum. From October to May it is closed on Sundays.', icon: '🏛️' },
        { tip: 'Lake Inari boat trips run only June–September.', icon: '⛵' },
        { tip: 'Cloudberry season peaks in late July along the Pielpajärvi trail.', icon: '🫐' },
      ],
      ruka: [
        { tip: 'Bear-watching hides book out months ahead.', icon: '🐻' },
        { tip: 'Karhunkierros has a 12 km "Little Bear" loop for day hikers.', icon: '🥾' },
        { tip: "Ruka opens for skiing as early as October, the earliest in Finland.", icon: '⛷️' },
      ],
      posio: [
        { tip: 'The snow-crowned tykky trees of Riisitunturi are at their best Jan–Mar.', icon: '🌲' },
        { tip: 'To reach the frozen waterfalls of Korouoma, you walk 3 km through the forest.', icon: '🧊' },
        { tip: 'The Pentik outlet shop has 30–50% off all year.', icon: '🏺' },
      ],
      tornio: [
        { tip: 'Icebreaker Sampo runs Dec–Apr only. Book the moment dates open.', icon: '🚢' },
        { tip: "The SnowCastle Area's snow park is rebuilt each winter; SnowExperience365 runs year-round.", icon: '🏰' },
        { tip: 'Green Zone Golf crosses the Finland-Sweden border mid-round.', icon: '⛳' },
        { tip: 'Sweden is an hour behind Finland, so by Finnish time shops in Haparanda open late and close late.', icon: '🕐' },
      ],
      'pyha-luosto': [
        { tip: 'The amethyst mine snow train runs in winter; in summer you walk up Lampivaara.', icon: '💎' },
        { tip: 'The Isokuru gorge stairs are open only in the snow-free season; in winter go around via Uhriharju.', icon: '🥾' },
        { tip: 'Luosto is the calmer village; Pyhä has the bigger slopes and more restaurants.', icon: '🏔️' },
      ],
      kemijarvi: [
        { tip: 'One Santa Claus Express departure a day continues past Rovaniemi to Kemijärvi.', icon: '🚂' },
        { tip: 'Large wooden sculptures from the annual carving week stand around town all year.', icon: '🪵' },
        { tip: 'Pyhä is 50 km away, so you can day-trip to the fells from a lakeside base.', icon: '⛷️' },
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
    "toggle": "Facts and who it's not for",
    "operator": "Operator",
    "price": "Price",
    "duration": "Duration",
    "age": "Age",
    "group": "Group size",
    "notFor": "Not for",
    "notStated": "not stated",
    "priceAged": "check the current price on the operator's page",
    "priceRead": "Price checked on {date}",
    "prices": {
      "rov-aurora-snowmobile": { "one": "{price} per adult (ages 13–99) for departures between {from} and {to}", "range": "{price} per adult (ages 13–99) depending on the date, for departures between {from} and {to}" },
      "ruk-husky": { "one": "{price} per person for departures between {from} and {to}", "range": "{price} per person depending on the date, for departures between {from} and {to}" },
      "yll-snowmobile": { "one": "{base} base price, 2 people per snowmobile; driving alone costs {extra} more per person" },
      "yll-aurora-hunt": { "one": "{base} base price" }
    },
    "source": "Source: the operator's own website, {host}, read on {date}.",
    "bookingNote": "The booking button opens GetYourGuide, where the price may differ.",
    "methodLink": "How we compare",
    "facts": {
      "rov-aurora-snowmobile": {
        "duration": "4–5 hours in total, about 2 hours on the snowmobile",
        "age": "From 6. Drivers must be 18 or over and hold a car driving licence (category B). Children under 15 ride in a sled towed by the guide; those aged 15 or over and at least 140 cm tall ride on the snowmobile as passengers.",
        "group": "Up to 8 guests, with 4 snowmobiles per guide and 2 people per snowmobile",
        "notFor": [
          "Children under 6",
          "Pregnant travellers, or anyone with back, neck or other musculoskeletal problems",
          "Driving without a B licence or under 18",
          "Anyone who wants to be certain of seeing the northern lights, as the operator does not guarantee them",
          "Anyone not willing to cover damage, as the driver is liable for up to €950 per snowmobile (an optional waiver lowers it to €0)"
        ]
      },
      "lev-husky-safari": {
        "duration": "About 3 hours. Pick-up from and return to Levi centre (Hissitie 11)",
        "age": "From 4. Adult price from 13.",
        "group": null,
        "notFor": [
          "Children under 4",
          "Anyone who wants a team of their own at the shared price. Two people share a team and swap drivers halfway, and driving alone costs more",
          "Same-day bookings, as bookings should generally be made and confirmed by 18:00 the day before"
        ]
      },
      "ruk-husky": {
        "duration": "2 hours, of which about 1 hour on the sled",
        "age": "Drivers must be over 15; younger children ride as passengers (child ticket for ages 1–14)",
        "group": "4–10 people",
        "notFor": [
          "Anyone not physically able to steer and control a dog sled as instructed",
          "Driving the sled unless you are over 15",
          "Anyone who needs a guaranteed departure. If fewer than 4 people in total have booked by 16:00 the day before, the trip is cancelled and your money refunded",
          "Anyone without winter clothing, as warm winter clothes are not included"
        ]
      },
      "yll-snowmobile": {
        "duration": "6 hours, including about 4–5 hours of driving",
        "age": "Not for children under 13. Drivers must be 18 or over and hold a car driving licence (category B). Passengers at least 140 cm tall pay the adult price.",
        "group": "At least 2 full-paying adults; no maximum stated",
        "notFor": [
          "Children under 13",
          "Pregnant travellers, or anyone with a fragile musculoskeletal system (the operator does not recommend it)",
          "Driving without a B licence or under 18",
          "Anyone not willing to cover damage, as you are liable for up to €990 per person per snowmobile, or €150 with the €20 insurance"
        ]
      },
      "yll-aurora-hunt": {
        "duration": "4 hours, about 200 km by bus",
        "age": null,
        "group": null,
        "notFor": [
          "Anyone who wants to be certain of seeing the northern lights, as the operator cannot guarantee them",
          "Small children, at their parents' discretion, as the trip means time outdoors and a late finish"
        ]
      }
    },
    "page": {
      "metaTitle": "How we compare Lapland tours, sources and dates",
      "metaDescription": "Every figure on a checked tour comes from the operator's own page, with the date we read it. What “not stated” means, how we order tours and how we make money.",
      "breadcrumb": "How we compare",
      "eyebrow": "Method",
      "h1": "How we compare tours",
      "lead": "A figure you cannot check is a guess. On checked tours, every figure shows where we read it and when.",
      "sections": [
        {
          "q": "Where do the figures come from?",
          "a": "From the operator's own website, read on the date shown.",
          "body": [
            "We open the tour behind the booking button and check who runs it. Then we look up the same tour on that operator's own website and read the price, duration, age limits, group size and the conditions they set.",
            "The website and the date sit next to the figures. We do not fill gaps from booking platforms, reviews or memory."
          ]
        },
        {
          "q": "What does “not stated” mean?",
          "a": "The operator does not say it on their own page.",
          "body": [
            "If the operator's page gives no group size, the card says “not stated”. We do not guess a typical figure for them.",
            "If the detail matters to you, ask the operator before you book."
          ]
        },
        {
          "q": "Why does the price sometimes disappear?",
          "a": "We show a price for seven days after reading it.",
          "body": [
            "Prices change with the season and the date. After seven days the price row sends you to the operator's page instead of showing an old figure.",
            "The booking button opens GetYourGuide. Its price can differ from the operator's own website, and the price on the booking page is the one you pay."
          ]
        },
        {
          "q": "How do you decide who a tour is not for?",
          "a": "Only from the operator's own conditions.",
          "body": [
            "Minimum ages, driving licences, pregnancy, health and minimum group sizes come from what the operator writes. If they only advise against something, we say so.",
            "We do not add limits of our own. If a condition is missing, the operator has not stated it."
          ]
        },
        {
          "q": "How is the order decided?",
          "a": "By season first, then by our editors. Never by commission.",
          "body": [
            "On a destination page, tours for the current season come first, and within them the order is our editorial choice.",
            "If a destination page has a paid partner card, it is marked as a partner and has a fixed place after the first tour. Commission does not move any tour up or down the list."
          ]
        },
        {
          "q": "How do you earn money?",
          "a": "A commission when you book through our link.",
          "body": [
            "When you book through our link, GetYourGuide pays us a commission. You pay the same price as on GetYourGuide's own website.",
            "The commission does not change the figures we show or what we write under “Not for”."
          ]
        }
      ],
      "correctionH2": "Is a detail about your tour wrong?",
      "correctionA": "Tell us, and we will check it against your own page.",
      "correctionPre": "Send the tour name, the correct detail and a link to your page to ",
      "correctionPost": ". We read your page again and update the card with the new reading date.",
      "correctionForm": "You can also use the “Spotted an Error?” form at the bottom of every page.",
      "checkedH2": "Tours with checked facts",
      "checkedLead": "These cards show figures read from the operator's own page, with the date. Other cards carry our editorial description without a source for each figure.",
      "backHome": "Back to home"
    }
  },
  fishing: {
    chooser: { kicker: 'Pick your way', ice: 'Ice fishing', iceSub: 'Free, no permit. An auger, a short rod and a frozen lake.', rivers: 'Salmon & grayling rivers', riversSub: 'Permit needed. Tornio open, Teno closed in 2026.', norway: 'Sea & king crab', norwaySub: 'Across the border in Norway, sea fishing is free, king crab only with a guide.' },
    metaTitle: 'Fishing in Lapland & the Arctic Ocean',
    metaDescription: "Ice fishing is free, salmon rivers like the Tornio need a permit, and king crab is caught in Norway with a guide. Rules, fees and official permit links.",
    verifyBanner: 'The river and salmon details are for the 2026 season. The 2027 rules for the Tornio and the Teno are decided in spring 2027, so check the official permit terms before you fish. Every figure below names and links its source.',
    readMore: 'Read more',
    hero: {
      eyebrow: 'Finnish Lapland, Arctic Norway',
      title: 'Fishing in Lapland & the Arctic Ocean',
      sub: 'Three kinds of fishing meet here, with free ice fishing on frozen lakes, licensed summer salmon rivers, and king-crab safaris across the Norwegian border. Here is what is open in 2026, and the rules that keep the fish coming back.',
      ctaBook: 'Book a guided ice-fishing trip',
      ctaRules: 'Licences & rules →',
      trustLine: 'Checked against official Finnish (eräluvat.fi, MMM) and Norwegian (fiskeridir.no) sources. Regulations change every year. Check the rules for the water you plan to fish.',
    },
    eyebrows: {
      eco: 'Eco-first',
      freshwater: 'Freshwater',
      legal: 'What the law says',
      liability: "Rules for 2026",
      explore: 'Keep exploring',
    },
    imageAlts: {
      river: 'A wide subarctic salmon river in Lapland with gravel bars and shallow riffles under the golden midnight sun',
      ice: 'A frozen Lapland lake with a drilled ice-fishing hole and an ice auger under a low winter sun',
      kingCrab: 'A snow-dusted Arctic Norway fjord shore with crab pots stacked on a weathered wooden dock',
    },
    eco: {
      title: 'The fish come first',
      lead: 'Lapland’s waters are under pressure, and the rules reflect it. Four short stories explain why some rivers are wide open and others are shut, and why catch-and-release shows up on nearly every card below.',
      stories: [
        {
          title: 'The Teno salmon collapse',
          body: 'The Teno (Tenojoki / Tana) was one of the world’s great Atlantic-salmon rivers. Its stocks fell so far that Finland and Norway banned salmon fishing on the main river from 2021, and the ban still stands for 2026 through 31 December under the two countries’ Teno fishing agreement. Grayling and whitefish are fishable with the right permit; salmon is not.',
        },
        {
          title: 'Pink salmon, an uninvited guest',
          body: 'Pink salmon (Oncorhynchus gorbuscha) belong in the North Pacific. Stocked into north-west Russia from the late 1950s, they now surge into the Teno, Näätämö and northern Norway in odd years, and Finland’s invasive-species register (vieraslajit.fi) lists them as harmful. Their numbers swing wildly year to year, so anglers are asked to keep and report every pink salmon they catch rather than release it.',
        },
        {
          title: 'King crab, prized and invasive',
          body: 'The red king crab was moved into the Barents Sea from the Pacific and spread west along the Finnmark coast. It is valuable enough to support a whole safari industry, yet invasive enough that Norway runs a two-zone system, with a quota-regulated fishery in the east and a fishery without quotas in the west to slow its spread.',
        },
        {
          title: 'The Tornio’s quiet comeback',
          body: 'The Torne–Muonio system is, together with Sweden’s Kalix, one of only two large unregulated river systems left in Finland and the EU, according to Finland’s environment authority (ymparisto.fi). Its wild salmon have recovered enough that a tightly capped fishery, two salmon per angler for the whole season, stays open in 2026. It is the mirror image of the Teno, and proof the rules can work.',
        },
      ],
    },
    firstThings: {
      title: 'Two things to sort out first',
      body1: 'Finland runs a two-layer system. Layer one is the national fisheries management fee (kalastonhoitomaksu), payable by anyone aged 18–69 who fishes with a lure, spinner or trolling gear. In 2026 and 2027 it costs 47 € for the calendar year, 16 € for seven days, or 6 € for one day, per eräluvat.fi. Under-18s and everyone 70 and over fish free of it. Layer two is a water-specific permit. You need it in the rapids and flowing stretches of salmon and trout rivers, at special sites, and whenever you fish with more than one rod.',
      body2: 'The big exception is simple float angling and ice fishing (pilkki), which are a free general right for everyone, any age, with no fee and no permit, on ordinary waters. Latitude matters too. Most of Lapland sits north of the 67°N line, where several minimum sizes are lower. Always check your exact spot on the official restriction map before you go.',
      feeLink: 'National fee: eräluvat.fi',
      mapLink: 'Restriction map: kalastusrajoitus.fi',
    },
    rivers: {
      title: 'The rivers',
      lead: 'Six waters worth the drive, with their 2026 status up front. Season, size and quota figures change every year. Each card names its official source, so verify before you fish.',
      cards: [
        {
          name: 'Tornio–Muonio–Könkämäeno',
          badge: 'Salmon open 2026',
          body: 'The realistic Atlantic-salmon river to plan a trip around while the Teno is closed. A free-flowing border system shared with Sweden, with classic beats at Pello, Kolari, Muonio and Enontekiö. The 2026 salmon season runs 8 June to 15 August under strict caps. Full details in the box below. Season and size figures per eräluvat.fi area 2502 and valtioneuvosto.fi.',
          crNote: 'All trout must be released (sea trout is protected), and once you have taken two salmon, that is your season.',
          officialLabel: 'Permit: eräluvat.fi area 2502',
        },
        {
          name: 'Teno / Tana',
          badge: 'Salmon closed 2026',
          body: 'Atlantic-salmon fishing on the Teno main channel is prohibited for 2026, in force through 31 December under the Finland–Norway Teno agreement. Do not plan a salmon trip here. You can still fish other species (grayling, whitefish, trout) on the 20 €/day “other species” permit, light fly gear only, sold only through the official shop tenonkalaluvat.fi. Status per valtioneuvosto.fi and tenonkalatalousalue.fi.',
          crNote: 'Salmon and sea char are excluded from the other-species permit; releasing an accidental salmon is mandatory, not a choice.',
          officialLabel: 'Permit: tenonkalaluvat.fi',
        },
        {
          name: 'Ounasjoki',
          badge: 'Grayling & trout',
          body: 'A roughly 300 km protected free-flowing tributary of the Kemijoki, running from Enontekiö down to Rovaniemi. There is no salmon run; this is a grayling and trout river. Angling and jigging are free in still water but prohibited in the flowing stretches (a migratory-water rule), so you need the Metsähallitus rod permit plus the national fee. Permits via eräluvat.fi and the Ounasjoki fisheries area.',
          crNote: 'River trout are protected 1 September–30 November; the grayling spring closure (1 Apr–31 May) applies south of 67°N. Check your stretch.',
          officialLabel: 'Permit: eräluvat.fi (Ounasjoki)',
        },
        {
          name: 'Ivalojoki',
          badge: 'Grayling and trout, closed on Mondays',
          body: 'Gold-panning country flowing into Lake Inari, and the key spawning river for the wild Inari lake trout. The 2026 season on the Toloskoski–Appisjokisuu stretch runs 17 June to 31 August, with all fishing closed every Monday (00:00–23:59) from 15 June. Dates per eräluvat.fi area 1581.',
          crNote: 'The Inari-strain lake trout is protected; trout under 50 cm with an intact adipose fin (north of 67°N) go straight back, and the river closes for trout 1 Sept–30 Nov.',
          officialLabel: 'Permit: eräluvat.fi area 1581',
        },
        {
          name: 'Simojoki',
          badge: 'Salmon open 2026',
          body: 'A wild Atlantic-salmon river on the southern edge of Lapland, reaching the Bothnian Bay. The official rules allow one salmon per day as part of a three-salmonid daily bag, with a weekly closure from Monday 19:00 to Tuesday 19:00 (15 June–31 August) and an autumn river closure 1 Sept–30 Nov. Check the current permit for any season-total cap. Rules per simojoki.com.',
          crNote: 'Keep to the daily bag limit. This is a recovering wild-salmon river, so release anything you do not plan to eat.',
          officialLabel: 'Rules: simojoki.com',
        },
        {
          name: 'Wilderness fly waters',
          badge: 'Remote grayling & trout',
          body: 'These waters suit anglers willing to walk in. They are the Lutto and Suomujoki in the Urho Kekkonen park area, and the Käkkälö and Pöyris in the upper Ounasjoki system. Grayling and trout fishing is fly-only in Metsähallitus permit areas. The waters are remote and lightly fished, and it is worth confirming the exact permit area on eräluvat.fi before you set out.',
          crNote: 'Wilderness stocks are thin and slow-growing; a light touch and mostly release keeps them fishable.',
          officialLabel: 'Permits: eräluvat.fi',
        },
      ],
    },
    lakes: {
      title: 'The lakes',
      body: 'Lake Inari, Finland’s third-largest at around 1,040 km², is the main one, with grayling, perch and whitefish within reach, plus the prized Arctic char (a 45 cm minimum in Inari, and a rare catch). It is big, exposed water, so go with a local or a guide. Smaller waters like Ounasjärvi and the Levi-area lakes give easy perch, whitefish and grayling. Basic ice fishing on all of them is free; guided trips are widely sold. Minimums and permits per eräluvat.fi.',
    },
    tornioBox: {
      title: 'Tornio salmon, before you cast',
      facts: [
        { value: "8 Jun–15 Aug", label: "Salmon season 2026, opens 19:00" },
        { value: "1", label: "salmon per 24 hours" },
        { value: "2", label: "salmon in the whole season" },
        { value: "50 cm", label: "salmon minimum size" },
      ],
      items: [
        { label: "Quota reached", text: "After your second salmon, salmon fishing ends for the year." },
        { label: "Weekly closure", text: "Sunday 19:00 to Monday 19:00, Finnish time." },
        { label: "16–25 Aug", text: "Fly or lure only, barbless hooks. Release any salmon over 65 cm at once." },
        { label: "Trout", text: "Release every trout, dead or alive. Sea trout is protected." },
        { label: "Grayling", text: "Minimum 30 cm north of 67°N, 35 cm south of it." },
        { label: "From a boat", text: "No more than 4 rods or flies at once. No gaff, no barbed landing hook." },
        { label: "Catch report", text: "Within 14 days, including fish you released." },
        { label: "Permits", text: "The Eräluvat area 2502 permit and the national fisheries management fee. You need both." },
      ],
      verifyLine: 'Figures verified against eräluvat.fi area 2502 and valtioneuvosto.fi for 2026, but the Tornio salmon rules are re-decided every spring. Re-check both before you travel.',
      ctaStay: 'Compare places to stay in Pello',
    },
    iceFishing: {
      title: 'Ice fishing, the easy way in',
      body: 'Pilkki, one short rod and a jigged lure, is the most beginner-friendly fishing in Lapland. It is free, with no permit and no age limit, on ordinary lakes under Finland’s general fishing rights (per eräluvat.fi). The exceptions are salmon-river rapids, prohibited areas and certain special sites, plus anything beyond a single rod (tip-ups, nets, set-lines), which needs the fee and a permit. The best waters are Lake Inari, Ounasjärvi and the Levi-area lakes for perch, whitefish and grayling.',
      safetyTitle: 'Ice safety',
      safetyBody: 'Lake ice is unreliable near inlets, outlets, rapids and reservoir draw-down zones. Check the thickness, stay off flowing water, and take a local guide on big open waters like Inari. This is safety advice, not a regulation, but the ice does not forgive mistakes.',
      cta: 'Book a guided ice-fishing trip',
    },
    licenses: {
      title: 'Licences & permits',
      fee: 'National fisheries management fee (2026 and 2027): 47 € for the calendar year, 16 € for seven days, or 6 € for one day, per eräluvat.fi. Mandatory for lure, spinning and trolling anglers aged 18–69; free for under-18s and anyone 70 or over (and those who turned 65 by 31 December 2023). Carry the receipt.',
      freeRights: 'Float angling, ice fishing (pilkki) and fishing with a Baltic herring rig are general rights, free for everyone, with no fee and no permit. Single-rod lure fishing is a general right too, but the 18–69 group still needs the paid national fee for it. None of this applies in migratory-fish rapids or at prohibited / special sites.',
      waterPermits: 'On top of the fee, you need a permit for the exact water when you fish the rapids or flowing stretches of a salmon or trout river, a special site, or with more than one rod. These are Metsähallitus state-water permits via eräluvat.fi, permits from a local water owners’ association (osakaskunta) or fisheries area on shared waters, or the special border-river permits for the Teno and Tornio. The terms of a single permit are often stricter than the national minimums.',
      sizesTitle: 'National minimum sizes, which local rules can tighten',
      sizes: [
        'Salmon: 60 cm generally, 50 cm in the Bothnian Bay north of 63°30′N. River closure 1 Sept–30 Nov.',
        'Trout (adipose fin intact): 50 cm north of 67°N, 60 cm between 64° and 67°N. Fully protected in all sea areas since 2019.',
        'Grayling: 30 cm north of 67°N, 35 cm to the south; spring closure 1 Apr–31 May inland south of 67°N.',
        'Pikeperch (kuha): 42 cm. Pike and perch: no national minimum size.',
        'Arctic char: 45 cm in Lake Inari. Whitefish: no national minimum size.',
        'These are national minimums from the Fishing Decree (1360/2015); the regional Economic Development Centres (elinvoimakeskus) may adjust them by ±20 % and river-specific rules override them, per eräluvat.fi and mmm.fi.',
      ],
      alwaysCheck: 'Always check kalastusrajoitus.fi for your exact water before fishing; it shows every restriction under the Fishing Act, regional authority decisions and protected areas.',
    },
    teno: {
      title: 'The Teno, in detail',
      body: 'The Teno (Tenojoki / Tana) is a Finland–Norway border river on its own bilateral quota system. Atlantic-salmon fishing is prohibited for the 2026 season, in force through 31 December under the Teno fishing agreement protocol, a ban that has held since 2021 and is re-decided each year. (A 2026 tributary decree, 367/2026, governs the side waters from 1 June.) Status per valtioneuvosto.fi and tenonkalatalousalue.fi.',
      whatYouCan: 'You can still buy the “fishing licence for other species”, 20 €/day for adults, 10 €/day for under-18s. It covers grayling, whitefish and trout with light fly gear only and is valid 10 June–20 August 2026. You also need the national fee. Salmon and sea char are excluded.',
      warnThirdParty: 'Buy it only from the official shop, tenonkalaluvat.fi. Do not book the legal permit through third-party sites; a wrong or invalid permit on a border river means fishing illegally.',
    },
    norway: {
      title: 'Sea fishing and king crab across the border in Norway',
      seaBody: 'Sea fishing in Norway is free for everyone, but foreigners may use handheld tackle only, meaning a rod, hand-line or jig. Nets, pots and longlines are off-limits (which is why you cannot catch king crab yourself). Selling your catch is illegal. Winter cod off Finnmark is the draw, with halibut and saithe too. Norway publishes its minimum sizes on lovdata.no (Høstingsforskriften §47). They are cod 44 cm offshore north of 62°N (55 cm close in), haddock 40 cm, halibut 84 cm and 7.2 kg, and saithe 45 cm on rod and line. You must also release every halibut over 2 metres. Keep 100 m from fish farms, wear a life jacket, and note that a boating licence is required for anyone born in 1980 or later on bigger craft.',
      exportTitle: 'Export rule for taking fish home',
      exportBody: 'Eating your catch on site, or a day’s free fishing, is fine. To carry fish across the border you are limited to 10 kg per person, twice a calendar year (15 kg until the end of 2026), and only if the catch came through a tourist-fishing business registered with the Directorate of Fisheries, which must file daily catch reports and issue your export document. Minimum age 12. You cannot take a trophy fish on top of the limit. You may not drive a cool box of cod across the border if you caught it on your own from the shore. Per fiskeridir.no and toll.no.',
      crabTitle: 'King crab only with a licensed operator',
      crabBody: 'Tourists may not catch king crab themselves; it is legal only through a licensed operator holding an allocated tourist quota, concentrated around Kirkenes and Varanger. Norway’s quota-regulated area lies east of 26°E (roughly North Cape), where the minimum carapace size is 13 cm and the 2026 tourist quota is 10 tonnes of male crabs; west of that line the fishery has no quotas, to slow the spread. Ask your operator about the current size and sex rules; they hold the permit conditions. Per fiskeridir.no.',
      cta: 'Book a king-crab safari',
      ribLabel: 'Summer RIB safari',
      carNote: 'Getting there means driving into Norway. See the car-rental note below, because most broker rentals need pre-authorisation and a cross-border fee before they will let you cross.',
    },
    gettingThere: {
      title: 'Getting there & renting a car',
      body: 'The rivers are a long way from airports, so a car is effectively required. Rovaniemi (RVN) opens up the western rivers; Kittilä (KTT) suits Ylläs, Kolari and Muonio; Ivalo (IVL) reaches Inari, Utsjoki, Nuorgam and the onward drive to Kirkenes. One warning is worth repeating. Many broker cars need pre-authorisation and a cross-border fee (around €60 has been seen) to enter Norway. Declare the crossing at pickup, or the contract is void. Some local suppliers include Nordic cross-border cover as standard.',
      cta: 'Rent a car from Rovaniemi',
    },
    gear: {
      title: 'What to pack',
      body: 'Summer rivers call for breathable waders, layers and midge protection; the water stays cold even under the midnight sun. Winter pilkki needs properly insulated kit, an ice auger, and something warm to sit on. You do not need much to start. A short rod, a handful of jigs and a warm flask cover a first day on the ice. Buy or rent locally if you are travelling light.',
    },
    season: {
      title: 'Season at a glance',
      rows: [
        { period: 'Jan–Apr', what: 'Prime ice fishing on frozen lakes, free and family-friendly at any age.' },
        { period: 'Apr–May', what: 'Grayling spring closure inland south of 67°N (1 Apr–31 May).' },
        { period: 'June', what: 'Rivers open; Tornio salmon opens 8 June; the Teno stays closed for salmon; Ivalojoki closes every Monday from 15 June.' },
        { period: 'Jul–mid-Aug', what: 'Peak summer salmon on the Tornio and Simojoki.' },
        { period: '16–25 Aug', what: 'The Tornio season ends with restrictions. Fly or lure only, barbless hooks, release any salmon over 65 cm.' },
        { period: '1 Sep–30 Nov', what: 'Autumn river closure for trout and salmon in rivers and streams.' },
        { period: 'Sources', what: 'Dates per eräluvat.fi, valtioneuvosto.fi and simojoki.com. Re-verify each season.' },
      ],
    },
    faq: {
      title: 'Fishing in Lapland FAQ',
      items: [
        {
          q: 'Do I need a licence to ice fish?',
          a: 'No. Basic ice fishing (pilkki) with a single jigged rod is a free general right in Finland for everyone, any age, no fee and no permit, on ordinary lakes. It is different only at salmon-river rapids, prohibited areas and special sites, or if you use tip-ups, nets or set-lines, which need the national fee and a water permit (eräluvat.fi).',
        },
        {
          q: 'Can I fish for salmon on the Teno in 2026?',
          a: 'No. Atlantic-salmon fishing on the Teno main channel is prohibited for 2026, in force through 31 December under the Finland–Norway Teno agreement. You can fish other species (grayling, whitefish, trout) on the 20 €/day “other species” permit from tenonkalaluvat.fi, with salmon excluded.',
        },
        {
          q: 'How many salmon can I keep on the Tornio?',
          a: 'In 2026, a maximum of 1 salmon per 24 hours and a maximum of 2 salmon for the entire season. Both caps apply at once. After your second salmon you must stop salmon fishing for the year. The minimum size is 50 cm (per eräluvat.fi area 2502 and valtioneuvosto.fi).',
        },
        {
          q: 'Can I bring my catch home from Norway?',
          a: 'Only through a registered tourist-fishing camp. The export limit is 10 kg per person, twice per calendar year (15 kg until the end of 2026), the catch must come through a business registered with the Directorate of Fisheries, and the minimum age is 12. A day’s free fishing to eat on site is fine; exporting fish you caught on your own is not (fiskeridir.no).',
        },
        {
          q: 'Can I catch king crab myself?',
          a: 'No. Tourists may not catch king crab directly; it is legal only through a licensed operator holding an allocated tourist quota, concentrated around Kirkenes and Varanger. Setting your own crab pot as a visitor is illegal (fiskeridir.no).',
        },
        {
          q: 'What is the fishing fee and who is exempt?',
          a: 'The national fisheries management fee for 2026 and 2027 is 47 € for the calendar year, 16 € for seven days or 6 € for one day (eräluvat.fi). It is required for lure, spinning and trolling anglers aged 18–69; under-18s and anyone 70 or over are exempt, as are those who turned 65 by 31 December 2023.',
        },
        {
          q: 'Which Lapland river is best for salmon in 2026?',
          a: 'The Tornio–Muonio system is the realistic choice for Atlantic salmon while the Teno is closed, with a 2026 season of 8 June to 15 August. The Simojoki in southern Lapland is also open. Both are capped and closely regulated, so check eräluvat.fi before you go.',
        },
        {
          q: 'Do minimum sizes change with latitude?',
          a: 'Yes. Most of Lapland is north of 67°N, where several minimum sizes are lower. Grayling is 30 cm north of the line versus 35 cm south of it, and trout with an intact adipose fin is 50 cm north of 67°N. Always confirm your exact stretch, because the terms of a single permit can be stricter (eräluvat.fi).',
        },
      ],
    },
    crossLinks: [
      {
        title: 'All fishing tours',
        blurb: 'Guided ice fishing, salmon and king-crab experiences to book.',
      },
      {
        title: 'Lapland’s freshwater nature',
        blurb: 'The rivers and lakes behind the fishing, on LaplandNature.',
      },
      {
        title: 'Arctic Norway',
        blurb: 'Crossing to Kirkenes and the Varanger coast, on LaplandVisit.',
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
    metaDescription: 'How LaPeso Oy (LaplandActivities) processes personal data: newsletter signups, analytics and affiliate cookies. GDPR and ePrivacy compliant.',
  },
  terms: {
    metaTitle: 'Terms of Use',
    metaDescription: 'Terms of use for laplandactivities.fi: content and licensing, affiliate disclosure, liability and editorial standards. Operated by LaPeso Oy, Finland.',
  },
  cookie: {
    metaTitle: 'Cookie Policy',
    metaDescription: 'Which cookies laplandactivities.fi sets, what they are used for and how to change your consent. GDPR and ePrivacy cookie disclosure from LaPeso Oy.',
  },
  notFound: {
    metaTitle: '404',
    h2: 'Lost in the Arctic?',
    body: 'This page does not exist. Maybe the aurora moved it.',
    backCta: 'Back to Home',
  },
};

// ---------- FINNISH ----------

export default en
