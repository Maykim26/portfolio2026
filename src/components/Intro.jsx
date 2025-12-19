import { heroDetails, heroStats } from '../constants'
import { handleLink } from '../utils/link'

export default function Intro() {
  const { name, role, intro, readyStatus, location, email, phone, portfolio } = heroDetails

  return (
    <article className="section-card intro-card">
      <div className="intro-header">
        <p className="intro-status-label">Status</p>
        <p className="intro-status">{readyStatus}</p>
        <h1>{name}</h1>
        <p className="intro-role">{role}</p>
        <p className="intro-subtitle">{intro}</p>
      </div>

      <div className="intro-contact">
        <div>
          <p className="intro-label">Contact</p>
          <p>{email}</p>
          <p>{phone}</p>
        </div>
        <div>
          <p className="intro-label">Location</p>
          <p>{location}</p>
        </div>
        <div className="intro-cta">
          <button
            type="button"
            className="primary-action"
            onClick={() => handleLink(portfolio)}
          >
            Portfolio Site
          </button>
        </div>
      </div>

      <div className="hero-stats">
        {heroStats.map((stat) => (
          <div key={stat.label} className="hero-stat">
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </div>
    </article>
  )
}
