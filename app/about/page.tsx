import { Anchor, Container, Stack, Text, Title } from '@mantine/core';
import { CONTACT_EMAIL } from '../../data/contact';

export default function About() {
  return (
    <Container size="lg">
      <Stack gap="xs">
        <Title order={2} my="md">Background</Title>
        <Text>
          GoLive Musician’s League is a non-profit organization dedicated to promoting live music culture, supporting original music, nurturing emerging bands, and actively collaborating with local businesses. Our mission is to create more stage opportunities for music enthusiasts while helping our partners attract audiences—achieving true mutual benefit.
        </Text>
        <Text>
          We began as an organically formed music community called “Weekend Jam,” initiated in late 2023 by a group of friends who share a passion for singing, instrumental performance, and the thrill of being on stage. Initially hosted as restaurant gigs, our events featured musicians of all levels, often performing in a spontaneous, jam-style format. The jam style is perfect for attracting musicians to participate. Periodically, we also organize rehearsals and host high-quality themed concerts.
        </Text>
        <Text>
          As our influence grew, Weekend Jam evolved into a key platform for grassroots music culture in Silicon Valley. We now hold events about twice a month around the Bay Area, from open jams to themed concerts, bringing musicians, vocalists, and music lovers together to share the joy and freedom of live music.
        </Text>

        <Title order={2} my="md">Vision and Future Development</Title>
        <Text>
          As Weekend Jam continued to grow, we recognized the need for a more structured organization and stronger resource support to sustain and advance the local music ecosystem. Thus, we established GoLive Musician’s League to provide a solid foundation for the growth and spread of music culture in Silicon Valley and beyond through improved operations and outreach.
        </Text>
        <Text>Our goals include:</Text>
        <ul>
          <li><b>Promote live music performances:</b> Create more opportunities for musicians to showcase their talent on stage</li>
          <li><b>Support original music:</b> Encourage independent artists and provide platforms for sharing and promoting their work</li>
          <li><b>Foster emerging bands:</b> Offer more performance and collaboration opportunities for grassroots bands</li>
          <li><b>Co-host major music events:</b> Partner with businesses and venues to organize concerts and music festivals</li>
          <li><b>Establish win-win collaboration models:</b> Help venues attract customers while providing musicians with a stable platform for live performances</li>
        </ul>
        <Title order={2} my="md">Outreach and Sponsorship Invitation</Title>
        <Text>
          GoLive Musician’s League is a 501(c)(3) nonprofit organization, so we can receive sponsorships and donations from individuals and businesses. We sincerely invite you to join us in cultivating and expanding the local music scene.
        </Text>
        <Text>
          For individuals or organizations that support us, we offer various forms of appreciation, including but not limited to:
        </Text>
        <ul>
          <li><b>Customized live performances</b> for private parties or special events</li>
          <li><b>Brand exposure for sponsors</b> through performances and our community platforms</li>
        </ul>
        <Text>
          If you’re interested in supporting our cause or learning more about partnership and sponsorship opportunities, we’d love to hear from you at{' '}
          <Anchor href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Anchor>. Your support not only brings a stage to music lovers—it helps ignite the cultural spirit of our community.
        </Text>
      </Stack>
    </Container>
  );
}
