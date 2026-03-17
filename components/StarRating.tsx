'use client'
import { useState } from 'react'
import { Star } from 'lucide-react'

interface Props {
  value: number
  onChange: (v: number) => void
  readOnly?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const sizes = { sm: 'w-4 h-4', md: 'w-5 h-5', lg: 'w-6 h-6' }

export default function StarRating({ value, onChange, readOnly = false, size = 'md' }: Props) {
  const [hover, setHover] = useState(0)
  const active = hover || value

  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(s => (
        <button
          key={s}
          type="button"
          disabled={readOnly}
          onClick={() => !readOnly && onChange(s)}
          onMouseEnter={() => !readOnly && setHover(s)}
          onMouseLeave={() => !readOnly && setHover(0)}
          className="focus:outline-none disabled:cursor-default"
        >
          <Star className={`${sizes[size]} transition-colors ${s <= active ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`} />
        </button>
      ))}
    </div>
  )
}
