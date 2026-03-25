import React from 'react'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Code2, 
  Database, 
  Cpu, 
  GitBranch, 
  Award,
  Briefcase,
  Users,
  Star
} from 'lucide-react'

const About = ({ showPhoto }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const stats = [
    { icon: Briefcase, value: '5+', label: 'Projects Built', color: 'from-violet-500 to-cyan-400' },
    { icon: Code2, value: '10+', label: 'Technologies', color: 'from-cyan-400 to-pink-400' },
    { icon: Users, value: '3+', label: 'Years Coding', color: 'from-pink-400 to-violet-500' },
    { icon: Star, value: '250+', label: 'LeetCode Problems', color: 'from-violet-500 to-pink-400' },
  ]

  const techBadges = [
    'React', 'Node.js', 'Python', 'JavaScript', 'Java', 'Git', 'GitHub',
    'MongoDB', 'Express', 'SQL'
  ]

  return (
    <section id="about" className="relative py-32 overflow-hidden">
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
              About <span className="gradient-text">Me</span>
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="w-24 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 mx-auto rounded-full"
            />
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Description */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              {showPhoto && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={isInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.5 }}
                  className="mb-8"
                >
                  <div className="w-48 h-48 rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-400 p-1">
                    <div className="w-full h-full rounded-2xl bg-deepspace flex items-center justify-center text-8xl">
                      👤
                    </div>
                  </div>
                </motion.div>
              )}

              <p className="text-lg text-[#9CA3AF] leading-relaxed">
                I'm a passionate full-stack developer with a keen eye for creating 
                immersive and interactive web experiences. With hands on
                experience in the web development space, I specialize in building cutting-edge 
                applications that push the boundaries of what's possible on the web.
              </p>

              <p className="text-lg text-[#9CA3AF] leading-relaxed">
                My journey in tech started with a curiosity for how things work, 
                and evolved into a career focused on creating solutions that 
                make a difference. I believe in writing clean, maintainable code 
                and creating experiences that users love.
              </p>

              {/* Floating Tech Badges */}
              <div className="flex flex-wrap gap-3 mt-8">
                {techBadges.map((tech, index) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + index * 0.05 }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="px-4 py-2 rounded-full glass-panel text-sm font-medium text-cyan border border-cyan/20 hover:border-cyan/40 transition-all duration-300"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Right Column - Stats */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-2 gap-6"
            >
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="glass-panel p-6 text-center group cursor-pointer"
                  >
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${stat.color} p-3 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-full h-full text-white" />
                    </div>
                    <h3 className="text-3xl font-bold gradient-text mb-2">{stat.value}</h3>
                    <p className="text-[#9CA3AF] text-sm">{stat.label}</p>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          {/* Animated Icons Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-16 flex justify-center gap-8"
          >
            {[Code2, Database, Cpu, GitBranch].map((Icon, index) => (
              <motion.div
                key={index}
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  delay: index * 0.2
                }}
                className="text-cyan/30 hover:text-cyan transition-colors duration-300"
              >
                <Icon size={40} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
    </section>
  )
}

export default About