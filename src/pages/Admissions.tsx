import { useState, useMemo } from 'react'
import { CheckCircle } from 'lucide-react'
import { admissionInfo, universities, courses } from '../data/mockData'

const Admissions = () => {
  const [selectedUniversity, setSelectedUniversity] = useState<string>('All')

  const filtered = useMemo(() => {
    let result = admissionInfo
    if (selectedUniversity !== 'All') {
      result = result.filter(a => a.universityId === selectedUniversity)
    }
    return result
  }, [selectedUniversity])

  const getUniversityName = (id: string) => universities.find(u => u.id === id)?.name
  const getCourseName = (id: string) => courses.find(c => c.id === id)?.name

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2 gradient-text">Admission Information</h1>
        <p className="text-gray-600 mb-8">Check eligibility and admission requirements</p>

        {/* Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <label className="block text-sm font-semibold mb-2">Select University</label>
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

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="grid gap-6">
            {filtered.map((admission) => (
              <div key={admission.id} className="bg-white rounded-lg shadow-md p-6 card-hover">
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-1">{getCourseName(admission.courseId)}</h3>
                  <p className="text-sm text-gray-600">{getUniversityName(admission.universityId)}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div className="bg-blue-50 p-4 rounded">
                    <p className="text-xs text-gray-600 mb-1">Cutoff Score</p>
                    <p className="text-2xl font-bold text-blue-600">{admission.cutoffScore}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded">
                    <p className="text-xs text-gray-600 mb-1">Min Eligibility %</p>
                    <p className="text-2xl font-bold text-green-600">{admission.eligibilityPercentage}%</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded">
                    <p className="text-xs text-gray-600 mb-1">Exam Required</p>
                    <p className="text-sm font-bold text-purple-600">{admission.exam}</p>
                  </div>
                  <div className="bg-orange-50 p-4 rounded">
                    <p className="text-xs text-gray-600 mb-1">Application Deadline</p>
                    <p className="text-sm font-bold text-orange-600">{admission.applicationDeadline}</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded flex items-start gap-2">
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={18} />
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Eligibility Requirements</p>
                    <p className="text-sm text-gray-800">{admission.eligibility}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">No admission data available.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Admissions
