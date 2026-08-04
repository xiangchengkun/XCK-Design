import './About.css'

const stats = [
  { value: '4+', label: '年设计经验' },
  { value: '30+', label: '完成项目' },
  { value: '3', label: '家公司任职' },
  { value: '5+', label: '海外平台运营' }
]

const timeline = [
  {
    company: '深圳市微马科技有限公司',
    role: 'UI 设计师',
    period: '2022.10 — 2024.07',
    desc: '1、界面设计：独立负责设计公司海内外APP产品的界面设计、交互设计、用户体验设计，实现用户体验的持续优化。\n2、网页设计：独立负责完成从0-1公司网站的设计落地及更新和内容运营，提升用户的操作体验。\n3、宣传物料：从0-1独立设计产出公司的活动、展会、标志、名片、宣传册、海报、线上、线下活动等宣传物料，实现品牌知名度的提升。\n4、AI数据标注：负责多模态数据（包括图像、文本、语音）的清洗、分类、标注与质检工作，为机器学习模型训练提供高质量数据集。'
  },
  {
    company: '卓信时代国际信息咨询有限公司',
    role: '新媒体运营',
    period: '2024.08 — 2025.08',
    desc: '1、海外社交媒体运营：独立负责Facebook、Twitter、Instagram、TikTok、YouTube等5大海外平台账号，制定并执行周/月度内容日历，确保品牌调性统一与高质量内容输出。\n2、公众号运营：负责微信公众号的日常运营，包括选题策划、文案撰写、排版设计与发布推广。共撰写并推送行业原创文章，有效提升了品牌行业影响力。\n3、视觉设计与品牌传达：充分发挥UI设计专业优势，独立完成所有社交媒体所需的图片、Banner、信息图、视频封面及活动海报、宣传册、PPT等视觉素材的设计与制作。\n4、网站设计与开发：独立完成公司官网从0到1的UI设计、开发与上线维护工作，优化用户体验与转化路径，从网站整体架构规划、页面布局设计到功能模块开发落地，全程主导实施。'
  },
  {
    company: '仨一环球教育咨询有限公司',
    role: '视觉设计 / 新媒体运营',
    period: '2025.08 — 至今',
    desc: '1、视觉设计：负责公司品牌视觉设计，包括海报、宣传物料、课程推广图、活动主视觉等设计制作及图片、短视频封面、详情页等视觉内容制作，持续优化用户浏览体验，确保品牌形象统一。\n2、新媒体运营：负责微信公众号、小红书、抖音等新媒体平台的日常运营，提升账号内容质量与品牌曝光。\n3、微信小程序运营开发：搭建并运营微信小程序（如：课程预约/干货商城/会员系统），统筹小程序的功能规划、页面设计及用户路径优化，通过小程序实现私域流量的沉淀与高效转化。\n4、网站搭建与维护：负责公司官网及专题页面的搭建与维护，完成页面设计、内容更新及基础优化，提升网站展示效果和用户体验。'
  }
]

export default function About() {
  return (
    <section id="about" className="about section">
      {/* Ambient glow */}
      <div className="about__glow" />

      <div className="container">
        <div className="about__head reveal">
          <span className="eyebrow">About Me</span>
          <h2 className="section-title">个人经历</h2>
        </div>

        <div className="about__body">
          {/* Left: Portrait */}
          <div className="about__portrait reveal">
            <div className="about__portrait-frame">
              <img src="/images/avatar-new.webp" alt="向成昆" loading="lazy" />
              <div className="about__portrait-overlay" />
            </div>
            <div className="about__portrait-tag">
              <span className="about__portrait-tag-dot" />
              Available for collaboration
            </div>
          </div>

          {/* Right: Content */}
          <div className="about__info">
            <div className="about__intro reveal">
              <p>
                设计转行，擅长设计、文案创作、图文编辑。熟练运用 Photoshop、Illustrator
                等专业设计软件，以及 ComfyUI、Midjourney 等 AIGC 创作工具。
              </p>
              <p>
                能够独立完成视频拍摄及剪辑，兼具
                <span className="about__highlight">设计 + 运营 + 开发</span>
                复合技能，拥有丰富的技能资源来提升工作效率和质量。
              </p>
            </div>

            {/* Stats */}
            <div className="about__stats reveal">
              {stats.map((s) => (
                <div key={s.label} className="about__stat">
                  <span className="about__stat-value">{s.value}</span>
                  <span className="about__stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Contact info */}
            <div className="about__contacts reveal">
              <div className="about__contact-item">
                <span className="about__contact-label">EMAIL</span>
                <a href="mailto:378829632@qq.com" className="about__contact-value">378829632@qq.com</a>
              </div>
              <div className="about__contact-item">
                <span className="about__contact-label">PHONE</span>
                <a href="tel:13048920653" className="about__contact-value">130 4892 0653</a>
              </div>
              <div className="about__contact-item">
                <span className="about__contact-label">LOCATION</span>
                <span className="about__contact-value">广东 · 深圳</span>
              </div>
              <div className="about__contact-item">
                <span className="about__contact-label">EDUCATION</span>
                <span className="about__contact-value">大专</span>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="about__timeline-wrap reveal">
          <div className="about__timeline-header">
            <span className="eyebrow">Career Path</span>
            <h3 className="about__timeline-title">工作经历 / Experience</h3>
          </div>
          <div className="about__timeline">
            {timeline.map((t, i) => (
              <div key={i} className="about__timeline-item">
                <div className="about__timeline-marker">
                  <span className="about__timeline-star">✦</span>
                </div>
                <div className="about__timeline-content">
                  <span className="about__timeline-period">{t.period}</span>
                  <h4 className="about__timeline-role">{t.role}</h4>
                  <span className="about__timeline-company">{t.company}</span>
                  <p className="about__timeline-desc">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
