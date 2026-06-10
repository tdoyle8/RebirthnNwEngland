import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowUpRight, Menu, X, Mail, MapPin, Clock,
  Sparkles, Tag, ShoppingBag, Rocket, Camera, Users,
  ShieldCheck, Award, CheckCircle2, Upload, Trash2,
  ChevronRight,
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

// ─── DATA ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: 'Home',        href: '#home' },
  { label: 'Services',    href: '#services' },
  { label: 'Our Process', href: '#process' },
  { label: 'Platform',    href: '#work' },
  { label: 'Contact',     href: '#contact' },
]

const SERVICES = [
  {
    icon: Sparkles,
    title: 'Brand Identity',
    text: 'Your visual system from the ground up — logo, color palette, typography, and brand guidelines that tell your story.',
  },
  {
    icon: Tag,
    title: 'Custom Apparel',
    text: 'Premium blanks, your designs, print-on-demand fulfillment. No upfront inventory, no minimums.',
  },
  {
    icon: ShoppingBag,
    title: 'Creator Storefront',
    text: 'Your own branded store on your own domain. We build it, configure it, and hand you the keys.',
  },
  {
    icon: Rocket,
    title: 'Drop Campaigns',
    text: 'Plan, tease, and execute limited releases that build anticipation and consistently sell out.',
  },
  {
    icon: Camera,
    title: 'Content & Lookbooks',
    text: 'Professional photography and creative assets that launch your brand into the world the right way.',
  },
  {
    icon: Users,
    title: 'Community Strategy',
    text: 'Turn followers into brand loyalists with content frameworks, engagement playbooks, and community-first thinking.',
  },
]

const TRUST = [
  {
    icon: ShieldCheck,
    title: 'New England Roots',
    text: 'Built in New England by creators, for creators. We understand the culture and what it takes to build something real.',
  },
  {
    icon: Award,
    title: 'Creator-First Always',
    text: "Your brand is yours, period. 100% of your IP stays with you — we're your production partner, not your owner.",
  },
  {
    icon: Clock,
    title: 'Launch in Days',
    text: 'From strategy session to live storefront in under a week. We move at creator speed, not agency speed.',
  },
]

const PILLARS = [
  { end: 200, suffix: '+', label: 'CREATORS',    desc: 'Active creators building and selling their brand on the platform' },
  { end: 50,  suffix: '+', label: 'COLLECTIONS', desc: 'Successful limited drops launched and sold out by our creators' },
  { end: 100, suffix: '%', label: 'YOURS',        desc: 'Every piece of IP, every design, every customer stays with you' },
]

const PROTOCOL = [
  {
    num: '01', eyebrow: 'Step One', title: 'Define Your Vision',
    body: 'Tell us your brand story — the aesthetic, the audience, and the feeling you want to create. We guide you through positioning, moodboards, and strategic direction.',
    bullets: ['Brand strategy session', 'Aesthetic direction & moodboard', 'Target audience mapping'],
    img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '02', eyebrow: 'Step Two', title: 'We Build Everything',
    body: "Our design team crafts your full brand identity and apparel line. Every detail — from logo system and color palette to production-ready garment designs and your live storefront.",
    bullets: ['Full brand identity & logo system', 'Apparel design & production setup', 'Storefront build & configuration'],
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '03', eyebrow: 'Step Three', title: 'Drop & Scale',
    body: 'Launch your first collection to your audience. We help you plan the drop campaign, measure what works, and build a release calendar that keeps your community coming back.',
    bullets: ['Drop campaign strategy', 'Community engagement systems', 'Revenue & growth analytics'],
    img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
  },
]

// ─── HELPERS ──────────────────────────────────────────────────────────────────

function CountUp({ end, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const t0 = performance.now()
        const tick = (now) => {
          const p     = Math.min((now - t0) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 3)
          setCount(Math.floor(eased * end))
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [end, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

// ─── SIGNATURE ANIMATION: BrandDrop ──────────────────────────────────────────
// Adapted for creator/apparel: falling sparkle particles dripping from a hanger rail.
// Re-uses rain-fall / rain-ripple / rain-fadein keyframes from index.css.

function BrandDrop() {
  const [statusIdx, setStatusIdx] = useState(0)
  const statuses = ['Designing', 'Drop pending', 'Live now', 'Sold out']

  useEffect(() => {
    const id = setInterval(() => setStatusIdx(i => (i + 1) % statuses.length), 2300)
    return () => clearInterval(id)
  }, [])

  const particles = [
    { left: '9%',  dur: '2.1s', delay: '0s',    size: 13 },
    { left: '22%', dur: '2.8s', delay: '0.45s', size: 11 },
    { left: '35%', dur: '2.3s', delay: '0.9s',  size: 15 },
    { left: '50%', dur: '2.0s', delay: '0.25s', size: 12 },
    { left: '63%', dur: '2.6s', delay: '1.1s',  size: 10 },
    { left: '76%', dur: '2.4s', delay: '0.65s', size: 14 },
    { left: '89%', dur: '1.9s', delay: '1.5s',  size: 11 },
  ]

  return (
    <div>
      {/* Animation canvas */}
      <div
        className="h-44 rounded-2xl overflow-hidden relative select-none"
        style={{ background: 'linear-gradient(180deg, #1a0f2e 0%, #130924 68%, #0d0520 100%)' }}
      >
        {/* Hanger rail */}
        <svg
          className="absolute top-3 left-1/2 -translate-x-1/2"
          width="172" height="32" viewBox="0 0 172 32"
        >
          <rect x="0" y="12" width="172" height="2.5" rx="1.25" fill="#A78BFA" fillOpacity="0.42" />
          {[28, 86, 144].map((cx, i) => (
            <g key={i}>
              <line x1={cx} y1="12" x2={cx} y2="23" stroke="#A78BFA" strokeWidth="1.5" strokeOpacity="0.6" />
              <path
                d={`M${cx - 11} 30 Q${cx} 22 ${cx + 11} 30`}
                fill="none" stroke="#A78BFA" strokeWidth="1.5" strokeOpacity="0.45"
              />
            </g>
          ))}
        </svg>

        {/* Falling sparkles */}
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute top-5"
            style={{
              left: p.left,
              animation: `rain-fall ${p.dur} ease-in ${p.delay} infinite`,
            }}
          >
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id={`spk${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%"   stopColor="#C4B5FD" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
              </defs>
              <path
                d="M12 1 L13.8 10.2 L23 12 L13.8 13.8 L12 23 L10.2 13.8 L1 12 L10.2 10.2 Z"
                fill={`url(#spk${i})`}
              />
              <circle cx="12" cy="12" r="2.5" fill="white" fillOpacity="0.3" />
            </svg>
          </div>
        ))}

        {/* Platform line */}
        <div
          className="absolute bottom-11 left-3 right-3 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, #A78BFA 18%, #8B5CF6 50%, #A78BFA 82%, transparent)',
          }}
        />

        {/* Ripple halos */}
        {[16, 48, 78].map((leftPct, i) => (
          <div
            key={i}
            className="absolute bottom-9 rounded-full border border-primary/30"
            style={{
              left:       `${leftPct}%`,
              marginLeft: -11,
              width:  22,
              height:  9,
              animation: `rain-ripple 2.2s ease-out ${i * 0.75}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Status indicator */}
      <div className="mt-3 flex items-center gap-2.5">
        <div className="w-1.5 h-1.5 rounded-full bg-primary ring-pulse" />
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
          {statuses[statusIdx]}
        </span>
      </div>
    </div>
  )
}

// ─── BRAND SHUFFLER ───────────────────────────────────────────────────────────

function BrandShuffler() {
  const [front, setFront] = useState(0)

  const brands = [
    {
      name: 'VLTG',
      sub: 'Streetwear Collective',
      bg: 'linear-gradient(135deg, #09090e 0%, #181826 100%)',
      accent: '#F59E0B',
      swatches: ['#F59E0B', 'rgba(255,255,255,0.1)', '#3F3F46'],
      dark: true,
    },
    {
      name: 'CREST',
      sub: 'Elevated Essentials',
      bg: 'linear-gradient(135deg, #F2F2EE 0%, #E4E4DC 100%)',
      accent: '#18181B',
      swatches: ['#18181B', '#D4D4D8', '#FDE68A'],
      dark: false,
    },
    {
      name: 'GRND',
      sub: 'Art Collective',
      bg: 'linear-gradient(135deg, #1A0002 0%, #2D0005 100%)',
      accent: '#DC2626',
      swatches: ['#DC2626', '#27272A', 'rgba(255,255,255,0.05)'],
      dark: true,
    },
  ]

  useEffect(() => {
    const id = setInterval(() => setFront(f => (f + 1) % brands.length), 3000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative h-44">
      {brands.map((b, i) => {
        const offset  = (i - front + brands.length) % brands.length
        const isFront = offset === 0
        const isMid   = offset === 1
        return (
          <div
            key={b.name}
            className="absolute inset-0 rounded-2xl p-5 flex flex-col"
            style={{
              background:  b.bg,
              transform:   isFront ? 'scale(1) translateY(0)' : isMid ? 'scale(0.94) translateY(8px)' : 'scale(0.88) translateY(16px)',
              filter:      isFront ? 'none' : isMid ? 'blur(1px) brightness(0.82)' : 'blur(3px) brightness(0.55)',
              opacity:     isFront ? 1 : isMid ? 0.72 : 0.42,
              zIndex:      isFront ? 3 : isMid ? 2 : 1,
              transition:  'all 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
          >
            <div
              className="font-display font-black text-2xl tracking-tighter"
              style={{ color: b.dark ? '#FAFAFA' : '#18181B' }}
            >
              {b.name}
            </div>
            <div
              className="font-mono text-xs mt-1"
              style={{ color: b.accent, opacity: 0.82 }}
            >
              {b.sub}
            </div>
            <div className="mt-auto flex gap-2">
              {b.swatches.map((sw, j) => (
                <div
                  key={j}
                  className="w-7 h-7 rounded-lg shadow-sm"
                  style={{ background: sw, border: '1px solid rgba(255,255,255,0.08)' }}
                />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ─── DROP SCHEDULER ───────────────────────────────────────────────────────────

function DropScheduler() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const delays = [1100, 1300, 900, 1600, 600]
    const id = setTimeout(() => setPhase(p => (p + 1) % 5), delays[phase])
    return () => clearTimeout(id)
  }, [phase])

  const cursorPos = [
    { x: 14, y: 14 },
    { x: 128, y: 74 },
    { x: 128, y: 74 },
    { x: 128, y: 74 },
    { x: 14,  y: 14 },
  ]
  const days = Array.from({ length: 30 }, (_, i) => i + 1)
  const TARGET = 21

  return (
    <div className="relative h-44 rounded-2xl overflow-hidden bg-surface border border-divider p-4">
      {phase === 3 ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2"
          style={{ animation: 'rain-fadein 0.4s ease-in' }}
        >
          <CheckCircle2 className="h-7 w-7 text-primary" strokeWidth={2.2} />
          <p className="font-display font-semibold text-ink text-sm">Drop Scheduled</p>
          <p className="font-mono text-xs text-muted">June 21 · 12:00 PM EST</p>
        </div>
      ) : (
        <>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted mb-2">June 2025</p>
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {['S','M','T','W','T','F','S'].map((d, i) => (
              <div key={i} className="text-[9px] font-mono text-muted/40 pb-0.5">{d}</div>
            ))}
            {days.map(day => (
              <div
                key={day}
                className="text-[10px] font-mono rounded py-0.5 transition-all duration-300"
                style={{
                  background: day === TARGET && phase >= 2 ? '#8B5CF6' : 'transparent',
                  color:      day === TARGET && phase >= 2 ? 'white' : day === TARGET ? '#A78BFA' : '#71717A',
                  transform:  day === TARGET && phase >= 2 ? 'scale(1.12)' : 'scale(1)',
                }}
              >
                {day}
              </div>
            ))}
          </div>
          <div
            className="absolute pointer-events-none"
            style={{
              left:       cursorPos[phase].x,
              top:        cursorPos[phase].y,
              transition: 'left 0.8s cubic-bezier(0.34,1.56,0.64,1), top 0.8s cubic-bezier(0.34,1.56,0.64,1)',
            }}
          >
            <svg width="12" height="16" viewBox="0 0 12 16" fill="none">
              <path d="M0.5 0.5 L0.5 11.5 L4 8 L6 14 L8 13 L6 7.5 L10 7.5 Z" fill="#8B5CF6" stroke="white" strokeWidth="0.7" />
            </svg>
          </div>
        </>
      )}
    </div>
  )
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl rounded-full px-4 sm:px-6 py-2.5 transition-all duration-500 ${
        scrolled ? 'glass shadow-xl shadow-primary/10' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/40">
            <Sparkles className="h-4 w-4 text-white" strokeWidth={2.2} />
          </div>
          <span className="font-display font-bold text-ink text-sm tracking-tight">
            Rebirth <span className="text-muted font-medium">NE</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center">
          {NAV_LINKS.map(l => (
            <a
              key={l.href}
              href={l.href}
              className="px-3.5 py-2 text-xs font-medium text-muted hover:text-ink transition-colors duration-200 lift-on-hover"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden lg:inline-flex magnetic-btn items-center gap-1.5 bg-primary text-white px-5 py-2 rounded-full text-xs font-semibold shadow-md shadow-primary/30 tracking-wide"
        >
          Start Your Brand <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.4} />
        </a>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-ink rounded-full hover:bg-white/5 transition-colors"
          aria-label="Toggle menu"
        >
          {open
            ? <X    className="h-5 w-5" strokeWidth={2.2} />
            : <Menu className="h-5 w-5" strokeWidth={2.2} />}
        </button>
      </div>

      {/* Mobile overlay */}
      {open && (
        <div className="lg:hidden absolute top-full left-0 right-0 mt-3 rounded-3xl bg-deep/96 backdrop-blur-2xl border border-divider p-6 shadow-2xl">
          <div className="flex flex-col mb-6">
            {NAV_LINKS.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 px-1 text-base font-display font-medium text-ink hover:text-primary transition-colors border-b border-divider/40 last:border-0"
              >
                {l.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="magnetic-btn flex items-center justify-center gap-2 bg-primary text-white px-6 py-3.5 rounded-full font-semibold shadow-lg shadow-primary/30"
          >
            Start Your Brand <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
          </a>
        </div>
      )}
    </nav>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-meta',   { y: 16, opacity: 0, duration: 0.7,  delay: 0.2,  ease: 'power3.out' })
      gsap.from('.hero-line-1', { y: 52, opacity: 0, duration: 1.0,  delay: 0.35, ease: 'power3.out' })
      gsap.from('.hero-line-2', { y: 72, opacity: 0, duration: 1.2,  delay: 0.55, ease: 'power3.out' })
      gsap.from('.hero-sub',    { y: 24, opacity: 0, duration: 0.8,  delay: 0.75, ease: 'power3.out' })
      gsap.from('.hero-cta',    { y: 20, opacity: 0, duration: 0.7,  delay: 0.9,  stagger: 0.1, ease: 'power3.out' })
      gsap.from('.hero-scroll', { opacity: 0,        duration: 0.6,  delay: 1.4 })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="home" ref={ref} className="relative min-h-[100dvh] overflow-hidden">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1920&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: 'brightness(0.28) saturate(0.6)' }}
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-deep/92 via-deep/50 to-primary/8" />
      <div className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-background to-transparent" />

      {/* Top border line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent" />

      {/* Floating particles (top-right) */}
      {[0, 1, 2, 3].map(i => (
        <div
          key={i}
          className="absolute animate-float"
          style={{
            top:             `${14 + i * 5}%`,
            right:           `${4 + i * 2.5}%`,
            animationDelay:  `${i * 1.4}s`,
          }}
        >
          <div
            className="rounded-full bg-primary/15 border border-primary/25 backdrop-blur-sm"
            style={{ width: 5 + i * 3, height: 5 + i * 3 }}
          />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-36 pb-28 min-h-[100dvh] flex flex-col justify-end">
        <p className="hero-meta font-mono text-xs uppercase tracking-[0.28em] text-white/45 mb-7">
          Est. 2024 · Providence, New England
        </p>

        <h1 className="font-display font-black text-white tracking-tighter leading-[0.91] max-w-5xl">
          <span className="hero-line-1 block text-5xl sm:text-7xl lg:text-[7.5rem]">Your Brand,</span>
          <span className="hero-line-2 block text-5xl sm:text-7xl lg:text-[7.5rem] font-serif italic font-medium text-primary-light">
            Born Here.
          </span>
        </h1>

        <p className="hero-sub mt-8 max-w-lg text-white/60 text-base sm:text-lg leading-relaxed">
          Rebirth New England gives creators the tools, designs, and platform to launch their own branded apparel — and build a devoted community around it.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#contact" className="hero-cta magnetic-btn inline-flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-full font-semibold text-sm shadow-xl shadow-primary/35">
            Start Your Brand <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} />
          </a>
          <a href="mailto:hello@rebirthne.com" className="hero-cta magnetic-btn inline-flex items-center gap-2 glass-dark text-white/85 px-7 py-3.5 rounded-full font-semibold text-sm border border-white/12">
            <Mail className="h-4 w-4" strokeWidth={2.2} /> hello@rebirthne.com
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-px h-10 bg-gradient-to-b from-white/35 to-transparent" />
          <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-white/25">Scroll</span>
        </div>
      </div>
    </section>
  )
}

// ─── FEATURES ─────────────────────────────────────────────────────────────────

function Features() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
        y: 44, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={ref} className="bg-background py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary mb-3">Platform Preview</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-ink tracking-tighter">
            Built for<br />
            <span className="font-serif italic font-medium">the creator era.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Brand Shuffler */}
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-1">Creator Brands</p>
            <h3 className="font-display font-bold text-xl text-ink mb-4 tracking-tight">
              Every brand is<br />uniquely yours
            </h3>
            <BrandShuffler />
            <p className="mt-4 text-sm text-muted leading-relaxed">
              From streetwear collectives to elevated essentials — each creator brand we build is entirely distinct.
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {['Custom logo & identity', 'Unique color system', 'Brand guidelines doc'].map(b => (
                <li key={b} className="flex items-center gap-2 text-xs text-muted">
                  <ChevronRight className="h-3 w-3 text-primary flex-shrink-0" strokeWidth={2.5} />{b}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: BrandDrop (signature animation) */}
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-1">Drop Engine</p>
            <h3 className="font-display font-bold text-xl text-ink mb-4 tracking-tight">
              Your apparel,<br />always in motion
            </h3>
            <BrandDrop />
            <p className="mt-4 text-sm text-muted leading-relaxed">
              Live product drops, on-demand fulfillment, and real-time inventory — all from your branded storefront.
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {['Print-on-demand fulfillment', 'No minimum orders', 'Automated shipping'].map(b => (
                <li key={b} className="flex items-center gap-2 text-xs text-muted">
                  <ChevronRight className="h-3 w-3 text-primary flex-shrink-0" strokeWidth={2.5} />{b}
                </li>
              ))}
            </ul>
          </div>

          {/* Card 3: Drop Scheduler */}
          <div className="feature-card rounded-3xl bg-surface border border-divider p-6 sm:p-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary mb-1">Drop Planner</p>
            <h3 className="font-display font-bold text-xl text-ink mb-4 tracking-tight">
              Schedule drops,<br />build the hype
            </h3>
            <DropScheduler />
            <p className="mt-4 text-sm text-muted leading-relaxed">
              Plan your release calendar months ahead. Set dates, automate announcements, and let the hype build itself.
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {['Release calendar', 'Countdown announcements', 'Waitlist & pre-orders'].map(b => (
                <li key={b} className="flex items-center gap-2 text-xs text-muted">
                  <ChevronRight className="h-3 w-3 text-primary flex-shrink-0" strokeWidth={2.5} />{b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── PILLARS ──────────────────────────────────────────────────────────────────

function Pillars() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pillar-item', {
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
        y: 32, opacity: 0, duration: 0.85, stagger: 0.15, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative bg-background py-24 sm:py-32 overflow-hidden">
      {/* Ambient blobs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/7 blur-[90px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/5 -translate-y-1/2 w-56 h-56 rounded-full bg-accent/6 blur-[70px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-divider">
          {PILLARS.map((p, i) => (
            <div
              key={i}
              className="pillar-item flex flex-col items-center lg:items-start text-center lg:text-left py-10 lg:py-0 lg:px-12 first:lg:pl-0 last:lg:pr-0"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted mb-5">{p.label}</p>
              <div className="font-display text-6xl sm:text-7xl font-black tracking-tighter gradient-text mb-4">
                <CountUp end={p.end} suffix={p.suffix} />
              </div>
              <p className="text-sm text-muted leading-relaxed max-w-xs">{p.desc}</p>
              <div className="mt-7 w-14 h-px bg-gradient-to-r from-primary to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── PROTOCOL (sticky stack) ──────────────────────────────────────────────────

function Protocol() {
  const containerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = containerRef.current?.querySelectorAll('.proto-card')
      if (!cards) return
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card, {
            scrollTrigger: {
              trigger: card,
              start:   'top top+=96',
              end:     'top top+=360',
              scrub:   1,
            },
            scale:  0.93,
            filter: 'blur(5px) saturate(0.55)',
            opacity: 0.48,
          })
        }
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={containerRef} className="bg-background py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary mb-3">Our Process</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-ink tracking-tighter">
            From idea to<br />
            <span className="font-serif italic font-medium">live brand.</span>
          </h2>
        </div>

        <div className="relative flex flex-col gap-6">
          {PROTOCOL.map((step, i) => (
            <div
              key={i}
              className="proto-card sticky bg-surface border border-divider rounded-3xl overflow-hidden"
              style={{ top: `${5.5 + i * 1.5}rem`, zIndex: i + 1 }}
            >
              <div className="p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
                {/* Left: content */}
                <div className="lg:col-span-3 flex flex-col">
                  <div className="flex items-center gap-4 mb-5">
                    <span className="font-mono text-5xl font-black text-primary/14 leading-none select-none">
                      {step.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                      {step.eyebrow}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink tracking-tight mb-4">
                    {step.title}
                  </h3>
                  <p className="text-muted leading-relaxed text-sm sm:text-base mb-7">{step.body}</p>
                  <ul className="flex flex-col gap-3">
                    {step.bullets.map((b, j) => (
                      <li key={j} className="flex items-center gap-3 text-sm text-muted">
                        <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <ChevronRight className="h-3 w-3 text-primary" strokeWidth={2.6} />
                        </div>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: image */}
                <div className="lg:col-span-2">
                  <div className="h-52 lg:h-full min-h-[200px] rounded-2xl overflow-hidden">
                    <img
                      src={step.img}
                      alt={step.title}
                      className="w-full h-full object-cover brightness-85"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── SERVICES GRID ────────────────────────────────────────────────────────────

function ServicesGrid() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 76%', once: true },
        y: 30, opacity: 0, duration: 0.7, stagger: 0.09, ease: 'power3.out',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={ref} className="bg-deep py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary mb-3">What We Offer</p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tighter">
            Everything your<br />
            <span className="font-serif italic font-medium text-primary-light">brand needs.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04] rounded-2xl overflow-hidden">
          {SERVICES.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="svc-tile group bg-deep p-8 sm:p-10 hover:bg-white/[0.03] transition-colors cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/18 transition-colors">
                <Icon
                  className="h-5 w-5 text-primary group-hover:scale-110 transition-transform duration-300"
                  strokeWidth={2.2}
                />
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2.5 tracking-tight">{title}</h3>
              <p className="text-sm text-white/52 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── TRUST SIGNALS ────────────────────────────────────────────────────────────

function TrustSignals() {
  const ref     = useRef(null)
  const [vis, setVis] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); observer.disconnect() } },
      { threshold: 0.25 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-background py-24 sm:py-32">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="text-center mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary mb-3">Why Rebirth NE</p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-ink tracking-tighter">
            Built on<br />
            <span className="font-serif italic font-medium">trust.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {TRUST.map(({ icon: Icon, title, text }, i) => (
            <div
              key={title}
              className={`bg-surface border border-divider rounded-2xl p-8 lift-on-hover transition-all duration-700 ${
                vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <Icon className="h-5 w-5 text-primary" strokeWidth={2.2} />
              </div>
              <h3 className="font-display text-base font-bold text-ink mb-2.5 tracking-tight">{title}</h3>
              <p className="text-sm text-muted leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CONTACT FORM ─────────────────────────────────────────────────────────────

function ContactForm() {
  const [status,   setStatus]   = useState('idle')
  const [files,    setFiles]    = useState([])
  const [dragging, setDragging] = useState(false)

  const onSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    setTimeout(() => setStatus('sent'), 1200)
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const added = [...e.dataTransfer.files].slice(0, 5 - files.length)
    setFiles(prev => [...prev, ...added])
  }

  const removeFile = (i) => setFiles(f => f.filter((_, idx) => idx !== i))

  const inputCls =
    'bg-background border border-divider rounded-xl px-4 py-3 text-sm text-ink placeholder:text-muted/45 focus:outline-none focus:border-primary/55 focus:ring-2 focus:ring-primary/12 transition-all'

  const Field = ({ label, children }) => (
    <div className="flex flex-col gap-1.5">
      <label className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{label}</label>
      {children}
    </div>
  )

  return (
    <section id="contact" className="bg-surface py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid lg:grid-cols-12 gap-12 items-start">

          {/* Left col */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary mb-3">Get Started</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink tracking-tighter mb-6">
              Ready to<br />
              <span className="font-serif italic font-medium">launch?</span>
            </h2>
            <p className="text-muted text-sm sm:text-base leading-relaxed mb-10">
              Tell us about your vision and we'll get back within 24 hours to schedule a strategy session.
            </p>

            <div className="flex flex-col gap-5">
              {[
                { icon: Mail,    label: 'Email',         value: 'hello@rebirthne.com' },
                { icon: MapPin,  label: 'Location',      value: 'Providence, RI · New England' },
                { icon: Clock,   label: 'Response Time', value: 'Within 24 hours' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="h-4 w-4 text-primary" strokeWidth={2.2} />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">{label}</p>
                    <p className="text-sm font-medium text-ink">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right col: form */}
          <div className="lg:col-span-7">
            <div className="bg-background border border-divider rounded-3xl p-8 sm:p-10">
              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <CheckCircle2 className="h-8 w-8 text-primary" strokeWidth={2.2} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">Message Sent</h3>
                  <p className="text-sm text-muted max-w-xs">
                    We'll be in touch within 24 hours to schedule your brand strategy session.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-2 text-xs font-mono text-primary hover:underline"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Name">
                      <input type="text"  placeholder="Your name"        required className={inputCls} />
                    </Field>
                    <Field label="Email">
                      <input type="email" placeholder="your@email.com"   required className={inputCls} />
                    </Field>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Phone">
                      <input type="tel"  placeholder="+1 (555) 000-0000" className={inputCls} />
                    </Field>
                    <Field label="Instagram / TikTok">
                      <input type="text" placeholder="@yourhandle"       className={inputCls} />
                    </Field>
                  </div>
                  <Field label="Tell us about your brand vision">
                    <textarea
                      placeholder="What do you want to create? Who's your audience? What's the aesthetic?"
                      rows={4}
                      className={`${inputCls} resize-none`}
                    />
                  </Field>

                  {/* Drag-drop upload */}
                  <Field label="Inspiration / reference files (optional)">
                    <div
                      className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all duration-200 ${
                        dragging
                          ? 'border-primary bg-primary/6'
                          : 'border-divider hover:border-primary/38 hover:bg-primary/3'
                      }`}
                      onDragOver={e => { e.preventDefault(); setDragging(true) }}
                      onDragLeave={() => setDragging(false)}
                      onDrop={onDrop}
                      onClick={() => document.getElementById('rne-file-input')?.click()}
                    >
                      <input
                        id="rne-file-input"
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={e => {
                          const added = [...(e.target.files || [])].slice(0, 5 - files.length)
                          setFiles(prev => [...prev, ...added])
                        }}
                      />
                      <Upload className="h-5 w-5 text-muted mx-auto mb-2" strokeWidth={2} />
                      <p className="text-xs text-muted">
                        Drop images here or <span className="text-primary">browse</span>
                      </p>
                      <p className="text-[10px] text-muted/45 mt-1">Up to 5 files</p>
                    </div>
                    {files.length > 0 && (
                      <div className="flex flex-col gap-2 mt-3">
                        {files.map((f, i) => (
                          <div key={i} className="flex items-center justify-between bg-surface border border-divider rounded-xl px-3 py-2">
                            <span className="text-xs text-muted truncate max-w-[200px]">{f.name}</span>
                            <button
                              type="button"
                              onClick={() => removeFile(i)}
                              className="text-muted/45 hover:text-muted ml-2 flex-shrink-0"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </Field>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="magnetic-btn w-full flex items-center justify-center gap-2 bg-primary text-white py-4 rounded-2xl font-semibold text-sm shadow-lg shadow-primary/28 disabled:opacity-60 transition-opacity"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/28 border-t-white rounded-full animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>Send Message <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-deep border-t border-divider text-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand block */}
          <div className="sm:col-span-2 lg:col-span-2">
            <a href="#home" className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center shadow-md shadow-primary/30">
                <Sparkles className="h-4 w-4 text-white" strokeWidth={2.2} />
              </div>
              <span className="font-display font-bold text-white text-sm">Rebirth New England</span>
            </a>
            <p className="text-sm text-white/42 leading-relaxed max-w-xs mb-7">
              Your brand, your apparel, your platform. Built for creators who are ready to turn their vision into a business.
            </p>
            <div className="flex items-center gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 emerald-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
                Platform Operational
              </span>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/28 mb-4">Services</p>
            <ul className="flex flex-col gap-2.5">
              {SERVICES.map(s => (
                <li key={s.title}>
                  <a href="#services" className="text-sm text-white/52 hover:text-white transition-colors lift-on-hover">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/28 mb-4">Company</p>
            <ul className="flex flex-col gap-2.5">
              {['About', 'Our Process', 'Creator Stories', 'Contact'].map(item => (
                <li key={item}>
                  <a href="#process" className="text-sm text-white/52 hover:text-white transition-colors lift-on-hover">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/28 mb-4">Contact</p>
            <ul className="flex flex-col gap-3">
              <li className="text-sm text-white/52">hello@rebirthne.com</li>
              <li className="text-sm text-white/52">Providence, RI</li>
              <li className="text-sm text-white/52">Mon–Fri · 9am–6pm EST</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-divider flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[10px] text-white/22 uppercase tracking-[0.18em]">
            © 2024 Rebirth New England · All rights reserved
          </p>
          <div className="flex items-center gap-5">
            <Link
              to="/privacy"
              className="font-mono text-[10px] text-white/22 hover:text-white/48 uppercase tracking-[0.18em] transition-colors"
            >
              Privacy
            </Link>
            <Link
              to="/terms"
              className="font-mono text-[10px] text-white/22 hover:text-white/48 uppercase tracking-[0.18em] transition-colors"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => clearTimeout(id)
  }, [])

  return (
    <div className="relative">
      <div className="noise-overlay" />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Pillars />
        <Protocol />
        <ServicesGrid />
        <TrustSignals />
        <ContactForm />
      </main>
      <Footer />
    </div>
  )
}
