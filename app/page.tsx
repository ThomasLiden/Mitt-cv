import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AboutSection from '@/components/AboutSection'
import SkillsSection from '@/components/SkillsSection'
import ProjectsGrid from '@/components/ProjectsGrid'
import Timeline from '@/components/Timeline'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsGrid />
      <Timeline />
      <ContactSection />
      <Footer />
    </main>
  )
}

