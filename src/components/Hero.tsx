import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react'
import resumeData from '../data/resume'

const Hero: React.FC = () => {
  const { personal } = resumeData

  return (
    <section id="home" className="hero-section section-reveal">
      <div className="hero-layout">
        <div className="hero-copy">
          <h1>
            Full Stack
            <span>Developer</span>
          </h1>
          <p className="hero-intro">{personal.heroIntro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore selected work
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
            <a
              className="button button-quiet"
              href={`mailto:${personal.contact.email}`}
            >
              Let&apos;s talk
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <MapPin size={15} aria-hidden="true" />
              {personal.address}
            </span>
            <a href={personal.contact.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <figure className="hero-image-card">
          <img src="/assets/Pavan1.webp" alt={personal.name} />
        </figure>
      </div>
    </section>
  )
}

export default Hero
