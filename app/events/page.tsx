import { Anchor, Card, Container, Stack, Text, Title } from '@mantine/core';
import { splitEvents, type GoLiveEvent } from '../../data/events';
import { INSTAGRAM_URL } from '../../data/contact';

// Rebuild hourly so finished events move to "Past" without a deploy.
export const revalidate = 3600;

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

function EventCard({ event, showDetails }: { event: GoLiveEvent; showDetails: boolean }) {
  const start = new Date(event.start);
  const when = showDetails
    ? `${dateFormat.format(start)} · ${timeFormat.format(start)}`
    : dateFormat.format(start);

  return (
    <Card withBorder radius="md" padding="lg">
      <Text size="sm" c="dimmed">{when} · {event.location}</Text>
      <Title order={3} fz="lg" mt={4}>{event.title}</Title>
      <Text lang="zh" size="sm">{event.titleZh}</Text>
      <Text mt="xs">{event.description}</Text>
      {showDetails && event.link && (
        <Anchor href={event.link.href} target="_blank" rel="noopener noreferrer" mt="xs">
          {event.link.label}
        </Anchor>
      )}
    </Card>
  );
}

export default function Events() {
  const { upcoming, past } = splitEvents();

  return (
    <Container size="lg">
      <Title order={2} my="md">Upcoming Events</Title>
      {upcoming.length > 0 ? (
        <Stack gap="md">
          {upcoming.map((event) => <EventCard key={event.id} event={event} showDetails />)}
        </Stack>
      ) : (
        <Text>
          The next event will be announced soon. Follow us on{' '}
          <Anchor href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</Anchor>{' '}
          for updates.
        </Text>
      )}

      <Title order={2} mt="xl" mb="md">Recent Events</Title>
      <Stack gap="md">
        {past.map((event) => <EventCard key={event.id} event={event} showDetails={false} />)}
      </Stack>
    </Container>
  );
}
