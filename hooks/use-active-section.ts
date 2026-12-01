'use client'

import { useEffect, useState } from 'react'

export function useActiveSection(ids: readonly string[], enabled = true) {
  const [active, setActive] = useState<string | null>(enabled ? (ids[0] ?? null) : null)

  useEffect(() => {
    if (!enabled) return
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setActive(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids, enabled])

  return active
}
