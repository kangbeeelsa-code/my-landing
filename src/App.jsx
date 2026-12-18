import { useLayoutEffect, useState } from 'react'
import './App.css'
import { content } from './content.js'
import Waitlist from './components/Waitlist.jsx'

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
    </span>
  )
}

function SectionHeading({ eyebrow, title, description, centered = true }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(() =>
    window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label={content.navigation.homeLabel}>
            <BrandMark />
            <span>{content.brand.name}</span>
          </a>
          <nav className="site-nav" aria-label={content.navigation.ariaLabel}>
            {content.navigation.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? content.theme.switchToLight : content.theme.switchToDark}
            onClick={() => setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')}
          >
            <span aria-hidden="true">
              {theme === 'dark' ? content.theme.lightIcon : content.theme.darkIcon}
            </span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow">
                <span className="eyebrow-dot" />
                {content.hero.eyebrow}
              </p>
              <h1>
                {content.hero.title.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="button button-primary" href={content.hero.buttonHref}>
                {content.hero.buttonLabel}
                <span aria-hidden="true">↗</span>
              </a>
              <p className="hero-note">{content.hero.note}</p>
            </div>

            <div className="hero-art" aria-hidden="true">
              <div className="hero-art-orbit orbit-one" />
              <div className="hero-art-orbit orbit-two" />
              <div className="hero-sticker sticker-top">{content.hero.artLabels.top}</div>
              <div className="hero-sticker sticker-side">{content.hero.artLabels.side}</div>
              <div className="grocery-card">
                <div className="grocery-card-top">
                  <span className="grocery-card-dot" />
                  <span className="grocery-card-caption">{content.hero.artLabels.cardCaption}</span>
                  <span className="grocery-card-menu">•••</span>
                </div>
                <div className="produce-illustration">
                  <span className="produce-leaf leaf-one" />
                  <span className="produce-leaf leaf-two" />
                  <span className="produce-body" />
                  <span className="produce-face">☺</span>
                </div>
                <div className="grocery-card-bottom">
                  <span>{content.hero.artLabels.product}</span>
                  <strong>{content.hero.artLabels.quantity}</strong>
                </div>
                <div className="share-meter">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <p className="share-caption">{content.hero.artLabels.shareCaption}</p>
              </div>
              <div className="hero-sparkle sparkle-one">✳</div>
              <div className="hero-sparkle sparkle-two">✦</div>
              <div className="hero-sparkle sparkle-three">✳</div>
            </div>
          </div>
          <div className="hero-bottom page-width">
            <span>{content.hero.bottomNote}</span>
            <span className="hero-bottom-line" />
            <span>{content.hero.bottomTag}</span>
          </div>
        </section>

        <section className="pain-section section-pad" id="concerns">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.pain.eyebrow}
              title={content.pain.title}
            />
            <div className="pain-grid">
              {content.pain.cards.map((card, index) => (
                <article className={`pain-card pain-card-${index + 1}`} key={card.title}>
                  <div className="pain-card-top">
                    <span className="card-icon" aria-hidden="true">{card.icon}</span>
                    <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="card-decoration" aria-hidden="true">{card.decoration}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="steps-section section-pad" id="how-it-works">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.steps.eyebrow}
              title={content.steps.title}
              description={content.steps.description}
            />
            <div className="steps-grid">
              {content.steps.items.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <div className="step-visual">
                    <span className={`step-icon step-icon-${index + 1}`} aria-hidden="true">
                      {step.icon}
                    </span>
                    <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  {index < content.steps.items.length - 1 && (
                    <span className="step-connector" aria-hidden="true">→</span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
            />
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="benefits-section section-pad" id="benefits">
          <div className="page-width">
            <SectionHeading
              eyebrow={content.benefits.eyebrow}
              title={content.benefits.title}
            />
            <div className="benefit-grid">
              {content.benefits.cards.map((card) => (
                <article className="benefit-card" key={card.title}>
                  <span className={`benefit-icon ${card.iconClass}`} aria-hidden="true">
                    {card.icon}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="launch-section section-pad" id="launch">
          <div className="launch-card page-width">
            <div className="launch-decoration launch-decoration-one" aria-hidden="true" />
            <div className="launch-decoration launch-decoration-two" aria-hidden="true" />
            <div className="launch-content">
              <span className="launch-badge">
                <span className="eyebrow-dot" />
                {content.launch.badge}
              </span>
              <SectionHeading
                centered={false}
                title={content.launch.title}
                description={content.launch.description}
              />
            </div>
            <span className="launch-illustration" aria-hidden="true">{content.launch.illustration}</span>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="brand footer-brand" href="#home">
            <BrandMark />
            <span>{content.brand.name}</span>
          </a>
          <p>{content.footer.copy}</p>
          <a className="footer-top-link" href="#home">
            {content.footer.backToTop}
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  )
}

export default App
