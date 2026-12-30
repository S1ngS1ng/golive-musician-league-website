import { Anchor, Badge, Card, Group, Text, Title } from '@mantine/core';
import Link from 'next/link';
import type { GoLiveEvent } from '../../data/events';
import { series } from '../../data/series';
import { formatEventDate, formatEventTime } from '../../lib/event-format';

export function EventCard({ event, showDetails }: { event: GoLiveEvent; showDetails: boolean }) {
  const { name, nameZh, href } = series[event.series];
  const label = <>{name} <span lang="zh">{nameZh}</span></>;

  return (
    <Card withBorder radius="md" padding="lg">
      <Group justify="space-between" gap="xs">
        <Text size="sm" c="dimmed">
          {formatEventDate(event)}
          {showDetails && ` · ${formatEventTime(event)}`} · {event.location}
        </Text>
        {href ? (
          <Link href={href}><Badge variant="light" tt="none" style={{ cursor: 'pointer' }}>{label}</Badge></Link>
        ) : (
          <Badge variant="light" color="gray" tt="none">{label}</Badge>
        )}
      </Group>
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
