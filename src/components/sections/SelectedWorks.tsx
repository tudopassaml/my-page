import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { siteContent } from '../../data/siteContent'
import { works } from '../../data/works'
import type { WorkItem } from '../../types/work'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { WorkCard } from '../work/WorkCard'

interface SelectedWorksProps {
  onOpen: (work: WorkItem) => void
}

export function SelectedWorks({ onOpen }: SelectedWorksProps) {
  const { selectedWorks } = siteContent
  const featuredWorks = useMemo(() => works.filter((work) => work.featured).concat(works.filter((work) => !work.featured)), [])

  return (
    <section className="content-section works-section" id="works">
      <Container>
        <SectionHeading
          eyebrow={selectedWorks.eyebrow}
          title={selectedWorks.title}
          description={selectedWorks.description}
        />
        <motion.div
          className="works-grid"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          {featuredWorks.map((work) => (
            <WorkCard key={work.id} work={work} onOpen={onOpen} />
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
