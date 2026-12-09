import { ArrowUpRight } from 'lucide-react'
import resumeData from '../data/resume'

const Projects: React.FC = () => {
  const { projects } = resumeData

  return (
    <section id="projects" className="content-section section-reveal">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2>Projects with purpose.</h2>
          <p className="section-description">
            A few examples of the products and experiences I&apos;ve helped build.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            const highlights =
              'highlights' in project ? project.highlights ?? [] : []
            const status = 'status' in project ? project.status : undefined

            return (
              <article
                className={`project-card fade-in-up ${highlights.length ? 'is-featured' : ''}`}
                id={project.name === 'UOMO' ? 'uomo' : undefined}
                key={project.name}
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                <div className="project-card-main">
                  <div className="project-card-heading">
                    <span className="project-number">0{index + 1}</span>
                    {status && <span className="project-status">{status}</span>}
                  </div>
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags" aria-label={`${project.name} technologies`}>
                    {project.tags.map((tag) => (
                      <span className="project-tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit live site
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Source code
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                {highlights.length > 0 && (
                  <div className="project-card-highlights">
                    <p className="eyebrow">Areas of contribution</p>
                    <ul>
                      {highlights.map((highlight, highlightIndex) => (
                        <li key={highlight}>
                          <span>{String(highlightIndex + 1).padStart(2, '0')}</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
