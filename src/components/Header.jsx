import { heroDetails } from '../constants'
import { smoothScroll } from '../utils/smooth'

const sections = [
  { label: 'Intro', target: 'intro' },
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Portfolio', target: 'portfolio' },
  { label: 'Contact', target: 'contact' },
]

export default function Header({ accent }) {
  return (
    <header className="site-header">
      <div className="hero-kicker">
        <span>👋 Hey, I’m</span>
        <strong>{heroDetails.name}</strong>
      </div>
      <p className="hero-role">{heroDetails.role}</p>
      <p className="hero-location">{heroDetails.location}</p>
      <nav className="site-nav">
        {sections.map((section) => (
          <button
            key={section.target}
            type="button"
            className="nav-link"
            onClick={() => smoothScroll(section.target)}
          >
            {section.label}
          </button>
        ))}
      </nav>
      <button
        type="button"
        className="primary-action"
        style={{ borderColor: accent, color: accent }}
        onClick={() => smoothScroll('portfolio')}
      >
        {heroDetails.action}
      </button>
    </header>
  )
}
