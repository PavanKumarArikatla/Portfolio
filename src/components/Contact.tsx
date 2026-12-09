import { ArrowUpRight, Link2, Mail, MapPin, Phone } from 'lucide-react'
import resumeData from '../data/resume'

const Contact: React.FC = () => {
  const { personal } = resumeData

  return (
    <section id="contact" className="contact-section section-reveal">
      <div className="container contact-panel">
        <div className="contact-copy">
          <p className="eyebrow">Get in touch</p>
          <h2>Let&apos;s build something useful.</h2>
          <p>
            Have a project or opportunity in mind? I&apos;d be glad to hear from you.
          </p>
        </div>
        <div className="contact-links">
          <a href={`mailto:${personal.contact.email}`}>
            <Mail size={18} aria-hidden="true" />
            {personal.contact.email}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={`tel:${personal.contact.phone}`}>
            <Phone size={18} aria-hidden="true" />
            {personal.contact.phone}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a href={personal.contact.linkedin} target="_blank" rel="noopener noreferrer">
            <Link2 size={18} aria-hidden="true" />
            LinkedIn
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <span className="contact-location">
            <MapPin size={16} aria-hidden="true" />
            {personal.address}
          </span>
        </div>
      </div>
    </section>
  )
}

export default Contact
