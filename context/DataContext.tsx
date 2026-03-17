'use client'
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getItem, setItem } from '@/lib/storage'
import { seedIfEmpty } from '@/lib/seed'
import type { Destination, TourPackage, Review, Booking, Itinerary } from '@/types'

interface DataContextType {
  destinations: Destination[]
  packages: TourPackage[]
  reviews: Review[]
  bookings: Booking[]
  itineraries: Itinerary[]
  addReview: (review: Review) => void
  deleteReview: (id: string) => void
  addBooking: (booking: Booking) => void
  cancelBooking: (id: string) => void
  addItinerary: (itinerary: Itinerary) => void
  updateItinerary: (itinerary: Itinerary) => void
  deleteItinerary: (id: string) => void
}

const DataContext = createContext<DataContextType | null>(null)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [packages, setPackages] = useState<TourPackage[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [bookings, setBookings] = useState<Booking[]>([])
  const [itineraries, setItineraries] = useState<Itinerary[]>([])

  useEffect(() => {
    seedIfEmpty()
    setDestinations(getItem<Destination[]>('tour_destinations') ?? [])
    setPackages(getItem<TourPackage[]>('tour_packages') ?? [])
    setReviews(getItem<Review[]>('tour_reviews') ?? [])
    setBookings(getItem<Booking[]>('tour_bookings') ?? [])
    setItineraries(getItem<Itinerary[]>('tour_itineraries') ?? [])
  }, [])

  const addReview = useCallback((review: Review) => {
    setReviews(prev => {
      const next = [...prev, review]
      setItem('tour_reviews', next)
      return next
    })
  }, [])

  const deleteReview = useCallback((id: string) => {
    setReviews(prev => {
      const next = prev.filter(r => r.id !== id)
      setItem('tour_reviews', next)
      return next
    })
  }, [])

  const addBooking = useCallback((booking: Booking) => {
    setBookings(prev => {
      const next = [...prev, booking]
      setItem('tour_bookings', next)
      return next
    })
  }, [])

  const cancelBooking = useCallback((id: string) => {
    setBookings(prev => {
      const next = prev.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b)
      setItem('tour_bookings', next)
      return next
    })
  }, [])

  const addItinerary = useCallback((itinerary: Itinerary) => {
    setItineraries(prev => {
      const next = [...prev, itinerary]
      setItem('tour_itineraries', next)
      return next
    })
  }, [])

  const updateItinerary = useCallback((itinerary: Itinerary) => {
    setItineraries(prev => {
      const next = prev.map(i => i.id === itinerary.id ? itinerary : i)
      setItem('tour_itineraries', next)
      return next
    })
  }, [])

  const deleteItinerary = useCallback((id: string) => {
    setItineraries(prev => {
      const next = prev.filter(i => i.id !== id)
      setItem('tour_itineraries', next)
      return next
    })
  }, [])

  return (
    <DataContext.Provider value={{
      destinations, packages, reviews, bookings, itineraries,
      addReview, deleteReview, addBooking, cancelBooking,
      addItinerary, updateItinerary, deleteItinerary,
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be inside DataProvider')
  return ctx
}
