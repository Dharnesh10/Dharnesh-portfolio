import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, Briefcase, Award, Star } from 'lucide-react'

const TimelineItem = ({ item, index, isLast }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  const getIcon = (type) => {
    switch (type) {
      case 'education':
        return <GraduationCap className="text-cyan" />
      case 'work':
        return <Briefcase className="text-violet" />
      case 'achievement':
        return <Award className="text-pink" />
      default:
        return <Star className="text-cyan" />
    }
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative flex items-center gap-8 mb-12 ${
        index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
      }`}
    >
      {/* Timeline Node */}
      <div className="relative flex-shrink-0">
        <div className="w-16 h-16 rounded-full glass-panel flex items-center justify-center z-10 relative">
          {getIcon(item.type)}
        </div>
        {!isLast && (
          <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-0.5 h-24 bg-gradient-to-b from-cyan to-violet" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 glass-panel p-6 group hover:scale-105 transition-transform duration-300">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-space font-bold gradient-text">
            {item.title}
          </h3>
          <span className="text-sm text-cyan px-3 py-1 rounded-full bg-cyan/10">
            {item.date}
          </span>
        </div>
        <p className="text-[#9CA3AF] mb-2">{item.description}</p>
        <p className="text-sm text-violet">{item.location}</p>
      </div>
    </motion.div>
  )
}

const Timeline = ({ showPhoto }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  const timelineData = [
    {
      type: 'education',
      title: 'HSC (Computer Science and Mathematics)',
      date: '2022-2023',
      description: 'Successfully completed 12th grade, which equipped me with the skills and knowledge to pursue higher education with a score of 80% in Board Exams',
      location: 'Bannari Amman Public School(CBSE)',
    },
    {
      type: 'education',
      title: 'Computer Science and Business Systems Degree',
      date: '2023 - 2027',
      description: 'Bachelor of Technology in Computer Science and Business Systems with focus on AI and Web Technologies with a CGPA of 8.07/10',
      location: 'Bannari Amman Institute of Technology',
    },
    {
      type: 'education',
      title: 'Full Stack Web Development Journey',
      date: '2023 - Present',
      description: 'Self-driven learning and hands-on projects in React, Node.js, and modern web technologies',
      location: 'Bannari Amman Institute of Technology',
    },
  ]

  return (
    <section id="timeline" className="relative py-32 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-5xl font-space font-bold mb-4"
            >
              Journey <span className="gradient-text">Timeline</span>
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="w-24 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 mx-auto rounded-full"
            />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan via-violet to-pink transform -translate-x-1/2" />

            {/* Timeline Items */}
            {timelineData.map((item, index) => (
              <TimelineItem
                key={index}
                item={item}
                index={index}
                isLast={index === timelineData.length - 1}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Timeline