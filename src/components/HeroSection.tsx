import { useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'

const couples = [
  ['mf', 'A woman and a man'],
  ['ff', 'Two women'],
  ['mm', 'Two men'],
] as const

function ListNight() {
  const [current, setCurrent] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(motion.matches)
    motion.addEventListener('change', update)
    return () => motion.removeEventListener('change', update)
  }, [])

  const paused = hovered || focused || reducedMotion
  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => setCurrent(i => (i + 1) % couples.length), 7000)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <div className="list-night">
      <div className="illustration" tabIndex={reducedMotion ? undefined : 0}
        onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
        onFocus={event => setFocused(event.currentTarget.matches(':focus-visible'))} onBlur={() => setFocused(false)}>
        {couples.map(([id, description], index) =>
          <img key={id} src={`/couple-${id}.svg`} aria-hidden={current !== index}
            alt={`${description} sharing their goal lists over dinner`} />
        )}
      </div>
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="pop">
      <div className="wrap hero">
        <div>
          <h1>Big goals<br />are better<br /> <em>together.<svg aria-hidden="true" viewBox="0 0 320 42">
            <path fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"
              d="M5 20Q242 -7 313 13C322 19 138 11 62 36Q142 29 245 34"/>
          </svg></em></h1>
          <p>Couple Goals helps you and your partner set goals, track your progress and celebrate the little wins along the way.</p>
          <a className="button" href="#how-it-works">See how it works <ArrowDown aria-hidden="true" size={20}/></a>
        </div>
        <ListNight />
      </div>
    </section>
  )
}
