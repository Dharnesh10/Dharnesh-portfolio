import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Github, Linkedin, FileText, Send, MapPin, Phone } from 'lucide-react'
import MagneticButton from '../components/MagneticButton'

const Contact = ({ showPhoto }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    setIsSubmitting(false)
    alert('Message sent successfully!')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'dharneshk10@gmail.com', href: 'mailto:dharneshk10@gmail.com' },
    { icon: Github, label: 'GitHub', value: '@dharnesh', href: 'https://github.com/Dharnesh10' },
    { icon: Linkedin, label: 'LinkedIn', value: 'in/dharnesh', href: 'https://www.linkedin.com/in/dharnesh-k-620991291/' },
    { icon: MapPin, label: 'Location', value: 'India, Tamil Nadu', href: '#' },
  ]

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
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
              Get In <span className="gradient-text">Touch</span>
            </motion.h2>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="w-24 h-1 bg-gradient-to-r from-violet-500 to-cyan-400 mx-auto rounded-full"
            />
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-[#9CA3AF] mt-4"
            >
              Let's create something amazing together
            </motion.p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="space-y-8"
            >
              <div className="glass-panel p-8">
                <h3 className="text-2xl font-space font-bold gradient-text mb-6">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  {contactInfo.map((item, index) => {
                    const Icon = item.icon
                    return (
                      <motion.a
                        key={index}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors duration-300 group"
                      >
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-violet-500/20 to-cyan-400/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Icon className="text-cyan" size={20} />
                        </div>
                        <div>
                          <p className="text-sm text-[#9CA3AF]">{item.label}</p>
                          <p className="text-white font-medium">{item.value}</p>
                        </div>
                      </motion.a>
                    )
                  })}
                </div>

                {/* Resume Download */}
                <MagneticButton>
                  <motion.a
                    href="/resume.pdf"
                    download
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 1 }}
                    className="mt-8 flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-medium hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300"
                  >
                    <FileText size={20} />
                    Download Resume
                  </motion.a>
                </MagneticButton>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.5 }}
            >
              <form onSubmit={handleSubmit} className="glass-panel p-8">
                <h3 className="text-2xl font-space font-bold gradient-text mb-6">
                  Send a Message
                </h3>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-[#9CA3AF] mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-cyan focus:outline-none transition-colors duration-300 text-white"
                      placeholder="Dharnesh"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-[#9CA3AF] mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-cyan focus:outline-none transition-colors duration-300 text-white"
                      placeholder="dharnesh@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-[#9CA3AF] mb-2">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 focus:border-cyan focus:outline-none transition-colors duration-300 text-white resize-none"
                      placeholder="Your message here..."
                    />
                  </div>

                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-white font-medium flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-violet-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={20} />
                          Send Message
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </div>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact