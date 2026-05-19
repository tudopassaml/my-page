import { siteContent } from '../../data/siteContent'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function Workflow() {
  const { workflow } = siteContent

  return (
    <section className="content-section workflow-section">
      <Container>
        <SectionHeading
          eyebrow={workflow.eyebrow}
          title={workflow.title}
          description={workflow.description}
        />
        <div className="workflow-grid">
          {workflow.steps.map((step) => (
            <article key={step.index} className="workflow-card">
              <span>{step.index}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
