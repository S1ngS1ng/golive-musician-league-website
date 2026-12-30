import { Container, Box, Title, Text, Image, Anchor, Button, Paper, SimpleGrid, Stack } from '@mantine/core';

const PAYPAL_DONATE_BUTTON_ID = 'Q768NRXRP9K44';

const buttonProps = { fullWidth: true, h: 42, radius: 4, fz: 16, fw: 700 };
// Room for four lines, so the buttons line up when the cards sit side by side.
const descriptionProps = { mih: { md: '6.2em' } };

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
              <Text {...descriptionProps}>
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
              <Text {...descriptionProps}>
                Use a PayPal account or a credit or debit card. You can give once, monthly or yearly.
              </Text>
              <form action="https://www.paypal.com/donate" method="post" target="_blank">
                <input type="hidden" name="hosted_button_id" value={PAYPAL_DONATE_BUTTON_ID} />
                <Button type="submit" {...buttonProps}>
                  Donate with PayPal or Card
                </Button>
              </form>
            </Stack>
          </Paper>

          <Paper withBorder radius="md" p="lg" id="benevity">
            <Stack gap="md">
              <Title order={2} size="h3">Benevity</Title>
              <Text {...descriptionProps}>
                If your company uses Benevity, log in to its giving portal and search for &quot;GoLive Musician’s League&quot;.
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
