import { useBookmarkStore } from '../store/bookmarkStore'
import { universities } from '../data/mockData'
import UniversityCard from '../components/UniversityCard'

const Bookmarks = () => {
  const bookmarks = useBookmarkStore((state) => state.getBookmarks())

  const bookmarkedUniversities = bookmarks
    .map(b => universities.find(u => u.id === b.universityId))
    .filter(Boolean) as typeof universities

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2 gradient-text">My Bookmarks</h1>
        <p className="text-gray-600 mb-8">Universities you've saved for later</p>

        {bookmarkedUniversities.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookmarkedUniversities.map((university) => (
              <UniversityCard key={university.id} university={university} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-gray-400 text-5xl mb-4">📚</div>
            <p className="text-gray-500 text-lg mb-4">No bookmarked universities yet.</p>
            <p className="text-gray-600">Click the heart icon on any university to save it here!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Bookmarks
