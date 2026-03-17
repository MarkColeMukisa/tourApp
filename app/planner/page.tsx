'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useData } from '@/context/DataContext'
import ItineraryBuilder from '@/components/ItineraryBuilder'
import { Trash2, Calendar } from 'lucide-react'

export default function PlannerPage() {
  const { currentUser } = useAuth()
  const { itineraries, deleteItinerary } = useData()
  const router = useRouter()

  useEffect(() => {
    if (!currentUser) router.push('/auth/login')
  }, [currentUser, router])

  if (!currentUser) return null

  const myItineraries = itineraries.filter(i => i.userId === currentUser.id)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">Trip Planner</h1>
        <p className="text-gray-500 mt-1">Build your perfect day-by-day itinerary</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-10">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Create New Itinerary</h2>
        <ItineraryBuilder />
      </div>

      {myItineraries.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">My Saved Itineraries</h2>
          <div className="space-y-4">
            {myItineraries.map(itin => (
              <div key={itin.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-gray-900">{itin.name}</h3>
                    <div className="flex items-center gap-2 text-gray-500 text-xs mt-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{itin.days.length} day{itin.days.length !== 1 ? 's' : ''}</span>
                      <span>·</span>
                      <span>Created {new Date(itin.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <button onClick={() => deleteItinerary(itin.id)} className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-1">
                  {itin.days.map(day => (
                    <div key={day.day} className="text-sm text-gray-600">
                      <span className="font-medium text-primary-600">Day {day.day}:</span>{' '}
                      {day.activities.length === 0 ? <span className="text-gray-400 italic">no activities</span> : day.activities.map(a => a.notes).filter(Boolean).join(', ')}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
