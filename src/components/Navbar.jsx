import { useState, useEffect } from 'react'
import GooeyNav from './GooeyNav'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 60)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { label: '首页', href: '#hero' },
    { label: '经历', href: '#about' },
    { label: '视觉', href: '#visual' },
    { label: '新媒体', href: '#newmedia' },
    { label: '优势', href: '#advantages' },
    { label: '联系', href: '#contact' }
  ]

  const handleMobileLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#hero" className="navbar__logo">
          <span className="navbar__logo-spark">✦</span>
          <span className="navbar__logo-text">XIANG</span>
        </a>

        <div className="navbar__nav-wrap">
          <GooeyNav
            items={links}
            particleCount={15}
            particleDistances={[90, 10]}
            particleR={100}
            initialActiveIndex={0}
            animationTime={600}
            timeVariance={300}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          />
        </div>

        <a href="#contact" className="navbar__cta">
          联系我
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M7 17L17 7M17 7H8M17 7v9" />
          </svg>
        </a>

        {/* Mobile hamburger button */}
        <button
          className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="菜单"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile dropdown menu */}
      <div className={`navbar__mobile-menu ${menuOpen ? 'navbar__mobile-menu--open' : ''}`}>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="navbar__mobile-link"
            onClick={handleMobileLinkClick}
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" className="navbar__mobile-cta" onClick={handleMobileLinkClick}>
          联系我
        </a>
      </div>

      {/* Overlay when menu is open */}
      {menuOpen && (
        <div className="navbar__mobile-overlay" onClick={() => setMenuOpen(false)} />
      )}
    </header>
  )
}
