import { useState, useEffect, useRef } from 'react'
import './NewMediaWorks.css'

const works = [
  {
    id: 1,
    category: 'AIGC Creative',
    title: '账号：鹦鹦酱学英语（小红书）',
    desc: '✨账号介绍\n专注英语易混知识点速通，用短时高效短视频拆解语法难点。20秒理清一组考点，告别死记硬背，零基础也能轻松听懂。\n\n💡创作理念\n拒绝冗长枯燥课堂式讲解，抓住大家碎片化学习需求。不堆砌复杂术语，直击考题核心，用最短时间击破高频易错点，让英语语法学习简单、高效、不费力。',
    image: '/images/newmedia-3-new.webp',
    tags: ['ComfyUI', 'Midjourney', 'AIGC', '文案创作', '视频剪辑'],
    year: '英语教学账号',
    metrics: [
      { label: '作品数量', value: '30+' },
      { label: '粉丝', value: '3740+' },
      { label: '最高播放量', value: '70000+' }
    ]
  },
  {
    id: 2,
    category: 'Digital Human',
    title: '账号：MOO木青禾（抖音、小红书）',
    desc: '基于comfy UI 工作流原创制作，AI穿搭引擎，把想象变成穿搭，深耕通勤、法式、松弛感、甜酷等多元女生穿搭场景。专注挖掘耐看、百搭、适配日常的穿搭灵感，为每一个被穿搭焦虑困扰的女生，提供低成本、高颜值的穿搭参考。所有画面均为本人原创制作，持续稳定更新，解锁属于普通人的精致穿搭美学。\n\n我不做一键生成的快餐式内容，每一组穿搭画面，都是反复调试工作流、优化细节质感后的成果。从版型剪裁、色彩搭配到场景氛围、穿搭细节，都精心打磨，只为呈现自然、真实、可落地的穿搭效果。',
    image: '/images/newmedia-2-new.webp',
    tags: ['数字人', '短视频', '内容运营', '视频剪辑', 'AI', 'comfyUI'],
    year: '女装穿搭账号',
    metrics: [
      { label: '视频产出', value: '70+' },
      { label: '平台覆盖', value: '2' },
      { label: '10W+播放视频', value: '13+' },
      { label: '播放量突破1W+的视频数量', value: '21+' }
    ]
  },
  {
    id: 3,
    category: '微信公众号',
    title: '账号包括：同人家族办公室、仨一环球教育、IMA莱恩、TRC卓信、Spring 思普孕',
    desc: '独立完成微信公众号从0-1的搭建与运营，包括文案创作、图片编辑等，涉及的行业包含：金融、移民、留学、教育、医疗健康等多领域。',
    image: '/images/newmedia-3-new-2.webp',
    tags: ['编辑', '文案创作', '图文编辑'],
    year: '微信公众号',
    metrics: [
      { label: '文章数量', value: '100+' },
      { label: '日更', value: '5+' }
    ]
  }
]

export default function NewMediaWorks() {
  const [lightbox, setLightbox] = useState(null)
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
  const resetZoom = () => { setZoom(1); setPan({ x: 0, y: 0 }) }

  const onDoubleClick = () => {
    if (zoom > 1) resetZoom()
    else setZoom(2.5)
  }

  const onPanStart = (e) => {
    if (zoom <= 1) return
    e.stopPropagation()
    const p = panRef.current
    p.isPanning = true; p.moved = false
    p.startX = e.clientX; p.startY = e.clientY
    p.baseX = pan.x; p.baseY = pan.y
  }

  const onPanMove = (e) => {
    const p = panRef.current
    if (!p.isPanning) return
    e.stopPropagation()
    const dx = e.clientX - p.startX
    const dy = e.clientY - p.startY
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) p.moved = true
    setPan({ x: p.baseX + dx, y: p.baseY + dy })
  }

  const onPanEnd = () => { panRef.current.isPanning = false }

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
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [lightbox, zoom])

  return (
    <section id="newmedia" className="newmedia-works section">
      {/* Ambient glow */}
      <div className="newmedia-works__glow" />

      <div className="container">
        <div className="newmedia-works__head reveal">
          <div>
            <span className="eyebrow">New Media Works</span>
            <h2 className="section-title">新媒体作品</h2>
          </div>
          <p className="section-desc">
            AIGC 创意、数字人制作与网站开发，探索技术与设计的交叉边界。
          </p>
        </div>

        <div className="newmedia-works__list">
          {works.map((work, index) => (
            <article
              key={work.id}
              className={`nm-card reveal ${index % 2 === 1 ? 'nm-card--reverse' : ''}`}
            >
              <div className="nm-card__image-wrap" onClick={() => { setLightbox(work); setZoom(1); setPan({ x: 0, y: 0 }) }} style={{ cursor: 'pointer' }}>
                <img src={work.image} alt={work.title} className="nm-card__image" loading="lazy" />
                <div className="nm-card__overlay" />
                <span className="nm-card__category">{work.category}</span>
              </div>

              <div className="nm-card__body">
                <div className="nm-card__year-tag">
                  <span className="nm-card__year">{work.year}</span>
                </div>
                <h3 className="nm-card__title">{work.title}</h3>
                <p className="nm-card__desc">{work.desc}</p>

                <div className="nm-card__metrics">
                  {work.metrics.map((m) => (
                    <div key={m.label} className="nm-card__metric">
                      <span className="nm-card__metric-value">{m.value}</span>
                      <span className="nm-card__metric-label">{m.label}</span>
                    </div>
                  ))}
                </div>

                <div className="nm-card__tags">
                  {work.tags.map((tag) => (
                    <span key={tag} className="nm-card__tag">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div className="nm-lightbox">
          <div className="nm-lightbox-toolbar">
            <span className="nm-lightbox-label">{lightbox.title}</span>
            <div className="nm-lightbox-controls">
              <button className="nm-lightbox-btn" onClick={zoomOut} title="缩小">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" />
                </svg>
              </button>
              <span className="nm-lightbox-zoom-level">{Math.round(zoom * 100)}%</span>
              <button className="nm-lightbox-btn" onClick={zoomIn} title="放大">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </button>
              <button className="nm-lightbox-btn" onClick={resetZoom} title="重置">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
                </svg>
              </button>
              <button className="nm-lightbox-btn nm-lightbox-close" onClick={() => setLightbox(null)} title="关闭">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          <div
            ref={stageRef}
            className="nm-lightbox-stage"
            onDoubleClick={onDoubleClick}
            onMouseDown={onPanStart}
            onMouseMove={onPanMove}
            onMouseUp={onPanEnd}
            onMouseLeave={onPanEnd}
            onClick={(e) => {
              if (e.target === e.currentTarget && !panRef.current.moved) setLightbox(null)
            }}
          >
            <img
              src={lightbox.image}
              alt={lightbox.title}
              className="nm-lightbox-img"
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
          <div className="nm-lightbox-hint">
            滚轮缩放 · 双击放大 · 拖拽平移 · ESC 关闭
          </div>
        </div>
      )}
    </section>
  )
}
