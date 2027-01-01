import type { KauppaCopy } from '../kauppa';

/** Kohdesivun rivit ja nähtävyydet suomeksi. Muut kielet ovat omissa kielitiedostoissaan. */
const t: Pick<KauppaCopy, 'rivit' | 'nahtavat' | 'maksuton'> = {
 "rivit": {
  "rovaniemi": [
   "Huskyja, poroja, kelkkoja ja revontulia marraskuusta maaliskuuhun.",
   "Yöllä on valoisaa. Syyskuussa on ruska, ja revontulet palaavat.",
   "Lento Helsingistä kestää 1 h 20 min. Yöjuna on perillä aamulla.",
   "2–3 yötä riittää Pajakylään, yhteen pitkään retkeen ja revontuliin."
  ],
  "levi": [
   "44 rinnettä, huskyja, kelkkoja ja porotiloja. Pujottelun maailmancup on marraskuussa.",
   "Gondoli vie pyöräilijät ja vaeltajat tunturiin. Golfia voi pelata yöllä.",
   "Kittilän lentoasemalta on 15 min. Kylässä kävelet joka paikkaan.",
   "3–5 yötä, jos haluat lasketella ja lähteä retkelle."
  ],
  "yllas": [
   "63 rinnettä ja noin 300 km latuja. Kylissä on pimeää, joten revontulet näkyvät hyvin.",
   "Vaella kansallispuistossa. Syyskuussa on ruska.",
   "Kittilän lentoasemalta on 35 min Ylläsjärvelle ja 50 min Äkäslompoloon.",
   "Vähintään 3 yötä. Maaliskuussa on paljon lunta ja valoisa päivä."
  ],
  "saariselka": [
   "Revontulia, kelkkaretkiä erämaahan ja savusauna Kiilopäällä.",
   "Kansallispuisto alkaa kylän reunalta. Tankavaarassa voit huuhtoa kultaa.",
   "Ivalon lentoasemalta on 25 km. Kylässä kävelet joka paikkaan.",
   "3 yötä riittää pitkään retkeen, revontuliin ja savusaunaan."
  ],
  "inari": [
   "Pimeä taivas revontulille.",
   "Veneretkiä Inarijärvelle kesäkuusta syyskuuhun.",
   "Ivalon lentoasemalta on 45 min. Autosta on hyötyä.",
   "Museo Siidassa menee puoli päivää. Moni käy samalla matkalla myös Saariselällä."
  ],
  "ruka": [
   "41 rinnettä, auki yleensä lokakuusta toukokuuhun.",
   "Karhuja katsellaan kojusta, ja Karhunkierros on 81 km.",
   "Kuusamon lentoasemalta on 27 km, autolla puoli tuntia.",
   "Karhunkierroksen 12 km:n reitti vie päivän. Varaa karhukoju kuukausia ennen."
  ],
  "posio": [
   "Riisitunturin puut ovat lumen peitossa tammikuusta maaliskuuhun.",
   "Vaella Korouomassa tai kävele Riisitunturille katsomaan järviä.",
   "Tarvitset auton. Rovaniemeltä on noin 2 h ja Rukalta noin 1 h.",
   "Päivä riittää. Ota ruokaa ja vettä mukaan, sillä kahviloita on vähän."
  ],
  "tornio": [
   "Jäänmurtaja Sampo risteilee joulukuusta huhtikuuhun.",
   "Kukkolankoskella nostetaan siikaa haavilla, ja golfia pelataan kahdessa maassa.",
   "Kemi-Tornion lentoasemalta on Kemiin 10 min ja Tornioon 25 min.",
   "1–2 yötä riittää. Torniosta kävelet rajan yli Ruotsiin."
  ],
  "pyha-luosto": [
   "Pyhällä on jyrkkiä ja loivia rinteitä. Luostolla lumijuna vie ametistikaivokselle.",
   "Kävele Isokurun rotkoon, joka on noin 220 m syvä.",
   "Rovaniemen lentoasemalta on noin 1,5 h. Kylien välillä ajaa puoli tuntia.",
   "2–3 yötä riittää. Valitse Pyhä laskemiseen ja Luosto kävelyyn."
  ]
 },
 "nahtavat": {
  "rov-santa-village": {
   "nimi": "Joulupukin Pajakylä",
   "tieto": "Tapaat Joulupukin ja ylität napapiirin. Sopii kaikenikäisille."
  },
  "rov-arktikum": {
   "nimi": "Arktikum",
   "tieto": "Museo ja tiedekeskus kertovat Lapin historiasta ja arktisesta luonnosta."
  },
  "rov-santapark": {
   "nimi": "SantaPark",
   "tieto": "Joulun teemapuisto maan alla luolassa. Sopii lapsiperheille."
  },
  "rov-ounasvaara-ski": {
   "nimi": "Ounasvaaran rinteet",
   "tieto": "10 rinnettä ja hiihtolatuja Rovaniemen keskustan vieressä. Hinta on päivän hissilippu."
  },
  "lev-ski-resort": {
   "nimi": "Levin rinteet",
   "tieto": "44 rinnettä ja 230 km latuja. Osa rinteistä on auki illalla."
  },
  "lev-bike-park": {
   "nimi": "Levi Bike Park",
   "tieto": "Hissi vie pyörän ylös. Reittejä on aloittelijoille ja kokeneille."
  },
  "yll-ski-resort": {
   "nimi": "Ylläksen rinteet",
   "tieto": "63 rinnettä, ja pisin on 3 km. Latuja on noin 300 km."
  },
  "yll-pallas-hike": {
   "nimi": "Pallas-Yllästunturin kansallispuisto",
   "tieto": "Merkityt polut kulkevat tunturissa, metsässä ja suon yli."
  },
  "saa-gold-panning": {
   "nimi": "Kultamuseo Tankavaarassa",
   "tieto": "Huuhdot kultaa ja saat pitää löytämäsi hiput."
  },
  "saa-uk-national-park": {
   "nimi": "Urho Kekkosen kansallispuisto",
   "tieto": "Päiväretkiä ja pitkiä vaelluksia. Autiotuvat ovat maksuttomia."
  },
  "ina-siida-museum": {
   "nimi": "Saamelaismuseo Siida",
   "tieto": "Museo kertoo saamelaisista ja pohjoisen luonnosta. Varaa puoli päivää."
  },
  "ina-pielpajärvi": {
   "nimi": "Pielpajärven erämaakirkko",
   "tieto": "Kirkko on vuodelta 1760. Sinne kävelee tai hiihtää 4,5 km metsän läpi."
  },
  "ruk-ski-resort": {
   "nimi": "Rukan rinteet",
   "tieto": "41 rinnettä ja 22 hissiä. Osa rinteistä on auki illalla."
  },
  "ruk-karhunkierros": {
   "nimi": "Karhunkierros",
   "tieto": "81 km:n vaellus Oulangan kansallispuistossa. Päivässä ehdit 12 km:n reitin."
  },
  "pos-riisitunturi": {
   "nimi": "Riisitunturin kansallispuisto",
   "tieto": "Lumiset puut näkyvät parhaiten tammikuusta maaliskuuhun."
  },
  "pos-korouoma": {
   "nimi": "Korouoman rotko",
   "tieto": "Talvella rotkon seinillä on jopa 40 m korkeita jääputouksia."
  },
  "pos-pentik": {
   "nimi": "Kulttuurikeskus Pentik-mäki",
   "tieto": "Keramiikkaa, museoita ja kahvila Posion keskustassa."
  },
  "tor-snowcastle": {
   "nimi": "Kemin lumihalli",
   "tieto": "Jääveistoksia ja jääliukumäki sisällä. Auki ympäri vuoden."
  },
  "tor-whitefish-festival": {
   "nimi": "Kukkolankoski",
   "tieto": "Kesällä näet, miten siikaa nostetaan koskesta haavilla."
  },
  "tor-green-zone": {
   "nimi": "Green Zone Golf",
   "tieto": "Pelaat samalla kierroksella Suomessa ja Ruotsissa."
  },
  "pyh-amethyst-mine": {
   "nimi": "Lampivaaran ametistikaivos",
   "tieto": "Kaivat itse ja saat pitää yhden kiven. Hinta on kaivoksen portilta."
  },
  "pyh-national-park": {
   "nimi": "Pyhä-Luoston kansallispuisto",
   "tieto": "Isokuru on noin 220 m syvä. Reitillä on portaita ja pitkospuita."
  },
  "pyh-ski-resort": {
   "nimi": "Pyhän rinteet",
   "tieto": "Korkeusero on 280 m. Lapsille on loivia rinteitä, kokeneille kumpareita."
  },
  "kem-suomu-ski": {
   "nimi": "Suomun rinteet",
   "tieto": "10 rinnettä noin 40 minuutin päässä Kemijärveltä. Hinta on päivän hissilippu."
  },
  "kem-santas-village": {
   "nimi": "Santa’s Little Village",
   "tieto": "Joulupukki ja pieni hirsihotelli Kemijärven rannalla."
  }
 },
 "maksuton": "Ei pääsymaksua"
};
export default t;
