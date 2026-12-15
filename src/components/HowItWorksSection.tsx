import { CalendarHeart, ListChecks, MessagesSquare, PartyPopper } from 'lucide-react'

const steps = [
  [CalendarHeart, 'Pick a List Night', 'Choose a date to talk about the year ahead. You can start any time of year.'],
  [ListChecks, 'Make your lists', 'Write down what you each want to try. Over dinner, swap lists and pick a few goals to share.'],
  [MessagesSquare, 'Check in together', 'Break each goal into small steps in Couple Goals. Once a month, see what’s working and adjust your plans.'],
  [PartyPopper, 'Celebrate your wins', 'On your next List Night, look back at what you did together before making new plans.']
] as const

export function HowItWorksSection() {
  return <section className="blush" id="how-it-works">
    <div className="wrap">
      <h2>How it works</h2>
      <ol>{steps.map(([Icon, title, text]) =>
        <li key={title}><Icon aria-hidden="true" size={34}/><h3>{title}</h3><p>{text}</p></li>
      )}</ol>
    </div>
  </section>
}
