import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { PracticeExplorer } from './components/PracticeExplorer'
import { TimelineSection } from './components/TimelineSection'
import { AcademicSection } from './components/AcademicSection'
import { MomentsGallery } from './components/MomentsGallery'
import { Footer } from './components/Footer'

export function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <PracticeExplorer />
        <TimelineSection />
        <AcademicSection />
        <MomentsGallery />
      </main>
      <Footer />
    </div>
  )
}

export default App
