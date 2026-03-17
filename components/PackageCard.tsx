import Link from 'next/link'
import Image from 'next/image'
import { Clock, DollarSign, Zap } from 'lucide-react'
import type { TourPackage } from '@/types'
import { cn } from '@/lib/utils'

const difficultyColor: Record<string, string> = {
  Easy: 'bg-green-100 text-green-700',
  Moderate: 'bg-amber-100 text-amber-700',
  Hard: 'bg-red-100 text-red-700',
}

export default function PackageCard({ pkg }: { pkg: TourPackage }) {
  return (
    <Link href={`/packages/${pkg.id}`} className="group block rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={pkg.images[0]}
          alt={pkg.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          unoptimized
        />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900 text-base leading-tight">{pkg.title}</h3>
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="flex items-center gap-1 text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded-full">
            <Clock className="w-3 h-3" />
            {pkg.duration} days
          </span>
          <span className={cn('flex items-center gap-1 text-xs px-2 py-1 rounded-full', difficultyColor[pkg.difficulty])}>
            <Zap className="w-3 h-3" />
            {pkg.difficulty}
          </span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-baseline gap-0.5">
            <span className="text-xs text-gray-400">from</span>
            <span className="text-xl font-bold text-primary-600 ml-1">${pkg.price.toLocaleString()}</span>
          </div>
          <span className="text-xs font-medium text-primary-600 bg-primary-50 px-3 py-1 rounded-full">View Details</span>
        </div>
      </div>
    </Link>
  )
}
