import { useState, useEffect, useRef } from 'react'
import './VisualWorks.css'

const works = [
  {
    id: 1,
    category: 'Brand Design',
    title: 'AI换装',
    desc: '从 0 到 1 独立设计产出公司活动、展会、标志、名片、宣传册、海报等全系列品牌宣传物料，建立统一且可延展的视觉识别系统。',
    image: '/images/project-2-new.webp',
    tags: ['AIGC', 'comfyUI', '大模型', 'PS', 'Figma'],
    year: '2022 — 2025',
    size: 'large'
  },
  {
    id: 2,
    category: 'UI / UX Design',
    title: 'AI详情页',
    desc: '独立负责公司海内外 APP 产品的界面设计、交互设计与用户体验设计，覆盖从需求分析到视觉落地的全流程。',
    image: '/images/project-1-new.webp',
    tags: ['电商', '详情页', 'AI生图', '电商主图'],
    year: '2022 — 2024',
    size: 'medium'
  },
  {
    id: 3,
    category: 'Visual Creative',
    title: 'AI白底图提取',
    desc: '设计各类活动海报、展会宣传物料、产品详情页等视觉创意内容，结合品牌调性输出高质量视觉作品。',
    image: '/images/visual-3-new.webp',
    tags: ['Photoshop', 'Illustrator', '视觉创意'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 4,
    category: 'AI Creative',
    title: 'AI姿势裂变',
    desc: '基于AI技术实现人物姿势的多样化生成与变换，探索AI在视觉创意领域的创新应用。',
    image: '/images/visual-4-new.webp',
    tags: ['AI', '姿势裂变', '创意'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 5,
    category: 'AI Creative',
    title: 'AI换脸',
    desc: '基于AI技术实现人物面部精准替换与融合，探索AI在视觉创意与内容生成领域的更多可能性。',
    image: '/images/visual-5-new.jpg',
    tags: ['AI', '换脸', '创意'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 6,
    category: 'AI Creative',
    title: 'AI无损高清放大（4K）',
    desc: '基于AI技术实现图片无损高清放大至4K分辨率，保持细节清晰度，适用于电商、印刷、海报等高质量输出场景。',
    image: '/images/visual-6-new.webp',
    tags: ['AI', '高清放大', '4K'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 7,
    category: 'AI Creative',
    title: 'AI电商详情页（3C类目）',
    desc: '基于AI技术生成电商详情页完整视觉方案，覆盖3C类目产品的主图、详情描述、卖点展示等全链路视觉设计。',
    image: '/images/visual-7-new.jpg',
    tags: ['AI', '电商', '详情页', '3C'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 8,
    category: 'AI Creative',
    title: 'AI电商详情页（运动产品）',
    desc: '基于AI技术生成运动产品电商详情页完整视觉方案，覆盖主图、详情描述、卖点展示等全链路视觉设计。',
    image: '/images/visual-8-new.jpg',
    tags: ['AI', '电商', '详情页', '运动'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 9,
    category: 'AI Creative',
    title: 'AI电商详情页（家电）',
    desc: '基于AI技术生成家电产品电商详情页完整视觉方案，覆盖主图、详情描述、卖点展示等全链路视觉设计。',
    image: '/images/visual-9-new.jpg',
    tags: ['AI', '电商', '详情页', '家电'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 10,
    category: 'AI Creative',
    title: 'AI电商运营海报',
    desc: '基于AI技术生成电商运营海报，结合品牌调性与营销策略，输出高转化率的视觉内容。',
    image: '/images/visual-10-new.jpg',
    tags: ['AI', '电商', '海报', '运营'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 11,
    category: 'AI Creative',
    title: 'AI电商运营海报',
    desc: '基于AI技术生成电商运营海报，结合品牌调性与营销策略，输出高转化率的视觉内容。',
    image: '/images/visual-11-new.jpg',
    tags: ['AI', '电商', '海报', '运营'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 12,
    category: 'AI Creative',
    title: 'AI电商运营海报',
    desc: '基于AI技术生成电商运营海报，结合品牌调性与营销策略，输出高转化率的视觉内容。',
    image: '/images/visual-12-new.jpg',
    tags: ['AI', '电商', '海报', '运营'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 13,
    category: 'AI Creative',
    title: 'AI电商主图',
    desc: '基于AI技术生成电商主图，结合产品卖点与视觉创意，输出高点击率的产品主图视觉。',
    image: '/images/visual-13-new.webp',
    tags: ['AI', '电商', '主图', '创意'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 14,
    category: 'AI Creative',
    title: 'AI电商主图',
    desc: '基于AI技术生成电商主图，结合产品卖点与视觉创意，输出高点击率的产品主图视觉。',
    image: '/images/visual-14-new.webp',
    tags: ['AI', '电商', '主图', '创意'],
    year: '2024 — 2025',
    size: 'medium'
  },
  {
    id: 15,
    category: 'Visual Creative',
    title: '宣传册',
    desc: '独立设计制作企业宣传册，涵盖品牌介绍、产品展示、服务流程等内容，体现品牌专业形象与视觉调性。',
    image: '/images/visual-15-new.webp',
    tags: ['宣传册', '排版', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 16,
    category: 'Visual Creative',
    title: '宣传册',
    desc: '独立设计制作企业宣传册，涵盖品牌介绍、产品展示、服务流程等内容，体现品牌专业形象与视觉调性。',
    image: '/images/visual-16-new.webp',
    tags: ['宣传册', '排版', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 17,
    category: 'Visual Creative',
    title: '宣传册',
    desc: '独立设计制作企业宣传册，涵盖品牌介绍、产品展示、服务流程等内容，体现品牌专业形象与视觉调性。',
    image: '/images/visual-17-new.webp',
    tags: ['宣传册', '排版', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 18,
    category: 'UI / UX Design',
    title: '家居网页设计',
    desc: '独立完成家居品牌网页的UI设计，涵盖首页、产品展示、详情页等页面，注重用户体验与视觉一致性。',
    image: '/images/visual-18-new.webp',
    tags: ['网页设计', 'UI', '家居'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 19,
    category: 'UI / UX Design',
    title: '社交APP UI 界面设计',
    desc: '独立负责社交APP的UI界面设计，覆盖注册登录、消息列表、个人主页、互动功能等核心模块的视觉与交互设计。',
    image: '/images/visual-19-new.webp',
    tags: ['APP', 'UI', '社交'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 20,
    category: 'UI / UX Design',
    title: '网站页面UI设计',
    desc: '独立完成企业网站页面的UI设计，包括首页、关于我们、服务介绍、联系方式等页面，确保品牌调性与用户体验统一。',
    image: '/images/visual-20-new.webp',
    tags: ['网页设计', 'UI', '企业官网'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 21,
    category: 'UI / UX Design',
    title: '医疗APP UI 界面设计',
    desc: '独立负责医疗类APP的UI界面设计，覆盖挂号、问诊、健康档案、报告查询等功能模块，注重信息清晰度与使用便捷性。',
    image: '/images/visual-21-new.webp',
    tags: ['APP', 'UI', '医疗'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 22,
    category: 'Visual Creative',
    title: '海报',
    desc: '独立设计活动海报、品牌海报、宣传海报等视觉创意内容，结合品牌调性输出高质量视觉作品。',
    image: '/images/visual-22-new.webp',
    tags: ['海报', '平面设计', '视觉创意'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 23,
    category: 'Visual Creative',
    title: '海报',
    desc: '独立设计活动海报、品牌海报、宣传海报等视觉创意内容，结合品牌调性输出高质量视觉作品。',
    image: '/images/visual-23-new.webp',
    tags: ['海报', '平面设计', '视觉创意'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 24,
    category: 'Visual Creative',
    title: '三折页',
    desc: '独立设计制作企业三折页宣传物料，涵盖品牌介绍、产品展示、服务流程等内容，体现品牌专业形象。',
    image: '/images/visual-24-new.webp',
    tags: ['三折页', '排版', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 25,
    category: 'Visual Creative',
    title: '详情页',
    desc: '独立设计产品详情页，覆盖主图、卖点展示、详情描述等全链路视觉设计，提升产品转化率。',
    image: '/images/visual-25-new.webp',
    tags: ['详情页', '电商', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 26,
    category: 'Visual Creative',
    title: '详情页',
    desc: '独立设计产品详情页，覆盖主图、卖点展示、详情描述等全链路视觉设计，提升产品转化率。',
    image: '/images/visual-26-new.webp',
    tags: ['详情页', '电商', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 27,
    category: 'Visual Creative',
    title: '宣传册',
    desc: '独立设计制作企业宣传册，涵盖品牌介绍、产品展示、服务流程等内容，体现品牌专业形象与视觉调性。',
    image: '/images/visual-27-new.webp',
    tags: ['宣传册', '排版', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 28,
    category: 'Visual Creative',
    title: '宣传册',
    desc: '独立设计制作企业宣传册，涵盖品牌介绍、产品展示、服务流程等内容，体现品牌专业形象与视觉调性。',
    image: '/images/visual-28-new.webp',
    tags: ['宣传册', '排版', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 29,
    category: 'Visual Creative',
    title: '宣传册',
    desc: '独立设计制作企业宣传册，涵盖品牌介绍、产品展示、服务流程等内容，体现品牌专业形象与视觉调性。',
    image: '/images/visual-29-new.webp',
    tags: ['宣传册', '排版', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 30,
    category: 'Visual Creative',
    title: '宣传册',
    desc: '独立设计制作企业宣传册，涵盖品牌介绍、产品展示、服务流程等内容，体现品牌专业形象与视觉调性。',
    image: '/images/visual-30-new.webp',
    tags: ['宣传册', '排版', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 31,
    category: 'Visual Creative',
    title: '宣传册',
    desc: '独立设计制作企业宣传册，涵盖品牌介绍、产品展示、服务流程等内容，体现品牌专业形象与视觉调性。',
    image: '/images/visual-31-new.webp',
    tags: ['宣传册', '排版', '平面设计'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 32,
    category: 'Visual Creative',
    title: '宣传海报',
    desc: '独立设计制作活动宣传海报，结合品牌调性与活动主题，输出高质量视觉创意作品。',
    image: '/images/visual-32-new.webp',
    tags: ['宣传海报', '平面设计', '视觉创意'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 33,
    category: 'Visual Creative',
    title: '宣传海报',
    desc: '独立设计制作活动宣传海报，结合品牌调性与活动主题，输出高质量视觉创意作品。',
    image: '/images/visual-33-new.webp',
    tags: ['宣传海报', '平面设计', '视觉创意'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 34,
    category: 'Visual Creative',
    title: '宣传海报',
    desc: '独立设计制作活动宣传海报，结合品牌调性与活动主题，输出高质量视觉创意作品。',
    image: '/images/visual-34-new.webp',
    tags: ['宣传海报', '平面设计', '视觉创意'],
    year: '2022 — 2025',
    size: 'medium'
  },
  {
    id: 35,
    category: 'Brand Design',
    title: 'IP形象延展设计',
    desc: '从品牌IP形象出发，延展设计全套视觉识别系统，包括色彩规范、动态视觉、包装应用、空间设计及周边衍生品等全链路品牌触点。',
<<<<<<< HEAD
    image: '/images/visual-ip-design.jpg',
=======
    image: '/images/visual-ip-design.webp',
>>>>>>> e82928a0c28ede6e93922d93445a73b7060790f3
    tags: ['IP设计', '品牌形象', '延展设计', '视觉系统'],
    year: '2024 — 2025',
    size: 'medium'
  }
]

export default function VisualWorks() {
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
    <section id="visual" className="visual-works section">
      {/* Ambient glow */}
      <div className="visual-works__glow visual-works__glow--1" />
      <div className="visual-works__glow visual-works__glow--2" />

      <div className="container">
        <div className="visual-works__head reveal">
          <div>
            <span className="eyebrow">Visual Works</span>
            <h2 className="section-title">视觉作品</h2>
          </div>
          <p className="section-desc">
            品牌视觉、界面设计与创意物料的系统性输出，每一件作品都从概念到落地独立完成。
          </p>
        </div>

        <div className="visual-works__grid">
          {/* Large feature card */}
          <article className="vw-card vw-card--large reveal">
            <div className="vw-card__image-wrap" onClick={() => setLightbox(works[0])} style={{ cursor: 'pointer' }}>
              <img src={works[0].image} alt={works[0].title} className="vw-card__image" loading="lazy" />
              <div className="vw-card__overlay" />
              <span className="vw-card__category">{works[0].category}</span>
            </div>
            <div className="vw-card__body">
              <div className="vw-card__top">
                <h3 className="vw-card__title">{works[0].title}</h3>
                <span className="vw-card__year">{works[0].year}</span>
              </div>
              <p className="vw-card__desc">{works[0].desc}</p>
              <div className="vw-card__tags">
                {works[0].tags.map((tag) => (
                  <span key={tag} className="vw-card__tag">{tag}</span>
                ))}
              </div>
            </div>
          </article>

          {/* Medium cards */}
          {works.slice(1).map((work) => (
            <article key={work.id} className="vw-card vw-card--medium reveal">
              <div className="vw-card__image-wrap" onClick={() => setLightbox(work)} style={{ cursor: 'pointer' }}>
                <img src={work.image} alt={work.title} className="vw-card__image" loading="lazy" />
                <div className="vw-card__overlay" />
                <span className="vw-card__category">{work.category}</span>
              </div>
              <div className="vw-card__body">
                <div className="vw-card__top">
                  <h3 className="vw-card__title">{work.title}</h3>
                  <span className="vw-card__year">{work.year}</span>
                </div>
                <p className="vw-card__desc">{work.desc}</p>
                <div className="vw-card__tags">
                  {work.tags.map((tag) => (
                    <span key={tag} className="vw-card__tag">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div className="vw-lightbox">
          <div className="vw-lightbox-toolbar">
            <span className="vw-lightbox-label">{lightbox.title}</span>
            <div className="vw-lightbox-controls">
              <button className="vw-lightbox-btn" onClick={zoomOut} title="缩小">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14" />
                </svg>
              </button>
              <span className="vw-lightbox-zoom-level">{Math.round(zoom * 100)}%</span>
              <button className="vw-lightbox-btn" onClick={zoomIn} title="放大">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5v14" />
                </svg>
              </button>
              <button className="vw-lightbox-btn" onClick={resetZoom} title="重置">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5" />
                </svg>
              </button>
              <button className="vw-lightbox-btn vw-lightbox-close" onClick={() => setLightbox(null)} title="关闭">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
          <div
            ref={stageRef}
            className="vw-lightbox-stage"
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
              className="vw-lightbox-img"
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
          <div className="vw-lightbox-hint">
            滚轮缩放 · 双击放大 · 拖拽平移 · ESC 关闭
          </div>
        </div>
      )}
    </section>
  )
}
