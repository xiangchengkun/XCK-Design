import { useRef, useEffect, useCallback, useState } from 'react'
import './Hero.css'

const galleryItems = [
  { img: '/images/ui-work-1.webp', label: '智慧医疗APP' },
  { img: '/images/ui-work-2.webp', label: '社交APP 界面设计' },
  { img: '/images/ui-work-3.webp', label: 'UI/UX' },
  { img: '/images/ui-work-4.webp', label: 'UI/UX' },
  { img: '/images/ui-work-5.webp', label: '课程详情页' },
  { img: '/images/ui-work-6.webp', label: '宣传册' },
  { img: '/images/ui-work-7.webp', label: '宣传册' },
  { img: '/images/ui-work-8.webp', label: '宣传海报' },
  { img: '/images/ui-work-9.webp', label: '宣传海报' },
  { img: '/images/ui-work-10.webp', label: '宣传海报' },
  { img: '/images/ui-work-11.webp', label: '海报' },
  { img: '/images/ui-work-12.webp', label: '海报' },
  { img: '/images/ui-work-13.webp', label: '宣传册' },
  { img: '/images/ui-work-14.webp', label: '宣传册' },
  { img: '/images/ui-work-15.webp', label: '宣传海报' },
  { img: '/images/ui-work-16.webp', label: '宣传册' },
  { img: '/images/ui-work-17.webp', label: '宣传册' },
  { img: '/images/ui-work-18.webp', label: '宣传册' }
]

export default function Hero() {
  const trackRef = useRef(null)
  const videoRef = useRef(null)
  const [videoError, setVideoError] = useState(false)
  const [lightbox, setLightbox] = useState(null) // { img, label } | null
  const stateRef = useRef({
    offset: 0,        // current translateX in px
    isDragging: false,
    isHovered: false, // pause auto-scroll on hover
    startX: 0,
    startOffset: 0,
    dragDistance: 0,  // track total drag distance to distinguish click vs drag
    rafId: null,
    resumeTimer: null,
    speed: 0.5        // px per frame for auto-scroll
  })

  // Video autoplay handling — WeChat and mobile browsers need extra help
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let playAttempted = false

    const tryPlay = () => {
      if (playAttempted) return
      playAttempted = true
      const playPromise = video.play()
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked or failed — fall back to poster image
          setVideoError(true)
        })
      }
    }

    // Try to play as soon as metadata is loaded
    const onLoadedData = () => tryPlay()
    const onError = () => setVideoError(true)

    video.addEventListener('loadeddata', onLoadedData)
    video.addEventListener('error', onError)

    // Some browsers (especially WeChat) need a user interaction
    const onFirstInteraction = () => {
      if (video.paused && !videoError) {
        video.play().catch(() => setVideoError(true))
      }
      document.removeEventListener('touchstart', onFirstInteraction)
      document.removeEventListener('click', onFirstInteraction)
    }
    document.addEventListener('touchstart', onFirstInteraction, { once: true })
    document.addEventListener('click', onFirstInteraction, { once: true })

    // Attempt immediate play
    tryPlay()

    return () => {
      video.removeEventListener('loadeddata', onLoadedData)
      video.removeEventListener('error', onError)
      document.removeEventListener('touchstart', onFirstInteraction)
      document.removeEventListener('click', onFirstInteraction)
    }
  }, [videoError])

  // Auto-scroll loop
  const autoScroll = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const s = stateRef.current

    if (!s.isDragging && !s.isHovered) {
      s.offset -= s.speed
      // Seamless loop: when we've scrolled past half the track, reset
      const halfWidth = track.scrollWidth / 2
      if (s.offset <= -halfWidth) {
        s.offset += halfWidth
      }
      if (s.offset > 0) {
        s.offset -= halfWidth
      }
      track.style.transform = `translate3d(${s.offset}px, 0, 0)`
    }

    s.rafId = requestAnimationFrame(autoScroll)
  }, [])

  useEffect(() => {
    const s = stateRef.current
    s.rafId = requestAnimationFrame(autoScroll)

    return () => {
      if (s.rafId) cancelAnimationFrame(s.rafId)
      if (s.resumeTimer) clearTimeout(s.resumeTimer)
    }
  }, [autoScroll])

  // Drag handlers — use pointer events + window listeners for smooth drag
  const onPointerDown = (e) => {
    const s = stateRef.current
    s.isDragging = true
    s.startX = e.clientX
    s.startOffset = s.offset
    s.dragDistance = 0
    s.lastDelta = 0
    if (s.resumeTimer) {
      clearTimeout(s.resumeTimer)
      s.resumeTimer = null
    }
    if (trackRef.current) {
      trackRef.current.style.cursor = 'grabbing'
    }
    // Bind move/up to window so drag continues even outside viewport
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { once: true })
    window.addEventListener('pointercancel', onPointerUp, { once: true })
  }

  const onPointerMove = useCallback((e) => {
    const s = stateRef.current
    if (!s.isDragging) return
    const delta = e.clientX - s.startX
    s.dragDistance += Math.abs(delta - (s.lastDelta || 0))
    s.lastDelta = delta
    let newOffset = s.startOffset + delta

    const track = trackRef.current
    if (track) {
      const halfWidth = track.scrollWidth / 2
      if (newOffset <= -halfWidth) {
        newOffset += halfWidth
      } else if (newOffset > 0) {
        newOffset -= halfWidth
      }
    }
    s.offset = newOffset
    if (track) {
      track.style.transform = `translate3d(${s.offset}px, 0, 0)`
    }
  }, [])

  const onPointerUp = useCallback(() => {
    const s = stateRef.current
    s.isDragging = false
    s.lastDelta = 0
    if (trackRef.current) {
      trackRef.current.style.cursor = 'grab'
    }
    window.removeEventListener('pointermove', onPointerMove)
    // Resume auto-scroll after a short delay
    s.resumeTimer = setTimeout(() => {
      // Sync startOffset so auto-scroll continues smoothly
    }, 800)
  }, [onPointerMove])

  // Prevent default drag behavior on images
  const onDragStart = (e) => e.preventDefault()

  // Click handler — only trigger if not a drag (small movement)
  const onItemClick = (item) => {
    const s = stateRef.current
    // If user dragged more than 5px, don't treat as click
    if (s.dragDistance > 5) return
    setLightbox(item)
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  // — Lightbox zoom & pan state —
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const stageRef = useRef(null)
  const panRef = useRef({ isPanning: false, startX: 0, startY: 0, baseX: 0, baseY: 0, moved: false })

  const zoomIn = () => setZoom((z) => Math.min(z + 0.5, 5))
  const zoomOut = () => {
    setZoom((z) => {
      const nz = Math.max(z - 0.5, 1)
      if (nz === 1) setPan({ x: 0, y: 0 })
      return nz
    })
  }
  const resetZoom = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  // Double-click to toggle zoom
  const onDoubleClick = () => {
    if (zoom > 1) {
      resetZoom()
    } else {
      setZoom(2.5)
    }
  }

  // Pan handlers (only when zoomed in)
  const onPanStart = (e) => {
    if (zoom <= 1) return
    e.stopPropagation()
    const p = panRef.current
    p.isPanning = true
    p.moved = false
    p.startX = e.clientX
    p.startY = e.clientY
    p.baseX = pan.x
    p.baseY = pan.y
  }

  const onPanMove = (e) => {
    const p = panRef.current
    if (!p.isPanning) return
    e.stopPropagation()
    const dx = e.clientX - p.startX
    const dy = e.clientY - p.startY
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) p.moved = true
    setPan({
      x: p.baseX + dx,
      y: p.baseY + dy
    })
  }

  const onPanEnd = () => {
    panRef.current.isPanning = false
  }

  // Native wheel listener for zoom (non-passive to allow preventDefault)
  useEffect(() => {
    const stage = stageRef.current
    if (!lightbox || !stage) return

    const handleWheel = (e) => {
      e.preventDefault()
      const delta = e.deltaY < 0 ? 0.3 : -0.3
      setZoom((z) => {
        const nz = Math.min(Math.max(z + delta, 1), 5)
        if (nz === 1) setPan({ x: 0, y: 0 })
        return nz
      })
    }

    stage.addEventListener('wheel', handleWheel, { passive: false })
    return () => stage.removeEventListener('wheel', handleWheel)
  }, [lightbox])

  // Close lightbox on Escape / keyboard zoom
  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === '+' || e.key === '=') zoomIn()
      if (e.key === '-') zoomOut()
      if (e.key === '0') resetZoom()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [lightbox, zoom])

  return (
    <section id="hero" className="hero">
      {/* Background */}
      <div className="hero__bg">
        <img
          src="/images/hero-bg-new.webp"
          alt=""
          className="hero__bg-img"
          style={{ display: videoError ? 'block' : 'none' }}
        />
        {!videoError && (
          <video
            ref={videoRef}
            src="/images/hero-bg-video.mp4"
            poster="/images/hero-bg-new.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="hero__bg-video"
          />
        )}
        <div className="hero__overlay" />
      </div>

      {/* Content */}
      <div className="hero__content container">
        <div className="hero__eyebrow">
          <span className="hero__eyebrow-spark">✦</span>
          PORTFOLIO / 2025
        </div>

        <h1 className="hero__title">
          XIANG CHENGKUN
          <span className="hero__title-cn">向成昆 · 作品集</span>
        </h1>

        <p className="hero__roles">
          视觉设计/AI设计/新媒体运营
        </p>

        <p className="hero__desc">
          4年设计经验，融合设计美学与 AIGC 技术，为品牌创造有温度的视觉体验。
        </p>
      </div>

      {/* Horizontal scrolling gallery */}
      <div className="hero__gallery">
        <div className="hero__gallery-viewport"
          onPointerDown={onPointerDown}
          onMouseEnter={() => { stateRef.current.isHovered = true }}
          onMouseLeave={() => { stateRef.current.isHovered = false; onPointerUp() }}
        >
          <div className="hero__gallery-track" ref={trackRef}
            onDragStart={onDragStart}
          >
            {[...galleryItems, ...galleryItems].map((item, i) => (
              <div
                key={i}
                className="hero__gallery-item"
                onClick={() => onItemClick(item)}
              >
                <img src={item.img} alt={item.label} draggable={false} loading="lazy" />
                <span className="hero__gallery-label">{item.label}</span>
                <span className="hero__gallery-zoom">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
                  </svg>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero__gallery-hint">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
          <span>SCROLL TO EXPLORE · CLICK TO VIEW</span>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div className="hero__lightbox">
          {/* Top toolbar */}
          <div className="hero__lightbox-toolbar">
            <span className="hero__lightbox-label">{lightbox.label}</span>
            <div className="hero__lightbox-controls">
              <button className="hero__lightbox-btn" onClick={zoomOut} title="缩小">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" />
                </svg>
              </button>
              <span className="hero__lightbox-zoom-level">{Math.round(zoom * 100)}%</span>
              <button className="hero__lightbox-btn" onClick={zoomIn} title="放大">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </button>
              <button className="hero__lightbox-btn" onClick={resetZoom} title="重置">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
                </svg>
              </button>
              <button className="hero__lightbox-btn hero__lightbox-close" onClick={() => setLightbox(null)} title="关闭">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Image area with zoom & pan */}
          <div
            ref={stageRef}
            className="hero__lightbox-stage"
            onDoubleClick={onDoubleClick}
            onMouseDown={onPanStart}
            onMouseMove={onPanMove}
            onMouseUp={onPanEnd}
            onMouseLeave={onPanEnd}
            onClick={(e) => {
              // Only close if clicking the stage background AND not after a pan
              if (e.target === e.currentTarget && !panRef.current.moved) setLightbox(null)
            }}
          >
            <img
              src={lightbox.img}
              alt={lightbox.label}
              className="hero__lightbox-img"
              style={{
                width: zoom === 1 ? undefined : `${zoom * 100}%`,
                maxWidth: zoom === 1 ? undefined : 'none',
                maxHeight: zoom === 1 ? undefined : 'none',
                transform: `translate(${pan.x}px, ${pan.y}px)`,
                cursor: zoom > 1 ? (panRef.current.isPanning ? 'grabbing' : 'grab') : 'zoom-in'
              }}
              draggable={false}
            />
          </div>

          {/* Bottom hint */}
          <div className="hero__lightbox-hint">
            滚轮缩放 · 双击放大 · 拖拽平移 · ESC 关闭
          </div>
        </div>
      )}
    </section>
  )
}
