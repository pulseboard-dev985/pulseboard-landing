const features = [
  {
    title: 'One source of truth',
    text: 'Connect Jira-style trackers, help desks and CSV exports. Pulseboard keeps one tidy model of your team.',
    image: '/images/feature-1.png',
  },
  {
    title: 'Weekly health reports',
    text: 'Every Monday, leads get a short report on throughput, blockers and response times.',
    image: '/images/feature-2.png',
  },
  {
    title: 'Alerts that respect focus',
    text: 'Only the changes that matter, batched twice a day instead of a stream of pings.',
    image: '/images/feature-3.png',
  },
]

export default function Features() {
  return (
    <section id="features" className="features">
      <h2>Everything a team lead needs on Monday morning</h2>
      <div className="feature-grid">
        {features.map((f) => (
          <article key={f.title} className="feature-card">
            <img src={f.image} alt="" width={800} height={533} loading="lazy" />
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
