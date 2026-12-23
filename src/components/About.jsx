import Reveal from './Reveal'
import { profile } from '../data/profile'

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2>A developer focused on clear, reliable mobile products.</h2>
        </Reveal>
        <Reveal delay={120} className="about-copy">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="about-facts">
            <div>
              <span>Education</span>
              <strong>{profile.education.degree}</strong>
              <p>
                {profile.education.school}
                <br />
                {profile.education.years}
              </p>
            </div>
            <div>
              <span>Based in</span>
              <strong>{profile.location}</strong>
              <p>{profile.availability}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
