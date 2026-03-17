'use client'
import { useState, useMemo } from 'react'
import { useData } from '@/context/DataContext'
import ReviewCard from '@/components/ReviewCard'
import { Star } from 'lucide-react'

export default function ReviewsPage() {
  const { reviews, destinations } = useData()
  const [destFilter, setDestFilter] = useState('all')
  const [sortBy, setSortBy] = useState<'date' | 'rating'>('date')

  const filtered = useMemo(() => {
    let list = [...reviews]
    if (destFilter !== 'all') list = list.filter(r => r.destinationId === destFilter)
    list.sort((a, b) => sortBy === 'date'
      ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      : b.rating - a.rating
    )
    return list
  }, [reviews, destFilter, sortBy])

  const avgAll = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">Traveller Reviews</h1>
        {avgAll && (
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-0.5">
              {[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= Math.round(Number(avgAll)) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />)}
            </div>
            <span className="text-gray-600 text-sm font-medium">{avgAll} average across {reviews.length} reviews</span>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        <div>
          <label className="text-xs font-semibold text-gray-500 block mb-1">Filter by Destination</label>
          <select
            value={destFilter}
            onChange={e => setDestFilter(e.target.value)}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 bg-white"
          >
            <option value="all">All Destinations</option>
            {destinations.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-gray-500 block mb-1">Sort By</label>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as 'date' | 'rating')}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 bg-white"
          >
            <option value="date">Most Recent</option>
            <option value="rating">Highest Rating</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-5xl mb-4">💬</p>
          <p className="font-semibold text-lg">No reviews yet</p>
          <p className="text-sm mt-1">Visit a destination and share your experience!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(r => {
            const dest = destinations.find(d => d.id === r.destinationId)
            return (
              <div key={r.id}>
                {dest && <p className="text-xs font-semibold text-primary-600 mb-1 pl-1">{dest.name}, {dest.country}</p>}
                <ReviewCard review={r} />
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
