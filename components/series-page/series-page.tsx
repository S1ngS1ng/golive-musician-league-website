import type { ReactNode } from 'react';
import clsx from 'clsx';
import { CONTACT_EMAIL, INSTAGRAM_URL, XIAOHONGSHU_URL, YOUTUBE_URL } from '../../data/contact';
import { splitEvents, type GoLiveEvent } from '../../data/events';
import { series, type SeriesId } from '../../data/series';
import { formatEventDate, formatEventTime } from '../../lib/event-format';
import classes from './series-page.module.css';

type SeriesPageProps = {
  id: SeriesId;
  /** Sets the --series-* variables listed in series-page.module.css. */
  themeClassName: string;
  tagline: string;
  taglineZh: string;
  artwork: ReactNode;
  formats: { name: string; nameZh: string; description: string }[];
  joinTitle: string;
  joinText: string;
};

const external = { target: '_blank', rel: 'noopener noreferrer' };

function NextEvent({ event }: { event: GoLiveEvent }) {
  return (
    <div className={classes.nextEvent}>
      <div>
        <h3>{event.title}</h3>
        <p lang="zh">{event.titleZh}</p>
        <p>{formatEventDate(event)}, {formatEventTime(event)} · {event.location}</p>
        <p>{event.description}</p>
      </div>
      {event.link && <a className={classes.button} href={event.link.href} {...external}>{event.link.label}</a>}
    </div>
  );
}

export function SeriesPage(props: SeriesPageProps) {
  const { name, nameZh } = series[props.id];
  const { upcoming, past } = splitEvents(props.id);
  const elsewhere = splitEvents().upcoming;

  return (
    <article className={clsx(classes.page, props.themeClassName)}>
      <header className={classes.hero}>
        <div className={classes.heroInner}>
          <div className={classes.heroText}>
            <h1 className={classes.name}>
              {name}
              <span lang="zh" className={classes.nameZh}>{nameZh}</span>
            </h1>
            <p className={classes.tagline}>{props.tagline}</p>
            <p lang="zh" className={classes.taglineZh}>{props.taglineZh}</p>
          </div>
          <div className={classes.artwork}>{props.artwork}</div>
        </div>
      </header>

      <section className={classes.next}>
        <div className={classes.inner}>
          <h2>Next up</h2>
          {upcoming.map((event) => <NextEvent key={event.id} event={event} />)}
          {upcoming.length === 0 && (
            <>
              <div className={classes.nextEvent}>
                <p>The next {name} date isn’t set yet. Follow us to hear when it is.</p>
                <div className={classes.buttons}>
                  <a className={classes.button} href={INSTAGRAM_URL} {...external}>Instagram</a>
                  <a className={classes.button} href={XIAOHONGSHU_URL} lang="zh" {...external}>小红书</a>
                </div>
              </div>
              {elsewhere.length > 0 && (
                <>
                  <h3 className={classes.elsewhere}>Meanwhile at GoLive</h3>
                  {elsewhere.map((event) => <NextEvent key={event.id} event={event} />)}
                </>
              )}
            </>
          )}
        </div>
      </section>

      <section className={classes.section}>
        <div className={classes.inner}>
          <h2>What you’ll hear</h2>
          <ul className={classes.formats}>
            {props.formats.map((format) => (
              <li key={format.name}>
                <h3>{format.name} <span lang="zh">{format.nameZh}</span></h3>
                <p>{format.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {past.length > 0 && (
        <section className={classes.section}>
          <div className={classes.inner}>
            <div className={classes.sectionHead}>
              <h2>Past shows</h2>
              <a href={YOUTUBE_URL} {...external}>Watch on YouTube</a>
            </div>
            <ol className={classes.past}>
              {past.map((event) => (
                <li key={event.id}>
                  <time dateTime={event.start}>{formatEventDate(event)}</time>
                  <div>
                    <h3>{event.title}</h3>
                    <p lang="zh">{event.titleZh}</p>
                    <p>{event.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className={classes.join}>
        <div className={classes.inner}>
          <div>
            <h2>{props.joinTitle}</h2>
            <p>{props.joinText}</p>
          </div>
          <a className={classes.button} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </section>
    </article>
  );
}
