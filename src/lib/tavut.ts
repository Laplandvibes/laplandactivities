/**
 * Pehmeä tavuviiva pitkien yhdyssanojen saumaan kapeassa kortissa ja otsikossa. Chrome ei tavuta suomea itse, joten "moottorikelkkareitit"
 * katkesi puhelimella keskeltä sanaa ("Moottorikelkkare / itit", mitattu 18.12.2026). Ruotsin, saksan ja hollannin selain tavuttaa vain,
 * jos siinä on sanakirja, muuten "Sneeuwscoote / r" (360 px, mitattu 22.12.2026). Muissa kielissä sanat ovat lyhyitä.
 */
const SAUMAT: Partial<Record<string, RegExp>> = {
  fi: /(moottori|kelkka|revontuli|lumikenkä|jäänmurtaja|kuningas|hiihto|huippu|aktiviteetti|husky(?![ij])|kennel(?=v)|eläin|karhun|kukkolan|kullan|läskipyörä(?!i)|nuotio(?=ill)|ametisti|jää(?=k)|karting(?=y)|kellunta|kansallis|keramiikka|valokuvaus)(?=\p{L}{4,})/giu,
  sv: /(aktivitets|heldags|vildmarks|pilkfiske|norrskens|isbrytar|familje|vetenskaps|kungskrabb|hundspanns|djur|snöskoter|huskydags|längdskid|sommar)(?=\p{L}{4,})/giu,
  de: /(aktivitäts|rentier|schlitten|schneeschuh|wissenschafts|weihnachts(?=mann)|mann(?=dorf)|mitternachts|sommer|boots|tier(?=erl))(?=\p{L}{4,})/giu,
  nl: /(activiteiten|koningskrab|sneeuw|schoen(?=wa)|scooter|wetenschaps|noorderlicht|dieren|rendier|gezins|puppy|beren|wildwater|keramiek|station(?=wagen))(?=\p{L}{4,})/giu,
};
export const tavuta = (s: string, lang: string): string => (SAUMAT[lang] ? s.replace(SAUMAT[lang], '$1\u00AD') : s);
