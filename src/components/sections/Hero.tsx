import { motion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { siteContent } from '../../data/siteContent'
import { Container } from '../ui/Container'

export function Hero() {
  const { hero } = siteContent

  return (
    <section className="hero-section" id="top">
      <div className="hero-backdrop" aria-hidden="true" />
      <Container>
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1>{hero.title}</h1>
          <p>{hero.description}</p>
          <div className="hero-actions">
            <a href="#works" className="primary-link">
              {hero.primaryCtaLabel}
              <ArrowDownRight size={18} />
            </a>
            <a href="#contact" className="secondary-link">
              {hero.secondaryCtaLabel}
            </a>
          </div>
        </motion.div>
        <motion.div
          className="hero-panel"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.1 }}
        >
          <div className="hero-film-card">
            <span>{hero.panelLabel}</span>
            <strong>{hero.panelTitle}</strong>
            <p>{hero.panelDescription}</p>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
