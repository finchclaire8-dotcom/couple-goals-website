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
        <button className="button" type="button" disabled title="Coming soon to Google Play">Get the app</button>
      </div>
    </header>
  )
}
