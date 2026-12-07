import { Flex } from '@gild-ui/react/Flex'
import { Icon } from '@gild-ui/react/Icon'
import { Link } from '@gild-ui/react/Link'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'

export interface CardTitleProps {
  title: string
  docsHref?: string
}

export function CardTitle({ title, docsHref }: Readonly<CardTitleProps>) {
  return (
    <View mb={1}>
      <Flex flexDirection="row" justifyContent="space-between" alignItems="center">
        <Typography variant="overline" color="primary" fontFamily="mono" m={0}>
          {title}
        </Typography>
        {docsHref !== undefined && (
          <Link
            href={docsHref}
            target="_blank"
            variant="caption"
            underline="hover"
            fontFamily="mono"
            display="inline-flex"
            alignItems="center"
            gap={1}
          >
            DOCS
            <Icon name="external_link" color="inherit" size={12} />
          </Link>
        )}
      </Flex>
    </View>
  )
}
