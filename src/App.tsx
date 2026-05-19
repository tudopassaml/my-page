import { useMemo, useState } from 'react'
import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Hero } from './components/sections/Hero'
import { SelectedWorks } from './components/sections/SelectedWorks'
import { Workflow } from './components/sections/Workflow'
import { WorkModal } from './components/work/WorkModal'
import { works } from './data/works'
import type { WorkItem } from './types/work'

function App() {
  const [activeWorkId, setActiveWorkId] = useState<string | null>(null)

  const activeWork = useMemo(
    () => works.find((work) => work.id === activeWorkId) ?? null,
    [activeWorkId],
  )

  const openWork = (work: WorkItem) => setActiveWorkId(work.id)
  const closeWork = () => setActiveWorkId(null)

  return (
    <div className="page-shell">
      <Header />
      <main>
        <Hero />
        <SelectedWorks onOpen={openWork} />
        <About />
        <Workflow />
        <Contact />
      </main>
      <Footer />
      <WorkModal work={activeWork} onClose={closeWork} />
    </div>
  )
}

export default App
