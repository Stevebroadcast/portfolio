'use client'

import Image, { type ImageProps } from 'next/image'
import { useState } from 'react'
import { FALLBACK_IMAGE } from '@/lib/projects'

export function ProjectImage({ src, alt, ...props }: ImageProps) {
  const [failed, setFailed] = useState(false)
  return (
    <Image
      {...props}
      src={failed ? FALLBACK_IMAGE : src}
      alt={alt}
      onError={() => setFailed(true)}
    />
  )
}
