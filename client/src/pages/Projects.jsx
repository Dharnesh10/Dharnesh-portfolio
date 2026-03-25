import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react'
import MagneticButton from '../components/MagneticButton'

const ProjectCard = ({ project, index, onSpotlight }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    
    const tiltX = (y - centerY) / 20
    const tiltY = (centerX - x) / 20
    
    setTilt({ x: tiltX, y: tiltY })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setIsHovered(false)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      animate={useInView(cardRef) ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
      className={`group relative min-w-[350px] md:min-w-[400px] h-[500px] rounded-2xl transition-all duration-300 cursor-pointer ${
        isHovered ? 'shadow-2xl shadow-violet-500/20' : ''
      }`}
      onClick={() => onSpotlight(project)}
    >
      {/* Gradient Border - Clean and Subtle */}
      <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
        isHovered 
          ? 'bg-gradient-to-r from-violet-500/20 via-cyan-400/20 to-pink-400/20 p-[1px]' 
          : 'bg-white/5'
      }`}>
        {/* Main Content Background */}
        <div className={`absolute inset-[1px] rounded-2xl transition-all duration-300 ${
          isHovered ? 'bg-deepspace/95' : 'bg-deepspace/80'
        } backdrop-blur-sm`} />
      </div>

      {/* Content */}
      <div className="relative h-full p-6 flex flex-col z-10">
        {/* Image Placeholder with Clean Hover Effect */}
        <div className={`w-full h-48 rounded-xl mb-6 overflow-hidden transition-all duration-500 ${
          isHovered ? 'scale-105' : 'scale-100'
        }`}>
          <div className={`w-full h-full flex items-center justify-center text-6xl transition-all duration-500 ${
            isHovered 
              ? 'bg-gradient-to-br from-violet-500/30 to-cyan-400/30' 
              : 'bg-gradient-to-r from-violet-500/20 to-cyan-400/20'
          }`}>
            {project.icon || '🚀'}
          </div>
        </div>

        {/* Title */}
        <h3 className={`text-2xl font-space font-bold mb-2 transition-all duration-300 ${
          isHovered ? 'gradient-text' : 'text-white'
        }`}>
          {project.title}
        </h3>

        {/* Description - Always Visible */}
        <p className="text-[#9CA3AF] text-sm mb-4 flex-1 leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className={`px-3 py-1 rounded-full text-xs transition-all duration-300 ${
                isHovered 
                  ? 'bg-violet-500/20 text-cyan border border-cyan/30' 
                  : 'bg-white/5 text-[#9CA3AF] border border-white/10'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">
          <MagneticButton>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                isHovered
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-white/5 text-[#9CA3AF] hover:bg-white/10'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <Github size={16} />
              <span className="text-sm">Code</span>
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                isHovered
                  ? 'bg-gradient-to-r from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-500/25'
                  : 'bg-gradient-to-r from-violet-500/80 to-cyan-400/80 text-white'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <ExternalLink size={16} />
              <span className="text-sm">Demo</span>
            </a>
          </MagneticButton>
        </div>
      </div>
    </motion.div>
  )
}

const Projects = ({ showPhoto, onSpotlight }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const scrollRef = useRef(null)

  const projects = [
    {
      title: 'Meeting Minutes',
      description: 'A smart platform designed for structured meeting workflows, strict conflict prevention, and real-time attendance tracking. This system ensures zero scheduling conflicts and provides full traceability from creation to completion.',
      tech: ['React', 'Python', 'MongoDB', 'Express'],
      github: 'https://github.com/Dharnesh10/Meeting-Minutes.git',
      demo: 'https://meeting-minutes-red.vercel.app/',
      icon: '📝'
    },
    {
      title: 'Subject and Notes Organizer',
      description: 'A comprehensive platform for organizing and managing academic subjects and notes.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Python'],
      github: 'https://github.com/Dharnesh10/Subject-and-Notes-Organizer.git',
      demo: 'https://demo.com',
      icon: '📚'
    },
    {
      title: 'Department Management System',
      description: 'A comprehensive system for managing student departments and their activities.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      github: 'https://github.com/Dharnesh10/Student-Department-Management-System',
      demo: 'https://dept-management.vercel.app/',
      icon: '🏛️'
    },
  ]

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -500 : 500
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-space font-bold mb-4"
            >
              Featured <span className="gradient-text">Projects</span>
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="w-24 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 mx-auto rounded-full"
            />
          </div>

          {/* Horizontal Scroll Gallery */}
          <div className="relative">
            {/* Navigation Buttons */}
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="text-white" size={20} />
            </button>
            
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="text-white" size={20} />
            </button>

            {/* Projects Container */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide pb-8 px-12"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {projects.map((project, index) => (
                <ProjectCard
                  key={index}
                  project={project}
                  index={index}
                  onSpotlight={onSpotlight}
                />
              ))}
            </div>
          </div>

          {/* Scroll Hint */}
          <div className="text-center mt-8">
            <p className="text-xs text-[#9CA3AF]">
              ← → Drag or use buttons to scroll • Click card for details
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects