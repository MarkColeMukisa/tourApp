'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useData } from '@/context/DataContext'
import type { TourPackage } from '@/types'

export default function BookingForm({ pkg }: { pkg: TourPackage }) {
  const { currentUser } = useAuth()
  const { addBooking } = useData()
  const router = useRouter()
  const [date, setDate] = useState('')
  const [travelers, setTravelers] = useState(1)
  const [contact, setContact] = useState('')
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUser) { router.push('/auth/login'); return }
    if (!date || !contact) { setError('Please fill all fields.'); return }
    addBooking({
      id: crypto.randomUUID(),
      userId: currentUser.id,
      packageId: pkg.id,
      date,
      travelers,
      contact,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    })
    setDone(true)
  }

  if (done) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
        <div className="text-3xl mb-2">✓</div>
        <h3 className="font-bold text-green-800 text-lg">Booking Confirmed!</h3>
        <p className="text-green-600 text-sm mt-1">Check your dashboard for details.</p>
        <button onClick={() => router.push('/dashboard')} className="mt-4 bg-green-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
          View My Bookings
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h3 className="font-bold text-gray-900 text-lg">Book This Package</h3>
      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Travel Date</label>
        <input
          type="date"
          value={date}
          min={new Date().toISOString().split('T')[0]}
          onChange={e => setDate(e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Number of Travelers</label>
        <input
          type="number"
          min={1}
          max={20}
          value={travelers}
          onChange={e => setTravelers(parseInt(e.target.value))}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Contact / Phone</label>
        <input
          type="text"
          value={contact}
          onChange={e => setContact(e.target.value)}
          placeholder="+1 555 000 0000"
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300"
          required
        />
      </div>

      <div className="bg-gray-50 rounded-xl p-4 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>${pkg.price.toLocaleString()} × {travelers} traveler{travelers > 1 ? 's' : ''}</span>
          <span className="font-bold text-gray-900">${(pkg.price * travelers).toLocaleString()}</span>
        </div>
      </div>

      {!currentUser && (
        <p className="text-sm text-amber-600 bg-amber-50 px-3 py-2 rounded-lg">
          You need to <a href="/auth/login" className="underline font-medium">log in</a> to book.
        </p>
      )}

      <button
        type="submit"
        className="w-full bg-primary-600 text-white font-semibold py-3 rounded-xl hover:bg-primary-700 transition-colors"
      >
        Confirm Booking — ${(pkg.price * travelers).toLocaleString()}
      </button>
    </form>
  )
}
