import { experienceTimeline, projectHighlights } from '../constants'

export default function Port() {
  return (
    <article className="section-card port-card">
      <div className="section-title-row">
        <h2 className="section-title">Experience & Work</h2>
      </div>
      <div className="timeline-grid">
        {experienceTimeline.map((experience) => (
          <section key={experience.id} className="experience-card">
            <p className="experience-company">
              {experience.company} · {experience.period}
            </p>
            <h3>{experience.title}</h3>
            <p className="experience-role">{experience.role}</p>
            <p className="experience-summary">{experience.summary}</p>
            <ul className="experience-highlights">
              {experience.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="project-section">
        <p className="project-heading">Additional Focus Areas</p>
        <div className="project-grid">
          {projectHighlights.map((project) => (
            <article key={project.title} className="project-card-secondary">
              <h4>{project.title}</h4>
              <p>{project.details}</p>
            </article>
          ))}
        </div>
      </div>
    </article>
  )
}
