import { aboutParagraphs, approachHighlights } from '../constants'

export default function About() {
  return (
    <article className="section-card about-card">
      <div className="section-title-row">
        <h2 className="section-title">About</h2>
      </div>
      <div className="about-paragraphs">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="approach-grid">
        {approachHighlights.map((item) => (
          <div key={item} className="approach-item">
            <p>{item}</p>
          </div>
        ))}
      </div>
    </article>
  )
}
