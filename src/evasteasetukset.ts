import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston laplandactivities.fi evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'laplandactivities_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'laplandactivities.fi',
  palvelut: {
    googleAnalytics: 'G-QCMSX6XHW6',
    getYourGuide: 'VRMKD7N',
  },
};
