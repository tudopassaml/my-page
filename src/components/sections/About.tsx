import { siteContent } from '../../data/siteContent'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function About() {
  const { about } = siteContent

  return (
    <section className="content-section" id="about">
      <Container>
        <SectionHeading
          eyebrow={about.eyebrow}
          title={about.title}
          description={about.description}
        />
        <div className="about-grid">
          <p>{about.body}</p>
          <div className="capability-list">
            {about.capabilities.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
