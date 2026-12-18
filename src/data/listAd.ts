/**
 * The one advertising place of the trips page /local-tours (17.12.2026, the owner: "miksei vetolaatikko ja mainospaikka tuohon?").
 * `null`: not sold, the place invites a company to it only in the preview for businesses, `?esikatselu=1` (in Finnish, English and Swedish, the network's rule for unsold places,
 * shared/adSlotsCopy.ts). A sold one is shown in every language and is always marked with the word "Mainos" in the reader's language.
 */
export interface ListAdContent {
  image: string;
  title: string;
  body: string;
  cta: string;
  href: string;
}

export const LIST_AD: ListAdContent | null = null;
