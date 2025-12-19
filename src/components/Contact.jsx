import { contactLinks, education, trainings } from '../constants'
import { handleLink } from '../utils/link'

export default function Contact() {
  return (
    <article className="section-card contact-card">
      <div className="section-title-row">
        <h2 className="section-title">Contact & Learning</h2>
      </div>
      <div className="contact-list">
        {contactLinks.map((link) => (
          <button
            key={link.label}
            type="button"
            className="contact-row"
            onClick={() => link.action && handleLink(link.action)}
          >
            <div>
              <span className="contact-label">{link.label}</span>
              <p className="contact-value">{link.value}</p>
            </div>
            {link.action && <span className="contact-cta">↗</span>}
          </button>
        ))}
      </div>

      <div className="education-section">
        <h3 className="mini-heading">Education</h3>
        <div className="education-grid">
          {education.map((item) => (
            <article key={item.institution} className="education-card">
              <p className="education-institution">{item.institution}</p>
              <p className="education-degree">{item.degree}</p>
              <p className="education-period">{item.period}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="training-section">
        <h3 className="mini-heading">Training</h3>
        <div className="training-grid">
          {trainings.map((item) => (
            <article key={item.title} className="training-card">
              <p className="training-title">{item.title}</p>
              <p className="training-period">{item.period}</p>
              <p className="training-detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </article>
  )
}
