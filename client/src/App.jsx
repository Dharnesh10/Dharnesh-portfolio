import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import ParticleBackground from './components/ParticleBackground'
import PhotoToggle from './components/PhotoToggle'
import Hero from './pages/Hero'
import About from './pages/About'
import Skills from './pages/Skills'
import Projects from './pages/Projects'
import Timeline from './pages/Timeline'
import Contact from './pages/Contact'
import ProjectSpotlight from './sections/ProjectSpotlight'

function App() {
  const [showPhoto, setShowPhoto] = useState(false)
  const [spotlightProject, setSpotlightProject] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000)
  }, [])

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-midnight">
        <motion.div
          initial={{ scale: 0, rotate: 0 }}
          animate={{ scale: 1, rotate: 360 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-24 h-24 rounded-full border-4 border-violet border-t-cyan animate-spin"
        />
      </div>
    )
  }

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <PhotoToggle showPhoto={showPhoto} setShowPhoto={setShowPhoto} />
      <ParticleBackground />
      
      <AnimatePresence>
        {spotlightProject && (
          <ProjectSpotlight 
            project={spotlightProject} 
            onClose={() => setSpotlightProject(null)} 
          />
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <Navbar showPhoto={showPhoto} />
        
        <main className="relative">
          <Hero showPhoto={showPhoto} />
          <About showPhoto={showPhoto} />
          <Skills showPhoto={showPhoto} />
          <Projects 
            showPhoto={showPhoto} 
            onSpotlight={setSpotlightProject}
          />
          <Timeline showPhoto={showPhoto} />
          <Contact showPhoto={showPhoto} />
        </main>
      </div>
    </>
  )
}

export default App