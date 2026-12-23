import Reveal from './Reveal'
import { skillGroups } from '../data/profile'

export default function Skills() {
  return (
    <section className="section section-alt" id="skills">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Skills</p>
          <h2>The stack I use to ship mobile, web, and AI products.</h2>
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 90} className="skill-card">
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <span>{item.name}</span>
                    <small>{item.level}</small>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
