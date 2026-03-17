'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, ArrowRight, Globe, Shield, Headphones, Star } from 'lucide-react'
import { useData } from '@/context/DataContext'
import DestinationCard from '@/components/DestinationCard'
import PackageCard from '@/components/PackageCard'

export default function HomePage() {
  const { destinations, packages, reviews } = useData()
  const [query, setQuery] = useState('')
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) router.push(`/destinations?q=${encodeURIComponent(query.trim())}`)
  }

  const featured = destinations.slice(0, 4)
  const featuredPkgs = packages.slice(0, 3)
  const topReviews = reviews.slice(-3).reverse()

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[500px] flex items-center justify-center text-white overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600"
          alt="Travel hero"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/20" />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-4 drop-shadow-lg">
            Discover Your<br />
            <span className="text-primary-300">Next Adventure</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8">
            Explore breathtaking destinations, book curated tour packages, and plan the perfect trip.
          </p>
          <form onSubmit={handleSearch} className="flex items-center bg-white rounded-2xl shadow-xl overflow-hidden max-w-lg mx-auto">
            <Search className="w-5 h-5 text-gray-400 ml-4 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search destinations..."
              className="flex-1 px-3 py-4 text-gray-800 focus:outline-none text-sm"
            />
            <button type="submit" className="bg-primary-600 text-white px-5 py-4 font-semibold text-sm hover:bg-primary-700 transition-colors">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Globe, title: 'World-Class Destinations', desc: '50+ handpicked destinations across 6 continents for every type of traveller.' },
              { icon: Shield, title: 'Safe & Reliable', desc: 'Vetted tour operators, secure bookings and 24/7 support throughout your journey.' },
              { icon: Headphones, title: 'Expert Support', desc: 'Our travel experts are available around the clock to make your trip seamless.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-1">Explore</p>
              <h2 className="text-3xl font-extrabold text-gray-900">Featured Destinations</h2>
            </div>
            <Link href="/destinations" className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(d => <DestinationCard key={d.id} dest={d} />)}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-20 overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1600" alt="Adventure" fill className="object-cover" unoptimized />
        <div className="absolute inset-0 bg-primary-900/75" />
        <div className="relative z-10 text-center text-white max-w-2xl mx-auto px-4">
          <h2 className="text-4xl font-extrabold mb-4">Plan Your Dream Trip Today</h2>
          <p className="text-primary-200 mb-8">Use our free trip planner to craft the perfect itinerary, day by day.</p>
          <Link href="/planner" className="inline-flex items-center gap-2 bg-accent-500 text-white font-bold px-8 py-4 rounded-2xl hover:bg-accent-600 transition-colors text-lg">
            Start Planning <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-primary-600 font-semibold text-sm uppercase tracking-wider mb-1">Packages</p>
              <h2 className="text-3xl font-extrabold text-gray-900">Popular Tour Packages</h2>
            </div>
            <Link href="/packages" className="flex items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPkgs.map(p => <PackageCard key={p.id} pkg={p} />)}
          </div>
        </div>
      </section>

      {/* Reviews */}
      {topReviews.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">Traveller Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {topReviews.map(r => (
                <div key={r.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <div className="flex items-center gap-0.5 mb-3">
                    {[1,2,3,4,5].map(s => <Star key={s} className={`w-4 h-4 ${s <= r.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />)}
                  </div>
                  <p className="text-gray-600 text-sm italic">"{r.comment}"</p>
                  <p className="text-gray-900 font-semibold text-sm mt-4">— {r.userName}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
