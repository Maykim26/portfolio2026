import { skills } from '../constants'

export default function Skill() {
  return (
    <article className="section-card skill-card">
      <h2 className="section-title">Skills</h2>
      <div className="skill-grid">
        {skills.map((skill) => (
          <span key={skill} className="skill-pill">
            {skill}
          </span>
        ))}
      </div>
    </article>
  )
}
