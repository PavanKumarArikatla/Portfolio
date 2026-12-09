import { useEffect, useState } from 'react'
import resumeData from '../data/resume'

interface HeaderProps {
  scrolled: boolean
  setScrolled: (scrolled: boolean) => void
}

const navigationLinks = [
  { href: '#projects', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
]

export default function Header({ scrolled, setScrolled }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { personal } = resumeData

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [setScrolled])

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">PA</span>
          <span className="brand-name">{personal.name}</span>
        </a>

        <button
          className={`menu-toggle ${mobileMenuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`primary-navigation ${mobileMenuOpen ? 'is-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigationLinks.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a
            className="header-contact"
            href="#contact"
            onClick={closeMenu}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  )
}
