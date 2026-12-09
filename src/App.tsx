import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import IntroAnimation from './components/IntroAnimation'

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [introComplete, setIntroComplete] = useState(false)

  useEffect(() => {
    if (!introComplete) return

    const sections = document.querySelectorAll<HTMLElement>('.section-reveal')

    if (typeof IntersectionObserver === 'undefined') {
      sections.forEach((section) => section.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [introComplete])

  return (
    <div className="app-shell">
      <IntroAnimation onComplete={() => setIntroComplete(true)} />
      {introComplete && (
        <div className="portfolio-wrapper">
          <Header scrolled={scrolled} setScrolled={setScrolled} />
          <main id="main" className="site-main" tabIndex={-1}>
            <Hero />
            <Projects />
            <Experience />
            <Skills />
            <About />
            <Contact />
            <section id="resume" className="resume-section section-reveal">
              <div className="container resume-panel">
                <div>
                  <p className="eyebrow">Take the next step</p>
                  <h2>Want the full story?</h2>
                  <p>
                    Download my resume for a concise overview of my experience,
                    education, and skills.
                  </p>
                </div>
                <a
                  href="/Resume.pdf"
                  download
                  className="button button-primary"
                  aria-label="Download resume PDF"
                >
                  Download resume
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </section>
          </main>
          <Footer />
        </div>
      )}
    </div>
  )
}

export default App
