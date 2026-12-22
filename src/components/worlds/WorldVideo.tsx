'use client'

import { useEffect, useRef } from 'react'

/**
 * A world's video: starts by itself, muted and looping, once it scrolls into view (browsers only
 * allow autoplay without sound). The controls stay, so visitors can turn the sound on. Visitors
 * who prefer reduced motion get it paused, with the play button.
 */
export function WorldVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return (
    <video ref={ref} controls muted loop playsInline preload="metadata" poster={poster} aria-label={label} className="mx-auto block max-h-[78vh] w-full bg-ink">
      <source src={src} />
    </video>
  )
}
