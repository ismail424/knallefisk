/**
 * Single source of truth for site-wide facts: stores, opening hours,
 * contact details and the public URL. Header, footer, pages, sitemap and
 * the LocalBusiness structured data all read from here so the numbers can
 * never drift apart again.
 */

export const SITE_URL = 'https://www.knallefisk.se';
export const SITE_NAME = 'Knallefisk';
export const TAGLINE = 'Färska fisken över hela disken';
export const FOUNDED_YEAR = 2006;

export const CONTACT_EMAILS = ['rsacic@yahoo.se', 'almir_hamza@hotmail.com'];

export interface DayHours {
  day: string;
  /** e.g. "10:00–18:00", or null when closed */
  hours: string | null;
}

export interface Store {
  id: 'boras' | 'skene';
  /** Short name used in UI, e.g. "Borås" */
  name: string;
  /** Full display name, e.g. "Knallefisk Borås" */
  fullName: string;
  streetAddress: string;
  postalCode: string;
  city: string;
  /** Display format, e.g. "070 836 59 71" */
  phone: string;
  /** E.164 format for tel: links and structured data, e.g. "+46708365971" */
  phoneE164: string;
  /** Monday–Sunday, in order */
  hours: DayHours[];
  /** Compact one-line summary for footer and cards */
  hoursSummary: string;
  /** Dated exceptions to `hours` during HOLIDAY_HOURS, keyed by YYYY-MM-DD */
  holidayHours?: Record<string, string | null>;
  /** Other names the store goes by (e.g. on its Google Business Profile) */
  alternateNames?: string[];
  /** The store's Google Maps listing, linked from structured data as sameAs */
  googleMapsUrl?: string;
  /** Coordinates for structured data (schema.org GeoCoordinates) */
  geo: { latitude: number; longitude: number };
  /** Google Maps embed for iframes */
  mapEmbed: string;
  /** Link that opens directions in Google Maps */
  directionsUrl: string;
  /** schema.org OpeningHoursSpecification */
  openingHoursSpec: Array<{
    '@type': 'OpeningHoursSpecification';
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }>;
}

export const STORES: Store[] = [
  {
    id: 'boras',
    name: 'Borås',
    fullName: 'Knallefisk Borås',
    streetAddress: 'Ålgårdsvägen 3',
    postalCode: '506 30',
    city: 'Borås',
    phone: '070 836 59 71',
    phoneE164: '+46708365971',
    hours: [
      { day: 'Måndag', hours: null },
      { day: 'Tisdag', hours: '10:00–18:00' },
      { day: 'Onsdag', hours: '10:00–18:00' },
      { day: 'Torsdag', hours: '10:00–18:00' },
      { day: 'Fredag', hours: '10:00–19:00' },
      { day: 'Lördag', hours: '10:00–15:00' },
      { day: 'Söndag', hours: null },
    ],
    hoursSummary: 'Tis–Tor 10–18 · Fre 10–19 · Lör 10–15',
    holidayHours: {
      '2026-12-20': '10:00–16:00',
      '2026-12-21': '10:00–18:00',
      '2026-12-22': '10:00–18:00',
      '2026-12-23': '10:00–18:00',
      '2026-12-24': '10:00–14:00',
    },
    alternateNames: ['Knalle Fisk', 'Knalle Fisk Borås'],
    // Google Business Profile "Knalle Fisk", Ålgårdsvägen 3 (cid from the map embed below)
    googleMapsUrl: 'https://maps.google.com/?cid=2112591970764158941',
    geo: { latitude: 57.7317, longitude: 12.9335 },
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1065.0512317216635!2d12.933504154929423!3d57.73170229381581!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465aa7204c244b79%3A0x1d516f3454bd77dd!2sKnalle%20Fisk!5e0!3m2!1ssv!2sse!4v1616927781991!5m2!1ssv!2sse',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Knalle+Fisk%2C+%C3%85lg%C3%A5rdsv%C3%A4gen+3%2C+506+30+Bor%C3%A5s',
    openingHoursSpec: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday'],
        opens: '10:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday'],
        opens: '10:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '10:00',
        closes: '15:00',
      },
    ],
  },
  {
    id: 'skene',
    name: 'Skene',
    fullName: 'Knallefisk Skene',
    streetAddress: 'Håvengatan 3a',
    postalCode: '511 62',
    city: 'Skene',
    phone: '073 535 09 17',
    phoneE164: '+46735350917',
    hours: [
      { day: 'Måndag', hours: null },
      { day: 'Tisdag', hours: null },
      { day: 'Onsdag', hours: null },
      { day: 'Torsdag', hours: '10:00–18:00' },
      { day: 'Fredag', hours: '10:00–19:00' },
      { day: 'Lördag', hours: '10:00–15:00' },
      { day: 'Söndag', hours: null },
    ],
    hoursSummary: 'Tor 10–18 · Fre 10–19 · Lör 10–15',
    holidayHours: {
      '2026-12-20': null,
      '2026-12-21': '10:00–18:00',
      '2026-12-22': '10:00–18:00',
      '2026-12-23': '10:00–18:00',
      '2026-12-24': '10:00–14:00',
    },
    alternateNames: ['Knalle Fisk Skene'],
    geo: { latitude: 57.4861, longitude: 12.648 },
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d536.1354135958156!2d12.647960488173517!3d57.48614171965853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x96f6138a27b74bc5!2zNTfCsDI5JzEwLjEiTiAxMsKwMzgnNTQuNiJF!5e0!3m2!1ssv!2sse!4v1667306940644!5m2!1ssv!2sse',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Knallefisk+Skene%2C+H%C3%A5vengatan+3a%2C+511+62+Skene',
    openingHoursSpec: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Thursday'],
        opens: '10:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Friday'],
        opens: '10:00',
        closes: '19:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday'],
        opens: '10:00',
        closes: '15:00',
      },
    ],
  },
];

/**
 * Seasonal opening hours that replace the weekly schedule on the listed
 * dates (each store's `holidayHours`). Shown on the home page, next to the
 * weekly tables and in structured data until `to` has passed; after that
 * everything falls back to the normal hours on its own.
 */
export const HOLIDAY_HOURS = {
  title: 'Julöppettider',
  /** First and last date, inclusive, YYYY-MM-DD */
  from: '2026-12-20',
  to: '2026-12-24',
  /** Id of the home-page section, for the hero badge link */
  anchor: 'juloppettider',
} as const;

const DAY_NAMES = ['Söndag', 'Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag'];
const MONTH_NAMES = ['jan', 'feb', 'mars', 'april', 'maj', 'juni', 'juli', 'aug', 'sep', 'okt', 'nov', 'dec'];

/** Today's date in Swedish time as YYYY-MM-DD. */
export function stockholmDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm' }).format(now);
}

/** Whether the holiday hours are still relevant (today or upcoming). */
export function holidayHoursActive(now: Date = new Date()): boolean {
  return stockholmDate(now) <= HOLIDAY_HOURS.to;
}

/** The holiday dates with display labels, e.g. "Söndag 20 dec". */
export function holidayDays(store: Store): Array<{ date: string; label: string; note?: string; hours: string | null }> {
  return Object.entries(store.holidayHours ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, hours]) => {
      const d = new Date(`${date}T12:00:00Z`);
      const label = `${DAY_NAMES[d.getUTCDay()]} ${d.getUTCDate()} ${MONTH_NAMES[d.getUTCMonth()]}`;
      const note = date.endsWith('-12-24') ? 'Julafton' : date.endsWith('-12-31') ? 'Nyårsafton' : undefined;
      return { date, label, note, hours };
    });
}

/** schema.org specialOpeningHoursSpecification for a store's holiday hours. */
export function specialHoursSpec(store: Store) {
  return holidayDays(store).map(({ date, hours }) => ({
    '@type': 'OpeningHoursSpecification',
    validFrom: date,
    validThrough: date,
    // schema.org: opens and closes both 00:00 means closed that day
    opens: hours ? hours.split('–')[0] : '00:00',
    closes: hours ? hours.split('–')[1] : '00:00',
  }));
}

/**
 * Next.js replaces (not merges) a page-level `openGraph` object, so every
 * page that sets its own og-title must restate the shared fields or lose
 * the share image. Build page og-objects through this helper.
 */
export function pageOpenGraph(path: string, title: string, description: string) {
  return {
    title: `${title} – ${SITE_NAME}`,
    description,
    url: `${SITE_URL}${path}`,
    siteName: SITE_NAME,
    locale: 'sv_SE',
    type: 'website' as const,
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} – ${TAGLINE}`,
      },
    ],
  };
}

/** schema.org BreadcrumbList for a subpage, rooted at the homepage. */
export function breadcrumbJsonLd(path: string, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Hem', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

export const NAV_LINKS = [
  { name: 'Hem', url: '/' },
  { name: 'Priser', url: '/priser' },
  { name: 'Om oss', url: '/om_oss' },
  { name: 'Hitta butik', url: '/hitta_butik' },
  { name: 'Kontakta oss', url: '/kontakta_oss' },
];

/**
 * Whether a store is open right now, in Swedish time regardless of the
 * visitor's clock. Call it client-side only (after mount) so prerendered
 * HTML never bakes in a stale status.
 */
export function storeStatus(store: Store, now: Date = new Date()): { open: boolean; label: string } {
  const parts = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Stockholm',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const weekdays = ['mån', 'tis', 'ons', 'tors', 'fre', 'lör', 'sön'];
  const dayIndex = weekdays.indexOf(get('weekday').replace('.', ''));
  const minutes = Number(get('hour')) * 60 + Number(get('minute'));
  const toMinutes = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    return h * 60 + m;
  };

  // Holiday hours override the weekly schedule on their dates
  const hoursOn = (offset: number) => {
    const date = stockholmDate(new Date(now.getTime() + offset * 86_400_000));
    const special = store.holidayHours?.[date];
    return special !== undefined ? special : store.hours[(dayIndex + offset) % 7].hours;
  };

  const today = hoursOn(0);
  if (today) {
    const [opens, closes] = today.split('–');
    if (minutes >= toMinutes(opens) && minutes < toMinutes(closes)) {
      return { open: true, label: `Öppet till ${closes.replace(':00', '')}` };
    }
    if (minutes < toMinutes(opens)) {
      return { open: false, label: `Öppnar ${opens.replace(':00', '')} idag` };
    }
  }

  for (let offset = 1; offset <= 7; offset++) {
    const hours = hoursOn(offset);
    if (hours) {
      const opens = hours.split('–')[0].replace(':00', '');
      const when = offset === 1 ? 'imorgon' : store.hours[(dayIndex + offset) % 7].day.toLowerCase();
      return { open: false, label: `Öppnar ${when} ${opens}` };
    }
  }
  return { open: false, label: 'Stängt' };
}
