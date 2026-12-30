export type SeriesId = 'concerts' | 'weekend-jam' | 'meetup' | 'ningxia';

export type Series = {
  name: string;
  nameZh: string;
  /** Set once the series has its own page. */
  href?: string;
};

// The shell (navigation, footer, event cards, page structure) is the same for every series.
// Each series owns its colors, title font and artwork, which live beside its page
// (see app/concerts/concerts.module.css).
export const series: Record<SeriesId, Series> = {
  concerts: { name: 'Concerts', nameZh: '现场演出', href: '/concerts' },
  'weekend-jam': { name: 'Weekend Jam', nameZh: '周末酱' },
  meetup: { name: 'Meet-up Party', nameZh: '见面派对' },
  ningxia: { name: 'Ningxia Live', nameZh: '柠下' },
};
