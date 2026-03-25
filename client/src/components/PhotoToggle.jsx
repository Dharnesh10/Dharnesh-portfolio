import React from 'react'
import { motion } from 'framer-motion'

const PhotoToggle = ({ showPhoto, setShowPhoto }) => {
  return (
    <motion.button
      initial={{ x: 100 }}
      animate={{ x: 0 }}
      transition={{ delay: 1 }}
      onClick={() => setShowPhoto(!showPhoto)}
      className="fixed bottom-8 right-8 z-50 px-6 py-3 rounded-full bg-gradient-to-r from-violet-500/20 to-cyan-500/20 backdrop-blur-lg border border-white/10 text-white font-medium flex items-center gap-2 group hover:scale-110 transition-all duration-300"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className={`w-3 h-3 rounded-full ${showPhoto ? 'bg-cyan' : 'bg-pink'} animate-pulse`} />
      <span className="text-sm">{showPhoto ? 'Hide' : 'Show'} Photo</span>
      <motion.div
        animate={{ rotate: showPhoto ? 180 : 0 }}
        transition={{ duration: 0.3 }}
        className="text-xl"
      >
        {showPhoto ? '👤' : '🔒'}
      </motion.div>
    </motion.button>
  )
}

export default PhotoToggle