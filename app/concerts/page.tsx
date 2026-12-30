import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import clsx from 'clsx';
import { SeriesPage } from '../../components/series-page/series-page';
import { StageArtwork } from './stage-artwork';
import classes from './concerts.module.css';

// Rebuild hourly so finished shows move to "Past shows" without a deploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Concerts 现场演出',
  description: 'Live sets from Bay Area bands and songwriters, presented by GoLive Musician’s League.',
};

const titleFont = Archivo({ subsets: ['latin'], weight: '800', variable: '--font-concerts' });

const formats = [
  {
    name: 'Resonance Live',
    nameZh: '共振现场',
    description: 'Band nights. Vol. 02 was a tribute to the Hong Kong rock band Beyond.',
  },
  {
    name: 'Original music',
    nameZh: '原创音乐会',
    description: 'Songwriters from our community perform their own songs.',
  },
  {
    name: 'Release shows',
    nameZh: '新作专场',
    description: 'One act brings a new record to the stage, with guests.',
  },
];

export default function Concerts() {
  return (
    <SeriesPage
      id="concerts"
      themeClassName={clsx(classes.theme, titleFont.variable)}
      tagline="Live sets from Bay Area bands and songwriters. Come to listen."
      taglineZh="湾区乐队和创作人的专场，来听就好。"
      artwork={<StageArtwork />}
      formats={formats}
      joinTitle="Want to play a show?"
      joinText="Tell us about your band or your songs, and send a link to something we can listen to."
    />
  );
}
