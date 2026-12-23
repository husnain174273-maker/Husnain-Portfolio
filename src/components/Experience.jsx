import Reveal from './Reveal'
import { experience, profile } from '../data/profile'

export default function Experience() {
  return (
    <section className="section section-alt" id="experience">
      <div className="container experience-grid">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2>Hands-on delivery across mobile apps and admin systems.</h2>
        </Reveal>
        <div className="experience-list">
          {experience.map((item) => (
            <Reveal key={item.role} className="experience-card">
              <p className="project-category">{item.focus}</p>
              <h3>{item.role}</h3>
              <p>{item.summary}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal delay={80} className="experience-card">
            <p className="project-category">Education</p>
            <h3>{profile.education.degree}</h3>
            <p>
              {profile.education.school} · {profile.education.years}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
