'use client'

import { useCallback, useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import { Anchor, Box, Loader, Text } from '@mantine/core';

const HOSTED_BUTTON_ID = 'KP6G4QB99UCEC';
const CONTAINER_ID = `paypal-container-${HOSTED_BUTTON_ID}`;
const CLIENT_ID = 'BAAnG0DPDcIULStChtLN1d_CLPY_ZrRvybgVmde9Ptq_KhYEthtmZTkvo3dr0pv9btjH_ljgVJL3MBTFgM';
// Venmo is left out on purpose: donating to our Venmo account directly costs less in fees.
const SDK_URL = `https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&components=hosted-buttons&disable-funding=venmo&currency=USD`;
// PayPal's own page for the same button, used when the embedded one can't load.
const PAYMENT_PAGE_URL = `https://www.paypal.com/ncp/payment/${HOSTED_BUTTON_ID}`;
const SLOW_LOAD_MS = 8000;
const CARD_BUTTON_LABEL = 'Credit or debit card checkout';

type PayPalWindow = Window & {
  paypal?: {
    HostedButtons?: (options: { hostedButtonId: string }) => {
      render: (selector: string) => Promise<void> | void;
    };
  };
};

export function PayPalDonateButton() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading');

  // Runs when the SDK first loads and again every time this component mounts,
  // so the button comes back after navigating to another page and returning.
  const renderButton = useCallback(async () => {
    const container = containerRef.current;
    const hostedButtons = (window as PayPalWindow).paypal?.HostedButtons;

    if (!container || container.hasChildNodes()) {
      return;
    }

    if (!hostedButtons) {
      setStatus('unavailable');
      return;
    }

    try {
      await hostedButtons({ hostedButtonId: HOSTED_BUTTON_ID }).render(`#${CONTAINER_ID}`);
      // PayPal labels its card button just "Checkout". If PayPal changes its markup,
      // this does nothing and the original label stays.
      const cardButton = container.querySelector('#checkout-button');
      if (cardButton) {
        cardButton.textContent = CARD_BUTTON_LABEL;
      }
      setStatus('ready');
    } catch {
      setStatus('unavailable');
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStatus((current) => (current === 'loading' ? 'unavailable' : current));
    }, SLOW_LOAD_MS);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <Box maw={420}>
      <Script
        src={SDK_URL}
        crossOrigin="anonymous"
        strategy="afterInteractive"
        onReady={() => {
          void renderButton();
        }}
        onError={() => setStatus('unavailable')}
      />
      {status === 'loading' && <Loader size="sm" aria-label="Loading PayPal" />}
      {status === 'unavailable' && (
        <Text role="status">
          The PayPal form didn&apos;t load.{' '}
          <Anchor href={PAYMENT_PAGE_URL} target="_blank" rel="noopener noreferrer">
            Donate on PayPal&apos;s website
          </Anchor>{' '}
          instead.
        </Text>
      )}
      <div id={CONTAINER_ID} ref={containerRef} />
    </Box>
  );
}
