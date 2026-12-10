/**
 * Single source of truth for colors, fonts, text sizes, and copy.
 * Edit values here and the whole site updates.
 *
 * Font families themselves are loaded by next/font in layout.tsx — to swap
 * them, edit that file. Everything else lives here.
 */

import type { ReactNode } from 'react'

/* ============================================================================
 * COLORS
 * ========================================================================= */
export const colors = {
  coral: '#EB9586',
  fuchsia: '#BF5665',
  orange: '#E38F53',
  butter: '#F9D89B',
  sage: '#6F7C44',
  mint: '#BBBA9C',
  beige: '#EFE4C5',
  blush: '#F0D2B0',
  pink: '#EEBCAE',
  cream: '#FFFAF0',
  mapSky: '#F5EBE0',
  gateStripe: '#FCE9BE',
  earth: '#394027', // dark text / UI foreground
  error: '#9D3548', // form error text
} as const

/**
 * Injects every color above as a CSS custom property on :root so both
 * stylesheets and tailwind arbitrary values can read them.
 * Rendered once in layout.tsx.
 */
export function ThemeVars() {
  const css = `:root {\n${Object.entries(colors)
    .map(([key, value]) => `  --color-${key}: ${value};`)
    .join('\n')}\n}`
  return <style dangerouslySetInnerHTML={{ __html: css }} />
}

/* ============================================================================
 * FONTS (reference only — swap families in layout.tsx)
 * ========================================================================= */
export const fonts = {
  serif: 'Bodoni Moda', // body text, default
  script: 'Yellowtail', // "Meet us in Montecito", section titles, signatures
}

/* ============================================================================
 * TEXT STYLES — tailwind class strings for the most-tweaked bits
 * ========================================================================= */
export const textStyles = {
  heroTitle:
    'hero-main-title font-script text-6xl leading-[0.9] drop-shadow-md sm:text-8xl',
  heroDate:
    'hero-date mt-3 text-[clamp(1.1rem,2vw,1.6rem)] leading-none tracking-[0.08em] text-white drop-shadow-md',
  heroBody: 'text-xl font-medium leading-[1.4] sm:text-2xl sm:leading-[1.45]',
  heroSignature: 'font-script text-3xl sm:text-4xl',

  gateOverline:
    'mb-2 text-[0.65rem] uppercase tracking-[0.32em] text-[var(--color-sage)] sm:text-xs',
  gateTitle:
    'font-script text-[clamp(3.25rem,10vw,7.4rem)] leading-[0.82] text-[var(--color-orange)]',

  sectionEyebrow: 'eyebrow',
  weekendTitle: 'font-script mt-3 text-5xl text-[var(--color-orange)] sm:text-8xl',
  weekendRow: 'border-b border-[var(--color-earth)]/20 py-4 text-base leading-7 text-[var(--color-earth)] last:border-b-0 sm:text-lg sm:leading-8',

  stayTitle: 'font-script mt-3 text-5xl text-[var(--color-fuchsia)] sm:text-8xl',
  stayBody: 'text-lg leading-8 text-[var(--color-earth)]',

  faqTitle: 'font-script mt-3 text-5xl text-[var(--color-orange)] sm:text-8xl',
  faqQuestion: 'flex w-full items-center justify-between gap-6 py-6 text-left text-lg sm:py-8 sm:text-xl',

  footerScript: 'font-script mt-3 text-3xl text-[var(--color-butter)] sm:text-4xl',

  menuItem: 'text-5xl transition group-hover:translate-x-2 sm:text-7xl',
}

/* ============================================================================
 * CONTENT — all copy that appears on the site
 * ========================================================================= */

export type EventKey = 'welcome' | 'wedding' | 'brunch'

export const content = {
  // SEO / <head>
  seo: {
    title: 'Katie & Ionel · July 31, 2027',
    description: 'Join us in Montecito for our wedding weekend.',
  },

  // Monogram letters (top-left + menu overlay)
  monogram: {
    left: 'K',
    right: 'I',
  },

  // Password gate
  gate: {
    password: 'ktkivi',
    overline: "You're invited",
    title: 'Meet us in Montecito',
    passwordLabel: 'Enter the password to get started:',
    passwordPlaceholder: 'Password',
    wrongPasswordMessage: 'Oops! Check your Save the Date for the password',
    headerLeft: 'Katie & Ionel',
    headerRight: '7.31.2027',
  },

  // Hero section
  hero: {
    title: 'Meet us in Montecito',
    date: '7.31.2027',
    body: 'We are thrilled to welcome you to our wedding weekend in our happy place! Montecito and the broader Santa Barbara region are so special to us and our families. We can\'t wait to share it with all our favorite people!',
    signature: '— Katie & Ionel',
    rsvpButton: 'RSVP',
    photoAlt: 'Katie and Ionel embracing by the Santa Barbara coast',
  },

  // Header / nav
  header: {
    rsvpButton: 'RSVP',
    backToTopAria: 'Back to top',
    menuAria: 'Open menu',
  },

  // Weekend plan
  weekend: {
    sectionId: 'weekend',
    eyebrow: 'Three days, one big celebration',
    title: 'Weekend Plan',
    timeline: [
      {
        image: '/images/hodges-transparent.png',
        imageAlt: "Illustration of the Kellers' house on Hodges Lane",
        day: 'Friday',
        date: 'July 30, 2027',
        location: 'Welcome at Hodges Lane',
        detail:
          "Kick things off with a welcome party at the Kellers' house nestled between the ocean and the Santa Ynez mountains.",
      },
      {
        image: '/images/allsaints-transparent.png',
        imageAlt: 'Illustration of All Saints by the Sea Episcopal Church',
        day: 'Saturday',
        date: 'July 31, 2027',
        location: 'Ceremony at All Saints by-the-Sea',
        detail:
          'Our ceremony will take place at All Saints by-the-Sea, a historic chapel just steps from the coast in Montecito.',
      },
      {
        image: '/images/birnamwood-transparent.png',
        imageAlt: 'Illustration of Birnam Wood Golf Club',
        day: 'Saturday',
        date: 'July 31, 2027',
        location: 'Reception at Birnam Wood',
        detail:
          'Cocktails, dinner, and dancing at Birnam Wood Golf Club — the heart of our celebration.',
      },
      {
        image: '/images/paloma-transparent.png',
        imageAlt: 'Illustration of La Paloma Café',
        day: 'Sunday',
        date: 'August 1, 2027',
        location: 'Brunch at Paloma',
        detail:
          'A relaxed farewell brunch in downtown Santa Barbara before we all head home.',
      },
    ],
  },

  // Accommodations
  accommodations: {
    sectionId: 'stay',
    eyebrow: 'Where to stay',
    title: 'Accommodations',
    paragraphs: [
      (
        <>
          Hotels in Santa Barbara tend to get expensive during wedding season, so we highly
          recommend booking hotels as soon as possible. Katie and Ionel will be
          staying at{' '}
          <a
            href="https://www.santabarbarainn.com/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[var(--color-fuchsia)] underline underline-offset-4"
          >
            Santa Barbara Inn
          </a>{' '}
          and would love to invite our guests to book there as well. 
        </>
      ),
      (
        <>
          Another great option (adjacent to Santa Barbara Inn) is{' '}
          <a
            href="https://marmontehotel.com/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[var(--color-fuchsia)] underline underline-offset-4"
          >
            Mar Monte Hotel
          </a>{' '}
          — perfect if you would like to use Hyatt points! We also love{' '}
          <a
            href="https://www.hotelcalifornian.com/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[var(--color-fuchsia)] underline underline-offset-4"
          >
            Hotel Californian
          </a>{' '}
          in the Funk Zone district of downtown Santa Barbara for a top-tier experience.
        </>
      ),
    ] as ReactNode[],
    hotelButtons: [
      { label: 'Santa Barbara Inn Website', href: 'https://www.santabarbarainn.com/' },
      { label: 'Mar Monte Website', href: 'https://marmontehotel.com/' },
      { label: 'Hotel Californian Website', href: 'https://www.hotelcalifornian.com/' },
    ],
  },

  // FAQ
  faq: {
    sectionId: 'faq',
    eyebrow: 'The little details',
    title: 'FAQ',
    description: "We'll keep this page updated as the weekend gets closer.",
    items: [
      
      {
        question: 'Why Montecito?',
        answer: (
          <>
            Montecito and the broader Santa Barbara region has been the Kellers&rsquo; go-to vacation spot for as long as Katie and her sister, Kendall, can remember. In 2018, Kendall started school at UCSB, cementing Santa Barbara as a core tenet of the Kellers&rsquo; lives. During COVID, the Kellers (and Katie&rsquo;s new French-Romanian boyfriend) spent lots of time with Kendall in Montecito, working remotely together at the Kellers&rsquo; new beach house while classes and offices were closed. Today, Montecito remains our favorite place to breathe, enjoy the sunshine, and spend quality time together as a growing family.
            <br />
            <br />
            You can get a taste of our memories in Montecito thus far{' '}
            <a
              href="#gallery"
              className="font-semibold text-[var(--color-fuchsia)] underline underline-offset-4"
            >
              here
            </a>
            . We can&rsquo;t wait to make more with you all!
          </>
        ) as ReactNode,
      },
      {
        question: 'How should I get there?',
        answer: (
          <>
            For out of town guests, we recommend
            flying into{' '}
            <a
              href="https://flysba.com/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              SBA
            </a>{' '}
            (the world's cutest airport) or, for long hauls, flying into{' '}
            <a
              href="https://www.flylax.com/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              LAX
            </a>
            . LAX is a 2 hour drive from Santa Barbara, which can be completed in a rental car
            or with the{' '}
            <a
              href="https://sbairbus.com/"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4"
            >
              Santa Barbara Airbus
            </a>{' '}
            shared van service. 

            <br />
            <br />

            <span className="font-semibold">Some additional info on SBA:</span>  While this airport is adorable, it is a small regional airport, which requires some extra planning! Bay Area guests can fly directly on United out of SFO, or on Southwest out of Oakland. Out-of-state guests can connect through hubs like Denver, Phoenix, Chicago, Dallas, etc. on many major airlines. Flights are prone to delays, so be sure to build buffer into your schedule. Limited car rentals are available at SBA, so be sure to book ahead of time if you're interested! 
            <br />
            <br />
            Our California-based guests also welcome to drive: the drive takes ~5 hours from the Bay Area, and ~2 hours from LA.
          </>
        ) as ReactNode,
      },
      {
        question: 'What should I wear?',
        answer:
          'The dress code for the wedding is Summer Formal — long dresses and suits are appropriate. The California coast is cool in the evenings, even in the summer, so bring layers for the whole trip! Our welcome party and parts of the reception will be outside.' as ReactNode,
      },
      {
        question: 'I\'m making a trip out of the wedding! Any recommendations?',
        answer: (
          <>
            Montecito and Santa Barbara have an incredible food scene. Some of our favorites are below. Make sure to make reservations well in advance!
            <ul className="mt-4 ml-5 list-disc space-y-2">
              <li>
                <a
                  href="https://www.trelunesb.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Tre Lune
                </a>
              </li>
              <li>
                <a
                  href="https://luckys-steakhouse.com/menus/montecito/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Lucky&rsquo;s
                </a>
              </li>
              <li>
                <a
                  href="https://www.cadariorestaurants.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Ca&rsquo;Dario
                </a>
              </li>
              <li>
                <a
                  href="https://www.montessb.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Monte&rsquo;s
                </a>
              </li>
              <li>
                <a
                  href="https://www.loquitasb.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Loquita
                </a>
              </li>
              <li>
                <a
                  href="https://www.clarksoysterbar.com/locations/montecito"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Clark&rsquo;s Oyster Bar
                </a>
              </li>
              <li>
                <a
                  href="https://www.thelarksb.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  The Lark
                </a>
              </li>
            </ul>
            <p className="mt-6">
              To enjoy the nature, we also recommend a visit to Butterfly Beach or a hike up to Inspiration Point.
            </p>
          </>
        ) as ReactNode,
      },
    ],
  },

  // Gallery — "Montecito Through the Years"
  gallery: {
    sectionId: 'gallery',
    eyebrow: 'Memories we\'ve made',
    title: 'Montecito Through the Years',
    closeAria: 'Close photo',
    prevAria: 'Previous photo',
    nextAria: 'Next photo',
    items: [
      { src: '/images/sb-through-the-years/1 IMG_1902.jpg', alt: 'Montecito memory', caption: 'Katie and Kendall, Butterfly Beach, 2018' },
      { src: '/images/sb-through-the-years/2 E53E89C2-062C-43FA-B46E-681E16B3B6DC.jpg', alt: 'Montecito memory', caption: 'Butterfly Beach, 2020. Our first Santa Barbara picture together.' },
      { src: '/images/sb-through-the-years/3 mothers day.jpg', alt: 'Montecito memory', caption: 'Mother\'s Day on Butterfly Beach, 2025' },
      { src: '/images/sb-through-the-years/4 IMG_2921.jpg', alt: 'Montecito memory', caption: 'Kendall\'s UCSB graduation, 2022. Go Gauchos! 🤠' },
      { src: '/images/sb-through-the-years/5 IMG_8840.jpg', alt: 'Montecito memory', caption: 'Katie and Ionel\'s one-year dating anniversary: wine tasting in Santa Maria' },
      { src: '/images/sb-through-the-years/6 IMG_7789.jpg', alt: 'Montecito memory', caption: 'Our first New Year\'s Eve at Birnam Wood!' },
      { src: '/images/sb-through-the-years/7 IMG_0546.jpg', alt: 'Montecito memory', caption: 'Hot Springs Trail with Josh and Alexa' },
      { src: '/images/sb-through-the-years/8 caroline and Adair.jpg', alt: 'Montecito memory', caption: 'Happy birthday, Adair and Caroline!' },
      { src: '/images/sb-through-the-years/9 IMG_5171.jpg', alt: 'Montecito memory', caption: 'Cheers, McKenzie and Jenny!' },
      { src: '/images/sb-through-the-years/10 IMG_3184.jpg', alt: 'Montecito memory', caption: 'Lily loves the sand. The ocean, not so much.' },
      { src: '/images/sb-through-the-years/11 IMG_9013.jpg', alt: 'Montecito memory', caption: 'Santa Barbara Botanic Garden with Claudia and Caroline, 2020' },
      { src: '/images/sb-through-the-years/IMG_9062.mov', alt: 'Montecito memory', caption: '13.1: Done! Shoreline Half Marathon, 2026', type: 'video' as const },
      { src: '/images/sb-through-the-years/13 family plus sami and chris.jpg', alt: 'Montecito memory', caption: 'Happy hour with Sami and Chris' },
      { src: '/images/sb-through-the-years/14 WFH.jpg', alt: 'Montecito memory', caption: 'WFB: Work From Beach (2020)' },
      { src: '/images/sb-through-the-years/15 ice cream.jpg', alt: 'Montecito memory', caption: 'Ice cream at Rori\'s, 2020' },
    ],
  },

  // Footer
  footer: {
    message: 'See you in Montecito',
    tagline: 'Katie & Ionel · 7.31.2027',
    backToTop: 'Back to top',
  },

  // Side menu
  menu: {
    rsvpButton: 'RSVP',
    closeAria: 'Close menu',
    navigation: [
      { id: 'weekend', label: 'Weekend Plan' },
      { id: 'stay', label: 'Accommodations' },
      { id: 'faq', label: 'FAQ' },
      { id: 'gallery', label: 'Montecito Memories' },
    ],
  },

  // RSVP modal
  rsvp: {
    tagline: 'Katie & Ionel · 7.31.2027',
    closeAria: 'Close RSVP',
    eyebrow: 'Let us know',
    heading: 'Will you join us?',
    description: "Tell us a little about yourself and which events you'll be joining.",
    nameLabel: 'Name(s)',
    nameHint: '(Include all names in your party!)',
    emailLabel: 'Email',
    attendanceLegend: 'Will you join us?',
    attendYesLabel: "Yes! Can't wait to celebrate!",
    attendNoLabel: "Oh no! I won't be able to make it!",
    declineMessageLabel: 'Leave a message for the couple',
    eventsLegend: 'Which events will you join?',
    notesLabel: 'Dietary or accessibility notes',
    notesOptional: '(optional)',
    nextLabel: 'Next',
    backLabel: '← Back',
    sendDefault: 'Send RSVP',
    sendSubmitting: 'Sending…',
    successHeading: 'We got it!',
    successBody:
      "Your RSVP has been saved. We can't wait to celebrate with you in Montecito.",
    successHeadingDecline: "We'll miss you!",
    successBodyDecline: 'Your RSVP has been saved. Thank you for letting us know!',
    successCloseButton: 'Close',
    validationName: 'Please enter your name.',
    validationEmail: 'Please enter a valid email address.',
    validationAttending: 'Please let us know if you can make it.',
    networkError: 'Something went wrong. Please try again.',
    events: [
      {
        key: 'welcome' as EventKey,
        label: 'Welcome Party',
        date: 'Friday, July 30, 2027',
        location: "The Kellers' house in Montecito",
      },
      {
        key: 'wedding' as EventKey,
        label: 'Ceremony & Reception',
        date: 'Saturday, July 31, 2027',
        location: 'All Saints by the Sea and Birnam Wood Golf Club',
      },
      {
        key: 'brunch' as EventKey,
        label: 'Farewell Brunch',
        date: 'Sunday, August 1, 2027',
        location: 'Paloma, downtown Santa Barbara',
      },
    ],
  },
}
