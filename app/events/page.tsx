import type { Metadata } from 'next';
import { Anchor, Container, Stack, Text, Title } from '@mantine/core';
import { EventCard } from '../../components/event-card/event-card';
import { splitEvents } from '../../data/events';
import { INSTAGRAM_URL } from '../../data/contact';

// Rebuild hourly so finished events move to "Past" without a deploy.
export const revalidate = 3600;

export const metadata: Metadata = { title: 'Events' };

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
