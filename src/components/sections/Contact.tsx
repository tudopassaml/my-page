import { contactLinks } from '../../data/siteConfig'
import { siteContent } from '../../data/siteContent'
import { Container } from '../ui/Container'
import { SectionHeading } from '../ui/SectionHeading'

export function Contact() {
  const { contact } = siteContent

  return (
    <section className="content-section contact-section" id="contact">
      <Container>
        <SectionHeading
          eyebrow={contact.eyebrow}
          title={contact.title}
          description={contact.description}
        />
        <div className="contact-list">
          {contactLinks.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              <span>{link.label}</span>
              <strong>{link.value}</strong>
            </a>
          ))}
        </div>
      </Container>
    </section>
  )
}
