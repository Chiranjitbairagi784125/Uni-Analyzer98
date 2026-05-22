import { useState, useMemo } from 'react'
import { FileText, Download } from 'lucide-react'
import { questionPapers, universities, courses } from '../data/mockData'

const Papers = () => {
  const [selectedUniversity, setSelectedUniversity] = useState<string>('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All')

  const filtered = useMemo(() => {
    let result = questionPapers

    if (selectedUniversity !== 'All') {
      result = result.filter(p => p.universityId === selectedUniversity)
    }

    if (selectedDifficulty !== 'All') {
      result = result.filter(p => p.difficulty === selectedDifficulty)
    }

    return result.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime())
  }, [selectedUniversity, selectedDifficulty])

  const getUniversityName = (id: string) => universities.find(u => u.id === id)?.name
  const getCourseName = (id: string) => courses.find(c => c.id === id)?.name

  const difficultyColor = (difficulty: string) => {
    if (difficulty === 'Easy') return 'bg-green-100 text-green-800'
    if (difficulty === 'Medium') return 'bg-yellow-100 text-yellow-800'
    return 'bg-red-100 text-red-800'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2 gradient-text">Previous Year Papers</h1>
        <p className="text-gray-600 mb-8">Access question papers from top universities</p>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">University</label>
              <select
                value={selectedUniversity}
                onChange={(e) => setSelectedUniversity(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Universities</option>
                {universities.map(u => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Difficulty</label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Levels</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="grid gap-4">
            {filtered.map((paper) => (
              <div key={paper.id} className="bg-white rounded-lg shadow-md p-6 card-hover">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="text-blue-600" size={20} />
                      <h3 className="text-lg font-bold text-gray-800">{paper.subject}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{getUniversityName(paper.universityId)} - {getCourseName(paper.courseId)}</p>
                  </div>
                  <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    <Download size={18} />
                    Download
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded">
                    Year: {paper.year}
                  </span>
                  <span className="bg-gray-100 text-gray-800 text-xs font-semibold px-3 py-1 rounded">
                    Sem: {paper.semester}
                  </span>
                  <span className={`text-xs font-semibold px-3 py-1 rounded ${difficultyColor(paper.difficulty)}`}>
                    {paper.difficulty}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">No question papers available.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Papers
