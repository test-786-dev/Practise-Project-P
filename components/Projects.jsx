'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, Github, Eye, Code, Globe, Smartphone, ArrowRight, Zap, Database, Cloud, Shield, Palette, Layers, Cpu, GitBranch, Monitor } from 'lucide-react'
import { PinContainer } from './ui/3d-pin'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeFilter, setActiveFilter] = useState('all')

  const projects = [
    {
      id: 1,
      title: "Zentry Clone",
      description: "A fully responsive and animated website featuring smooth transitions, interactive elements, and optimized performance. Built with modern frontend technologies for an engaging user experience.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2015&q=80",
      category: "frontend",
      technologies: ["NextJS", "Tailwind CSS", "ThreeJS"],
      github: "https://github.com/ahtishamkhan5678/Animated_Website_Nextjs",
      live: "https://animated-website-nextjs.vercel.app/",
      featured: true,
      stats: {
        performance: "98/100",
        accessibility: "100/100",
        visitors: "1K+"
      }
    },
    {
      id: 2,
      title: "Microservice",
      description: "Microservices are an architectural and organizational approach to software development where software is composed of small independent services that communicate over well-defined APIs. These services are built around business capabilities and can be deployed independently.",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
      category: "backend",
      technologies: ["Java", "Spring Boot", "Microservices Architecture"],
      github: "https://github.com/ahtishamkhan5678/Microservice",
      live: null,
      featured: true,
      stats: {
        services: "5+",
        scalability: "High",
        reliability: "99.9%"
      }
    },
    {
      id: 3,
      title: "Gossip_App",
      description: "Gossip is a Clone of WhatsApp web application designed to replicate the functionality of the popular messaging application. It allows users to communicate with each other through instant messaging, file sharing, and real-time chat features.",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2079&q=80",
      category: "frontend",
      technologies: ["JavaScript", "HTML", "CSS", "Web Technologies"],
      github: "#",
      live: "#",
      featured: false,
      stats: {
        features: "10+",
        users: "500+",
        messages: "10K+"
      }
    }
  ]

  const filters = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'frontend', label: 'Frontend', count: projects.filter(p => p.category === 'frontend').length },
    { id: 'backend', label: 'Backend', count: projects.filter(p => p.category === 'backend').length }
  ]

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter)

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'frontend':
        return <Globe className="w-5 h-5" />
      case 'backend':
        return <Database className="w-5 h-5" />
      default:
        return <Code className="w-5 h-5" />
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'frontend':
        return 'from-blue-500 to-cyan-500'
      case 'backend':
        return 'from-green-500 to-emerald-500'
      default:
        return 'from-purple-500 to-pink-500'
    }
  }

  return (
    <section id="projects" ref={ref} className="pt-32 pb-20 bg-gradient-to-b from-gray-50/50 to-white/50 dark:from-gray-900/50 dark:to-black/50 backdrop-blur-sm">
      <div className="max-w-[95rem] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A showcase of my latest work, demonstrating expertise in modern web technologies, 
            full-stack development, and innovative user experiences.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 backdrop-blur-sm border ${
                activeFilter === filter.id
                  ? 'bg-primary-500/90 text-white shadow-lg shadow-primary-500/30 border-primary-400/50'
                  : 'bg-white/20 dark:bg-black/20 text-gray-700 dark:text-gray-200 hover:bg-white/30 dark:hover:bg-black/30 border-white/20 dark:border-white/10'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.label} ({filter.count})
            </motion.button>
          ))}
        </motion.div>

        {/* 3D Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.5 }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex justify-center mb-7"
              >
                <PinContainer
                  title={project.featured ? "Featured Project" : "View Project"}
                  href={project.live}
                  containerClassName="w-full max-w-sm"
                >
                  <div className="flex flex-col p-4 tracking-tight text-slate-100/50 w-[20rem] h-[20rem] bg-gradient-to-b from-white/10 to-white/5 dark:from-slate-800/50 dark:to-slate-800/0 backdrop-blur-xl border border-white/20 dark:border-slate-700/50 rounded-2xl shadow-2xl">
                    {/* Header with Category */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className={`size-3 rounded-full bg-gradient-to-r ${getCategoryColor(project.category)} animate-pulse`} />
                        <div className="text-xs text-slate-600 dark:text-slate-400 capitalize">{project.category}</div>
                      </div>
                      {project.featured && (
                        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-2 py-1 rounded-full text-xs font-bold shadow-lg">
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Project Title */}
                    <div className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-3 line-clamp-2 overflow-hidden">
                      {project.title}
                    </div>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {Object.entries(project.stats).slice(0, 4).map(([key, value]) => (
                        <div key={key} className="space-y-1">
                          <div className="text-lg font-bold text-sky-500 dark:text-sky-400">{value}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-white/20 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 rounded-full text-xs font-medium backdrop-blur-sm"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-white/20 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 rounded-full text-xs font-medium backdrop-blur-sm">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Footer with Links */}
                    <div className="flex justify-between items-end mt-auto">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Hover to explore
                      </div>
                      <div className="flex gap-2">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sky-500 dark:text-sky-400 hover:text-sky-600 dark:hover:text-sky-300 transition-colors"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </PinContainer>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Interested in working together? Let's discuss your next project!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500/90 to-primary-600/90 text-white font-semibold rounded-2xl hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl backdrop-blur-sm border border-primary-400/50"
          >
            Start a Project
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
