import Intro from './Intro'
import About from './About'
import Skill from './Skill'
import Port from './Port'
import Contact from './Contact'

export default function Main() {
  return (
    <main className="site-main">
      <section id="intro">
        <Intro />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="skills">
        <Skill />
      </section>
      <section id="portfolio">
        <Port />
      </section>
      <section id="contact">
        <Contact />
      </section>
    </main>
  )
}
