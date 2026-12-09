import { ArrowUpRight } from 'lucide-react'
import resumeData from '../data/resume'

const year = new Date().getFullYear()

const Footer: React.FC = () => {
  const { personal } = resumeData

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">PA</span>
          <span className="brand-name">{personal.name}</span>
        </a>
        <p className="footer-copy">
          &copy; {year} {personal.name}
        </p>
        <div className="footer-links">
          <a href={personal.contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
