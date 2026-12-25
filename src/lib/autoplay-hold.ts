import type { FocusEvent } from 'react'

/**
 * Focus handlers for an auto-advancing carousel: hold it while a keyboard
 * user is inside (WCAG 2.2.2), but not because a mouse click or tap left
 * focus on one of its buttons, which would stop autoplay until the visitor
 * clicked somewhere else on the page.
 */
export function keyboardHold(setHold: (on: boolean) => void) {
  return {
    onFocus: (e: FocusEvent<HTMLElement>) => {
      let keyboard = true
      try {
        keyboard = (e.target as HTMLElement).matches(':focus-visible')
      } catch {}
      setHold(keyboard)
    },
    onBlur: (e: FocusEvent<HTMLElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false)
    },
  }
}
