import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const Home       = lazy(() => import('./pages/Home'))
const About      = lazy(() => import('./pages/About'))
const Experience = lazy(() => import('./pages/Experience'))
const Projects   = lazy(() => import('./pages/Projects'))
const Contact    = lazy(() => import('./pages/Contact'))

function Loader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="bg-gray-950 text-gray-100 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<Loader />}>
            <Routes>
              <Route path="/"           element={<Home />} />
              <Route path="/about"      element={<About />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/projects"   element={<Projects />} />
              <Route path="/contact"    element={<Contact />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
export default App