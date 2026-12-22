import { FaArrowDownLong, FaArrowLeftLong, FaShopify } from 'react-icons/fa6';

import {
  Box,
  Center,
  Container,
  Grid,
  GridCol,
  Stack,
  Title,
} from '@mantine/core';

import NextLink from '../shared/NextLink';

import styles from './Integrations.module.css';

const Integrations = () => {
  return (
    <Box className={styles.root}>
      <Container
        size="md"
        px={{ base: 'lg', sm: 'xl' }}
        py={{
          base: 'xxxl',
          sm: 'xxxxl',
        }}
      >
        <Grid
          gutter={{
            base: 'xl',
            sm: 'lg',
          }}
          columns={14}
        >
          <GridCol span={{ base: 14, sm: 7 }} order={{ base: 1, sm: 2 }}>
            <Stack
              justify="space-between"
              p="24"
              style={{
                background: 'var(--mantine-color-text)',
                borderRadius: '0.5rem',
              }}
              ta={{
                base: 'center',
                sm: 'left',
              }}
            >
              <Title order={3} size="" tt="uppercase" lts="0.02em">
                Available
                <br />
                integrations
              </Title>

              <Box hiddenFrom="sm">
                <FaArrowDownLong />
              </Box>

              <Box visibleFrom="sm">
                <FaArrowLeftLong />
              </Box>
            </Stack>
          </GridCol>

          <GridCol span={{ base: 14, sm: 7 }} order={{ base: 2, sm: 1 }}>
            <NextLink href="/integrations">
              <Center p="24" h="100%">
                <FaShopify size="4.5rem" aria-label="Shopify" />
              </Center>
            </NextLink>
          </GridCol>
        </Grid>
      </Container>
    </Box>
  );
};

export default Integrations;
