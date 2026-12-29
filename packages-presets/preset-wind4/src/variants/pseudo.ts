import type { VariantObject } from '@unocss/core'
import type { PseudoVariantUtilities } from '@unocss/rule-utils'
import type { PresetWind4Options } from '..'
import type { Theme } from '../theme'
import {
  createPartClasses,
  createPseudoClassesAndElements,
  createPseudoClassFunctions,
  createTaggedPseudoClasses,
  getBracket,
  variantGetBracket,
} from '@unocss/rule-utils'
import { h } from '../utils'

// SAFETY: h's theme type is narrower than `PseudoVariantUtilities` expects.
const pseudoUtils: PseudoVariantUtilities<Theme> = { getBracket, h: h as unknown as PseudoVariantUtilities<Theme>['h'], variantGetBracket }

export function variantPseudoClassesAndElements(only?: (pseudo: string) => boolean): VariantObject<Theme>[] {
  return createPseudoClassesAndElements<Theme>(pseudoUtils, only)
}

export function variantPseudoClassFunctions(functions?: readonly string[]): VariantObject<Theme> {
  return createPseudoClassFunctions<Theme>(pseudoUtils, functions)
}

export function variantTaggedPseudoClasses(options: PresetWind4Options = {}): VariantObject<Theme>[] {
  return createTaggedPseudoClasses<Theme>(options, pseudoUtils)
}

export const variantPartClasses: VariantObject<Theme> = createPartClasses<Theme>()
