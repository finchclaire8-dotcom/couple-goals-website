const features = [
  {
    title: 'Personal and shared lists',
    description: 'Connect with your Goal Buddy and switch between your own goals, your partner’s and the ones you share.',
    image: '/together-list.png', alt: 'The Together tab shows ten shared goals, including creating a dream bedroom.',
  },
  {
    title: 'Small steps',
    description: 'Turn “redo the bedroom” into a checklist, from agreeing a budget to choosing paint colours.',
    image: '/bedroom-checklist.png', alt: 'Three of seven steps ticked off for the dream bedroom, with painting the walls up next.',
  },
  {
    title: 'Progress at a glance',
    description: 'Tick off each step and see how far you’ve come before your next List Night. Choose light or dark mode on your phone, tablet or desktop.',
    image: '/shared-progress.png', alt: 'The progress bar in light mode shows six of ten goals complete, with 106 days left.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="dark" aria-labelledby="features-title">
      <div className="wrap">
        <h2 id="features-title">Yours, mine and ours</h2>
        <div className="feature-examples">
          {features.map(({ title, description, image, alt }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
              <img loading="lazy" src={image} alt={alt} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
