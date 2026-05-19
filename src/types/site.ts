export interface NavigationItem {
  href: string
  label: string
}

export interface ContactLink {
  label: string
  value: string
  href: string
}

export interface WorkflowStep {
  index: string
  title: string
  description: string
}

export interface HeroContent {
  eyebrow: string
  title: string
  description: string
  primaryCtaLabel: string
  secondaryCtaLabel: string
  panelLabel: string
  panelTitle: string
  panelDescription: string
}

export interface SectionContent {
  eyebrow: string
  title: string
  description: string
}

export interface AboutContent extends SectionContent {
  body: string
  capabilities: string[]
}

export interface WorkflowContent extends SectionContent {
  steps: WorkflowStep[]
}

export interface SiteContent {
  hero: HeroContent
  selectedWorks: SectionContent
  about: AboutContent
  workflow: WorkflowContent
  contact: SectionContent
}
