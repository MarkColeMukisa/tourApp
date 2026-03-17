'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useData } from '@/context/DataContext'
import ReviewCard from '@/components/ReviewCard'
import { Calendar, Users, Package, MapPin, X } from 'lucide-react'

type Tab = 'bookings' | 'itineraries' | 'reviews'

export default function DashboardPage() {
  const { currentUser } = useAuth()
  const { bookings, itineraries, reviews, packages, destinations, cancelBooking, deleteItinerary, deleteReview } = useData()
  const router = useRouter()
  const [tab, setTab] = useState<Tab>('bookings')

  useEffect(() => {
    if (!currentUser) router.push('/auth/login')
  }, [currentUser, router])

  if (!currentUser) return null

  const myBookings = bookings.filter(b => b.userId === currentUser.id)
  const myItineraries = itineraries.filter(i => i.userId === currentUser.id)
  const myReviews = reviews.filter(r => r.userId === currentUser.id)

  const statusColor: Record<string, string> = {
    confirmed: 'bg-green-100 text-green-700',
    pending: 'bg-amber-100 text-amber-700',
    cancelled: 'bg-red-100 text-red-500',
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">My Dashboard</h1>
        <p className="text-gray-500 mt-1">Welcome back, {currentUser.name}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Bookings', value: myBookings.length, icon: Package, color: 'text-primary-600 bg-primary-50' },
          { label: 'Itineraries', value: myItineraries.length, icon: Calendar, color: 'text-accent-500 bg-accent-50' },
          { label: 'Reviews', value: myReviews.length, icon: Users, color: 'text-purple-600 bg-purple-50' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-gray-900">{value}</p>
              <p className="text-xs text-gray-500">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        {(['bookings', 'itineraries', 'reviews'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-3 text-sm font-semibold capitalize transition-colors border-b-2 -mb-px ${tab === t ? 'border-primary-600 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'bookings' && (
        <div className="space-y-4">
          {myBookings.length === 0 ? (
            <Empty icon="🧳" text="No bookings yet" sub="Browse packages and book your first trip!" />
          ) : myBookings.map(b => {
            const pkg = packages.find(p => p.id === b.packageId)
            const dest = destinations.find(d => d.id === pkg?.destinationId)
            return (
              <div key={b.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900">{pkg?.title ?? 'Unknown Package'}</p>
                  {dest && <p className="flex items-center gap-1 text-gray-500 text-sm mt-0.5"><MapPin className="w-3.5 h-3.5" />{dest.name}, {dest.country}</p>}
                  <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{b.date}</span>
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" />{b.travelers} traveler{b.travelers > 1 ? 's' : ''}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor[b.status]}`}>{b.status}</span>
                  {b.status !== 'cancelled' && (
                    <button onClick={() => cancelBooking(b.id)} className="text-xs text-red-400 hover:text-red-600 transition-colors">Cancel</button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {tab === 'itineraries' && (
        <div className="space-y-4">
          {myItineraries.length === 0 ? (
            <Empty icon="🗓️" text="No itineraries yet" sub="Go to the Trip Planner to create one!" />
          ) : myItineraries.map(itin => (
            <div key={itin.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-bold text-gray-900">{itin.name}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{itin.days.length} day{itin.days.length !== 1 ? 's' : ''} · Created {new Date(itin.createdAt).toLocaleDateString()}</p>
                </div>
                <button onClick={() => deleteItinerary(itin.id)} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'reviews' && (
        <div className="space-y-4">
          {myReviews.length === 0 ? (
            <Empty icon="💬" text="No reviews yet" sub="Visit a destination and share your experience!" />
          ) : myReviews.map(r => {
            const dest = destinations.find(d => d.id === r.destinationId)
            return (
              <div key={r.id}>
                {dest && <p className="text-xs font-semibold text-primary-600 mb-1 pl-1">{dest.name}</p>}
                <ReviewCard review={r} onDelete={() => deleteReview(r.id)} />
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function Empty({ icon, text, sub }: { icon: string; text: string; sub: string }) {
  return (
    <div className="text-center py-16 text-gray-400">
      <p className="text-5xl mb-3">{icon}</p>
      <p className="font-semibold text-lg text-gray-500">{text}</p>
      <p className="text-sm mt-1">{sub}</p>
    </div>
  )
}
