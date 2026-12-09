import resumeData from '../data/resume'

const About: React.FC = () => {
  const { personal, experience, skills } = resumeData

  const stats = [
    { value: '1+', label: 'Years Experience' },
    { value: skills.length, label: 'Technical Skill Categories' },
    { value: experience.length, label: 'Professional Experience' },
  ]

  return (
    <section id="about" className="content-section section-reveal">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">A little about me</p>
          <h2>Curious by nature.</h2>
        </div>
        <div className="about-grid">
          <div className="about-content">
            {personal.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="stats">
              {stats.map((stat) => (
                <div key={stat.label} className="stat">
                  <span className="stat-number">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
