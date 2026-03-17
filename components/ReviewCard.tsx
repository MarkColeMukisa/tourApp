import { Star, User } from 'lucide-react'
import type { Review } from '@/types'

export default function ReviewCard({ review, onDelete }: { review: Review; onDelete?: () => void }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{review.userName}</p>
            <p className="text-xs text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          {[1, 2, 3, 4, 5].map(s => (
            <Star key={s} className={`w-4 h-4 ${s <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
          ))}
        </div>
      </div>
      <p className="mt-3 text-gray-600 text-sm leading-relaxed">{review.comment}</p>
      {onDelete && (
        <button onClick={onDelete} className="mt-2 text-xs text-red-400 hover:text-red-600 transition-colors">
          Delete
        </button>
      )}
    </div>
  )
}
