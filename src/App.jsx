import { useEffect, useState } from 'react'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

const THEME_STORAGE_KEY = 'hankki-landing-theme'

function readThemePreference() {
  const systemTheme =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'

  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return { theme: savedTheme, storageError: false }
    }
    return { theme: systemTheme, storageError: false }
  } catch {
    return { theme: systemTheme, storageError: true }
  }
}

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [themeState, setThemeState] = useState(readThemePreference)
  const { theme, storageError } = themeState

  useEffect(() => {
    document.title = content.documentTitle
  }, [])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
      setThemeState({ theme: nextTheme, storageError: false })
    } catch {
      setThemeState({ theme: nextTheme, storageError: true })
    }
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={content.brand}>
          <span className="brand-mark" aria-hidden="true">{content.brandMark}</span>
          <span>{content.brand}</span>
        </a>
        <div className="header-actions">
          <nav className="site-nav" aria-label={content.navigationLabel}>
            {content.navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? content.theme.lightLabel : content.theme.darkLabel}
          >
            <span aria-hidden="true">
              {theme === 'dark' ? content.theme.lightIcon : content.theme.darkIcon}
            </span>
            <span>{theme === 'dark' ? content.theme.lightLabel : content.theme.darkLabel}</span>
          </button>
        </div>
      </header>
      {storageError && (
        <p className="theme-storage-error" role="status">
          {content.theme.storageError}
        </p>
      )}

      <main>
        <section className="hero-section" id={content.hero.id}>
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="text-link" href="#waitlist">
              {content.waitlist.heroLink}
              <span aria-hidden="true">{content.arrow}</span>
            </a>
          </div>
          <div className="meal-art" aria-label={content.hero.visualLabel}>
            <div className="meal-sun" />
            <div className="meal-card">
              <p className="meal-label">{content.hero.visualLabel}</p>
              <div className="meal-bowl" aria-hidden="true">
                {content.hero.meal.map((item, index) => (
                  <span className={`meal-item meal-item-${index + 1}`} key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <p className="meal-note">{content.hero.visualNote}</p>
            </div>
            <span className="sparkle sparkle-one" aria-hidden="true">✦</span>
            <span className="sparkle sparkle-two" aria-hidden="true">✳</span>
          </div>
        </section>

        <section className="content-section concerns-section" id={content.concerns.id}>
          <SectionHeading eyebrow={content.concerns.eyebrow} title={content.concerns.title} />
          <div className="card-grid">
            {content.concerns.cards.map((card) => (
              <article className="info-card concern-card" key={card.title}>
                <span className="card-icon" aria-hidden="true">{card.icon}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section benefits-section" id={content.benefits.id}>
          <SectionHeading
            eyebrow={content.benefits.eyebrow}
            title={content.benefits.title}
            description={content.benefits.description}
          />
          <div className="card-grid">
            {content.benefits.cards.map((card) => (
              <article className="info-card benefit-card" key={card.title}>
                <span className="card-icon" aria-hidden="true">{card.icon}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section steps-section" id={content.howItWorks.id}>
          <SectionHeading
            eyebrow={content.howItWorks.eyebrow}
            title={content.howItWorks.title}
          />
          <ol className="steps-list">
            {content.howItWorks.steps.map((step) => (
              <li className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="content-section faq-section" id={content.faq.id}>
          <SectionHeading eyebrow={content.faq.eyebrow} title={content.faq.title} />
          <div className="faq-list">
            {content.faq.questions.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="updates-section" id={content.updates.id}>
          <div className="updates-decoration" aria-hidden="true">✿</div>
          <SectionHeading
            eyebrow={content.updates.eyebrow}
            title={content.updates.title}
            description={content.updates.description}
          />
        </section>
        <Waitlist />
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark" aria-hidden="true">{content.brandMark}</span>
          <span>{content.brand}</span>
        </a>
        <p>{content.footer}</p>
      </footer>
    </div>
  )
}

export default App
