'use client';

import { ActionIcon, Anchor, Container, Group, Text } from '@mantine/core';
import { IconBrandInstagram, IconBrandYoutube } from '@tabler/icons-react';
import Link from 'next/link';
import { INSTAGRAM_URL, XIAOHONGSHU_URL, YOUTUBE_URL } from '../../data/contact';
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
        <Anchor href={XIAOHONGSHU_URL} target="_blank" rel="noopener noreferrer" size="sm" c="dimmed" lang="zh">
          小红书
        </Anchor>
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
