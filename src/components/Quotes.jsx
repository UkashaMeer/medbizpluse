import { StarIcon } from './Icons.jsx'
import { panel, shell, title } from '../tw.js'

const QUOTES = [
  {
    quote: 'MedBiz Pluse transformed our practice. Our patient volume is up and the team can stay on marketing.',
    name: 'Dr. Sarah Mitchell',
    role: 'Practice owner',
    src: '/images/sarah.jpg',
  },
  {
    quote: 'Their AI automation helped us reduce no-shows and grow our patient base significantly.',
    name: 'Dr. James Wilson',
    role: 'Clinic director',
    src: '/images/james.jpg',
  },
  {
    quote: 'Professional, reliable, and truly focused on healthcare growth.',
    name: 'Dr. Emily Carter',
    role: 'Medical director',
    src: '/images/emily.jpg',
  },
]

export default function Quotes() {
  return (
    <section data-motion="section" className="bg-paper py-16 lg:py-24" aria-labelledby="quotes-title">
      <div className={shell}>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 id="quotes-title" className={`${title} mx-auto`}>What our clients say</h2>
          <p className="mt-4 text-ink-soft">Real stories from healthcare practices across the USA.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)_minmax(0,1fr)]">
          {QUOTES.map((item) => (
            <figure key={item.name} className={`${panel} flex flex-col gap-4 p-6`}>
              <p className="flex gap-1 text-gold" aria-label="5 out of 5">
                <StarIcon /><StarIcon /><StarIcon /><StarIcon /><StarIcon />
              </p>
              <blockquote className="text-ink">“{item.quote}”</blockquote>
              <figcaption className="mt-auto flex items-center gap-3">
                <img className="h-12 w-12 rounded-clinic object-cover" src={item.src} alt="" width="160" height="160" />
                <span>
                  <span className="block font-medium">{item.name}</span>
                  <span className="text-sm text-ink-soft">{item.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
