import { keyframes } from '@gild-ui/react/keyframes'
import { styled } from '@gild-ui/react/styled'
import { alpha } from '@gild-ui/react/css'
import { Layout } from 'src/common/Layout'
import { Grid as BentoGrid } from '@gild-ui/react/Grid'
import { View } from '@gild-ui/react/View'
import { Flex } from '@gild-ui/react/Flex'
import { Typography } from '@gild-ui/react/Typography'
import { DomainCard } from 'src/common/DomainCard'
import { domains } from './domain.data'

const pulseAnim = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
`

// Custom CSS: clamp() for fluid font scaling cannot be expressed as a
// Typography variant; text-shadow glow has no theme primitive equivalent.
const HeroTitle = styled(Typography, { label: 'HeroTitle' })`
  font-size: clamp(3rem, 6vw, 6rem);
  line-height: 1;
  text-transform: uppercase;
`

const AccentSpan = styled('span', { label: 'AccentSpan' })`
  color: ${({ theme }) => theme.text.primary};
  text-shadow: 0 0 10px ${({ theme }) => alpha(theme.text.primary, 0.5)};
`

const PulseDot = styled(View, { label: 'PulseDot' })`
  width: 8px;
  height: 8px;
  flex-shrink: 0;
  background-color: ${({ theme }) => theme.text.primary};
  animation: ${pulseAnim} 2s ease-in-out infinite;
`

export default function DomainPage() {
  return (
    <Layout blueprintProps={{ scanline: true }}>
      <View layout pt={6} pb={8}>
        <View mb={8}>
          <Flex flexDirection="row" alignItems="center" gap={1} mb={2}>
            <PulseDot />
            <Typography variant="overline" color="secondary">
              DELIVERY STATUS: OPERATIONAL
            </Typography>
          </Flex>
          <Flex
            flexDirection={['column', 'column', 'row']}
            justifyContent="space-between"
            alignItems={['flex-start', 'flex-start', 'flex-end']}
            gap={4}
          >
            <HeroTitle as="h1" color="initial" letterSpacing="tighter">
              DELIVERY&nbsp;
              <AccentSpan>DOMAINS</AccentSpan>
            </HeroTitle>
            <Typography
              variant="body1"
              color="secondary"
              fontStyle="italic"
              lineHeight="relaxed"
              maxWidth="32rem"
              m={0}
            >
              &ldquo; From data model to deployment, frontend to infrastructure, AI to sub-second
              performance - the domains where complex systems get architected, scaled, and shipped
              under load.&ldquo;
            </Typography>
          </Flex>
        </View>

        <View borderWidth="thin" borderStyle="solid" borderColor="light">
          <BentoGrid gridTemplateColumns="repeat(auto-fill, minmax(320px, 1fr))">
            {domains.map((domain) => (
              <DomainCard
                key={domain.index}
                {...domain}
                span={domain.featured ? 'full' : undefined}
              />
            ))}
          </BentoGrid>
        </View>
      </View>
    </Layout>
  )
}
