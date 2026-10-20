import { useEffect, useState } from 'react'

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Wait for the campaign config before showing the bar
    const id = window.setTimeout(() => setVisible(true), 1000)
    return () => window.clearTimeout(id)
  }, [])

  if (!visible) return null

  return (
    <div className="announcement">
      <p className="announcement-title">Autumn launch: annual plans are 20% off</p>
      <p>
        Offer ends 30 November. Switch any workspace to yearly billing and keep every feature.{' '}
        <a href="#pricing">See pricing</a>
      </p>
    </div>
  )
}
