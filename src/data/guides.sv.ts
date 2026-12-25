// Säsongs- och planeringsguide på svenska för resmåls- och kategorisidor.
// Skriven på svenska, inte maskinöversatt. Faktaunderlag: src/data/destinations.ts,
// categories.ts och activities.ts — inga påhittade priser, besökssiffror eller
// temperaturer. Tilltal: du, som i copy.sv.ts.

import type { Guides } from './guideI18n';

const guides: Guides = {
  destinations: {
    rovaniemi: {
      seasonsTitle: 'Rovaniemi säsong för säsong',
      seasonWinter: "Från november till mars kan du köra snöskoter, åka hundspann och rensläde, pimpla och ge dig ut för att se norrsken. I december är dagen mycket kort, så det är mörkt länge. Jul och nyår är årets livligaste veckor.",
      seasonSummer: 'På sommaren är det ljust hela natten. På hundgårdarna kan du träffa hundar och valpar. Arktikum är öppet året runt. SantaPark har sommaröppet från början av juli till mitten av augusti. I september kommer höstfärgerna, och då kan du få se norrsken igen.',
      planTitle: 'Planera en resa till Rovaniemi',
      planGetting: "Flyget från Helsingfors tar en dryg timme. Nattåget är framme på morgonen. Många husky- och renföretag ligger ungefär 20 minuters bilväg bort och hämtar dig på hotellet. Du behöver alltså inte nödvändigtvis bil.",
      planStay: 'Två eller tre nätter räcker. Du hinner besöka Jultomtens by, göra en lång tur och ge dig ut en kväll för att se norrsken. Boka turer för december, februari och mars i god tid. Att korsa polcirkeln är gratis. Ett diplom kostar några euro.',
    },
    levi: {
      seasonsTitle: 'Levi säsong för säsong',
      seasonWinter: "Levi har 44 nedfarter och 26 liftar. Två av dem är gondolliftar. I november körs världscupen i slalom här. Du kan också köra hundspann och snöskoter, besöka en rengård och ge dig ut för att se norrsken.",
      seasonSummer: "På sommaren tar gondolen cyklister och vandrare upp på fjället. Du kan spela golf mitt i natten, eftersom solen inte går ner. Vinterns skidspår är gång- och löpleder på sommaren.",
      planTitle: 'Planera en resa till Levi',
      planGetting: 'Från Kittilä flygplats är det ungefär 15 minuter till Levi. I byn når du allt till fots. Bil behöver du bara om du vill besöka till exempel Ylläs.',
      planStay: "Boka tre till fem nätter om du vill åka utför och följa med på en tur. Rummen vid backen och hundspannsturerna fylls först under julen och sportloven i mars. Liftkort och skidor ordnar du lätt på plats.",
    },
    yllas: {
      seasonsTitle: 'Ylläs säsong för säsong',
      seasonWinter: 'Ylläs har 63 nedfarter, och den längsta är tre kilometer. Det finns ungefär 300 kilometer skidspår. Byarna är små, så himlen är mörk och norrskenet syns bra.',
      seasonSummer: "På sommaren kan du vandra i Pallas-Yllästunturi nationalpark. Lederna går på fjället, i skogen och på spänger över myren. På sensommaren finns det bär och svamp i skogen, och i september kommer höstfärgerna.",
      planTitle: 'Planera en resa till Ylläs',
      planGetting: "Från Kittilä flygplats tar det ungefär 35 minuter till Ylläsjärvi och 50 minuter till Äkäslompolo. Byarna ligger på olika sidor av fjället, så välj by innan du bokar. Äkäslompolo är lugnare. Med bil är det lättare att ta sig runt.",
      planStay: 'Välj Ylläs om du vill ha lugn och ro, mörk himmel och långa skidspår. Boka minst tre nätter. I mars är det mycket snö och dagarna är ljusa.',
    },
    saariselka: {
      seasonsTitle: 'Saariselkä säsong för säsong',
      seasonWinter: "Norrsken kan man se från september till april. Mitt i vintern är dagen kort. Du kan köra snöskoter i vildmarken, åka utför och besöka rökbastun i Kiilopää. Bredvid bastun finns en vak.",
      seasonSummer: 'Urho Kekkonens nationalpark börjar i utkanten av byn. Lederna och ödestugorna är gratis. I Tankavaara kan du vaska guld och behålla guldkornen du hittar. Från Kirkenes i Norge kan du åka ut och fånga kungskrabba.',
      planTitle: 'Planera en resa till Saariselkä',
      planGetting: "Flyg till Ivalo. Därifrån är det 25 kilometer. I byn når du allt till fots. Till Tankavaara och Kiilopää behöver du bil eller en tur där transport ingår. Till Enare kan du göra en dagstur.",
      planStay: 'På tre nätter hinner du göra en lång vandring eller en snöskotertur, spana efter norrsken och besöka rökbastun. Avsätt en hel dag för kungskrabbsturen. Ödestugor går inte att boka. Den som kommer först får plats.',
    },
    inari: {
      seasonsTitle: 'Enare säsong för säsong',
      seasonWinter: "Vintern är tyst och mörk, så norrskenet syns bra. Det samiska museet Siida tar en halv dag. Du kan besöka en renskötarfamilj och höra om deras arbete.",
      seasonSummer: "På sommaren kan du åka båt på Enare träsk och se Ukonsaari, som är en helig plats för samerna. Du kan också paddla på natten, eftersom solen inte går ner. Till ödemarkskyrkan i Pielpajärvi går du genom gammal skog. Hjortronen mognar i slutet av juli.",
      planTitle: 'Planera en resa till Enare',
      planGetting: 'Från Ivalo flygplats tar det ungefär 45 minuter. I byn kan du gå till fots, men många ställen ligger längre bort vid sjön. Det är bra att ha bil. Många besöker också Saariselkä på samma resa.',
      planStay: 'Avsätt minst en halv dag för Siida. Från oktober till maj har museet stängt på söndagar. Båtturer finns bara från juni till september. Enare passar dig som vill lära känna den samiska kulturen och ha lugn och ro. Någon skidort är det här inte.',
    },
    ruka: {
      seasonsTitle: 'Ruka säsong för säsong',
      seasonWinter: 'I Ruka kan man oftast åka utför från oktober till maj, eftersom snö sparas över sommaren. Det finns 41 nedfarter och 22 liftar, och byn ligger intill backarna. Du kan också köra snöskoter och hundspann. I Korouoma klättrar man på frusna vattenfall.',
      seasonSummer: 'På sommaren kan du skåda björn från ett gömsle och åka forsränning på Kitkajoki. Karhunkierros är en 81 kilometer lång vandringsled i Oulanka nationalpark. I backarna kan man cykla mountainbike.',
      planTitle: 'Planera en resa till Ruka',
      planGetting: 'Från Kuusamo flygplats är det 27 kilometer till Ruka, ungefär en halvtimme med bil. Ruka ligger i Kuusamo, precis söder om gränsen till Lappland. Hyr bil om du vill besöka Oulanka, Korouoma eller björngömslena.',
      planStay: 'Bo intill backen om du åker utför. Då behöver du ingen bil. Boka björngömslet flera månader i förväg. Karhunkierros har också en rutt på 12 kilometer som du går på en dag.',
    },
    posio: {
      seasonsTitle: 'Posio säsong för säsong',
      seasonWinter: 'Från januari till mars är träden på Riisitunturi täckta av tjock snö. I kanjonen Korouoma finns frusna vattenfall, och de högsta är ungefär 40 meter. Båda går att göra som dagsvandring. Ge dig av på morgonen, för dagen är kort.',
      seasonSummer: 'På sommaren kan du vandra i Korouoma och gå upp på Riisitunturi för att se sjöarna. När det regnar kan du besöka Pentiks galleri och fabriksbutik.',
      planTitle: 'Planera en resa till Posio',
      planGetting: 'Du behöver bil. Från Rovaniemi tar det ungefär två timmar och från Ruka ungefär en timme. Du kan göra en dagstur från båda.',
      planStay: "En dag räcker för nationalparken eller kanjonen och för Pentiks butik. Ta med mat och vatten, för det finns få kaféer. Snötäckta träd ser du bäst från januari till mars.",
    },
    tornio: {
      seasonsTitle: 'Torneå, Haparanda och Kemi säsong för säsong',
      seasonWinter: 'Från Kemi kan du åka med isbrytaren Sampo. Den som är minst 140 cm lång kan flyta i havet i räddningsdräkt. På SnowCastle-området finns en snöhall som är öppen hela året och på vintern en snöpark. Själva snöslottet byggs inte längre.',
      seasonSummer: "Vid Kukkolaforsen ser du hur man tar upp sik med en långskaftad håv. I Torneälven fiskar man lax. På Green Zone Golf spelar du i både Finland och Sverige under samma runda.",
      planTitle: 'Planera en resa till Torneå',
      planGetting: "Från Kemi-Torneå flygplats tar det ungefär 10 minuter till Kemi och ungefär 25 minuter till Torneå. Från Torneå går du över gränsen till Haparanda i Sverige.",
      planStay: 'En eller två nätter räcker. På vintern hinner du med isbrytaren och snöparken. På sommaren hinner du besöka älven och spela golf. IKEA i Haparanda ligger precis vid gränsen.',
    },
    'pyha-luosto': {
      seasonsTitle: 'Pyhä-Luosto säsong för säsong',
      seasonWinter: 'Pyhä har branta backar och lätta backar för barn. Från Luosto går ett snötåg till ametistgruvan i Lampivaara. Mellan byarna ligger en nationalpark där man kan åka längdskidor.',
      seasonSummer: "På sommaren kan du gå till ravinen Isokuru, som är ungefär 220 meter djup. Längs leden finns spänger och trappor. I ametistgruvan får du gräva själv och behålla en sten.",
      planTitle: 'Planera en resa till Pyhä-Luosto',
      planGetting: "Från Rovaniemi flygplats tar det ungefär 1,5 timmar. Pyhä och Luosto är två olika byar, och det tar ungefär en halvtimme att köra mellan dem. Välj by innan du bokar.",
      planStay: 'Välj Pyhä om du vill åka utför. Välj Luosto om du vill promenera och gräva efter ametister. Två eller tre nätter räcker. Från båda byarna går det markerade leder till nationalparken.',
    },
    kemijarvi: {
      seasonsTitle: 'Kemijärvi säsong för säsong',
      seasonWinter: 'Du kan pimpla på sjön nära centrum och köra ett eget hundspann. I Santa’s Little Village träffar du jultomten. Till backarna i Suomu är det ungefär 40 minuter med bil.',
      seasonSummer: "På stadens gator står stora träskulpturer. De har gjorts under den internationella träskulpturveckan sedan 1985. På sjön kan du åka båt och fiska.",
      planTitle: 'Planera en resa till Kemijärvi',
      planGetting: "Ett nattåg om dagen går från Helsingfors ända till Kemijärvi. Från Rovaniemi kör du bil i ungefär en timme. Till Pyhä är det 50 kilometer.",
      planStay: 'Kemijärvi passar dig som kommer med tåg och vill ha lugn och ro. Till Pyhä och Suomu är det en kort bilresa. En eller två nätter räcker.',
    },
  },

  categories: {
    adventure: {
      coversTitle: 'Vad arktiskt äventyr betyder här',
      covers: "Du kan köra snöskoter i allt från ett par timmar till en hel dag. Du kan köra iskarting på en frusen sjö, klättra på ett fruset vattenfall i Korouoma eller sova på ett snöhotell. Från Kemi kan du åka med en isbrytare. På sommaren kan du åka forsränning på Kitkajoki.",
      whenToGo: 'De flesta turer går från november till mars, när det finns tillräckligt med snö och is. Forsränning ordnas från våren till hösten. Snöhotellen är öppna bara på vintern.',
      chooseTitle: 'Att välja äventyrstur',
      choosing: 'Välj först längden. En kort tur passar om du inte har kört snöskoter förut. På en lång tur kommer du längre bort. Den som kör snöskotern måste ha körkort. Barn sitter ofta i guidens släde. Vid isklättring är en guide med och utrustningen ingår i priset, men du måste ha god kondition.',
      bring: "Du får overall, stövlar, handskar och hjälm. Ta på dig ett underställ av ull eller tekniskt material och en varm tröja under. Ta med en tunn mössa som får plats under hjälmen. Kom ihåg körkortet om du kör själv. Ha telefonen i innerfickan, för batteriet tar snabbt slut i kylan.",
    },
    animals: {
      coversTitle: 'Att möta Arktis djur',
      covers: 'Du kan köra hundspann, besöka en hundgård eller en rengård eller skåda björn från ett gömsle i Kuusamo. I Ranua djurpark ser du isbjörnar, lodjur och järvar. I Enare kan du hälsa på hos en samisk renskötarfamilj.',
      whenToGo: "Slädturer körs från november till april, när det ligger snö på marken. Hundgårdarna är öppna också på sommaren. Björnar skådar man från våren till början av hösten.",
      chooseTitle: 'Att välja djurupplevelse',
      choosing: 'Bestäm först om du vill köra själv eller åka med. Om du kör själv delar två personer vanligtvis på en släde och byter plats ibland. En kort åktur och ett gårdsbesök passar små barn. Med ren åker man långsamt och lugnt.',
      bring: 'Du får en overall till slädturen. Ta med handskar som du kan använda kameran med. I björngömslet sitter du stilla i många timmar, så klä dig varmt. Blixt får inte användas.',
    },
    'northern-lights': {
      coversTitle: 'Så fungerar norrskensjakt i Lappland',
      covers: "Guiden läser prognosen och tar dig till en plats där himlen är klar. Du kan åka med buss eller snöskoter eller gå på snöskor. På en fototur hjälper guiden dig med kameran.",
      whenToGo: "Norrsken kan man se från september till april. Himlen måste vara mörk och klar. Det syns inte alltid just den kväll du är ute, så avsätt två eller tre kvällar på resan.",
      chooseTitle: 'Att välja norrskenstur',
      choosing: "Välj buss om vädret är osäkert. Med buss kan guiden köra långt för att hitta klar himmel. Välj en fototur om du vill ha bra bilder. Med snöskor och snöskoter kommer du till en tyst plats, men inte lika långt.",
      bring: "Du står ute länge, så ta på dig mer än på dagen. Fråga om du får en overall. Ta med yllestrumpor, varma handskar och ett extra batteri. Kameran behöver ett stativ. Använd inte en stark lampa, för den stör andra.",
    },
    'winter-sports': {
      coversTitle: 'Skidåkning och snösport i Lappland',
      covers: "Du kan åka utför i Levi, Ylläs, Saariselkä, Ruka, Pyhä, Luosto och Suomu och på Ounasvaara i Rovaniemi. Du kan också åka längdskidor, gå på snöskor och cykla fatbike.",
      whenToGo: 'Ruka och Levi öppnar oftast backar redan i oktober. På de flesta orter kan man åka utför från november eller december till april. I mars och april är det mycket snö och dagarna är ljusa.',
      chooseTitle: 'Att välja skidort',
      choosing: 'Levi ligger en kvart från flygplatsen och har mest kvällsliv. Ylläs har långa nedfarter och många skidspår. I Ruka bor du intill backarna. Pyhä passar familjer. Ounasvaara når du från centrum av Rovaniemi, och i Suomu är det lugnt.',
      bring: "Skidor och bräda kan du hyra på alla skidorter. Ta med skidglasögon och ansiktsskydd, för det blåser på fjället. Kontrollera skidspårens skick innan du ger dig av.",
    },
    wellness: {
      coversTitle: 'Bastu och arktiskt välbefinnande',
      covers: 'Rökbastun i Kiilopää värms i flera timmar, och ångan är mjuk. Efter bastun kan du doppa dig i vaken. Vid isflytning får du en räddningsdräkt och flyter torr bland isen.',
      whenToGo: "Du kan basta året runt. Vaken och isflytningen hör till vintern. Rökbastun är öppen bara vissa tider, så kontrollera dem innan du ger dig av.",
      chooseTitle: 'Att välja bastuupplevelse',
      choosing: 'Välj rökbastun om du vill prova det gamla sättet att basta. Du behöver inte gå ner i vaken. Välj isflytning om du vill ut i isigt vatten men inte vill bli blöt.',
      bring: 'Ta med badkläder och handduk. Ofta går de också att hyra. Fråga om man har badkläder i bastun. Avsätt tid så att du hinner svalna i lugn och ro.',
    },
    culture: {
      coversTitle: 'Samiskt arv, tomten och den arktiska berättelsen',
      covers: "I Enare kan du besöka det samiska museet Siida och i Levi Samiland. I Rovaniemi finns Jultomtens by, SantaPark och Arktikum. På vintern kan du besöka en snöby.",
      whenToGo: 'Museerna är öppna året runt, men Siida har stängt på söndagar från oktober till maj. SantaPark är öppet till och med den 23 januari 2027 och igen 2 juli–14 augusti 2027. Snöbyarna är öppna från december till april. I Tankavaara kan du vaska guld, och ametistgruvan i Lampivaara kan du besöka både sommar och vinter.',
      chooseTitle: 'Att välja kulturbesök',
      choosing: 'Om du vill lära dig om samerna ska du besöka Siida och en renskötarfamilj i Enare. Med barn kan du åka till Jultomtens by eller SantaPark. Arktikum berättar om norrskenet och livet i norr.',
      bring: 'Avsätt minst en halv dag för Siida. I snöbyn är det minusgrader också inomhus, så behåll ytterkläderna på. I Tankavaara får du behålla guldet du hittar. I Lampivaara får du behålla en ametist.',
    },
    summer: {
      coversTitle: 'Lappland under de ljusa månaderna',
      covers: 'Du kan vandra i nationalparker, på allt från korta leder till den 81 kilometer långa Karhunkierros. Du kan paddla på Enare träsk på natten, cykla mountainbike i Levi och spela golf när solen inte går ner.',
      whenToGo: 'Sommaren varar från juni till augusti. Vid midsommar går solen inte ner. Hjortronen mognar i slutet av juli. I september kommer höstfärgerna och myggen är få, och då kan du få se norrsken igen.',
      chooseTitle: 'Att välja sommarresa',
      choosing: 'På en dagsvandring kan du ge dig ut från byn utan tillstånd. För en lång vandring behöver du karta och en plan. Ödestugorna är gratis, men de går inte att boka. För forsränning och din första paddeltur är det bäst att ta en guide.',
      bring: 'Myggen är flest i juli. Ta med myggmedel och myggnät. Ta med en sovmask, för nätterna är ljusa. Skorna måste tåla vatten, för spängerna kan vara blöta.',
    },
    food: {
      coversTitle: 'Att äta i norr',
      covers: "I kåtan lagas maten över öppen eld. Ofta serveras ren, fisk och bröd. Du kan också plocka bär och svamp med en guide. Vid Kukkolaforsen får du sik som har tagits upp ur forsen.",
      whenToGo: "Vid lägerelden äter man året runt. Bär finns från juli och svamp från augusti. Vid Kukkolaforsen tar man upp sik på sommaren.",
      chooseTitle: 'Att välja matupplevelse',
      choosing: 'På en kåtamiddag äter alla vanligtvis samma mat, och kvällen tar några timmar. På en bärtur berättar guiden vad som är säkert att äta. Du behöver inte ha god kondition för någon av dem.',
      bring: "Berätta om allergier när du bokar. Klä dig varmt, för i kåtan är det kallt om du sitter långt från elden. Bär och svamp får du plocka i skogen utan tillstånd.",
    },
    fishing: {
      coversTitle: 'Fiske i tre sorters vatten',
      covers: "På vintern kan du pimpla på en frusen sjö. På sommaren kan du fiska lax i Torneälven, men du behöver tillstånd. I Kirkenes i Norge kan du åka ut och fånga kungskrabba. Tillstånd och regler finns i vår fiskeguide.",
      whenToGo: "Pimpla kan man från december till april. Lax får man fiska bara under en del av sommaren, och datumen bestäms varje år. Kungskrabbsturer finns på sommaren och på vintern.",
      chooseTitle: 'Att välja fisketur',
      choosing: "En pimpelfisketur är enklast. Guiden gör hålet i isen, tar med utrustningen och bjuder ofta på mat vid elden. Laxfiske kräver tillstånd och erfarenhet. På en kungskrabbstur åker du båt eller snöskoter och äter krabborna till sist.",
      bring: 'På en guidad tur får du utrustningen. Om du fiskar på egen hand ska du kontrollera reglerna innan du ger dig av. De ändras varje år. Gå ut på isen utan guide bara om du vet att den håller.',
    },
  },

  indexes: {
    destList: {
      leadTitle: 'Så skiljer sig de tio resmålen',
      lead: 'Rovaniemi har flest turer, och dit kommer du med flyg och nattåg. I Levi och Ruka bor du nära backarna. Ylläs och Saariselkä är lugnare. I Enare kan du lära känna den samiska kulturen. Posio, Torneå och Kemijärvi passar om du vill undvika trängsel.',
      note: "Avstånden är långa. Mellan två platser kan det vara två timmars bilväg. Välj en plats om semestern är kort. På en vecka hinner du med två.",
    },
    catList: {
      leadTitle: 'Välja efter aktivitet i stället för efter plats',
      lead: 'Välj först aktivitet och sedan plats. På varje sida står det när turerna går, hur de skiljer sig åt och vad du ska ta med.',
      note: 'Snö och is finns från november till april. Vandra och paddla kan man från juni till augusti. Norrsken kan man se från september till april. Björnar skådar man på sommaren.',
    },
  },
};

export default guides;
