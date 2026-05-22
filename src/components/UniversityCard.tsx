import { Heart } from 'lucide-react'
import { University } from '../types'
import { useBookmarkStore } from '../store/bookmarkStore'

interface UniversityCardProps {
  university: University
  onClick?: () => void
}

const UniversityCard = ({ university, onClick }: UniversityCardProps) => {
  const isBookmarked = useBookmarkStore((state) => state.isBookmarked(university.id))
  const addBookmark = useBookmarkStore((state) => state.addBookmark)
  const removeBookmark = useBookmarkStore((state) => state.removeBookmark)

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (isBookmarked) {
      removeBookmark(university.id)
    } else {
      addBookmark(university.id)
    }
  }

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-lg overflow-hidden card-hover cursor-pointer transform transition hover:scale-105"
    >
      <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500 overflow-hidden">
        <img
          src={university.imageUrl}
          alt={university.name}
          className="w-full h-full object-cover opacity-90"
        />
        <button
          onClick={handleBookmarkClick}
          className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition"
        >
          <Heart
            size={20}
            className={isBookmarked ? 'fill-red-500 text-red-500' : 'text-gray-400'}
          />
        </button>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-1">{university.name}</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
            {university.type}
          </span>
          <span className="text-yellow-500 font-bold">⭐ {university.rating}</span>
        </div>
        <p className="text-sm text-gray-600 mb-2">{university.city}, {university.state}</p>
        <p className="text-xs text-gray-500">Est. {university.established}</p>
      </div>
    </div>
  )
}

export default UniversityCard
