'use client'
import { notFound } from 'next/navigation'
import { use, useState } from 'react'
import { MapPin, Clock, Star } from 'lucide-react'
import { useData } from '@/context/DataContext'
import { useAuth } from '@/context/AuthContext'
import PhotoGallery from '@/components/PhotoGallery'
import PackageCard from '@/components/PackageCard'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'
import Link from 'next/link'

export default function DestinationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const { destinations, packages, reviews, addReview } = useData()
  const { currentUser } = useAuth()

  const dest = destinations.find(d => d.id === id)
  if (!dest) return notFound()

  const relPkgs = packages.filter(p => p.destinationId === id)
  const destReviews = reviews.filter(r => r.destinationId === id)
  const avgRating = destReviews.length ? (destReviews.reduce((s, r) => s + r.rating, 0) / destReviews.length).toFixed(1) : null

  return <DestinationDetail
    dest={dest}
    relPkgs={relPkgs}
    destReviews={destReviews}
    avgRating={avgRating}
    currentUser={currentUser}
    addReview={addReview}
  />
}

function DestinationDetail({ dest, relPkgs, destReviews, avgRating, currentUser, addReview }: any) {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const submitReview = (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentUser || !comment.trim()) return
    addReview({
      id: crypto.randomUUID(),
      userId: currentUser.id,
      userName: currentUser.name,
      destinationId: dest.id,
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
    })
    setComment('')
    setRating(5)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900">{dest.name}</h1>
            <div className="flex items-center gap-3 mt-2 text-gray-500 text-sm">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{dest.country}, {dest.continent}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />Best: {dest.bestTime}</span>
              {avgRating && <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-amber-400 text-amber-400" />{avgRating} ({destReviews.length} reviews)</span>}
            </div>
          </div>
          <span className="bg-primary-100 text-primary-700 font-semibold text-sm px-4 py-1.5 rounded-full">{dest.category}</span>
        </div>
      </div>

      <PhotoGallery images={dest.images} alt={dest.name} />

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">About</h2>
            <p className="text-gray-600 leading-relaxed">{dest.description}</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-3">Highlights</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {dest.highlights.map((h: string) => (
                <li key={h} className="flex items-center gap-2 text-gray-700 text-sm">
                  <span className="w-2 h-2 bg-primary-500 rounded-full shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Reviews */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">Reviews ({destReviews.length})</h2>
            <div className="space-y-4 mb-6">
              {destReviews.length === 0 ? (
                <p className="text-gray-400 text-sm">No reviews yet. Be the first!</p>
              ) : (
                destReviews.map((r: any) => <ReviewCard key={r.id} review={r} />)
              )}
            </div>

            {currentUser ? (
              <form onSubmit={submitReview} className="bg-gray-50 rounded-2xl p-5 space-y-4">
                <h3 className="font-semibold text-gray-900">Write a Review</h3>
                {submitted && <p className="text-green-600 text-sm">Review submitted!</p>}
                <StarRating value={rating} onChange={setRating} size="lg" />
                <textarea
                  value={comment}
                  onChange={e => setComment(e.target.value)}
                  placeholder="Share your experience..."
                  rows={3}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 resize-none"
                  required
                />
                <button type="submit" className="bg-primary-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-primary-700 transition-colors">
                  Submit Review
                </button>
              </form>
            ) : (
              <p className="text-sm text-amber-600 bg-amber-50 px-4 py-3 rounded-xl">
                <Link href="/auth/login" className="underline font-medium">Log in</Link> to write a review.
              </p>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Available Packages</h2>
          {relPkgs.length === 0 ? (
            <p className="text-gray-400 text-sm">No packages for this destination yet.</p>
          ) : (
            <div className="space-y-4">
              {relPkgs.map((p: any) => <PackageCard key={p.id} pkg={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
