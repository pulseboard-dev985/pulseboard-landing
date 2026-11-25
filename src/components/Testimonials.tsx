const quotes = [
  {
    text: 'We dropped our Monday status meeting. The weekly report answers the questions before anyone asks.',
    role: 'Engineering lead, 40-person product team',
    image: '/images/testimonial-1.png',
  },
  {
    text: 'Support response times went from a spreadsheet nobody trusted to one chart everyone checks.',
    role: 'Head of support, B2B software company',
    image: '/images/testimonial-2.png',
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials">
      <h2>Teams that stopped copy-pasting</h2>
      <div className="testimonial-grid">
        {quotes.map((q) => (
          <figure key={q.role} className="testimonial">
            <img src={q.image} alt="Customer dashboard" />
            <blockquote>{q.text}</blockquote>
            <figcaption>{q.role}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
