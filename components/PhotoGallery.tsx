'use client'
import Image from 'next/image'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function PhotoGallery({ images, alt }: { images: string[]; alt: string }) {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const prev = () => setLightbox(i => (i! - 1 + images.length) % images.length)
  const next = () => setLightbox(i => (i! + 1) % images.length)

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setLightbox(i)}
            className={`relative overflow-hidden rounded-xl cursor-pointer ${i === 0 ? 'col-span-2 row-span-2 h-64' : 'h-32'}`}
          >
            <Image src={src} alt={`${alt} ${i + 1}`} fill className="object-cover hover:scale-105 transition-transform duration-300" unoptimized />
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <div className="relative max-w-4xl w-full px-4" onClick={e => e.stopPropagation()}>
            <div className="relative h-[70vh]">
              <Image src={images[lightbox]} alt={alt} fill className="object-contain" unoptimized />
            </div>
            <button onClick={() => setLightbox(null)} className="absolute top-2 right-6 text-white p-2 bg-white/10 rounded-full hover:bg-white/20">
              <X className="w-5 h-5" />
            </button>
            <button onClick={prev} className="absolute left-6 top-1/2 -translate-y-1/2 text-white p-2 bg-white/10 rounded-full hover:bg-white/20">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} className="absolute right-6 top-1/2 -translate-y-1/2 text-white p-2 bg-white/10 rounded-full hover:bg-white/20">
              <ChevronRight className="w-5 h-5" />
            </button>
            <p className="text-center text-white/60 text-sm mt-3">{lightbox + 1} / {images.length}</p>
          </div>
        </div>
      )}
    </>
  )
}
