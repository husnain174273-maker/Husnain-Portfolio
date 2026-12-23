import Reveal from './Reveal'
import { projects } from '../data/profile'

export default function Projects() {
  return (
    <section className="section" id="work">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Selected work</p>
          <h2>Published apps with mobile, backend, and admin delivery.</h2>
        </Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 120} className="project-card">
              <div className="project-index">0{index + 1}</div>
              <p className="project-category">{project.category}</p>
              <p className="project-dates">{project.dates}</p>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <p className="project-role">Role: {project.role}</p>
              <div className="chip-row">
                {project.stack.map((item) => (
                  <span className="chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {project.links.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
