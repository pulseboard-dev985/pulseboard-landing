const plans = [
  { name: 'Starter', price: '€0', note: 'Up to 5 people', items: ['1 workspace', 'Weekly report', 'CSV import'] },
  { name: 'Team', price: '€12', note: 'per person / month', items: ['Unlimited workspaces', 'Alerts', 'Integrations'], featured: true },
  { name: 'Business', price: '€24', note: 'per person / month', items: ['SSO included', 'Audit log included', 'Priority support', 'Dedicated onboarding'] },
]

export default function Pricing() {
  return (
    <section id="pricing" className="pricing">
      <h2>Pricing that grows with your team</h2>
      <div className="plan-grid">
        {plans.map((p) => (
          <div key={p.name} className={p.featured ? 'plan plan-featured' : 'plan'}>
            <h3>{p.name}</h3>
            <p className="price">{p.price}</p>
            <p className="price-note">{p.note}</p>
            <ul>
              {p.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <a className="btn" href="#signup">
              Choose {p.name}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
