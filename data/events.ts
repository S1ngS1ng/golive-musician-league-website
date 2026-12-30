import type { SeriesId } from './series';

export type GoLiveEvent = {
  id: string;
  series: SeriesId;
  title: string;
  /** For the Chinese version of the site; not shown on the English one. */
  titleZh: string;
  /** ISO 8601 with the Pacific offset. `end` decides when an event moves to "Past". */
  start: string;
  end: string;
  location: string;
  description: string;
  link?: { href: string; label: string };
};

// To add an event, add an entry here. The order does not matter.
export const events: GoLiveEvent[] = [
  {
    id: '2026-12-31-singles-nye-party',
    series: 'meetup',
    title: 'Bay Area Singles New Year’s Eve Party',
    titleZh: '单身跨年派对',
    start: '2026-12-31T19:30:00-08:00',
    end: '2027-01-01T00:00:00-08:00',
    location: 'San Mateo (address sent after you register)',
    description: 'A live band, games and a countdown to midnight. Weekend Meet-up Party Vol. 06.',
    link: {
      href: 'https://lovellect.com/events/don-t-ring-in-the-new-year-single-bay-area-singles-new-year-s-eve-party-for-100',
      label: 'Details and tickets',
    },
  },
  {
    id: '2026-12-31-ningxia-nye',
    series: 'ningxia',
    title: 'Ningxia Live New Year’s Eve Music Party',
    titleZh: '柠下乐会 · 跨年音乐聚会',
    start: '2026-12-31T19:00:00-08:00',
    end: '2027-01-01T00:00:00-08:00',
    location: 'San Jose (address not published online)',
    description: 'Music, dinner and friends under the lemon tree, hosted by Ningxia Live, a GoLive brand.',
    link: { href: 'https://ningxia.live/en/events/2026-nye/', label: 'Details and tickets' },
  },
  {
    id: '2026-12-12-tuan-ep2',
    series: 'concerts',
    title: 'TUAN EP2 “Pocket Sketches” Release Show',
    titleZh: '图案 Tuan EP2 发布专场',
    start: '2026-12-12T19:00:00-08:00',
    end: '2026-12-12T22:00:00-08:00',
    location: 'OneSpace, San Jose',
    description: 'Original fusion jazz from TUAN, with guests Howan and Yiying Gu.',
  },
  {
    id: '2026-12-05-beyond-tribute',
    series: 'concerts',
    title: 'Resonance Live Vol. 02: Beyond Tribute Night',
    titleZh: '共振现场 Vol.02 · Beyond 致敬夜',
    start: '2026-12-05T19:30:00-08:00',
    end: '2026-12-05T22:00:00-08:00',
    location: 'OneSpace, San Jose',
    description: '4ROAD & Jensen play the songs of Beyond and Wong Ka Kui.',
  },
  {
    id: '2026-11-21-original-music',
    series: 'concerts',
    title: 'Original Music Concert',
    titleZh: '原创音乐会',
    start: '2026-11-21T14:00:00-08:00',
    end: '2026-11-21T22:00:00-08:00',
    location: 'OneSpace, San Jose',
    description: 'Original songs written and performed by our community, followed by an open mic.',
  },
];

export function splitEvents(series?: SeriesId, now = Date.now()) {
  const listed = series ? events.filter((event) => event.series === series) : events;
  const byStart = (a: GoLiveEvent, b: GoLiveEvent) => Date.parse(a.start) - Date.parse(b.start);
  return {
    upcoming: listed.filter((event) => Date.parse(event.end) > now).sort(byStart),
    past: listed.filter((event) => Date.parse(event.end) <= now).sort(byStart).reverse(),
  };
}
