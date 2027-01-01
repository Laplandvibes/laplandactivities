/**
 * Kalastussivun tekstien muoto. Tekstit ovat kielittäin kansiossa src/locales/kalastus, ja ne latautuvat kielen muun
 * sisällön mukana (copy.<kieli>.ts, kenttä fishing.uusi).
 * Jokaisen säännön lähde: OpenBot Shared/kalastus-20270101/LAHTEET.md.
 */
export interface Mitta { cm: number; missa: string }
export type LajiId = 'lohi' | 'taimen' | 'harjus' | 'nieria' | 'kuha' | 'siika' | 'hauki' | 'ahven';
export interface Laji { nimi: string; mitat: Mitta[]; rauhoitus: string; lisa: string }
export type KausiId = 'pilkki' | 'harjus' | 'lohi' | 'teno' | 'taimen' | 'siika' | 'muut';
export type RantaId = 'ounasjoki' | 'ivalojoki' | 'simojoki' | 'eramaa';

export interface KalastusTekstit {
  heratys: {
    otsikko: string;
    maksu: { nimi: string; kenelle: string; hinnat: [string, string][]; nappi: string; hinta: string };
    lupa: { nimi: string; kenelle: string; hinnat: [string, string][]; nappi: string; hinta: string };
    vapaaOtsikko: string;
    vapaa: string[];
  };
  mitat: {
    otsikko: string; johdanto: string; raja: [string, string][];
    eiMittaa: string; rauhoitettu: string; eiRauhoitusta: string;
    lajit: Record<LajiId, Laji>;
    muistaOtsikko: string;
    muista: { otsikko: string; teksti: string; linkki: string }[];
  };
  kausi: {
    /** {kk} korvataan kuukaudella, esimerkiksi "tammikuussa". */
    otsikko: string;
    kuukaudessa: string[]; lyhyet: string[]; valitse: string;
    /** Yksi lause kuukaudesta: mitä silloin kannattaa tehdä. */
    vinkit: string[];
    saat: string; paikka: string; odottaa: string; et: string;
    /** {cm} korvataan alamitalla, ja kaksi mittaa yhdistetään sanalla `tai`. */
    mitta: string; tai: string;
    /** Kala, jota saa kalastaa vain osassa paikoista: missä saa ja missä ei. */
    osittain: { harjus: string; taimen: string; siika: string };
    simojoella: string;
    lohiTornio: [string, string]; lohiJoissa: [string, string]; teno: [string, string];
    vuosi: { otsikko: string; rivit: Record<KausiId, { nimi: string; selite: string }>; merkit: { auki: string; paras: string; kiinni: string; odottaa: string } };
  };
  joet: {
    otsikko: string; johdanto: string;
    tornio: { nimi: string; merkki: string; teksti: string; luvut: [string, string][]; saannot: [string, string][]; lupa: string };
    teno: { nimi: string; merkki: string; teksti: string; luvut: [string, string][]; kohdat: [string, string][]; saannot: string; kauppa: string };
    muut: Record<RantaId, { nimi: string; kalat: string; teksti: string; nappi: string }>;
    majoitus: string; // {paikka}
  };
  talviJaJarvet: {
    pilkki: { otsikko: string; teksti: string; luvut: [string, string][]; jaaOtsikko: string; jaa: string; nappi: string };
    jarvet: { otsikko: string; teksti: string; paikat: [string, string][]; nappi: string };
  };
  norja: {
    otsikko: string; rapuOtsikko: string; rapu: string; rapuNappi: string; veneNappi: string;
    turska: { nimi: string; mitat: Mitta[]; teksti: string };
    pallas: { nimi: string; mitat: Mitta[]; teksti: string };
    koti: { otsikko: string; luku: string; selite: string; johdanto: string; ehdot: string[] };
    meri: string;
  };
  matka: {
    otsikko: string; auto: [string, string, string][]; autoNappi: string; autoVinkki: string;
    kesa: string; kesaLista: string[]; talvi: string; talviLista: string[];
  };
  lisaa: { otsikko: string; retket: string; vedet: string; norja: string };
  lahteet: { otsikko: string; tarkistettu: string; lista: string[] };
  /** Majoituspaikkojen nimet kielen omilla merkeillä. Ilman tätä käytetään suomenkielistä nimeä. */
  paikat?: Record<string, string>;
  /** Lakisääteinen merkintä kumppanin napin vieressä (sääntö 144). */
  mainoslinkki: string;
  kuvat: { pilkki: string; jarvi: string; rapu: string; tornio: string; teno: string; piirros: string };
}
