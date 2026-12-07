import { styled } from '@gild-ui/react/styled'
import { Flex } from '@gild-ui/react/Flex'
import { View } from '@gild-ui/react/View'
import { Typography } from '@gild-ui/react/Typography'
import { Button } from '@gild-ui/react/Button'
import { StyleSheet } from '@gild-ui/react/StyleSheet'

const styles = StyleSheet.create({
  flex: { pointerEvents: 'none' },
})

// font-size: 15vw is a viewport unit with no theme token;
const DecorativeText = styled(Typography, { label: 'DecorativeText' })`
  font-size: 15vw;
  pointer-events: none;
  user-select: none;
`

export function CallToAction() {
  return (
    <View as="section" position="relative" overflow="hidden" py={10}>
      <Flex
        position="absolute"
        top={0}
        right={0}
        bottom={0}
        left={0}
        alignItems="center"
        justifyContent="center"
        aria-hidden="true"
        opacity={0.05}
        style={styles.flex}
      >
        <DecorativeText as="span" variant="inherit" fontWeight="black" color="initial">
          ARCHITECT
        </DecorativeText>
      </Flex>

      {/* A narrower frame: 896px of content inside the theme margins, at every size */}
      <View
        layout={{ mode: 'fixed', maxWidth: '960px' }}
        textAlign="center"
        position="relative"
        zIndex={1}
      >
        <Flex alignItems="center" gap={5}>
          <Typography
            variant="h1"
            as="h2"
            color="initial"
            letterSpacing="tighter"
            lineHeight="tight"
          >
            Let&apos;s Build <br /> Something{' '}
            <Typography as="span" color="primary" variant="inherit">
              Great.
            </Typography>
          </Typography>
          <Typography variant="body1" color="secondary" maxWidth="672px" mx="auto">
            Currently accepting high-impact development consulting and senior leadership
            opportunities.
          </Typography>
          <Flex flexDirection={['column', 'row']} gap={3} justifyContent="center">
            <Button
              href="/contact/"
              variant="contained"
              color="primary"
              size="lg"
              letterSpacing="widest"
            >
              Contact Now
            </Button>
          </Flex>
        </Flex>
      </View>
    </View>
  )
}
