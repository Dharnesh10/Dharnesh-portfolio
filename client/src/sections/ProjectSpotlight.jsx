import React from 'react'
import { motion } from 'framer-motion'
import { X, Github, ExternalLink } from 'lucide-react'

const ProjectSpotlight = ({ project, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        className="relative max-w-4xl w-full glass-panel p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors duration-300"
        >
          <X size={20} />
        </button>

        {/* Content */}
        <h2 className="text-3xl font-space font-bold gradient-text mb-4">
          {project.title}
        </h2>

        {/* Image Placeholder */}
        <div className="w-full h-64 rounded-xl bg-gradient-to-r from-violet-500/20 to-cyan-400/20 mb-6 flex items-center justify-center text-8xl">
          🖼️
        </div>

        <p className="text-[#9CA3AF] text-lg mb-6">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-4 py-2 rounded-full bg-white/5 text-cyan border border-cyan/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-300"
          >
            <Github size={20} />
            <span>View Code</span>
          </a>

          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-violet-500 to-cyan-400 text-white"
          >
            <ExternalLink size={20} />
            <span>Live Demo</span>
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProjectSpotlight