import { Anchor, Container, Stack, Text, Title } from '@mantine/core';
import { CONTACT_EMAIL, INSTAGRAM_URL, REDNOTE_NAME, REDNOTE_URL } from '../../data/contact';

export default function Contact() {
  return (
    <Container size="lg">
      <Stack gap="xs">
        <Title order={2} my="md">Contact</Title>
        <Text>Questions, performing, volunteering or partnerships: we’d love to hear from you.</Text>
        <Text>
          <b>Email:</b> <Anchor href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</Anchor>
        </Text>
        <Text>
          <b>Instagram:</b>{' '}
          <Anchor href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">@weekendjambayarea</Anchor>
        </Text>
        <Text>
          <b>Rednote (小红书):</b>{' '}
          <Anchor href={REDNOTE_URL} target="_blank" rel="noopener noreferrer">{REDNOTE_NAME}</Anchor>
        </Text>
      </Stack>
    </Container>
  );
}
