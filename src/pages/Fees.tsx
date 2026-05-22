import { useState, useMemo } from 'react'
import { DollarSign } from 'lucide-react'
import { feeStructures, universities, courses } from '../data/mockData'

const Fees = () => {
  const [selectedUniversity, setSelectedUniversity] = useState<string>('All')
  const [sortBy, setSortBy] = useState<'total' | 'tuition'>('total')

  const filtered = useMemo(() => {
    let result = feeStructures

    if (selectedUniversity !== 'All') {
      result = result.filter(f => f.universityId === selectedUniversity)
    }

    return result.sort((a, b) => {
      const totalA = a.tuitionFee + a.hostelFee + a.otherFee
      const totalB = b.tuitionFee + b.hostelFee + b.otherFee
      if (sortBy === 'total') return totalA - totalB
      return a.tuitionFee - b.tuitionFee
    })
  }, [selectedUniversity, sortBy])

  const getUniversityName = (id: string) => universities.find(u => u.id === id)?.name
  const getCourseName = (id: string) => courses.find(c => c.id === id)?.name

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-2 gradient-text">Fee Structure Analyzer</h1>
        <p className="text-gray-600 mb-8">Compare fees across universities</p>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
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
            <div>
              <label className="block text-sm font-semibold mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'total' | 'tuition')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="total">Total Cost</option>
                <option value="tuition">Tuition Fee</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="grid gap-4">
            {filtered.map((fee) => {
              const total = fee.tuitionFee + fee.hostelFee + fee.otherFee
              return (
                <div key={fee.id} className="bg-white rounded-lg shadow-md p-6 card-hover">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800">{getCourseName(fee.courseId)}</h3>
                      <p className="text-sm text-gray-600">{getUniversityName(fee.universityId)}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">₹{total.toLocaleString()}</div>
                      <p className="text-xs text-gray-500">Total (Year {fee.year})</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-blue-50 p-3 rounded">
                      <p className="text-xs text-gray-600">Tuition</p>
                      <p className="font-bold text-blue-600">₹{fee.tuitionFee.toLocaleString()}</p>
                    </div>
                    <div className="bg-green-50 p-3 rounded">
                      <p className="text-xs text-gray-600">Hostel</p>
                      <p className="font-bold text-green-600">₹{fee.hostelFee.toLocaleString()}</p>
                    </div>
                    <div className="bg-purple-50 p-3 rounded">
                      <p className="text-xs text-gray-600">Other</p>
                      <p className="font-bold text-purple-600">₹{fee.otherFee.toLocaleString()}</p>
                    </div>
                  </div>
                  {fee.scholarshipAvailable && (
                    <div className="mt-3 inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded">
                      ✓ Scholarship Available
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">No fee data available.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Fees
