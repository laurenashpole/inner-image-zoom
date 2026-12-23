import Image from 'next/image';

import { Box, Button, SimpleGrid, Stack, Text, Title } from '@mantine/core';

import Section from '../layout/Section';

const IntegrationsView = () => (
  <>
    <Section
      style={{
        borderBottom: '1px solid var(--app-shell-border-color)',
      }}
    >
      <Stack pb="md" gap="xxl" align="center" ta="center" maw="50rem" m="auto">
        <Title order={1}>Integrations</Title>

        <Text maw="600">
          Inner Image Zoom will always be free to install and set up on your
          own. But, if you&apos;d prefer an easier, code-free solution, those
          are available too for a low price. Currently, only Shopify is
          supported but others will be coming soon.
        </Text>
      </Stack>
    </Section>

    <Section type="secondary" py={{ base: 'xxxl', md: 'xxxxl' }}>
      <Stack gap="xxl">
        <Title order={2}>Shopify</Title>

        <SimpleGrid
          cols={{ base: 1, sm: 2 }}
          spacing={{
            base: 'xxl',
            md: 'xxxl',
          }}
          style={{
            alignItems: 'flex-start',
          }}
        >
          <Image
            src="/shopify-banner.png"
            width={1600}
            height={900}
            style={{ width: '100%', height: 'auto', borderRadius: '0.5rem' }}
            alt=""
          />

          <Stack align="flex-start">
            <Text>
              Just install and enable the Inner Image Zoom Shopify app to get
              zooming in your store. The app includes all the same features as
              the package and has been tested with the Dawn and Horizon
              galleries.
            </Text>

            <Text>$2.99 / month</Text>

            <Button
              size="xl"
              my="lg"
              color="green"
              component="a"
              href="https://apps.shopify.com/inner-image-zoom-app"
              fz="md"
            >
              Install on Shopify
            </Button>
          </Stack>
        </SimpleGrid>
      </Stack>
    </Section>
  </>
);

export default IntegrationsView;
