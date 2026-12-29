import { Container, Box, Title, Text, Image, Anchor, Button, Stack } from '@mantine/core';
import { PayPalDonateButton } from '../../components/paypal-donate-button/paypal-donate-button';

export default async function Donate() {
  return (
    <Container size="lg">
      <Stack gap="xl">
        <Text mt="md">
          Your employer may match your donation.{' '}
          <Anchor href="#benevity">See how to give through Benevity</Anchor>.
        </Text>

        <Box>
          <Title order={2} my="md">
            Donate via Venmo
          </Title>

          <Text mb="md">
            Support us directly through Venmo. On your phone, tap the button below. On a computer, scan the QR code with your phone.
          </Text>

          <Anchor
            href="https://venmo.com/Golive-musician"
            target="_blank"
            rel="noopener noreferrer">
            <Button color="blue" mb="md">Open in Venmo</Button>
          </Anchor>

          <Box ta="center">
            <Image
              src="/donate-venmo.webp"   // <-- replace with your QR path
              alt="Venmo QR Code"
              radius="md"
              maw={220}
              mx="auto"/>
          </Box>
        </Box>

        <Box>
          <Title order={2} my="md">
            Donate via PayPal or Card
          </Title>
          <Text mb="md">
            Use the secure PayPal checkout below. You can pay with a PayPal account or a credit or debit card.
          </Text>
          <PayPalDonateButton />
        </Box>

        <Box id="benevity">
          <Title order={2} my="md">
            Donate via Benevity
          </Title>
          <Text mb="sm">
            If your company supports Benevity, you can donate directly through your corporate giving portal. Simply log in to your company’s Benevity page and search for: &quot;GoLive Musician’s League&quot;
          </Text>

          <Anchor
            href="https://benevity.com"
            target="_blank"
            rel="noopener noreferrer">
            <Button variant="light">Go to Benevity</Button>
          </Anchor>
        </Box>
      </Stack>
    </Container>
  );
}
