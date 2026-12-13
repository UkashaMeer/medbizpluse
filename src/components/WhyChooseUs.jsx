import React from 'react'
import SpecularButton, { Mark, pillGlass } from './SpecularButton.jsx'

const CARDS_LEFT = [
  {
    title: 'Live oversight',
    desc: 'Watch every conversation as it happens, with dashboards that surface patient.',
  },
  {
    title: 'Smart handoffs',
    desc: 'Gain instant insights from ongoing data streams to make informed decisions on the fly.',
  },
]

const CARDS_RIGHT = [
  {
    title: 'Sounds like your team',
    desc: 'Enable multiple team members to contribute and edit patient records simultaneously for.',
  },
  {
    title: 'Locked-down data',
    desc: 'Receive instant notifications about critical events or anomalies requiring immediate.',
  },
]

// Reusable icon for the cards (Green)
const TrendingUpIcon = () => (
  <svg
    className="size-5 text-primary"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.518l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
  </svg>
)

function FeatureCard({ title, desc }) {
  return (
    // Removed shadow-sm and hover:shadow-md, added border-primary/30
    <div className="flex h-full flex-col rounded-2xl border border-primary/30 bg-white p-7">
      <div className="mb-6 flex size-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/5">
        <TrendingUpIcon />
      </div>
      <h3 className="mb-3 font-display text-[2rem] font-bold text-ink">{title}</h3>
      <p className="text-sm leading-relaxed text-ink-soft">{desc}</p>
    </div>
  )
}

export default function WhyChooseUs() {
  return (
    <section className="relative bg-paper py-24 px-5 sm:px-8">
      <div className="mx-auto flex max-w-shell flex-col items-center">
        
        {/* Header Content */}
        <div className="flex flex-col items-center text-center gap-4">
          
          {/* Updated Pill to match Hero section */}
          <SpecularButton data-motion="hero-item" as="p" className="shadow-none motion-safe:animate-rise capitalize" {...pillGlass}>
            <Mark src="/icons/activity.svg" className="size-[1rem] py-2" />
            Why choose us
          </SpecularButton>
          
          <h2 className="max-w-[16ch] font-display text-[clamp(2.5rem,4vw,4rem)] leading-[1.1] text-ink">
            Why more practices are switching to Halo
          </h2>
          
          <p className="max-w-[44rem] text-center text-base leading-relaxed text-ink-soft sm:text-lg">
            Halo voice agents pick up calls, confirm appointments, and clear your admin queue so your staff can stay focused on the people in front of them
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-16 grid w-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1.3fr_1fr]">
          
          {/* Left Column */}
          <div className="flex flex-col gap-5">
            {CARDS_LEFT.map((card) => (
              <FeatureCard key={card.title} {...card} />
            ))}
          </div>

          {/* Center Column (Image Card) */}
          <div className="relative flex flex-col overflow-hidden rounded-2xl border border-primary/30 bg-white md:col-span-2 lg:col-span-1 min-h-[400px] md:min-h-[500px]">

            {/* Image */}
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop"
              alt="CEO"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            
            {/* Gradient Overlay - Using primary brand color */}
            <div className="absolute inset-x-0 bottom-0 z-10 h-2/3 bg-gradient-to-t from-primary via-primary/90 to-transparent" />
            
            {/* Quote Text */}
            <div className="relative z-20 mt-auto flex items-end justify-center p-8 pb-10 text-center">
              <p className="max-w-[28ch] text-lg font-medium leading-snug text-white">
                "Every missed call is a patient who felt unheard. Halo makes sure that never happens again for anyone."
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-5">
            {CARDS_RIGHT.map((card) => (
              <FeatureCard key={card.title} {...card} />
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}