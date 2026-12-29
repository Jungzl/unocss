import type { Variant } from '@unocss/core'
import type { PresetWind4Options } from '..'
import type { Theme } from '../theme'
import { variantAria, variantNotAria, variantTaggedAriaAttributes } from './aria'
import { variantBreakpoints } from './breakpoints'
import { variantChildren } from './children'
import { variantCombinators, variantSvgCombinators } from './combinators'
import { variantContainerQuery } from './container'
import { variantColorsMediaOrClass, variantColorsScheme, variantNotDark } from './dark'
import { variantDataAttribute, variantNotDataAttribute, variantTaggedDataAttributes } from './data'
import { variantLanguageDirections } from './directions'
import { variantImportant } from './important'
import { variantInert } from './inert'
import { variantContrasts, variantCustomMedia, variantForcedColors, variantInvertedColors, variantMotions, variantNoscript, variantOrientations, variantPointers, variantPrint, variantScripting } from './media'
import {
  variantCssLayer,
  variantImplicitGroup,
  variantInternalLayer,
  variantScope,
  variantSelector,
  variantStickyHover,
  variantTheme,
  variantVariables,
} from './misc'
import { variantNegative } from './negative'
import { placeholderModifier } from './placeholder'
import { variantPartClasses, variantPseudoClassesAndElements, variantPseudoClassFunctions, variantTaggedPseudoClasses } from './pseudo'
import { variantStartingStyle } from './startingstyle'
import { variantNotSupports, variantSupports } from './supports'

export function variants(options: PresetWind4Options): Variant<Theme>[] {
  // Registration order follows Tailwind's variant order; extra variants stay at the end.
  return [
    ...variantChildren,

    variantPseudoClassFunctions(['not', 'is', 'where']),
    variantNotAria,
    variantNotDataAttribute,
    variantNotSupports,
    variantNotDark,
    ...variantTaggedPseudoClasses(options),
    placeholderModifier,
    ...variantPseudoClassesAndElements(key => !key.startsWith('nth')),
    variantInert,

    ...variantTaggedDataAttributes,
    ...variantTaggedAriaAttributes,

    variantImplicitGroup,
    variantPseudoClassFunctions(['has']),
    variantAria,
    variantDataAttribute,
    ...variantPseudoClassesAndElements(key => key.startsWith('nth')),
    variantSupports,

    ...variantMotions,
    ...variantContrasts,
    variantContainerQuery,
    variantBreakpoints(),

    ...variantOrientations,
    ...variantLanguageDirections,
    ...variantColorsMediaOrClass(options),
    ...variantColorsScheme,
    variantStartingStyle,

    variantPrint,
    ...variantForcedColors,
    ...variantInvertedColors,
    ...variantPointers,
    variantNoscript,

    variantSelector,

    variantCssLayer,
    variantInternalLayer,
    variantNegative,
    variantImportant(),
    ...variantCombinators,
    ...variantSvgCombinators,
    variantPartClasses,
    variantScope,
    variantVariables,
    variantTheme,
    ...variantStickyHover,
    variantScripting,
    variantCustomMedia,
  ].flat()
}
