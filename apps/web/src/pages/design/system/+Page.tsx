import { Headline } from 'src/common/Headline'
import { Layout } from 'src/common/Layout'
import { Flex } from '@gild-ui/react/Flex'
import { Typography } from '@gild-ui/react/Typography'
import { View } from '@gild-ui/react/View'
import { AccordionCard } from './components/AccordionCard'
import { AlertCard } from './components/AlertCard'
import { AppBarCard } from './components/AppBarCard'
import { AutocompleteCard } from './components/AutocompleteCard'
import { AvatarCard } from './components/AvatarCard'
import { BadgeCard } from './components/BadgeCard'
import { BinaryControlsCard } from './components/BinaryControlsCard'
import { BreadcrumbsCard } from './components/BreadcrumbsCard'
import { ButtonCard } from './components/ButtonCard'
import { ButtonGroupCard } from './components/ButtonGroupCard'
import { CardRow } from './components/CardRow'
import { ChipCard } from './components/ChipCard'
import { CircularProgressCard } from './components/CircularProgressCard'
import { CollapseCard } from './components/CollapseCard'
import { ColorCard } from './components/ColorCard'
import { DrawerCard } from './components/DrawerCard'
import { FabCard } from './components/FabCard'
import { FabMenuCard } from './components/FabMenuCard'
import { FadeCard } from './components/FadeCard'
import { FlexCard } from './components/FlexCard'
import { FontCard } from './components/FontCard'
import { FormCard } from './components/FormCard'
import { GridCard } from './components/GridCard'
import { GrowCard } from './components/GrowCard'
import { ImageCard } from './components/ImageCard'
import { InteractiveColorSizeCard } from './components/InteractiveColorSizeCard'
import { LinearProgressCard } from './components/LinearProgressCard'
import { LinkCard } from './components/LinkCard'
import { MenuCard } from './components/MenuCard'
import { ModalCard } from './components/ModalCard'
import { NavTreeCard } from './components/NavTreeCard'
import { NumberInputCard } from './components/NumberInputCard'
import { PaginationCard } from './components/PaginationCard'
import { PaperCard } from './components/PaperCard'
import { PopoverCard } from './components/PopoverCard'
import { PressableCard } from './components/PressableCard'
import { PrimitiveContainerCard } from './components/PrimitiveContainerCard'
import { RadiusTokensCard } from './components/RadiusTokensCard'
import { RangeInputCard } from './components/RangeInputCard'
import { RatingCard } from './components/RatingCard'
import { ScrollAreaCard } from './components/ScrollAreaCard'
import { SelectCard } from './components/SelectCard'
import { SidebarCard } from './components/SidebarCard'
import { SkeletonCard } from './components/SkeletonCard'
import { SlideCard } from './components/SlideCard'
import { SnackbarCard } from './components/SnackbarCard'
import { TableCard } from './components/TableCard'
import { TabsCard } from './components/TabsCard'
import { TextInputCard } from './components/TextInputCard'
import { ToggleButtonCard } from './components/ToggleButtonCard'
import { TooltipCard } from './components/TooltipCard'
import { TransferListCard } from './components/TransferListCard'
import { TypographyCard } from './components/TypographyCard'
import { TypographyColorCard } from './components/TypographyColorCard'
import { ZoomCard } from './components/ZoomCard'

export default function SystemDesignPage() {
  return (
    <Layout blueprintProps={{ variant: 'dot', scanline: true, as: 'main', pb: 6 }}>
      <View layout pt={4}>
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <View mb={8}>
          <Typography
            variant="caption"
            letterSpacing="widest"
            color="primary"
            display="block"
            mb={2}
            fontFamily="mono"
          >
            SYSTEM_SHOWCASE_V1.0
          </Typography>
          <Typography variant="h1" letterSpacing="tighter" color="initial" mb={3}>
            Design System
          </Typography>
          <Typography variant="body1" color="secondary" lineHeight="relaxed">
            A comprehensive documentation of the Soroush Design System - scalable components, strict
            structural consistency, and production-grade developer experience.
          </Typography>
        </View>

        {/* ── 01 . Layout & Surfaces ───────────────────────────────────── */}
        <View as="section" mb={8} id="layout-surfaces">
          <Headline title="01 . Layout &amp; Surfaces" />

          <CardRow>
            <PrimitiveContainerCard />
            <RadiusTokensCard />
            <PaperCard />
          </CardRow>
          <CardRow>
            <FlexCard />
            <GridCard />
          </CardRow>
          <CardRow>
            <AppBarCard />
            <ScrollAreaCard />
          </CardRow>
          <CardRow>
            <DrawerCard />
            <SidebarCard />
          </CardRow>
        </View>

        {/* ── 02 . Content & Data Display ──────────────────────────────── */}
        <View as="section" mb={8} id="content-data-display">
          <Headline title="02 . Content &amp; Data Display" />

          <CardRow>
            <TypographyCard />
            <Flex flexDirection="column" gap={4} flex="0 1 auto" minWidth={0}>
              <ColorCard />
              <FontCard />
            </Flex>
          </CardRow>
          <CardRow>
            <TypographyColorCard />
            <LinkCard />
          </CardRow>
          <CardRow>
            <AvatarCard />
            <ImageCard />
          </CardRow>
          <CardRow>
            <TableCard />
          </CardRow>
          <CardRow>
            <AccordionCard />
          </CardRow>
        </View>

        {/* ── 03 . Inputs & Forms ──────────────────────────────────────── */}
        <View as="section" mb={8} id="inputs-forms">
          <Headline title="03 . Inputs &amp; Forms" />

          <CardRow>
            <ButtonCard />
            <TextInputCard />
          </CardRow>
          <CardRow>
            <ButtonGroupCard />
            <BinaryControlsCard />
          </CardRow>
          <CardRow>
            <SelectCard />
            <PaginationCard />
          </CardRow>
          <CardRow>
            <FormCard />
            <InteractiveColorSizeCard />
          </CardRow>
          <CardRow>
            <ToggleButtonCard />
            <FabCard />
          </CardRow>
          <CardRow>
            <NumberInputCard />
            <RangeInputCard />
          </CardRow>
          <CardRow>
            <RatingCard />
            <AutocompleteCard />
          </CardRow>
          <CardRow>
            <TransferListCard />
          </CardRow>
        </View>

        {/* ── 04 . Navigation & Menus ──────────────────────────────────── */}
        <View as="section" mb={8} id="navigation-menus">
          <Headline title="04 . Navigation &amp; Menus" />

          <CardRow>
            <BreadcrumbsCard />
            <TabsCard />
          </CardRow>
          <CardRow>
            <MenuCard />
            <NavTreeCard />
          </CardRow>
        </View>

        {/* ── 05 . Feedback ────────────────────────────────────────────── */}
        <View as="section" mb={8} id="feedback">
          <Headline title="05 . Feedback" />

          <CardRow>
            <CircularProgressCard />
            <LinearProgressCard />
          </CardRow>
          <CardRow>
            <SkeletonCard />
          </CardRow>
          <CardRow>
            <AlertCard />
            <SnackbarCard />
          </CardRow>
          <CardRow>
            <BadgeCard />
            <ChipCard />
            <FabMenuCard />
          </CardRow>
        </View>

        {/* ── 06 . Animation ───────────────────────────────────────────── */}
        <View as="section" mb={8} id="animation">
          <Headline title="06 . Animation" />

          <CardRow>
            <CollapseCard />
            <FadeCard />
            <GrowCard />
          </CardRow>
          <CardRow>
            <SlideCard />
            <ZoomCard />
          </CardRow>
        </View>

        {/* ── 07 . Overlay & Behavior ──────────────────────────────────── */}
        <View as="section" mb={8} id="overlay-behavior">
          <Headline title="07 . Overlay &amp; Behavior" />

          <CardRow>
            <ModalCard />
            <PopoverCard />
          </CardRow>
          <CardRow mb={0}>
            <TooltipCard />
            <PressableCard />
          </CardRow>
        </View>
      </View>
    </Layout>
  )
}
