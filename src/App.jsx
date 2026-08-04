import { useState, useEffect, lazy, Suspense } from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { initAnimations } from './animations'
import './App.css'

// Lazy load below-the-fold components for faster first screen
const About = lazy(() => import('./components/About'))
const VisualWorks = lazy(() => import('./components/VisualWorks'))
const NewMediaWorks = lazy(() => import('./components/NewMediaWorks'))
const Advantages = lazy(() => import('./components/Advantages'))
const Contact = lazy(() => import('./components/Contact'))

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!loading) {
      initAnimations()
    }
  }, [loading])

  if (loading) {
    return <Preloader onComplete={() => setLoading(false)} />
  }

  return (
    <>
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <About />
          <VisualWorks />
          <NewMediaWorks />
          <Advantages />
          <Contact />
        </Suspense>
      </main>
    </>
  )
}
