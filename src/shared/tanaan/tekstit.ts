import type { TanaanPaikka } from './retket.ts';

/** Osan tekstit. {n} on luku, {x} valmis lause, {paikka} paikan nimi taivutettuna. */
export interface TanaanTekstit {
  otsikko: string;
  johdanto: string;
  paikat: Record<TanaanPaikka, { nimi: string; missa: string; mista: string }>;
  valitse: string;
  lahella: string;
  haetaan: string;
  eiLupaa: string;
  kaukana: string;
  syy: { edullisin: string; saa: string; lapset: string; ensin: string };
  halvin: string;
  kaikenikaisille: string;
  ikaraja: string;
  tyyni: string; eiTuulta: string; selkea: string; pakkanen: string; tuuli: string; tuuliMetsa: string; sade: string; revontulet: string;
  pakkasta: { yksi: string; monta: string }; lamminta: { yksi: string; monta: string }; nolla: string;
  taivas: { selkea: string; puoli: string; pilvi: string };
  nyt: string; nytTaivas: string;
  tanaan: string; huomenna: string;
  klo: string;
  /** Kesto ja matka samalla rivillä. Väli- ja lauseenpäätemerkit ovat kielen omat. */
  kestoJaMatka: string;
  vapaana: string; paikkaa: { yksi: string; monta: string }; paikkoja: string; tilaa: string;
  lahtoKeskustasta: string; matkaPaikasta: string; matkaSinusta: string;
  /** Kun lähtöjä on yksi. Puuttuu kieliltä, joilla lause on sama. */
  tarjollaTanaanYksi?: string; tarjollaTanaan: string; tarjollaHuomenna: string; tarjollaMyohemmin: string;
  eiMitaan: string; virhe: string; listaan: string;
  luettu: string;
  naotsikko: string; saannot: readonly string[];
  henkilo: string; /** Kun hinta ei ole varmasti sama varaussivulla. */ hintaVaraussivulla: string;
  /** Napin tekstit sovelluksessa: {nimi} on retken nimi. */
  varaa: string; varaaNimi: string; kumppanilinkki: string;
  nosto: string; nostoTanaan: { yksi: string; monta: string }; nostoHuomenna: { yksi: string; monta: string };
}

export const TANAAN_FI: TanaanTekstit = {
  otsikko: 'Mitä tänään?',
  johdanto: 'Kolme retkeä, joissa on tilaa. Valitse paikkakunta tai käytä sijaintiasi.',
  paikat: {
    rovaniemi: { nimi: 'Rovaniemi', missa: 'Rovaniemellä', mista: 'Rovaniemen keskustasta' },
    levi: { nimi: 'Levi', missa: 'Levillä', mista: 'Levin keskustasta' },
    yllas: { nimi: 'Ylläs', missa: 'Ylläksellä', mista: 'Äkäslompolosta' },
    ruka: { nimi: 'Ruka', missa: 'Rukalla', mista: 'Rukan keskustasta' },
    pyha: { nimi: 'Pyhä', missa: 'Pyhällä', mista: 'Pyhätunturilta' },
  },
  valitse: 'Valitse paikkakunta',
  lahella: 'Lähelläni',
  haetaan: 'Haetaan sijaintia',
  eiLupaa: 'Sijaintia ei saatu. Valitse paikkakunta.',
  kaukana: 'Lähistöltäsi ei löytynyt lähtöpaikkoja. Valitse paikkakunta.',
  syy: { edullisin: 'Edullisin', saa: 'Sopii tähän säähän', lapset: 'Lasten kanssa', ensin: 'Lähtee ensin' },
  halvin: 'Halvin vapaa retki',
  kaikenikaisille: 'Sopii kaikenikäisille',
  ikaraja: 'Ikäraja {n} v',
  tyyni: 'Tyyntä ja {x}', eiTuulta: 'Ei kovaa tuulta, {x}', selkea: 'Selkeää ja {x}', pakkanen: 'Kova pakkanen, {x}', tuuli: 'Tuulta {n} m/s ja {x}', tuuliMetsa: 'Tuulta {n} m/s, reitti on metsän suojassa',
  sade: 'Lunta tai vettä luvassa, {x}', revontulet: 'Revontulien mahdollisuus {n} %',
  pakkasta: { yksi: '{n} aste pakkasta', monta: '{n} astetta pakkasta' }, lamminta: { yksi: '{n} aste lämmintä', monta: '{n} astetta lämmintä' }, nolla: 'nolla astetta',
  taivas: { selkea: 'selkeää', puoli: 'puolipilvistä', pilvi: 'pilvistä' },
  nyt: '{paikka} on nyt {x}.', nytTaivas: '{paikka} on nyt {x} ja {taivas}.',
  tanaan: 'Tänään', huomenna: 'Huomenna',
  klo: 'klo {x}',
  kestoJaMatka: 'Kesto {x}, {matka}',
  vapaana: 'Vapaana', paikkaa: { yksi: '{n} paikka', monta: '{n} paikkaa' }, paikkoja: 'Paikkoja', tilaa: 'on vapaana',
  lahtoKeskustasta: 'lähtö {x}', matkaPaikasta: 'noin {matka} {x}', matkaSinusta: 'noin {matka} sinusta',
  tarjollaTanaan: 'Vapaita lähtöjä tänään {n}.', tarjollaHuomenna: 'Tänään ei ole enää vapaita lähtöjä, huomenna niitä on {n}.', tarjollaMyohemmin: 'Tänään ja huomenna ei ole vapaita lähtöjä. Tässä ovat seuraavat.',
  eiMitaan: 'Täältä ei löytynyt vapaita lähtöjä viikon sisällä.', virhe: 'Vapaita lähtöjä ei saatu juuri nyt luettua.', listaan: 'Katso kaikki retket',
  luettu: 'Vapaat paikat on luettu järjestäjien kalentereista {x}. Varaat GetYourGuidessa ja näet siellä lopullisen hinnan ja vapaat ajat ennen maksua. Sää on Ilmatieteen laitoksen ennuste.',
  naotsikko: 'Näin valitsemme',
  saannot: [
    'Mukana ovat retket, joiden kalenterista vapaat paikat voi lukea. Luku on enintään 15 minuuttia vanha, ja lähtöön on vähintään puolitoista tuntia.',
    'Hinta näkyy, kun se on sama järjestäjän kalenterissa ja varaussivulla. Edullisin on halvin näistä.',
    'Lasten kanssa sopii retki, jonka ikäraja on enintään 6 vuotta, kesto enintään 3 tuntia ja lähtö päivällä.',
    'Säähän sopivin valitaan retken ajan ennusteesta. Tuulessa ja pakkasessa etusijalla ovat lyhyet retket metsässä, ja revontuliretki on mukana vain, kun mahdollisuus on vähintään 25 prosenttia.',
    'Paikkaa tässä osassa ei voi ostaa.',
  ],
  henkilo: '/ henkilö', hintaVaraussivulla: 'Hinta näkyy varaussivulla.',
  varaa: 'Varaa', varaaNimi: 'Varaa GetYourGuidessa, {nimi}', kumppanilinkki: 'Mainoslinkki',
  nosto: 'Kolme vapaata retkeä säähän, hintaan ja lapsille',
  nostoTanaan: { yksi: 'Tänään {paikka} {n}\u00A0vapaa lähtö, hinta\u00A0{x}', monta: 'Tänään {paikka} {n}\u00A0vapaata lähtöä alkaen\u00A0{x}' },
  nostoHuomenna: { yksi: 'Huomenna {paikka} {n}\u00A0vapaa lähtö, hinta\u00A0{x}', monta: 'Huomenna {paikka} {n}\u00A0vapaata lähtöä alkaen\u00A0{x}' },
};
