import { styled } from '@gild-ui/react/styled'
import { Flex } from '@gild-ui/react/Flex'
import { View } from '@gild-ui/react/View'
import { Grid } from '@gild-ui/react/Grid'
import { Typography } from '@gild-ui/react/Typography'
import { Paper } from '@gild-ui/react/Paper'
import { Link } from '@gild-ui/react/Link'
import { alpha } from '@gild-ui/react/css'
import { languages, frameworks, deploymentTags, qaTags } from './TechStack.data'

// Layout-grid spans: one column at xs, two at sm, four at md - the title and AI cards take two
const TILE = { xs: 4, sm: 4, md: 3 }
const WIDE = { xs: 4, sm: 4, md: 6 }

// background: linear-gradient - no styled-system equivalent
const AIHighlightCard = styled(Paper, { label: 'AIHighlightCard' })`
  background: linear-gradient(
    to bottom right,
    ${({ theme }) => alpha(theme.palette.primary.main, 0.2)},
    ${({ theme }) => theme.background.paper}
  );
  border: ${({ theme }) => theme.borderWidths.thin} solid
    ${({ theme }) => alpha(theme.border.primary, 0.2)};
`

export function TechStack() {
  return (
    <View as="section" bg="terminal" py={10}>
      <Grid layout gap={2}>
        {/* Title card - spans 2 cols on large screens */}
        <Paper bg="paper" p={6} elevation={0} justifyContent="flex-end" span={WIDE}>
          <Typography variant="h2" color="initial">
            The Technical Stack
          </Typography>
          <Typography variant="body2" color="primary" letterSpacing="widest" fontStyle="italic">
            18 years of JS / 9 years of React
          </Typography>
        </Paper>

        {/* Languages */}
        <Paper bg="default" p={4} elevation={0} span={TILE}>
          <Typography variant="overline" color="primary" mb={3}>
            / LANGUAGES
          </Typography>
          <Flex gap={2}>
            {languages.map(({ name, level, accent }) => (
              <Flex
                key={name}
                flexDirection="row"
                justifyContent="space-between"
                alignItems="center"
              >
                <Typography variant="body1" color="initial" fontWeight="medium">
                  {name}
                </Typography>
                <Typography variant="caption" color={accent ? 'primary' : 'secondary'}>
                  {level}
                </Typography>
              </Flex>
            ))}
          </Flex>
        </Paper>

        {/* Frameworks */}
        <Paper bg="default" p={4} elevation={0} span={TILE}>
          <Typography variant="overline" color="primary" mb={3}>
            / FRAMEWORKS
          </Typography>
          <Grid gridTemplateColumns="1fr 1fr" gap={2}>
            {frameworks.map((name) => (
              <Typography key={name} variant="body1" color="initial" fontWeight="medium">
                {name}
              </Typography>
            ))}
          </Grid>
        </Paper>

        {/* Deployment */}
        <Paper bg="default" p={4} elevation={0} span={TILE}>
          <Typography variant="overline" color="primary" mb={3}>
            / DEPLOYMENT
          </Typography>
          <Flex flexDirection="row" flexWrap="wrap" gap={1}>
            {deploymentTags.map((tag) => (
              <View key={tag} bg="paper" px={1} py={0.5}>
                <Typography variant="caption">{tag}</Typography>
              </View>
            ))}
          </Flex>
        </Paper>

        {/* QA */}
        <Paper bg="default" p={4} elevation={0} span={TILE}>
          <Typography variant="overline" color="primary" mb={3}>
            / QUALITY_ASSURANCE
          </Typography>
          <Flex flexDirection="row" flexWrap="wrap" gap={1}>
            {qaTags.map((tag) => (
              <View key={tag} bg="paper" px={1} py={0.5}>
                <Typography variant="caption">{tag}</Typography>
              </View>
            ))}
          </Flex>
        </Paper>

        {/* AI highlight - spans 2 cols on large screens */}
        <AIHighlightCard p={6} elevation={0} justifyContent="center" span={WIDE}>
          <Typography variant="overline" color="primary" letterSpacing="widest" mb={2}>
            / INTEL_INTEGRATION
          </Typography>
          <Typography variant="h3" color="initial" mb={1}>
            AI &amp; Semantic Architecture
          </Typography>
          <Typography variant="body2" color="secondary" lineHeight="relaxed" mb={3}>
            Engineering high-performance AI ecosystems through Model Context Protocol (MCP) and RAG
            orchestration. Specializing in high-dimensional vector embeddings, semantic search
            optimization, and multi-tenant vector database infrastructure for enterprise-grade
            intelligence.
          </Typography>
          <Link href="#" underline="none" variant="button" color="primary" letterSpacing="widest">
            ACCESS_AI_PROTOCOLS
          </Link>
        </AIHighlightCard>
      </Grid>
    </View>
  )
}
