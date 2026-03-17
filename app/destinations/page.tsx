'use client'
import { useState, useMemo, Suspense } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { useData } from '@/context/DataContext'
import DestinationCard from '@/components/DestinationCard'
import SearchBar from '@/components/SearchBar'
import { useSearchParams } from 'next/navigation'

const continents = ['All', 'Asia', 'Europe', 'Africa', 'South America', 'Oceania']
const categories = ['All', 'Beach', 'Island', 'Heritage', 'Wildlife', 'Cultural', 'Coastal', 'Adventure']

function DestinationsContent() {
  const { destinations } = useData()
  const params = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [continent, setContinent] = useState('All')
  const [category, setCategory] = useState('All')

  const filtered = useMemo(() => destinations.filter(d => {
    const matchQ = query === '' || d.name.toLowerCase().includes(query.toLowerCase()) || d.country.toLowerCase().includes(query.toLowerCase())
    const matchC = continent === 'All' || d.continent === continent
    const matchCat = category === 'All' || d.category === category
    return matchQ && matchC && matchCat
  }), [destinations, query, continent, category])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Destinations</h1>
        <p className="text-gray-500">Explore {destinations.length} incredible places around the world</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8 space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Search by name or country..." />
        <div className="flex flex-wrap gap-3">
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-1.5 flex items-center gap-1"><SlidersHorizontal className="w-3 h-3" />Continent</p>
            <div className="flex flex-wrap gap-1.5">
              {continents.map(c => (
                <button key={c} onClick={() => setContinent(c)} className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${continent === c ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-1.5">Category</p>
            <div className="flex flex-wrap gap-1.5">
              {categories.map(c => (
                <button key={c} onClick={() => setCategory(c)} className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${category === c ? 'bg-accent-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-5xl mb-4">🗺️</p>
          <p className="font-semibold text-lg">No destinations found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map(d => <DestinationCard key={d.id} dest={d} />)}
        </div>
      )}
    </div>
  )
}

export default function DestinationsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-10"><p className="text-gray-400">Loading destinations...</p></div>}>
      <DestinationsContent />
    </Suspense>
  )
}
