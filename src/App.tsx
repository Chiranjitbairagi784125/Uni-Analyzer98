import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Universities from './pages/Universities'
import Fees from './pages/Fees'
import Papers from './pages/Papers'
import Admissions from './pages/Admissions'
import Bookmarks from './pages/Bookmarks'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/universities" element={<Universities />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/papers" element={<Papers />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
      </Routes>
    </Router>
  )
}

export default App
