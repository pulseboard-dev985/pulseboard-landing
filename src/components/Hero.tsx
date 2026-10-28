export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">New: weekly team health reports</p>
        <h1>Team analytics without the spreadsheet chaos</h1>
        <p className="hero-subtitle">
          Pulseboard pulls your project, support and sprint data into one calm dashboard, so leads spend
          Monday morning deciding instead of copy-pasting.
        </p>
        <div className="hero-actions">
          <a className="btn" href="#pricing">
            Start free trial
          </a>
          <a className="btn btn-ghost" href="#demo">
            Book a demo
          </a>
        </div>
      </div>
      <div className="hero-media">
        <img
          src="/images/hero-dashboard.jpg"
          alt="Pulseboard dashboard preview"
          width={1200}
          height={750}
          fetchPriority="high"
        />
      </div>
    </section>
  )
}
