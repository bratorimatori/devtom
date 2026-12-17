/**
 * Preview websites for local trade businesses (lab experiment "sajt za firme").
 *
 * We build a finished site for a business that has none, send the owner the
 * link, and offer to hand it over. Every preview says plainly that it is a
 * DevTom proposal and not the firm's official site, and none of them is indexed:
 * a customer must never land on a preview and mistake it for the business.
 *
 * To add a business: one entry in `businesses` below. Trade copy (services,
 * process, FAQ) comes from `trades`, so an entry needs only the facts that are
 * specific to the firm. Leave out anything you cannot confirm from its public
 * listing; the page drops the matching element rather than inventing it.
 */

export type TradeKey = "klima" | "pvc";

export interface TradeService {
  title: string;
  text: string;
  icon: "install" | "clean" | "gas" | "repair" | "move" | "advice" | "window" | "door" | "blind" | "screen" | "replace" | "tune";
}

export interface Trade {
  /** Short label, e.g. for the kicker above the headline. */
  label: string;
  headline: (city: string) => string;
  subhead: (city: string) => string;
  services: TradeService[];
  process: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  /** CSS class in globals.css that sets the accent colours for this trade. */
  themeClass: string;
}

export interface PreviewBusiness {
  /** URL slug: devtom.co/p/<slug>. Short, so it fits in a Viber message. */
  slug: string;
  name: string;
  trade: TradeKey;
  city: string;
  /** Display format, e.g. "+381 63 123 4567". Also used for tel: and Viber. */
  phone: string;
  /** Most owners use Viber on the same number. Set false if they do not. */
  viber?: boolean;
  address?: string;
  /** Free text exactly as on the listing, e.g. "Pon - Sub, 08 - 20h". */
  hours?: string;
  /** Google rating and count, only as shown on the public listing. */
  rating?: number;
  reviews?: number;
  /** Year the firm started, only if the listing or its own material says so. */
  since?: number;
  /** Overrides the default service area for the city. */
  areas?: string[];
  /** Made up for demonstration. Shows a notice so nobody takes it as a real firm. */
  sample?: boolean;
}

const NOVI_SAD_AREAS = ["Novi Sad", "Petrovaradin", "Sremska Kamenica", "Veternik", "Futog", "Kać"];

export const defaultAreas: Record<string, string[]> = {
  "Novi Sad": NOVI_SAD_AREAS,
};

export const trades: Record<TradeKey, Trade> = {
  klima: {
    label: "Klima uređaji",
    headline: (city) => `Ugradnja i servis klima uređaja u ${locative(city)}`,
    subhead: () =>
      "Montaža, servis, čišćenje i dopuna freona. Dolazimo na vašu adresu, dogovaramo termin koji vama odgovara.",
    services: [
      { icon: "install", title: "Ugradnja klima uređaja", text: "Montaža inverter i standardnih klima, uz procenu najboljeg mesta za unutrašnju i spoljnu jedinicu." },
      { icon: "clean", title: "Servis i čišćenje", text: "Pranje i dezinfekcija unutrašnje i spoljne jedinice i provera rada pre sezone." },
      { icon: "gas", title: "Dopuna freona", text: "Provera pritiska, pronalaženje curenja i dopuna gasa R32 ili R410A." },
      { icon: "repair", title: "Popravka kvarova", text: "Klima ne hladi, curi voda ili čudno zvuči? Pronalazimo uzrok i otklanjamo kvar." },
      { icon: "move", title: "Demontaža i premeštanje", text: "Bezbedna demontaža, prevoz i ponovna ugradnja na novoj lokaciji." },
      { icon: "advice", title: "Pomoć pri izboru uređaja", text: "Savet koji uređaj odgovara kvadraturi prostora, nameni i budžetu." },
    ],
    process: [
      { title: "Pozovite ili pišite na Viber", text: "Recite nam šta vam treba i gde se nalazite." },
      { title: "Dogovaramo termin", text: "Dolazimo na adresu i dajemo vam jasnu cenu pre početka rada." },
      { title: "Ugradnja ili servis", text: "Radimo uredno, proveravamo rad uređaja i odnosimo otpad." },
    ],
    faq: [
      { q: "Koliko traje ugradnja klime?", a: "Standardna ugradnja obično traje dva do četiri sata, u zavisnosti od dužine instalacije i pristupa mestu za spoljnu jedinicu." },
      { q: "Koliko često treba servisirati klimu?", a: "Preporuka je jednom godišnje, najbolje pre leta. Ako klimom i grejete, dobro je proveriti je i pred zimu." },
      { q: "Da li dajete garanciju?", a: "Da, na izvedene radove dajemo garanciju. Tačne uslove dobijate uz ponudu." },
      { q: "Da li dolazite i van grada?", a: "Radimo u gradu i okolnim mestima. Pozovite nas da proverimo termin za vašu lokaciju." },
    ],
    themeClass: "trade-klima",
  },
  pvc: {
    label: "PVC i ALU stolarija",
    headline: (city) => `PVC i ALU stolarija po meri u ${locative(city)}`,
    subhead: () =>
      "Prozori, vrata, roletne i komarnici. Merenje na adresi, izrada po meri i ugradnja.",
    services: [
      { icon: "window", title: "PVC prozori", text: "Višekomorni profili sa dvostrukim ili trostrukim staklom za bolju toplotnu i zvučnu izolaciju." },
      { icon: "door", title: "Ulazna i balkonska vrata", text: "PVC i aluminijumska vrata po meri, sa sigurnosnim bravama i kvalitetnim okovom." },
      { icon: "blind", title: "Roletne", text: "Spoljne roletne, na kaiš ili na motor, i unutrašnja zaštita od sunca." },
      { icon: "screen", title: "Komarnici", text: "Fiksni, rolo i plise komarnici po meri za prozore i vrata." },
      { icon: "replace", title: "Zamena stare stolarije", text: "Demontaža starih prozora i ugradnja novih, uz što manje oštećenja zidova." },
      { icon: "tune", title: "Servis i podešavanje", text: "Podešavanje okova, zamena dihtunga i stakla, popravka roletni." },
    ],
    process: [
      { title: "Merenje na adresi", text: "Dolazimo, uzimamo tačne mere i savetujemo vas oko profila i stakla." },
      { title: "Ponuda i izbor", text: "Dobijate jasnu ponudu sa cenom i rokom izrade." },
      { title: "Izrada i ugradnja", text: "Izrađujemo po meri i ugrađujemo, uz završnu obradu i čišćenje." },
    ],
    faq: [
      { q: "Koliko traje izrada prozora?", a: "Rok zavisi od profila i količine. Tačan rok dobijate uz ponudu, posle merenja." },
      { q: "Kako izgleda merenje?", a: "Dolazimo na adresu, uzimamo mere za svaki otvor i predlažemo rešenje. Posle toga dobijate ponudu." },
      { q: "Da li radite i servis postojeće stolarije?", a: "Da, menjamo okov, dihtunge i staklo i popravljamo roletne." },
      { q: "Da li dajete garanciju?", a: "Da, i na stolariju i na ugradnju. Tačne uslove dobijate uz ponudu." },
    ],
    themeClass: "trade-pvc",
  },
};

/** "u Novom Sadu", not "u Novi Sad". Add a city here before using it. */
function locative(city: string) {
  const forms: Record<string, string> = {
    "Novi Sad": "Novom Sadu",
    Beograd: "Beogradu",
    Subotica: "Subotici",
    Zrenjanin: "Zrenjaninu",
  };
  return forms[city] ?? city;
}

/** What the owner gets if they take the site. One place to change the price. */
export const offer = {
  price: "15.000 RSD",
  priceNote: "jednokratno, prva godina uključena",
  renewal: "6.000 RSD godišnje od druge godine",
  includes: [
    "Ovaj sajt, sa vašim fotografijama i tekstom koji vi odobrite",
    "Domen po izboru (npr. vasafirma.rs) i hosting",
    "Podešavanje Google profila firme, da vas lakše nađu na mapi",
    "Izmene teksta, cena i fotografija kad god vam zatrebaju",
  ],
};

export const businesses: PreviewBusiness[] = [
  {
    slug: "primer-klima",
    name: "Primer Klima",
    trade: "klima",
    city: "Novi Sad",
    phone: "+381 60 000 0000",
    hours: "Pon - Sub, 08 - 20h",
    rating: 4.9,
    reviews: 87,
    since: 2014,
    sample: true,
  },
  {
    slug: "primer-pvc",
    name: "Primer PVC Stolarija",
    trade: "pvc",
    city: "Novi Sad",
    phone: "+381 60 000 0001",
    address: "Primer ulica 1, Novi Sad",
    hours: "Pon - Pet, 08 - 17h, Sub 08 - 13h",
    rating: 4.8,
    reviews: 42,
    sample: true,
  },
];

export function getPreview(slug: string) {
  return businesses.find((business) => business.slug === slug);
}

/** "+381 60 000 0000" -> "+381600000000", for tel: and Viber links. */
export function dialable(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}
