import type { GoLiveEvent } from '../data/events';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});
const timeFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  hour: 'numeric',
  minute: '2-digit',
});

export const formatEventDate = (event: GoLiveEvent) => dateFormat.format(new Date(event.start));
export const formatEventTime = (event: GoLiveEvent) => timeFormat.format(new Date(event.start));
