import React, { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ---------------------------------------------------------------------------
// Design tokens (self-contained so it doesn't depend on your Tailwind theme)
// ---------------------------------------------------------------------------
const GREEN = '#6ee04a'
const BG = '#050605'
const CARD = '#0c0e0c'
const LINE = 'rgba(255,255,255,0.10)'

// ---------------------------------------------------------------------------
// Tiny icon helper (stroke icons, no external files needed)
// ---------------------------------------------------------------------------
function Icon({ d, className = 'size-5', stroke = 1.6 }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {(Array.isArray(d) ? d : [d]).map((p, i) => (
        <path key={i} d={p} />
      ))}
    </svg>
  )
}

const ICONS = {
  calendar: ['M8 2v4M16 2v4M3 10h18', 'M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z'],
  referral: ['M9 11a4 4 0 100-8 4 4 0 000 8z', 'M2 21a7 7 0 0114 0', 'M19 8v6M16 11h6'],
  userCheck: ['M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z', 'M12 11a2 2 0 100-4 2 2 0 000 4z', 'M8 17a4 4 0 018 0'],
  receipt: ['M6 2h12v20l-3-2-3 2-3-2-3 2V2z', 'M9 8h6M9 12h6'],
  clock: ['M12 22a10 10 0 100-20 10 10 0 000 20z', 'M12 6v6l4 2'],
  check: 'M5 13l4 4L19 7',
  user: ['M16 7a4 4 0 11-8 0 4 4 0 018 0z', 'M12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'],
  phone: 'M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8.1 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7a2 2 0 011.7 2z',
}

// ---------------------------------------------------------------------------
// Mockup shell – every mockup shares the same header/link/inner-card chrome
// ---------------------------------------------------------------------------
function MockupShell({ icon, title, subtitle, link, children, footer }) {
  return (
    <div
      className="flex h-full w-full flex-col rounded-lg p-6"
      style={{ background: BG, border: `1px solid ${LINE}` }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div
            className="flex size-12 shrink-0 items-center justify-center rounded-lg"
            style={{ border: `1px solid ${LINE}`, background: CARD, color: GREEN }}
          >
            <Icon d={icon} className="size-6" />
          </div>
          <div>
            <h4 className="font-display text-lg leading-tight text-white">{title}</h4>
            <p className="mt-1 max-w-[16rem] text-[0.8rem] leading-snug text-white/60">{subtitle}</p>
          </div>
        </div>
        <span className="mt-auto shrink-0 text-[0.72rem] font-medium text-white underline underline-offset-2">
          {link}
        </span>
      </div>

      <div
        className="mt-5 flex flex-1 flex-col rounded-lg p-4"
        style={{ border: `1px solid ${LINE}`, background: 'rgba(255,255,255,0.015)' }}
      >
        {children}
        {footer && (
          <div
            className="mt-auto flex items-center justify-between pt-4 text-[0.72rem] text-white"
            style={{ borderTop: `1px solid ${LINE}` }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}

const Dot = ({ done }) => (
  <div
    className="flex size-4 items-center justify-center rounded-full"
    style={
      done
        ? { background: GREEN, boxShadow: `0 0 0 3px rgba(110,224,74,0.25)` }
        : { background: BG, border: `1px solid ${LINE}` }
    }
  />
)

// ---------------------------------------------------------------------------
// 1. Calendar & scheduling
// ---------------------------------------------------------------------------
function CalendarMockup() {
  const rows = [
    { t: '9:00 AM', n: 'Omar Siddiqui', k: 'Follow-up visit', s: 'Confirmed', on: true },
    { t: '10:30 AM', n: 'Hina Malik', k: 'New patient consult', s: 'Rescheduled', on: true },
    { t: '1:15 PM', n: 'Bilal Ahmed', k: 'Lab review', s: 'Pending', on: false },
    { t: '3:00 PM', n: 'Zara Qureshi', k: 'Annual check-up', s: 'Confirmed', on: true },
  ]
  return (
    <MockupShell
      icon={ICONS.calendar}
      title="Calendar & scheduling"
      subtitle="Appointments booked and confirmed for today"
      link="Full calendar"
      footer={
        <>
          <span className="flex items-center gap-2">
            <Icon d={ICONS.calendar} className="size-3.5" /> Add Appointment
          </span>
          <span className="underline underline-offset-2">View Details</span>
        </>
      }
    >
      <p className="mb-3 text-[0.8rem] text-white">Today’s schedule</p>
      <div className="flex flex-col gap-2.5">
        {rows.map((r) => (
          <div key={r.t} className="flex items-center gap-3">
            <span className="w-16 shrink-0 text-[0.68rem] text-white/60">{r.t}</span>
            <div
              className="flex flex-1 items-center justify-between rounded-md px-3 py-2"
              style={{ border: `1px solid ${LINE}`, borderLeft: `2px solid ${r.on ? GREEN : 'rgba(255,255,255,0.25)'}` }}
            >
              <div>
                <p className="text-[0.75rem] text-white">{r.n}</p>
                <p className="text-[0.62rem] text-white/50">{r.k}</p>
              </div>
              <span className="text-[0.65rem]" style={{ color: r.on ? GREEN : 'rgba(255,255,255,0.55)' }}>
                {r.s}
              </span>
            </div>
          </div>
        ))}
      </div>
    </MockupShell>
  )
}

// ---------------------------------------------------------------------------
// 2. Referral follow-up (matches the screenshot)
// ---------------------------------------------------------------------------
function ReferralMockup() {
  return (
    <MockupShell
      icon={ICONS.referral}
      title="Referral follow-up"
      subtitle="Track and appointment referrals from received to appointment"
      link="All Referrals"
      footer={
        <>
          <span className="flex items-center gap-2">
            <Icon d={ICONS.calendar} className="size-3.5" /> Add Follow Up
          </span>
          <span className="underline underline-offset-2">View Details</span>
        </>
      }
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="https://i.pravatar.cc/80?img=47"
            alt=""
            className="size-9 rounded-md object-cover"
          />
          <span className="text-sm text-white">Sarah Khan</span>
        </div>
        <span className="flex flex-col gap-[3px]">
          <i className="block size-[3px] rounded-full bg-white" />
          <i className="block size-[3px] rounded-full bg-white" />
          <i className="block size-[3px] rounded-full bg-white" />
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 pb-4" style={{ borderBottom: `1px solid ${LINE}` }}>
        <div className="flex items-start gap-2">
          <Icon d={ICONS.referral} className="mt-0.5 size-3.5 text-white/70" />
          <div>
            <p className="text-[0.6rem] text-white/55">Referring Doctor</p>
            <p className="text-[0.68rem] text-white">Dr. Ayesha Rahman</p>
          </div>
        </div>
        <div className="flex items-start gap-2">
          <Icon d={ICONS.referral} className="mt-0.5 size-3.5 text-white/70" />
          <div>
            <p className="text-[0.6rem] text-white/55">Referral Date</p>
            <p className="text-[0.68rem] text-white">June 15, 2025</p>
          </div>
        </div>
        <div>
          <p className="text-[0.6rem] text-white/55">Status</p>
          <p className="text-[0.68rem]" style={{ color: GREEN }}>Connected</p>
        </div>
      </div>

      <p className="mt-4 text-[0.78rem] text-white">Referral Progress</p>
      <div className="relative mt-4 grid grid-cols-3 text-center">
        <div className="absolute left-[16%] right-[16%] top-2 h-px" style={{ background: LINE }}>
          <div className="h-full w-1/2" style={{ background: GREEN }} />
        </div>
        {[
          ['Referral Received', 'Jun 15, 2025', true],
          ['Patient Contacted', 'Jun 17, 2025', true],
          ['Booked', '------', false],
        ].map(([l, d, done]) => (
          <div key={l} className="relative flex flex-col items-center gap-2">
            <Dot done={done} />
            <p className="text-[0.65rem] text-white">{l}</p>
            <p className="-mt-1.5 text-[0.6rem] text-white/55">{d}</p>
          </div>
        ))}
      </div>
    </MockupShell>
  )
}

// ---------------------------------------------------------------------------
// 3. Insurance & billing questions
// ---------------------------------------------------------------------------
function InsuranceMockup() {
  const rows = [
    ['Insurance provider', 'Aetna PPO'],
    ['Member ID', 'AET-882104'],
    ['Co-pay', '$25'],
    ['Deductible met', '$640 of $1,000'],
  ]
  return (
    <MockupShell
      icon={ICONS.receipt}
      title="Insurance & billing"
      subtitle="Coverage checked and billing questions answered on the call"
      link="All Inquiries"
      footer={
        <>
          <span className="flex items-center gap-2">
            <Icon d={ICONS.receipt} className="size-3.5" /> Send Invoice Link
          </span>
          <span className="underline underline-offset-2">View Details</span>
        </>
      }
    >
      <div className="flex items-center justify-between pb-3" style={{ borderBottom: `1px solid ${LINE}` }}>
        <div className="flex items-center gap-3">
          <img src="https://i.pravatar.cc/80?img=12" alt="" className="size-9 rounded-md object-cover" />
          <span className="text-sm text-white">Jamal Reid</span>
        </div>
        <span
          className="rounded-full px-2.5 py-1 text-[0.62rem]"
          style={{ color: GREEN, border: `1px solid rgba(110,224,74,0.4)` }}
        >
          Coverage verified
        </span>
      </div>
      <div className="mt-3 flex flex-col">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between py-2 text-[0.72rem]">
            <span className="text-white/55">{k}</span>
            <span className="text-white">{v}</span>
          </div>
        ))}
      </div>
      <p className="mt-2 rounded-md px-3 py-2 text-[0.68rem] text-white/70" style={{ background: 'rgba(255,255,255,0.04)' }}>
        “Is my consultation covered?” Answered in 18 seconds.
      </p>
    </MockupShell>
  )
}

// ---------------------------------------------------------------------------
// 4. Round-the-clock coverage
// ---------------------------------------------------------------------------
function CoverageMockup() {
  const calls = [
    ['2:14 AM', 'Booked new patient', true],
    ['5:48 AM', 'Prescription refill request', true],
    ['9:02 PM', 'Directions & parking', true],
    ['11:37 PM', 'Urgent — sent to on-call', false],
  ]
  return (
    <MockupShell
      icon={ICONS.clock}
      title="Round-the-clock coverage"
      subtitle="Every call answered, including nights and weekends"
      link="Call log"
      footer={
        <>
          <span className="flex items-center gap-2">
            <Icon d={ICONS.phone} className="size-3.5" /> Set After-hours Rules
          </span>
          <span className="underline underline-offset-2">View Details</span>
        </>
      }
    >
      <div className="grid grid-cols-3 gap-3 pb-4" style={{ borderBottom: `1px solid ${LINE}` }}>
        {[
          ['Calls answered', '100%'],
          ['After hours', '37'],
          ['Avg. pickup', '2 sec'],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="text-[0.6rem] text-white/55">{k}</p>
            <p className="font-display text-xl text-white">{v}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 mb-2 text-[0.78rem] text-white">Last night</p>
      <div className="flex flex-col gap-2">
        {calls.map(([t, n, ok]) => (
          <div key={t} className="flex items-center gap-3 text-[0.7rem]">
            <span className="size-1.5 rounded-full" style={{ background: ok ? GREEN : '#f5a524' }} />
            <span className="w-14 shrink-0 text-white/55">{t}</span>
            <span className="text-white">{n}</span>
          </div>
        ))}
      </div>
    </MockupShell>
  )
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
const SERVICES = [
  {
    id: 'calendar',
    title: 'Calendar & scheduling',
    desc: 'Books, reschedules, and confirms appointments without back-and-forth, saving time while keeping every meeting organized.',
    icon: ICONS.calendar,
    Mockup: CalendarMockup,
  },
  {
    id: 'referral',
    title: 'Referral follow-up',
    desc: 'Tracks every referral from first contact to a booked visit, so no patient falls through the cracks.',
    icon: ICONS.userCheck,
    Mockup: ReferralMockup,
  },
  {
    id: 'insurance',
    title: 'Insurance & billing questions',
    desc: 'Checks coverage, explains co-pays, and answers billing questions so your staff doesn’t have to.',
    icon: ICONS.receipt,
    Mockup: InsuranceMockup,
  },
  {
    id: 'coverage',
    title: 'Round-the-clock coverage',
    desc: 'Picks up every call, day or night, and routes urgent ones straight to the right person.',
    icon: ICONS.clock,
    Mockup: CoverageMockup,
  },
]

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function ServicesSection() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(0)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const bars = gsap.utils.toArray('.progress-bar')
      const total = SERVICES.length

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * total * 0.7}`,
          pin: true,
          scrub: 0.6,
          onUpdate: (self) =>
            setActive(Math.min(Math.floor(self.progress * total), total - 1)),
        },
      })

      bars.forEach((bar, i) => {
        tl.fromTo(
          bar,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', duration: 1 / total },
          i / total
        )
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen w-full flex-col justify-center overflow-hidden"
      style={{ background: BG }}
    >
      <div className="mx-auto flex w-full max-w-[1180px] flex-col px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-8 text-center">
          <h2 className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[1.08] text-white">
            Everything your front desk
            <br />
            juggles, handled automatically
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-sm leading-relaxed text-white/60">
            Medbiz voice agents pick up calls, confirm appointments, and clear your admin queue so
            your staff can stay focused on the people in front of them.
          </p>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: service cards */}
          <div className="flex flex-col gap-3">
            {SERVICES.map((s, i) => {
              const on = i === active
              return (
                <div
                  key={s.id}
                  className="relative overflow-hidden rounded-lg px-5 py-4 transition-colors duration-300"
                  style={{
                    background: on ? '#0f130f' : CARD,
                    border: `1px solid ${on ? 'rgba(110,224,74,0.35)' : LINE}`,
                  }}
                >
                  {/* Left progress bar – only visible on the active card */}
                  <div
                    className="absolute inset-y-0 left-0 w-[3px] transition-opacity duration-300"
                    style={{ opacity: on ? 1 : 0, background: 'rgba(255,255,255,0.08)' }}
                  >
                    <div
                      className="progress-bar h-full w-full origin-top"
                      style={{ background: GREEN }}
                    />
                  </div>

                  <div className="flex items-center gap-3">
                    <span style={{ color: on ? GREEN : '#fff' }} className="transition-colors duration-300">
                      <Icon d={s.icon} className="size-5" />
                    </span>
                    <h3 className="font-display text-xl text-white">{s.title}</h3>
                  </div>
                  <p className="mt-2 max-w-[26rem] text-[0.8rem] leading-relaxed text-white/60">
                    {s.desc}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Right: green panel with inset dark mockup */}
          <div
            className="relative hidden min-h-[440px] overflow-hidden rounded-lg lg:block"
            style={{
              background:
                'radial-gradient(120% 90% at 20% 15%, #7ee34f 0%, #3f9a2b 45%, #1a4a14 100%)',
              border: '1px solid rgba(110,224,74,0.5)',
            }}
          >
            <div className="absolute bottom-[7%] left-[7%] right-0 top-[10%]">
              {SERVICES.map((s, i) => {
                const Mockup = s.Mockup
                const on = i === active
                return (
                  <div
                    key={s.id}
                    className="absolute inset-0 transition-all duration-500 ease-out"
                    style={{
                      opacity: on ? 1 : 0,
                      transform: on ? 'translateY(0)' : 'translateY(14px)',
                      pointerEvents: on ? 'auto' : 'none',
                    }}
                  >
                    <Mockup />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}