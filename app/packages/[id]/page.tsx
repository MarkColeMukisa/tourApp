'use client'
import { use } from 'react'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Clock, DollarSign, Zap, Check, X, MapPin } from 'lucide-react'
import { useData } from '@/context/DataContext'
import BookingForm from '@/components/BookingForm'
import { cn } from '@/lib/utils'

const difficultyColor: Record<string, string> = {
  Easy: 'bg-green-100 text-green-700',
  Moderate: 'bg-amber-100 text-amber-700',
  Hard: 'bg-red-100 text-red-700',
}

export default function PackageDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { packages, destinations } = useData()
  const pkg = packages.find(p => p.id === id)
  if (!pkg) return notFound()

  const dest = destinations.find(d => d.id === pkg.destinationId)
  const related = packages.filter(p => p.destinationId === pkg.destinationId && p.id !== id)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="relative h-80 rounded-2xl overflow-hidden">
            <Image src={pkg.images[0]} alt={pkg.title} fill className="object-cover" unoptimized />
          </div>

          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">{pkg.title}</h1>
            {dest && (
              <p className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                <MapPin className="w-4 h-4" />{dest.name}, {dest.country}
              </p>
            )}
            <div className="flex flex-wrap gap-3 mt-3">
              <span className="flex items-center gap-1.5 text-sm bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full">
                <Clock className="w-4 h-4" />{pkg.duration} days
              </span>
              <span className={cn('flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full', difficultyColor[pkg.difficulty])}>
                <Zap className="w-4 h-4" />{pkg.difficulty}
              </span>
              <span className="flex items-center gap-1.5 text-sm bg-primary-50 text-primary-700 px-3 py-1.5 rounded-full font-semibold">
                <DollarSign className="w-4 h-4" />from ${pkg.price.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Itinerary */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Itinerary</h2>
            <div className="space-y-3">
              {pkg.itinerary.map(day => (
                <div key={day.day} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                      {day.day}
                    </div>
                    {day.day < pkg.itinerary.length && <div className="w-0.5 bg-primary-200 flex-1 mt-1" />}
                  </div>
                  <div className="pb-4">
                    <p className="font-semibold text-gray-900">{day.title}</p>
                    <p className="text-gray-500 text-sm mt-0.5">{day.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Includes / Excludes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Included</h2>
              <ul className="space-y-2">
                {pkg.includes.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />{item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Excluded</h2>
              <ul className="space-y-2">
                {pkg.excludes.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {related.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Related Packages</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map(p => (
                  <a key={p.id} href={`/packages/${p.id}`} className="flex gap-3 bg-white rounded-xl border border-gray-100 p-3 hover:shadow-md transition-shadow">
                    <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0">
                      <Image src={p.images[0]} alt={p.title} fill className="object-cover" unoptimized />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-900">{p.title}</p>
                      <p className="text-primary-600 text-sm font-bold">${p.price.toLocaleString()}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:sticky lg:top-20 h-fit">
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
            <BookingForm pkg={pkg} />
          </div>
        </div>
      </div>
    </div>
  )
}
