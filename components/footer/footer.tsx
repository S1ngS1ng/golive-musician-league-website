'use client';

import { ActionIcon, Anchor, Container, Group, Text } from '@mantine/core';
import { IconBrandInstagram, IconBrandYoutube } from '@tabler/icons-react';
import Link from 'next/link';
import { INSTAGRAM_URL, REDNOTE_URL, YOUTUBE_URL } from '../../data/contact';
import { RednoteIcon } from '../icons/rednote-icon';
import classes from './footer.module.css';

const iconLinks = [
  { label: 'Instagram', icon: IconBrandInstagram, href: INSTAGRAM_URL },
  { label: 'YouTube', icon: IconBrandYoutube, href: YOUTUBE_URL },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Container className={classes.inner}>
      <Text c="dimmed" size="sm">
        {`© ${currentYear} GoLive Musician's League. All rights reserved.`}
      </Text>

      <Group gap="sm" className={classes.social} justify="flex-end" wrap="nowrap">
        <Anchor component={Link} href="/contact" size="sm" c="dimmed">Contact</Anchor>
        <ActionIcon
          size="lg"
          color="gray"
          variant="subtle"
          component="a"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Rednote"
          href={REDNOTE_URL}>
          <RednoteIcon />
        </ActionIcon>
        {iconLinks.map((link) => (
          <ActionIcon
            key={link.label}
            size="lg"
            color="gray"
            variant="subtle"
            component="a"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            href={link.href}>
            <link.icon size={18} stroke={1.5} />
          </ActionIcon>
        ))}
      </Group>
    </Container>
  );
}
