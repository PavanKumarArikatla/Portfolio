import resumeData from '../data/resume'
import {
  Code2,
  Cloud,
  Server,
  Brain,
} from 'lucide-react'


const Skills: React.FC = () => {
  const { skills } = resumeData

  const categoryIcons: Record<string, React.ReactNode> = {
    'Languages': <Code2 size={20} />,
    'Frontend': <Code2 size={20} />,
    'Backend': <Server size={20} />,
    'Cloud & AWS': <Cloud size={20} />,
    'AI-Assisted Development': <Brain size={20} />,
    'Tools & Platforms': <Code2 size={20} />,
  }

  return (
    <section id="skills" className="content-section section-reveal">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Toolkit</p>
          <h2>Technical skills</h2>
          <p className="section-description">
            Technologies and tools I use to build thoughtful, reliable web applications.
          </p>
        </div>
        <div className="skills-container">
          {skills.map((category, index) => (
            <div
              key={category.name}
              className="skill-category fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-category-title">
                {categoryIcons[category.name] || <Code2 size={20} />}
                {category.name}
              </div>
              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
