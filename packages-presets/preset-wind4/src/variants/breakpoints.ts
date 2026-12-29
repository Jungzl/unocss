import type { VariantContext, VariantObject } from '@unocss/core'
import type { Theme } from '../theme'
import { resolveBreakpoints, variantBreakpoints as sharedVariantBreakpoints } from '@unocss/rule-utils'

/**
 * Resolve `min-<named>` to the plain breakpoint so it keeps the breakpoint's registry position
 * and sorts by size via `parentOrder`; explicit `min-*` keys and `min-[...]` keep the shared path.
 */
export function variantBreakpoints(): VariantObject<Theme> {
  const shared = sharedVariantBreakpoints('breakpoint') as VariantObject<Theme>

  return {
    ...shared,
    match(matcher, ctx) {
      return shared.match(resolveMinBreakpoint(matcher, ctx) ?? matcher, ctx)
    },
  }
}

export function variantMinBreakpoints(): VariantObject<Theme> {
  const shared = variantBreakpoints()

  return {
    name: 'min-breakpoints',
    match(matcher, ctx) {
      const resolved = resolveMinBreakpoint(matcher, ctx)
      return resolved === undefined
        ? undefined
        : shared.match(resolved, ctx)
    },
  }
}

function resolveMinBreakpoint(matcher: string, ctx: VariantContext<Theme>): string | undefined {
  if (!matcher.startsWith('min-') || matcher.startsWith('min-['))
    return

  const rest = matcher.slice('min-'.length)
  const points = new Set((resolveBreakpoints(ctx, 'breakpoint') ?? []).map(({ point }) => point))

  let name = rest
  for (const separator of ctx.generator.config.separators) {
    const index = rest.indexOf(separator)
    if (index !== -1 && index < name.length)
      name = rest.slice(0, index)
  }

  if (points.has(`min-${name}`))
    return matcher

  if (!points.has(name))
    return

  return rest
}
