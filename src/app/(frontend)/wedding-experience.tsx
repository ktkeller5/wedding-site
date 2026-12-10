'use client'

import Image from 'next/image'
import { ArrowRight, Check, ChevronDown, ChevronLeft, ChevronRight, Heart, Menu, X } from 'lucide-react'
import { useEffect, useId, useRef, useState, type FormEvent, type SVGProps } from 'react'
import { content, textStyles, type EventKey } from './site-config'

type EventChoices = Record<EventKey, boolean>

const scallopedOvalPath = Array.from({ length: 97 }, (_, index) => {
  const angle = (index / 96) * Math.PI * 2 - Math.PI / 2
  const ripple = 1 + Math.sin(angle * 12) * 0.025
  const x = 36 + Math.cos(angle) * 30 * ripple
  const y = 46 + Math.sin(angle) * 40 * ripple
  return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`
}).join(' ')

export default function WeddingExperience() {
  const heroRef = useRef<HTMLElement>(null)
  const weekendRef = useRef<HTMLElement>(null)
  const stayRef = useRef<HTMLElement>(null)
  const faqRef = useRef<HTMLElement>(null)
  const [unlocked, setUnlocked] = useState(false)
  const [gateReady, setGateReady] = useState(false)
  const [password, setPassword] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [rsvpOpen, setRsvpOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null)
  const [overHero, setOverHero] = useState(true)

  useEffect(() => {
    setUnlocked(sessionStorage.getItem('ionel-katie-unlocked') === 'yes')
    setGateReady(true)
  }, [])

  useEffect(() => {
    document.body.style.overflow =
      menuOpen || rsvpOpen || galleryIndex !== null || !unlocked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, rsvpOpen, galleryIndex, unlocked])

  useEffect(() => {
    if (!unlocked) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -8% 0px' },
    )
    for (const el of document.querySelectorAll('.timeline-stop')) observer.observe(el)
    return () => observer.disconnect()
  }, [unlocked])

  useEffect(() => {
    const sections = [heroRef, weekendRef, stayRef, faqRef]
    let animationFrame = 0
    const update = () => {
      for (const ref of sections) {
        const el = ref.current
        if (!el) continue
        const rect = el.getBoundingClientRect()
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight)
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable))
        el.style.setProperty('--section-progress', String(progress))
      }
      const heroRect = heroRef.current?.getBoundingClientRect()
      if (heroRect) setOverHero(heroRect.bottom > window.innerHeight * 0.5)
      animationFrame = 0
    }
    const request = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
    }
  }, [unlocked])

  const enterSite = (event: FormEvent) => {
    event.preventDefault()
    if (password.trim() !== content.gate.password) {
      setPassword('')
      setPasswordError(content.gate.wrongPasswordMessage)
      return
    }
    sessionStorage.setItem('ionel-katie-unlocked', 'yes')
    setPasswordError('')
    setUnlocked(true)
  }

  const navigate = (id: string) => {
    setMenuOpen(false)
    window.setTimeout(() => {
      if (id === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      const el = document.getElementById(id)
      if (!el) return
      window.scrollTo({
        top: el.offsetTop,
        behavior: 'smooth',
      })
    }, 50)
  }

  return (
    <>
      <div
        className={`gate fixed inset-0 z-[100] grid place-items-center overflow-hidden px-6 transition duration-1000 ${
          gateReady && unlocked ? 'pointer-events-none -translate-y-full opacity-0' : 'opacity-100'
        }`}
        aria-hidden={unlocked}
      >
        <div className="absolute inset-x-6 top-6 flex items-center justify-between text-xs uppercase tracking-[0.28em] sm:inset-x-10">
          <span>{content.gate.headerLeft}</span>
          <span>{content.gate.headerRight}</span>
        </div>
        <div className="gate-medallion relative text-center">
          <div className="w-full max-w-md">
            <p className={textStyles.gateOverline}>{content.gate.overline}</p>
            <h1 className={textStyles.gateTitle}>{content.gate.title}</h1>
            <form onSubmit={enterSite} className="mx-auto mt-6 max-w-xs sm:mt-10">
              <label
                htmlFor="wedding-password"
                className="text-[0.72rem] tracking-[0.08em] text-[var(--color-earth)] sm:text-sm"
              >
                {content.gate.passwordLabel}
              </label>
              <div className="mt-1 flex border-b border-[var(--color-earth)] sm:mt-3">
                <input
                  id="wedding-password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent px-1 py-2 text-center outline-none placeholder:text-[var(--color-earth)]/40 sm:py-3"
                  placeholder={content.gate.passwordPlaceholder}
                  autoComplete="current-password"
                  disabled={unlocked}
                />
                <button
                  type="submit"
                  className="grid size-10 place-items-center transition hover:translate-x-1 sm:size-12"
                  aria-label="Enter wedding website"
                >
                  <ArrowRight size={20} />
                </button>
              </div>
              <p
                className="mt-2 min-h-5 text-xs text-[var(--color-error)] sm:mt-3 sm:min-h-6 sm:text-sm"
                role="alert"
              >
                {passwordError}
              </p>
            </form>
          </div>
        </div>
      </div>

      <div
        className={unlocked ? 'opacity-100' : 'pointer-events-none opacity-0'}
        aria-hidden={!unlocked}
      >
        <header
          className={`fixed inset-x-0 top-0 z-40 flex items-center justify-between px-5 py-5 transition-colors duration-300 sm:px-10 sm:py-7 ${
            overHero ? 'text-white' : 'text-[var(--color-coral)]'
          }`}
        >
          <button
            onClick={() => navigate('top')}
            className="drop-shadow-sm"
            aria-label={content.header.backToTopAria}
          >
            <Monogram className="h-14 w-11" />
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setRsvpOpen(true)}
              className={`rounded-full border px-5 py-2 text-xs uppercase tracking-[0.2em] backdrop-blur-sm transition ${
                overHero
                  ? 'border-white/70 bg-white/10 hover:bg-white hover:text-[var(--color-sage)]'
                  : 'border-[var(--color-coral)]/70 bg-white/20 hover:bg-[var(--color-coral)] hover:text-white'
              }`}
            >
              {content.header.rsvpButton}
            </button>
            <button
              onClick={() => setMenuOpen(true)}
              className={`grid size-10 place-items-center rounded-full border backdrop-blur-sm transition ${
                overHero
                  ? 'border-white/70 bg-white/10 hover:bg-white hover:text-[var(--color-sage)]'
                  : 'border-[var(--color-coral)]/70 bg-white/20 hover:bg-[var(--color-coral)] hover:text-white'
              }`}
              aria-label={content.header.menuAria}
              aria-expanded={menuOpen}
            >
              <Menu size={19} />
            </button>
          </div>
        </header>

        <main id="top">
          <section
            ref={heroRef}
            id="welcome"
            className="relative min-h-[270svh] bg-[var(--color-sage)] text-white"
          >
            <div className="sticky top-0 h-[100svh] overflow-hidden">
              <Image
                src="/images/ionel-katie-hero.webp"
                alt={content.hero.photoAlt}
                fill
                priority
                sizes="100vw"
                className="hero-photo object-cover"
              />

              <div className="hero-title-motion absolute inset-x-4 z-10 text-center sm:inset-x-10">
                <h1 className={textStyles.heroTitle}>{content.hero.title}</h1>
                <p className={textStyles.heroDate}>{content.hero.date}</p>
              </div>

              <div className="hero-copy-motion pointer-events-auto absolute inset-x-0 bottom-[2svh] z-20 mx-auto max-w-5xl px-4 sm:bottom-[10svh] sm:px-8">
                <div className="bg-white/60 px-6 py-5 text-[var(--color-fuchsia)] sm:px-10 sm:py-6">
                  <p className={textStyles.heroBody}>{content.hero.body}</p>
                  <div className="mt-4 flex flex-col items-center gap-3 sm:mt-3 sm:flex-row sm:justify-center sm:gap-10">
                    <p className={`${textStyles.heroSignature} text-[var(--color-fuchsia)]`}>
                      {content.hero.signature}
                    </p>
                    <button onClick={() => setRsvpOpen(true)} className="primary-button">
                      {content.hero.rsvpButton} <ArrowRight size={17} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            ref={weekendRef}
            id={content.weekend.sectionId}
            className="relative"
            style={{
              backgroundImage: "url('/images/mapbackground.jpg')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 bg-[var(--color-cream)]/60"
              aria-hidden="true"
            />

            <div className="relative pb-[18svh] sm:pb-[22svh]">
              {content.weekend.timeline.map((stop, index) => (
                <div
                  key={stop.location}
                  className={`timeline-stop relative${index === 0 ? ' is-first' : ''}${index < content.weekend.timeline.length - 1 ? ' has-gap' : ''}`}
                >
                  {index === 0 && (
                    <div className="title-scope relative">
                      <div className="sticky top-0 z-20 pt-20 pb-2 text-center sm:pt-24">
                        <div className="mx-auto max-w-4xl px-5">
                          <p className={textStyles.sectionEyebrow}>{content.weekend.eyebrow}</p>
                          <h2 className={textStyles.weekendTitle}>{content.weekend.title}</h2>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="sticky-card mx-auto w-full max-w-md px-5 text-center sm:max-w-xl">
                    <div className="mx-auto w-48 sm:w-64">
                      <Image
                        src={stop.image}
                        alt={stop.imageAlt}
                        width={620}
                        height={475}
                        sizes="(min-width: 640px) 256px, 192px"
                        className="h-auto w-full"
                      />
                    </div>
                    <p className="mt-5 text-xs uppercase tracking-[0.25em] text-[var(--color-sage)] sm:text-sm">
                      {stop.day} · {stop.date}
                    </p>
                    <h3 className="font-script mt-1 text-4xl text-[var(--color-orange)] sm:text-5xl">
                      {stop.location}
                    </h3>
                    <p className="mx-auto mt-3 max-w-sm text-base leading-7 text-[var(--color-earth)]/80 sm:text-lg">
                      {stop.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section
            ref={stayRef}
            id={content.accommodations.sectionId}
            className="relative sm:min-h-[200svh]"
          >
            <div className="stripe-soft sm:sticky sm:top-0 sm:h-[100svh] sm:overflow-hidden">
              <div className="mx-auto flex max-w-6xl flex-col px-5 py-[14svh] sm:h-full sm:justify-center sm:px-10 sm:py-0">
                <div className="max-w-3xl">
                  <div className="section-title-motion">
                    <p className={textStyles.sectionEyebrow}>{content.accommodations.eyebrow}</p>
                    <h2 className={textStyles.stayTitle}>{content.accommodations.title}</h2>
                  </div>
                  <div className="section-body-motion mt-8 space-y-5">
                    {content.accommodations.paragraphs.map((paragraph, index) => (
                      <p key={index} className={textStyles.stayBody}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <div className="section-body-motion mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                    {content.accommodations.hotelButtons.map((btn) => (
                      <a
                        key={btn.href}
                        href={btn.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex flex-1 items-center justify-center rounded-full bg-[var(--color-fuchsia)] px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5 hover:bg-[var(--color-orange)]"
                      >
                        {btn.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section
            ref={faqRef}
            id={content.faq.sectionId}
            className="relative"
          >
            <div className="bg-[var(--color-cream)] py-[14svh] sm:py-[18svh]">
              <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
                <div>
                  <div className="section-title-motion">
                    <p className={textStyles.sectionEyebrow}>{content.faq.eyebrow}</p>
                    <h2 className={textStyles.faqTitle}>{content.faq.title}</h2>
                  </div>
                  <p className="section-body-motion mt-6 max-w-sm leading-7 text-[var(--color-earth)]/70">
                    {content.faq.description}
                  </p>
                </div>
                <div className="section-body-motion border-t border-[var(--color-earth)]/25">
                  {content.faq.items.map((item, index) => (
                    <FaqItem
                      key={item.question}
                      question={item.question}
                      answer={item.answer}
                      open={false}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>
          <section
            id={content.gallery.sectionId}
            className="relative bg-[var(--color-cream)]"
          >
            <div className="relative min-h-[40svh]">
              <div className="sticky top-0 z-10 bg-[var(--color-cream)] pt-24 pb-6 text-center sm:pt-28 sm:pb-8">
                <div className="mx-auto max-w-6xl px-5 sm:px-10">
                  <p className={textStyles.sectionEyebrow}>{content.gallery.eyebrow}</p>
                  <h2 className="font-script mt-3 text-5xl text-[var(--color-orange)] sm:text-7xl">
                    {content.gallery.title}
                  </h2>
                </div>
              </div>
            </div>
            <div className="mx-auto max-w-6xl px-5 pb-[14svh] sm:px-10 sm:pb-[18svh]">
              <ul className="grid grid-cols-3 gap-2 sm:gap-4">
                {content.gallery.items.map((item, index) => (
                  <li key={item.src}>
                    <button
                      type="button"
                      onClick={() => setGalleryIndex(index)}
                      className="group relative block aspect-square w-full overflow-hidden rounded-xl bg-[var(--color-beige)]"
                      aria-label={`Open ${'type' in item && item.type === 'video' ? 'video' : 'photo'} ${index + 1}`}
                    >
                      {'type' in item && item.type === 'video' ? (
                        <>
                          <video
                            src={item.src}
                            preload="metadata"
                            muted
                            playsInline
                            className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                          <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/25">
                            <div className="grid size-14 place-items-center rounded-full bg-white/90 text-[var(--color-earth)] shadow-lg">
                              <svg viewBox="0 0 24 24" className="h-6 w-6 translate-x-0.5" fill="currentColor" aria-hidden="true">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                        </>
                      ) : (
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="(min-width: 640px) 25vw, 33vw"
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>

        <footer className="bg-[var(--color-fuchsia)] px-5 py-10 text-center text-[var(--color-cream)] sm:px-10 sm:py-14">
          <PoolUmbrella className="mx-auto text-[var(--color-butter)]" size={36} strokeWidth={1.2} />
          <p className={textStyles.footerScript}>{content.footer.message}</p>
          <p className="mt-4 text-xs uppercase tracking-[0.3em]">{content.footer.tagline}</p>
          <button
            onClick={() => navigate('top')}
            className="mt-6 border-b border-white/60 pb-1 text-xs uppercase tracking-[0.2em]"
          >
            {content.footer.backToTop}
          </button>
        </footer>
      </div>

      {menuOpen && (
        <div
          className="fixed inset-0 z-[80] bg-[var(--color-sage)] px-6 py-6 text-[var(--color-cream)]"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="mx-auto flex h-full max-w-6xl flex-col">
            <div className="flex items-center justify-between">
              <Monogram className="h-16 w-12 text-[var(--color-butter)]" />
              <button
                onClick={() => setMenuOpen(false)}
                className="grid size-11 place-items-center rounded-full border border-white/50"
                aria-label={content.menu.closeAria}
              >
                <X size={20} />
              </button>
            </div>
            <nav className="my-auto flex flex-col items-start gap-3">
              {content.menu.navigation.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className="group flex items-baseline gap-5 text-left"
                >
                  <span className="text-xs text-[var(--color-butter)]">0{index + 1}</span>
                  <span className={textStyles.menuItem}>{item.label}</span>
                </button>
              ))}
            </nav>
            <button
              onClick={() => {
                setMenuOpen(false)
                setRsvpOpen(true)
              }}
              className="self-start rounded-full bg-[var(--color-butter)] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[var(--color-earth)]"
            >
              {content.menu.rsvpButton}
            </button>
          </div>
        </div>
      )}

      {rsvpOpen && <RsvpModal onClose={() => setRsvpOpen(false)} />}

      {galleryIndex !== null && (
        <GalleryLightbox
          index={galleryIndex}
          onClose={() => setGalleryIndex(null)}
          onPrev={() =>
            setGalleryIndex((i) =>
              i === null ? null : (i - 1 + content.gallery.items.length) % content.gallery.items.length,
            )
          }
          onNext={() =>
            setGalleryIndex((i) =>
              i === null ? null : (i + 1) % content.gallery.items.length,
            )
          }
        />
      )}
    </>
  )
}

function PoolUmbrella({
  size = 48,
  strokeWidth = 1.5,
  ...props
}: SVGProps<SVGSVGElement> & { size?: number; strokeWidth?: number }) {
  return (
    <svg
      {...props}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M32 7v4" />
      <path d="M7 29c3-11 13-18 25-18s22 7 25 18" />
      <path d="M7 29c4-5 8-5 12 0 4-5 9-5 13 0 4-5 9-5 13 0 4-5 8-5 12 0" />
      <path d="M32 29v27" />
      <path d="M23 56h18" />
    </svg>
  )
}

function Monogram({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 72 92" fill="currentColor" aria-hidden="true">
      <path
        d={`${scallopedOvalPath} Z`}
        fill="none"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeLinejoin="round"
      />
      <text
        x="16"
        y="61"
        fill="currentColor"
        fontFamily="var(--font-bodoni), Georgia, serif"
        fontSize="44"
        fontWeight="500"
      >
        {content.monogram.left}
      </text>
      <text
        x="39"
        y="68"
        fill="currentColor"
        fontFamily="var(--font-bodoni), Georgia, serif"
        fontSize="40"
        fontWeight="500"
      >
        {content.monogram.right}
      </text>
    </svg>
  )
}

function FaqItem({
  question,
  answer,
  open = false,
}: {
  question: string
  answer: React.ReactNode
  open?: boolean
}) {
  const [expanded, setExpanded] = useState(open)
  const id = useId()
  return (
    <div className="border-b border-[var(--color-earth)]/25">
      <button
        onClick={() => setExpanded(!expanded)}
        className={textStyles.faqQuestion}
        aria-expanded={expanded}
        aria-controls={id}
      >
        {question}
        <ChevronDown className={`shrink-0 transition ${expanded ? 'rotate-180' : ''}`} size={20} />
      </button>
      <div
        id={id}
        hidden={!expanded}
        className="max-w-2xl pb-7 leading-7 text-[var(--color-earth)]/70"
      >
        {answer}
      </div>
    </div>
  )
}

function GalleryLightbox({
  index,
  onClose,
  onPrev,
  onNext,
}: {
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const current = content.gallery.items[index]
  const total = content.gallery.items.length

  useEffect(() => {
    closeRef.current?.focus()
  }, [index])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowLeft') onPrev()
      else if (event.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onPrev, onNext])

  return (
    <div className="fixed inset-0 z-[95] overflow-y-auto">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 cursor-default bg-black/85"
      />
      <div
        className="pointer-events-none relative mx-auto flex min-h-full max-w-5xl flex-col p-4 sm:p-10"
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
      >
        <div className="pointer-events-none flex items-center justify-between text-white">
          <span className="pointer-events-none text-xs uppercase tracking-[0.3em] text-white/80">
            {index + 1} / {total}
          </span>
          <button
            ref={closeRef}
            onClick={onClose}
            className="pointer-events-auto grid size-11 place-items-center rounded-full border border-white/50 bg-white/10 backdrop-blur-sm transition hover:bg-white hover:text-[var(--color-earth)]"
            aria-label={content.gallery.closeAria}
          >
            <X size={18} />
          </button>
        </div>
        <div className="pointer-events-none mt-4 flex items-center justify-center sm:mt-6">
          {'type' in current && current.type === 'video' ? (
            <video
              key={current.src}
              src={current.src}
              controls
              autoPlay
              muted
              playsInline
              className="pointer-events-auto max-h-[60svh] max-w-full sm:max-h-[70svh]"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={current.src}
              alt={current.alt}
              className="pointer-events-auto max-h-[60svh] max-w-full object-contain sm:max-h-[70svh]"
            />
          )}
        </div>
        <p className="pointer-events-auto mt-6 text-center text-base leading-7 text-white sm:text-lg">
          {current.caption}
        </p>
        <div className="pointer-events-none mt-6 flex items-center justify-center gap-4 pb-6">
          <button
            onClick={onPrev}
            className="pointer-events-auto grid size-12 place-items-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white hover:text-[var(--color-earth)]"
            aria-label={content.gallery.prevAria}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={onNext}
            className="pointer-events-auto grid size-12 place-items-center rounded-full border border-white/50 bg-white/10 text-white backdrop-blur-sm transition hover:bg-white hover:text-[var(--color-earth)]"
            aria-label={content.gallery.nextAria}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
    </div>
  )
}

function RsvpModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [attending, setAttending] = useState<boolean | null>(null)
  const [choices, setChoices] = useState<EventChoices>({
    welcome: false,
    wedding: false,
    brunch: false,
  })
  const [notes, setNotes] = useState('')
  const [declineMessage, setDeclineMessage] = useState('')
  const [step, setStep] = useState<1 | 2>(1)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [message, setMessage] = useState('')

  useEffect(() => closeRef.current?.focus(), [])

  const toggle = (key: EventKey) =>
    setChoices((current) => ({ ...current, [key]: !current[key] }))

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (name.trim().length < 2) {
      setMessage(content.rsvp.validationName)
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage(content.rsvp.validationEmail)
      return
    }
    if (attending === null) {
      setMessage(content.rsvp.validationAttending)
      return
    }
    if (step === 1) {
      setMessage('')
      setStep(2)
      return
    }
    setStatus('submitting')
    setMessage('')
    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          attending,
          welcome: attending ? choices.welcome : false,
          wedding: attending ? choices.wedding : false,
          brunch: attending ? choices.brunch : false,
          notes: attending ? notes.trim() : '',
          message: attending ? '' : declineMessage.trim(),
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok || !data.ok)
        throw new Error(data.message || 'We could not save your RSVP.')
      setStatus('success')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : content.rsvp.networkError)
      setStatus('idle')
    }
  }

  return (
    <div
      className="fixed inset-0 z-[90] overflow-y-auto bg-[var(--color-earth)]/65 p-0 backdrop-blur-sm sm:p-6"
      role="presentation"
    >
      <div
        className="mx-auto min-h-full max-w-2xl bg-[var(--color-cream)] px-5 py-6 sm:min-h-0 sm:rounded-[2rem] sm:px-10 sm:py-8"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rsvp-title"
      >
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-sage)]">
            {content.rsvp.tagline}
          </p>
          <button
            ref={closeRef}
            onClick={onClose}
            className="grid size-10 place-items-center rounded-full border border-[var(--color-earth)]/30"
            aria-label={content.rsvp.closeAria}
          >
            <X size={18} />
          </button>
        </div>

        {status === 'success' ? (
          <div className="grid min-h-[60vh] place-items-center text-center">
            <div>
              {attending === false ? (
                <div className="mx-auto grid size-16 place-items-center rounded-full bg-[var(--color-fuchsia)] text-white">
                  <Heart size={28} fill="currentColor" />
                </div>
              ) : (
                <div className="mx-auto grid size-16 place-items-center rounded-full bg-[var(--color-sage)] text-white">
                  <Check size={28} />
                </div>
              )}
              <h2 id="rsvp-title" className="font-script mt-6 text-7xl text-[var(--color-fuchsia)]">
                {attending === false ? content.rsvp.successHeadingDecline : content.rsvp.successHeading}
              </h2>
              <p className="mx-auto mt-4 max-w-md leading-7 text-[var(--color-earth)]/75">
                {attending === false ? content.rsvp.successBodyDecline : content.rsvp.successBody}
              </p>
              <button onClick={onClose} className="primary-button mx-auto mt-8">
                {content.rsvp.successCloseButton}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} className="py-8 sm:py-10">
            <p className={textStyles.sectionEyebrow}>{content.rsvp.eyebrow}</p>
            <h2
              id="rsvp-title"
              className="font-script mt-3 text-6xl leading-none text-[var(--color-fuchsia)] sm:text-8xl"
            >
              {content.rsvp.heading}
            </h2>
            <p className="mt-5 leading-7 text-[var(--color-earth)]/70">
              {content.rsvp.description}
            </p>

            {step === 1 && (
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <label>
                  <span className="text-sm">
                    {content.rsvp.nameLabel}{' '}
                    <span className="text-[var(--color-earth)]/50">{content.rsvp.nameHint}</span>
                  </span>
                  <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    autoFocus
                    required
                    className="mt-2 w-full rounded-xl border border-[var(--color-earth)]/20 bg-white px-4 py-3 outline-none focus:border-[var(--color-fuchsia)]"
                  />
                </label>
                <label>
                  <span className="text-sm">{content.rsvp.emailLabel}</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    className="mt-2 w-full rounded-xl border border-[var(--color-earth)]/20 bg-white px-4 py-3 outline-none focus:border-[var(--color-fuchsia)]"
                  />
                </label>
              </div>
            )}

            {step === 1 && (
            <fieldset className="mt-8">
              <legend className="text-sm">{content.rsvp.attendanceLegend}</legend>
              <div className="mt-3 space-y-3">
                {([
                  { value: true, label: content.rsvp.attendYesLabel, accent: 'sage' as const },
                  { value: false, label: content.rsvp.attendNoLabel, accent: 'fuchsia' as const },
                ]).map((option) => {
                  const selected = attending === option.value
                  const bgSelected = option.accent === 'sage'
                    ? 'border-[var(--color-sage)] bg-[var(--color-sage)] text-white'
                    : 'border-[var(--color-fuchsia)] bg-[var(--color-fuchsia)] text-white'
                  const dotSelected = option.accent === 'sage'
                    ? 'border-white bg-white text-[var(--color-sage)]'
                    : 'border-white bg-white text-[var(--color-fuchsia)]'
                  return (
                    <label
                      key={String(option.value)}
                      className={`flex cursor-pointer items-center gap-4 rounded-2xl border px-5 py-4 transition ${
                        selected ? bgSelected : 'border-[var(--color-earth)]/20 bg-white'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attending"
                        className="sr-only"
                        checked={selected}
                        onChange={() => setAttending(option.value)}
                      />
                      <span
                        aria-hidden="true"
                        className={`grid size-5 shrink-0 place-items-center rounded-full border ${
                          selected ? dotSelected : 'border-[var(--color-earth)]/40'
                        }`}
                      >
                        {selected && <Check size={14} strokeWidth={3} />}
                      </span>
                      <span className="text-base">{option.label}</span>
                    </label>
                  )
                })}
              </div>
            </fieldset>
            )}

            {step === 2 && attending === true && (
              <>
                <fieldset className="mt-8">
                  <legend className="text-sm">
                    {content.rsvp.eventsLegend}{' '}
                    <span className="text-[var(--color-earth)]/50">{content.rsvp.notesOptional}</span>
                  </legend>
                  <div className="mt-3 space-y-3">
                    {content.rsvp.events.map((item) => {
                      const checked = choices[item.key]
                      return (
                        <label
                          key={item.key}
                          className={`flex cursor-pointer items-start gap-4 rounded-2xl border px-5 py-4 transition ${
                            checked
                              ? 'border-[var(--color-sage)] bg-[var(--color-sage)] text-white'
                              : 'border-[var(--color-earth)]/20 bg-white'
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={checked}
                            onChange={() => toggle(item.key)}
                          />
                          <span
                            aria-hidden="true"
                            className={`mt-1 grid size-5 shrink-0 place-items-center rounded border ${
                              checked
                                ? 'border-white bg-white text-[var(--color-sage)]'
                                : 'border-[var(--color-earth)]/40'
                            }`}
                          >
                            {checked && <Check size={14} strokeWidth={3} />}
                          </span>
                          <span>
                            <span className="block text-base">{item.label}</span>
                            <span
                              className={`mt-1 block text-xs ${checked ? 'text-white/80' : 'text-[var(--color-earth)]/60'}`}
                            >
                              {item.date} · {item.location}
                            </span>
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </fieldset>

                <label className="mt-6 block">
                  <span className="text-sm">
                    {content.rsvp.notesLabel}{' '}
                    <span className="text-[var(--color-earth)]/50">{content.rsvp.notesOptional}</span>
                  </span>
                  <textarea
                    maxLength={500}
                    rows={3}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    className="mt-2 w-full resize-none rounded-xl border border-[var(--color-earth)]/20 bg-white px-4 py-3 outline-none focus:border-[var(--color-fuchsia)]"
                  />
                </label>
              </>
            )}

            {step === 2 && attending === false && (
              <label className="mt-8 block">
                <span className="text-sm">
                  {content.rsvp.declineMessageLabel}{' '}
                  <span className="text-[var(--color-earth)]/50">{content.rsvp.notesOptional}</span>
                </span>
                <textarea
                  maxLength={500}
                  rows={4}
                  value={declineMessage}
                  onChange={(event) => setDeclineMessage(event.target.value)}
                  className="mt-2 w-full resize-none rounded-xl border border-[var(--color-earth)]/20 bg-white px-4 py-3 outline-none focus:border-[var(--color-fuchsia)]"
                />
              </label>
            )}

            <p className="mt-5 min-h-7 text-sm text-[var(--color-error)]" role="status">
              {message}
            </p>
            <div className="mt-2 flex items-center gap-4">
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => {
                    setMessage('')
                    setStep(1)
                  }}
                  className="text-sm text-[var(--color-earth)]/70 underline underline-offset-4 transition hover:text-[var(--color-fuchsia)]"
                >
                  {content.rsvp.backLabel}
                </button>
              )}
              <button
                disabled={status === 'submitting'}
                className="primary-button disabled:opacity-60"
              >
                {step === 1
                  ? content.rsvp.nextLabel
                  : status === 'submitting'
                    ? content.rsvp.sendSubmitting
                    : content.rsvp.sendDefault}{' '}
                <ArrowRight size={17} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
