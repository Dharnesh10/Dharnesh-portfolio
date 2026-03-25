import React, { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Html, Sphere, MeshDistortMaterial } from '@react-three/drei'
import * as THREE from 'three'

const SkillNode = ({ position, color, label, size = 1, onClick, isHovered }) => {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  
  useFrame((state) => {
    if (meshRef.current) {
      // Subtle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2
      meshRef.current.rotation.x += 0.01
      meshRef.current.rotation.y += 0.02
    }
  })

  return (
    <mesh
      ref={meshRef}
      position={position}
      onClick={() => onClick(label)}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered || isHovered ? 1.3 : 1}
    >
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color} 
        emissiveIntensity={hovered || isHovered ? 1 : 0.3}
        roughness={0.2}
        metalness={0.8}
      />
      
      {/* Glow effect */}
      <Html distanceFactor={15}>
        <div className={`
          px-3 py-1 rounded-full 
          bg-midnight/90 backdrop-blur-lg 
          border transition-all duration-300
          ${hovered || isHovered ? 'border-cyan scale-110' : 'border-cyan/30'}
          text-xs text-cyan whitespace-nowrap
          pointer-events-none
        `}>
          {label}
          {hovered && ' ✦'}
        </div>
      </Html>
    </mesh>
  )
}

const Skills3D = ({ onNodeHover, selectedSkill }) => {
  const groupRef = useRef()
  const sphereRef = useRef()
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001
    }
    if (sphereRef.current) {
      sphereRef.current.rotation.x += 0.005
      sphereRef.current.rotation.y += 0.005
    }
  })
  
  const skills = [
    { 
      label: 'React', 
      color: '#7C3AED', 
      pos: [3.5, 0.5, 0.5], 
      exp: '5 years', 
      tools: 'Next.js, Gatsby, Redux',
      level: 'Expert'
    },
    { 
      label: 'Node.js', 
      color: '#22D3EE', 
      pos: [-3.2, -0.8, 1.2], 
      exp: '4 years', 
      tools: 'Express, NestJS, Socket.io',
      level: 'Advanced'
    },
    { 
      label: 'Python', 
      color: '#F472B6', 
      pos: [0.8, 3.2, -1.2], 
      exp: '3 years', 
      tools: 'Django, Flask, FastAPI',
      level: 'Advanced'
    },
    { 
      label: 'JavaScript', 
      color: '#7C3AED', 
      pos: [-1.5, -3.2, 0.8], 
      exp: '2 years', 
      tools: 'React Three Fiber, Drei, WebGL',
      level: 'Expert'
    },
    { 
      label: 'GitHub', 
      color: '#22D3EE', 
      pos: [2.2, 2.2, 2.2], 
      exp: '3 years', 
      tools: 'TypeScript, TSX, Zod',
      level: 'Advanced'
    },
    { 
      label: 'MongoDB', 
      color: '#F472B6', 
      pos: [-2.5, -2.2, 2.2], 
      exp: '2 years', 
      tools: 'Mongoose, Aggregation, Atlas',
      level: 'Intermediate'
    },
    { 
      label: 'Express.js', 
      color: '#7C3AED', 
      pos: [2.8, -1.8, -1.8], 
      exp: '2 years', 
      tools: 'EC2, S3, Lambda, Amplify',
      level: 'Intermediate'
    },
    { 
      label: 'SQL', 
      color: '#22D3EE', 
      pos: [-2.8, 1.8, -1.8], 
      exp: '2 years', 
      tools: 'Apollo, GraphQL Yoga, Prisma',
      level: 'Advanced'
    },
  ]

  return (
    <group ref={groupRef}>
      {/* Central Glowing Core */}
      <mesh ref={sphereRef} scale={1.2}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <MeshDistortMaterial
          color="#7C3AED"
          emissive="#7C3AED"
          emissiveIntensity={0.8}
          distort={0.4}
          speed={2}
          roughness={0.1}
          metalness={0.9}
        />
      </mesh>

      {/* Inner rotating ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2, 0.05, 16, 100]} />
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.3} transparent opacity={0.3} />
      </mesh>
      
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[2.2, 0.05, 16, 100]} />
        <meshStandardMaterial color="#F472B6" emissive="#F472B6" emissiveIntensity={0.3} transparent opacity={0.3} />
      </mesh>

      {/* Orbiting Skills */}
      {skills.map((skill, i) => (
        <SkillNode
          key={i}
          position={skill.pos}
          color={skill.color}
          label={skill.label}
          size={0.4}
          onClick={() => onNodeHover(skill)}
          isHovered={selectedSkill?.label === skill.label}
        />
      ))}

      {/* Connection lines */}
      {skills.map((skill, i) => (
        <line key={`line-${i}`}>
          <bufferGeometry
            vertices={[
              new THREE.Vector3(0, 0, 0),
              new THREE.Vector3(skill.pos[0], skill.pos[1], skill.pos[2])
            ]}
          />
          <lineBasicMaterial color={skill.color} opacity={0.2} transparent />
        </line>
      ))}
    </group>
  )
}

const Skills = ({ showPhoto }) => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const [selectedSkill, setSelectedSkill] = useState(null)

  const skillCategories = [
    {
      title: 'Frontend',
      skills: ['React', 'JavaScript', 'Axios', 'Vite'],
      color: 'from-violet-500 to-cyan-400'
    },
    {
      title: 'Backend',
      skills: ['Node.js', 'Python', 'SQL', 'MongoDB', 'Express'],
      color: 'from-cyan-400 to-pink-400'
    },
    {
      title: 'Tools',
      skills: ['GitHub', 'Git', 'Postman', 'MUI for React'],
      color: 'from-pink-400 to-violet-500'
    }
  ]

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow" />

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
              Skills <span className="gradient-text">Galaxy</span>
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
              className="text-[#9CA3AF] mt-4 max-w-2xl mx-auto"
            >
              Explore my technical universe - hover and interact with the nodes to discover my expertise in various technologies
            </motion.p>
          </div>

          {/* 3D Skills Visualization */}
          <div className="relative h-[600px] mb-12 rounded-2xl overflow-hidden glass-panel">
            <Canvas 
              camera={{ position: [0, 0, 12], fov: 60 }}
              gl={{ antialias: true, alpha: false }}
              onCreated={({ gl }) => {
                gl.setClearColor(new THREE.Color('#0B0F1A'))
              }}
            >
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} intensity={1} />
              <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7C3AED" />
              <pointLight position={[5, -5, 5]} intensity={0.5} color="#22D3EE" />
              
              <Skills3D 
                onNodeHover={setSelectedSkill} 
                selectedSkill={selectedSkill}
              />
              
              <OrbitControls 
                enableZoom={true}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
                maxPolarAngle={Math.PI / 2}
                minPolarAngle={Math.PI / 2}
                rotateSpeed={0.5}
              />
            </Canvas>

            {/* Skill Info Panel */}
            {selectedSkill && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="absolute top-8 right-8 glass-panel p-6 max-w-xs"
              >
                <h3 className="text-2xl font-space font-bold gradient-text mb-3">
                  {selectedSkill.label}
                </h3>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-[#9CA3AF]">Experience Level</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                          style={{ 
                            width: selectedSkill.level === 'Expert' ? '100%' : 
                                   selectedSkill.level === 'Advanced' ? '80%' : '60%' 
                          }}
                        />
                      </div>
                      <span className="text-cyan text-sm">{selectedSkill.exp}</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-[#9CA3AF]">Experience</p>
                    <p className="text-white">{selectedSkill.exp}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-[#9CA3AF]">Tools & Technologies</p>
                    <p className="text-white text-sm">{selectedSkill.tools}</p>
                  </div>
                </div>

                {/* Close button */}
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="absolute top-4 right-4 text-[#9CA3AF] hover:text-white transition-colors"
                >
                  ✕
                </button>
              </motion.div>
            )}

            {/* Hint for mobile/desktop */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 glass-panel px-4 py-2 text-sm text-[#9CA3AF]">
              Click on any node to see details • Drag to rotate
            </div>
          </div>

          {/* Skills Grid (Mobile Fallback and Additional Info) */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="glass-panel p-6"
              >
                <h3 className={`text-xl font-space font-bold mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent`}>
                  {category.title}
                </h3>
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400" />
                      <span className="text-[#9CA3AF]">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
          >
            <div className="glass-panel p-4 text-center">
              <p className="text-3xl font-bold gradient-text">10+</p>
              <p className="text-sm text-[#9CA3AF]">Technologies</p>
            </div>
            <div className="glass-panel p-4 text-center">
              <p className="text-3xl font-bold gradient-text">3+</p>
              <p className="text-sm text-[#9CA3AF]">Years of hands-on Experience</p>
            </div>
            <div className="glass-panel p-4 text-center">
              <p className="text-3xl font-bold gradient-text">15+</p>
              <p className="text-sm text-[#9CA3AF]">Projects</p>
            </div>
            <div className="glass-panel p-4 text-center">
              <p className="text-3xl font-bold gradient-text">∞</p>
              <p className="text-sm text-[#9CA3AF]">Learning</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills