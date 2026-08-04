import { useState, useEffect } from 'react'
import './Preloader.css'

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const duration = 1500 // 1.5 seconds
    const startTime = performance.now()
    const target = 100

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.floor(eased * target)

      setCount(current)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        // Hold at 100 briefly, then exit
        setTimeout(() => {
          setExiting(true)
          setTimeout(() => {
            onComplete()
          }, 600)
        }, 400)
      }
    }

    requestAnimationFrame(animate)
  }, [onComplete])

  return (
    <div className={`preloader ${exiting ? 'preloader--exit' : ''}`}>
      <div className="preloader__counter">
        <span className="preloader__number">{count}</span>
        <span className="preloader__percent">%</span>
      </div>
      <div className="preloader__bar">
        <div
          className="preloader__bar-fill"
          style={{ width: `${count}%` }}
        />
      </div>
    </div>
  )
}