'use client'
import { useState, useMemo } from 'react'
import { useData } from '@/context/DataContext'
import PackageCard from '@/components/PackageCard'
import SearchBar from '@/components/SearchBar'

const difficulties = ['All', 'Easy', 'Moderate', 'Hard']

export default function PackagesPage() {
  const { packages, destinations } = useData()
  const [query, setQuery] = useState('')
  const [diff, setDiff] = useState('All')
  const [maxPrice, setMaxPrice] = useState(10000)

  const filtered = useMemo(() => packages.filter(p => {
    const dest = destinations.find(d => d.id === p.destinationId)
    const matchQ = query === '' || p.title.toLowerCase().includes(query.toLowerCase()) || dest?.name.toLowerCase().includes(query.toLowerCase())
    const matchD = diff === 'All' || p.difficulty === diff
    const matchP = p.price <= maxPrice
    return matchQ && matchD && matchP
  }), [packages, destinations, query, diff, maxPrice])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Tour Packages</h1>
        <p className="text-gray-500">Choose from {packages.length} curated travel experiences</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-8 space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Search packages or destinations..." />
        <div className="flex flex-wrap gap-6 items-end">
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-1.5">Difficulty</p>
            <div className="flex flex-wrap gap-1.5">
              {difficulties.map(d => (
                <button key={d} onClick={() => setDiff(d)} className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${diff === d ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 mb-1.5">Max Price: <span className="text-primary-600">${maxPrice.toLocaleString()}</span></p>
            <input type="range" min={500} max={5000} step={100} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} className="w-48 accent-primary-600" />
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24 text-gray-400">
          <p className="text-5xl mb-4">🧳</p>
          <p className="font-semibold text-lg">No packages found</p>
          <p className="text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(p => <PackageCard key={p.id} pkg={p} />)}
        </div>
      )}
    </div>
  )
}
