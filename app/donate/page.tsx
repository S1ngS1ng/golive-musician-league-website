import { Container, Box, Title, Text, Image, Anchor, Button, Paper, SimpleGrid, Stack } from '@mantine/core';
import { PayPalDonateButton } from '../../components/paypal-donate-button/paypal-donate-button';

// Same height, corner radius and type size as the buttons PayPal renders.
const buttonProps = { fullWidth: true, h: 42, radius: 4, fz: 16, fw: 700 };

export default async function Donate() {
  return (
    <Container size="lg" py="xl">
      <Box maw={{ base: 440, md: 'none' }} mx="auto">
        <Title order={1} mb="xs">Donate</Title>
        <Text mb="xl">
          Your employer may match your donation.{' '}
          <Anchor href="#benevity">See how to give through Benevity</Anchor>.
        </Text>

        <SimpleGrid cols={{ base: 1, md: 3 }} spacing="lg">
          <Paper withBorder radius="md" p="lg">
            <Stack gap="md">
              <Title order={2} size="h3">Venmo</Title>
              <Text>
                Donate directly to our Venmo account.
                <Text span visibleFrom="sm"> Open Venmo here, or scan the QR code with your phone.</Text>
              </Text>
              <Button
                component="a"
                href="https://venmo.com/Golive-musician"
                target="_blank"
                rel="noopener noreferrer"
                {...buttonProps}>
                Open in Venmo
              </Button>
              <Image
                src="/donate-venmo.webp"
                alt="Venmo QR code for GoLive Musician’s League"
                radius="md"
                maw={220}
                mx="auto"
                visibleFrom="sm"/>
            </Stack>
          </Paper>

          <Paper withBorder radius="md" p="lg">
            <Stack gap="md">
              <Title order={2} size="h3">PayPal or card</Title>
              <Text>Pay with a PayPal account or a credit or debit card.</Text>
              <PayPalDonateButton />
            </Stack>
          </Paper>

          <Paper withBorder radius="md" p="lg" id="benevity">
            <Stack gap="md">
              <Title order={2} size="h3">Benevity</Title>
              <Text>
                If your company supports Benevity, you can donate through its giving portal. Log in to your company’s Benevity page and search for &quot;GoLive Musician’s League&quot;.
              </Text>
              <Button
                component="a"
                href="https://benevity.com"
                target="_blank"
                rel="noopener noreferrer"
                {...buttonProps}>
                Go to Benevity
              </Button>
            </Stack>
          </Paper>
        </SimpleGrid>
      </Box>
    </Container>
  );
}
