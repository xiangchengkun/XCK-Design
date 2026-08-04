import './Advantages.css'
import ChromaGrid from './ChromaGrid'

const featuredServices = [
  'UI / UX 界面设计',
  '品牌视觉体系',
  'AIGC 创意应用',
  '网站设计与开发',
  '新媒体运营',
  '视频拍摄剪辑'
]

const chromaItems = [
  {
    image: '/images/icon-1.webp',
    title: 'AI 设计提效',
    subtitle: 'ComfyUI · Midjourney · 数字人',
    handle: '@AIGC',
    borderColor: '#C8FF00',
    gradient: 'linear-gradient(145deg, rgba(200,255,0,0.15), #0A0A0A)',
    url: '#newmedia'
  },
  {
    image: '/images/icon-2.webp',
    title: '设计管理统筹',
    subtitle: '品牌识别 · 全流程把控 · 质量管理',
    handle: '@Brand',
    borderColor: '#C8FF00',
    gradient: 'linear-gradient(180deg, rgba(200,255,0,0.12), #0A0A0A)',
    url: '#visual'
  },
  {
    image: '/images/icon-3.webp',
    title: '跨部门协同',
    subtitle: '设计+运营+开发 · 高效协作 · 全链路',
    handle: '@FullStack',
    borderColor: '#C8FF00',
    gradient: 'linear-gradient(225deg, rgba(200,255,0,0.18), #0A0A0A)',
    url: '#contact'
  }
]

export default function Advantages() {
  return (
    <section id="advantages" className="advantages section">
      {/* Ambient glow */}
      <div className="advantages__glow" />

      <div className="container">
        <div className="advantages__head reveal">
          <span className="eyebrow">Core Strengths</span>
          <h2 className="section-title">个人优势</h2>
          <p className="section-desc">
            兼具设计、运营、开发及 AIGC 应用复合能力，以多元技能驱动高效产出。
          </p>
        </div>

        {/* Featured lime card */}
        <div className="advantages__featured reveal">
          <div className="advantages__featured-left">
            <span className="advantages__featured-eyebrow">✦ CAPABILITIES</span>
            <h3 className="advantages__featured-title">
              全栈设计、运营、开发能力<br />驱动品牌增长
            </h3>
            <p className="advantages__featured-desc">
              前UI设计师、精通各种设计软件与开发技能，具备设计、运营、开发及AIGC应用等，AIGC深度应用能力（ComfyUI实现文生图、图生视频、人物换装、换姿势、背景更换、产品精修、详情页生成以及数字人制作与配音等，并能高效完成图片扩图、局部重绘、修复等AI图像编辑工作等）。同时具备计算机软硬件维护能力，熟如Windows 系统安装与配置、办公软件部署、驱动安装、数据备份恢复及常见软硬件故障诊断处理。熟悉办公设备（打印机、扫描仪等）安装调试及局域网基础网络配置。
            </p>
            <a href="#contact" className="advantages__featured-cta">
              开始合作
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </a>
          </div>
          <div className="advantages__featured-right">
            <div className="advantages__service-list">
              {featuredServices.map((s) => (
                <div key={s} className="advantages__service-item">
                  <span className="advantages__service-dot" />
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ChromaGrid cards */}
        <div className="advantages__chroma reveal">
          <ChromaGrid
            items={chromaItems}
            radius={300}
            damping={0.45}
            fadeOut={0.6}
            ease="power3.out"
          />
        </div>
      </div>
    </section>
  )
}
