import { Link } from 'react-router-dom'
import { BookOpen, DollarSign, FileText, Users } from 'lucide-react'
import { universities, courses, feeStructures, questionPapers } from '../data/mockData'

const Home = () => {
  const stats = [
    { icon: Users, label: 'Universities', value: universities.length },
    { icon: BookOpen, label: 'Courses', value: courses.length },
    { icon: DollarSign, label: 'Fee Data', value: feeStructures.length },
    { icon: FileText, label: 'Question Papers', value: questionPapers.length }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 text-white text-center">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fadeIn">Uni Analyzer98</h1>
        <p className="text-xl md:text-2xl mb-8 font-light">Your Complete University Analysis Platform</p>
        <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90">
          Access previous year question papers, compare fees, check admissions, and explore courses across India's top universities.
        </p>
        <Link
          to="/universities"
          className="inline-block bg-white text-purple-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition shadow-lg"
        >
          Explore Universities →
        </Link>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 gradient-text">Our Database</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg shadow-md card-hover">
                  <Icon className="text-blue-600 mb-3" size={32} />
                  <div className="text-3xl font-bold text-gray-800 mb-1">{stat.value}+</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-effect p-6 rounded-lg text-white">
            <FileText size={32} className="mb-4" />
            <h3 className="text-xl font-bold mb-2">Question Papers</h3>
            <p>Access previous year question papers from top universities across India.</p>
          </div>
          <div className="glass-effect p-6 rounded-lg text-white">
            <DollarSign size={32} className="mb-4" />
            <h3 className="text-xl font-bold mb-2">Fee Comparison</h3>
            <p>Compare fee structures across multiple universities and courses.</p>
          </div>
          <div className="glass-effect p-6 rounded-lg text-white">
            <Users size={32} className="mb-4" />
            <h3 className="text-xl font-bold mb-2">Admission Info</h3>
            <p>Get detailed admission requirements and eligibility criteria.</p>
          </div>
          <div className="glass-effect p-6 rounded-lg text-white">
            <BookOpen size={32} className="mb-4" />
            <h3 className="text-xl font-bold mb-2">Course Details</h3>
            <p>Explore comprehensive course information and specializations.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore?</h2>
          <p className="text-lg text-gray-600 mb-8">Start analyzing universities and make informed decisions about your future.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/universities" className="bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition font-bold">
              Browse Universities
            </Link>
            <Link to="/fees" className="bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition font-bold">
              Compare Fees
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
