import resumeData from '../data/resume'
import { Calendar } from 'lucide-react'


const Experience: React.FC = () => {
  const { experience } = resumeData

  return (
    <section id="experience" className="content-section section-reveal">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Career</p>
          <h2>Experience</h2>
          <p className="section-description">
          My work history and the key achievements I have delivered during my career.
          </p>
        </div>
        <div className="experience-grid">
          {experience.map((exp, index) => (
            <div
              key={`${exp.company}-${exp.role}`}
              className="experience-card fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="experience-header">
                <div>
                  <h3 className="experience-company">{exp.company}</h3>
                  <p className="experience-role">
                    {exp.role}
                    {'location' in exp && exp.location
                      ? ` | ${exp.location}`
                      : ''}
                  </p>
                </div>
                <span className="experience-period">
                  <Calendar size={16} />
                  {exp.period}
                </span>
              </div>
              <ul className="experience-achievements">
                {exp.achievements.map((achievement, i) => (
                  <li key={i}>{achievement}</li>
                ))}
              </ul>
              <div className="experience-tech">
                {exp.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
