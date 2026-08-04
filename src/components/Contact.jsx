import { useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [qrLightbox, setQrLightbox] = useState(false)

  return (
    <section id="contact" className="contact">
      {/* Background decoration */}
      <div className="contact__bg">
        <div className="contact__glow" />
        <div className="contact__grid" />
      </div>

      <div className="contact__inner container">
        {/* Left: Large headline */}
        <div className="contact__content reveal">
          <span className="eyebrow">Get In Touch</span>

          <h2 className="contact__title">
            LET'S BUILD<br />
            BETTER VISUAL<br />
            <span className="contact__title-accent">SYSTEMS</span>
            <span className="contact__title-arrow">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H8M17 7v9" />
              </svg>
            </span>
          </h2>

          <p className="contact__desc">
            无论是品牌视觉、UI 设计、媒体运营还是AIGC创意项目，<br />
            欢迎随时联系，期待与你合作。
          </p>
        </div>

        {/* Right: Contact card */}
        <div className="contact__card reveal">
          <div className="contact__card-header">
            <span className="contact__card-spark">✦</span>
            <span className="contact__card-label">Contact Info</span>
          </div>

          <div className="contact__card-items">
            <a href="mailto:378829632@qq.com" className="contact__card-item">
              <span className="contact__card-item-label">EMAIL</span>
              <span className="contact__card-item-value">378829632@qq.com</span>
            </a>
            <a href="tel:13048920653" className="contact__card-item">
              <span className="contact__card-item-label">PHONE</span>
              <span className="contact__card-item-value">13048920653（微信同号）</span>
            </a>
            <div className="contact__card-item">
              <span className="contact__card-item-label">LOCATION</span>
              <span className="contact__card-item-value">广东 · 深圳</span>
            </div>
          </div>

          <div className="contact__card-qr">
            <div className="contact__qr-wrap" onClick={() => setQrLightbox(true)}>
              <img src="/images/wechat-qr.webp" alt="微信二维码" className="contact__qr-img" loading="lazy" />
            </div>
            <a href="mailto:378829632@qq.com" className="contact__card-cta">
              发送邮件
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* QR Lightbox */}
      {qrLightbox && (
        <div className="contact__qr-lightbox" onClick={() => setQrLightbox(false)}>
          <div className="contact__qr-lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button className="contact__qr-lightbox-close" onClick={() => setQrLightbox(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <img src="/images/wechat-qr.webp" alt="微信二维码" className="contact__qr-lightbox-img" />
            <p className="contact__qr-lightbox-hint">扫码添加微信</p>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="contact__footer">
        <div className="container contact__footer-inner">
          <span className="contact__footer-logo">✦ XIANG CHENGKUN</span>
          <span className="contact__footer-copy">© 2025 All Rights Reserved</span>
        </div>
      </footer>
    </section>
  )
}
