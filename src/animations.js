import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ============================================
// 1. HERO OPENING ANIMATION
//    遮罩揭开 + 位移 + 压缩归位
// ============================================
export function heroOpening() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

  // Initial states — everything hidden
  gsap.set('.hero__eyebrow', { y: 30, opacity: 0 })
  gsap.set('.hero__title', { yPercent: 120, opacity: 0 })
  gsap.set('.hero__title-cn', { yPercent: 100, opacity: 0 })
  gsap.set('.hero__roles', { y: 30, opacity: 0 })
  gsap.set('.hero__desc', { y: 30, opacity: 0 })
  gsap.set('.hero__gallery', { opacity: 0, y: 60 })
  gsap.set('.navbar', { yPercent: -100, opacity: 0 })
  gsap.set('.hero__overlay', { opacity: 0 })

  // Overlay reveal (curtain effect)
  tl.to('.hero__overlay', { opacity: 1, duration: 0.6, ease: 'power2.out' })

  // Navbar slides down
  tl.to('.navbar', { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.3')

  // Eyebrow fades up
  tl.to('.hero__eyebrow', { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' }, '-=0.4')

  // Title — mask reveal: large Y translate + scale compression, then settle
  tl.to('.hero__title', {
    yPercent: 0,
    opacity: 1,
    duration: 1.4,
    ease: 'expo.out'
  }, '-=0.3')
  .to('.hero__title', {
    scale: 1.03,
    duration: 0.4,
    ease: 'power2.out'
  }, '-=0.8')
  .to('.hero__title', {
    scale: 1,
    duration: 0.6,
    ease: 'power2.inOut'
  })

  // Chinese subtitle slides up
  tl.to('.hero__title-cn', {
    yPercent: 0,
    opacity: 1,
    duration: 1,
    ease: 'expo.out'
  }, '-=1')

  // Roles line
  tl.to('.hero__roles', {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.6')

  // Description
  tl.to('.hero__desc', {
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: 'power3.out'
  }, '-=0.5')

  // Gallery fades in from bottom
  tl.to('.hero__gallery', {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power3.out'
  }, '-=0.4')

  return tl
}

// ============================================
// 2. SECTION TITLE REVEAL
//    英文大标题大幅位移进场，遮罩效果
// ============================================
export function sectionTitleReveal() {
  const sections = document.querySelectorAll('.section, #contact')

  sections.forEach((section) => {
    const title = section.querySelector('.section-title, .contact__title')
    const eyebrow = section.querySelector('.eyebrow')
    const desc = section.querySelector('.section-desc, .contact__desc')

    if (title) {
      gsap.set(title, { yPercent: 80, opacity: 0 })
      ScrollTrigger.create({
        trigger: title,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(title, {
            yPercent: 0,
            opacity: 1,
            duration: 1.4,
            ease: 'expo.out'
          })
        }
      })
    }

    if (eyebrow) {
      gsap.set(eyebrow, { y: 20, opacity: 0 })
      ScrollTrigger.create({
        trigger: eyebrow,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          gsap.to(eyebrow, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out'
          })
        }
      })
    }

    if (desc) {
      gsap.set(desc, { y: 30, opacity: 0 })
      ScrollTrigger.create({
        trigger: desc,
        start: 'top 88%',
        once: true,
        onEnter: () => {
          gsap.to(desc, {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            delay: 0.2
          })
        }
      })
    }
  })
}

// ============================================
// 3. CARD STAGGER REVEAL
//    卡片依次 stagger 出现
// ============================================
export function cardStaggerReveal() {
  // Visual Works cards
  const vwCards = document.querySelectorAll('.vw-card')
  if (vwCards.length) {
    gsap.set(vwCards, { y: 80, opacity: 0 })
    ScrollTrigger.create({
      trigger: '.visual-works__grid',
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(vwCards, {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.18
        })
      }
    })
  }

  // New Media Works cards
  const nmCards = document.querySelectorAll('.nm-card')
  if (nmCards.length) {
    gsap.set(nmCards, { y: 100, opacity: 0 })
    nmCards.forEach((card, i) => {
      ScrollTrigger.create({
        trigger: card,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(card, {
            y: 0,
            opacity: 1,
            duration: 1.3,
            ease: 'expo.out'
          })
        }
      })
    })
  }

  // About section — portrait + intro
  const portrait = document.querySelector('.about__portrait')
  if (portrait) {
    gsap.set(portrait, { x: -80, opacity: 0 })
    ScrollTrigger.create({
      trigger: '.about__body',
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(portrait, {
          x: 0,
          opacity: 1,
          duration: 1.3,
          ease: 'expo.out'
        })
      }
    })
  }

  const aboutInfo = document.querySelector('.about__info')
  if (aboutInfo) {
    const intro = aboutInfo.querySelector('.about__intro')
    const stats = aboutInfo.querySelector('.about__stats')
    const contacts = aboutInfo.querySelector('.about__contacts')

    if (intro) {
      gsap.set(intro, { x: 80, opacity: 0 })
      ScrollTrigger.create({
        trigger: '.about__body',
        start: 'top 75%',
        once: true,
        onEnter: () => {
          gsap.to(intro, {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'expo.out',
            delay: 0.15
          })
        }
      })
    }

    if (stats) {
      const statItems = stats.querySelectorAll('.about__stat')
      gsap.set(statItems, { y: 40, opacity: 0 })
      ScrollTrigger.create({
        trigger: stats,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          gsap.to(statItems, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.1
          })
        }
      })
    }

    if (contacts) {
      const contactItems = contacts.querySelectorAll('.about__contact-item')
      gsap.set(contactItems, { x: 40, opacity: 0 })
      ScrollTrigger.create({
        trigger: contacts,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(contactItems, {
            x: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08
          })
        }
      })
    }
  }

  // About timeline
  const timelineItems = document.querySelectorAll('.about__timeline-item')
  if (timelineItems.length) {
    gsap.set(timelineItems, { y: 60, opacity: 0 })
    ScrollTrigger.create({
      trigger: '.about__timeline',
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(timelineItems, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.2
        })
      }
    })
  }

  // Advantages featured card
  const featured = document.querySelector('.advantages__featured')
  if (featured) {
    gsap.set(featured, { y: 80, opacity: 0 })
    ScrollTrigger.create({
      trigger: featured,
      start: 'top 78%',
      once: true,
      onEnter: () => {
        gsap.to(featured, {
          y: 0,
          opacity: 1,
          duration: 1.3,
          ease: 'expo.out'
        })
      }
    })
  }

  // Advantages chroma grid
  const chroma = document.querySelector('.advantages__chroma')
  if (chroma) {
    gsap.set(chroma, { y: 80, opacity: 0 })
    ScrollTrigger.create({
      trigger: chroma,
      start: 'top 78%',
      once: true,
      onEnter: () => {
        gsap.to(chroma, {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'expo.out'
        })
      }
    })
  }

  // Contact section
  const contactContent = document.querySelector('.contact__content')
  const contactCard = document.querySelector('.contact__card')
  if (contactContent) {
    gsap.set(contactContent, { x: -80, opacity: 0 })
    ScrollTrigger.create({
      trigger: '.contact__inner',
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(contactContent, {
          x: 0,
          opacity: 1,
          duration: 1.3,
          ease: 'expo.out'
        })
      }
    })
  }
  if (contactCard) {
    gsap.set(contactCard, { x: 80, opacity: 0 })
    ScrollTrigger.create({
      trigger: '.contact__inner',
      start: 'top 75%',
      once: true,
      onEnter: () => {
        gsap.to(contactCard, {
          x: 0,
          opacity: 1,
          duration: 1.3,
          ease: 'expo.out',
          delay: 0.15
        })
      }
    })
  }
}

// ============================================
// 4. IMAGE REVEAL — clip-path mask wipe
//    图片遮罩揭开 + 轻微 parallax
// ============================================
export function imageReveal() {
  const images = document.querySelectorAll([
    '.vw-card__image',
    '.nm-card__image',
    '.vw-card__image-wrap',
    '.nm-card__image-wrap',
    '.about__portrait-frame',
    '.advantage-card__img-wrap'
  ].join(','))

  images.forEach((img) => {
    // Clip-path reveal
    gsap.set(img, {
      clipPath: 'inset(100% 0% 0% 0%)',
      webkitClipPath: 'inset(100% 0% 0% 0%)'
    })

    ScrollTrigger.create({
      trigger: img,
      start: 'top 82%',
      once: true,
      onEnter: () => {
        gsap.to(img, {
          clipPath: 'inset(0% 0% 0% 0%)',
          webkitClipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'expo.out'
        })
      }
    })
  })
}

// ============================================
// MASTER: initialize all animations
// ============================================
export function initAnimations() {
  // Wait for fonts/images to settle
  const start = () => {
    heroOpening()
    sectionTitleReveal()
    cardStaggerReveal()
    imageReveal()

    // Refresh after everything is set up
    ScrollTrigger.refresh()
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      requestAnimationFrame(start)
    })
  } else {
    window.addEventListener('load', start)
  }
}
