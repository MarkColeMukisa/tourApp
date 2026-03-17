import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Star } from 'lucide-react'
import type { Destination } from '@/types'

export default function DestinationCard({ dest }: { dest: Destination }) {
  return (
    <Link href={`/destinations/${dest.id}`} className="group block rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow">
      <div className="relative h-52 overflow-hidden">
        <Image
          src={dest.images[0]}
          alt={dest.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          unoptimized
        />
        <span className="absolute top-3 left-3 bg-white/90 text-xs font-semibold text-gray-700 px-2.5 py-1 rounded-full">
          {dest.category}
        </span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-bold text-gray-900 text-lg leading-tight">{dest.name}</h3>
            <div className="flex items-center gap-1 text-gray-500 text-sm mt-0.5">
              <MapPin className="w-3.5 h-3.5" />
              {dest.country}
            </div>
          </div>
          <div className="flex items-center gap-1 text-amber-500 shrink-0">
            <Star className="w-4 h-4 fill-amber-400" />
            <span className="text-sm font-semibold text-gray-700">{dest.rating}</span>
          </div>
        </div>
        <p className="text-gray-500 text-sm mt-2 line-clamp-2">{dest.description}</p>
      </div>
    </Link>
  )
}
