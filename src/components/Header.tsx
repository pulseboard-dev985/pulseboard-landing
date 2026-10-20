export default function Header() {
  return (
    <header className="site-header">
      <a className="logo" href="/">
        Pulseboard
      </a>
      <nav>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a className="btn btn-small" href="#pricing">
          Sign up
        </a>
      </nav>
    </header>
  )
}
