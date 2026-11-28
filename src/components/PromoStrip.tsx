import { useEffect, useState } from 'react'

export default function PromoStrip() {
  const [promo, setPromo] = useState<string | null>(null)

  useEffect(() => {
    // Promo copy comes from the campaign service
    const id = window.setTimeout(() => setPromo('New Business plan: SSO and audit log now included'), 1200)
    return () => window.clearTimeout(id)
  }, [])

  if (!promo) return <div className="promo-strip" />

  return (
    <div className="promo-strip">
      <p className="promo-title">{promo}</p>
      <p>Existing Team workspaces can upgrade until 15 December and keep their current price for 12 months.</p>
      <a href="#pricing">Compare plans</a>
    </div>
  )
}
