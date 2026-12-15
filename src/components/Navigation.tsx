export function Navigation() {
  return (
    <header id="top">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap bar">
        <a href="#top"><img width="210" src="/couple-goals.svg" alt="Couple Goals home" /></a>
        <nav aria-label="Main">
          <a href="#how-it-works">How it works</a>
          <a href="#stories">Our story</a>
          <a href="#features">Features</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a className="button" href="#planner">Plan a List Night</a>
      </div>
    </header>
  )
}
