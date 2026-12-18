'use client'

import { useState } from 'react'
import Image from 'next/image'
import Lightbox from 'yet-another-react-lightbox'
import Captions from 'yet-another-react-lightbox/plugins/captions'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import 'yet-another-react-lightbox/plugins/captions.css'
import type { GalleryImage } from '@/types'

// Repeating rhythm of tile shapes so any set of photos makes an interesting grid.
const RHYTHM = [
  'col-span-2 row-span-2',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-1 row-span-1',
  'col-span-2 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-1',
  'col-span-1 row-span-2',
  'col-span-2 row-span-1',
]

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(-1)

  if (images.length === 0) {
    return (
      <div className="rounded-[var(--radius-card)] bg-cream-100 p-12 text-center">
        <p className="text-lg text-ink-soft">New photos are on their way. Pop in and see us in the meantime!</p>
      </div>
    )
  }

  return (
    <>
      <ul className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[190px] md:grid-cols-4 md:gap-4 lg:auto-rows-[220px]">
        {images.map((image, i) => (
          <li key={image.id} className={RHYTHM[i % RHYTHM.length]}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block h-full w-full overflow-hidden rounded-2xl bg-cream-200"
              aria-label={`Open photo ${i + 1} of ${images.length}${image.caption ? `: ${image.caption}` : ''}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {image.caption && (
                <span className="absolute inset-x-3 bottom-3 translate-y-2 rounded-xl bg-forest-950/80 px-3 py-2 text-left text-sm text-cream-50 opacity-0 backdrop-blur transition group-hover:translate-y-0 group-hover:opacity-100">
                  {image.caption}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <Lightbox
        open={index >= 0}
        index={Math.max(index, 0)}
        close={() => setIndex(-1)}
        plugins={[Captions, Zoom]}
        slides={images.map((image) => ({ src: image.src, alt: image.alt, title: image.caption }))}
        styles={{ container: { backgroundColor: 'rgba(13, 31, 22, 0.96)' } }}
        captions={{ showToggle: false, descriptionTextAlign: 'center' }}
      />
    </>
  )
}
