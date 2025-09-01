'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  Code, 
  Globe, 
  Smartphone, 
  Database, 
  Cloud, 
  Shield,
  Zap,
  Palette,
  Layers,
  Cpu,
  GitBranch,
  Monitor,
  Coffee,
  FileText,
  Terminal
} from 'lucide-react'
import Image from 'next/image'

const Skills = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", icon: Code, level: 95, color: "from-blue-500 to-blue-600" },
        { name: "Next.js", icon: Code, level: 90, color: "from-gray-500 to-gray-600" },
        { name: "JavaScript", icon: Code, level: 92, color: "from-yellow-500 to-yellow-600" },
        { name: "", icon: Code, level: 85, color: "from-blue-500 to-blue-600" },
        { name: "Tailwind CSS", icon: Palette, level: 90, color: "from-teal-500 to-teal-600" },
        { name: "Three.js", icon: Globe, level: 80, color: "from-green-500 to-green-600" },
      ]
    },
    {
      title: "Backend Development",
      skills: [
        { name: "Node.js", icon: Cpu, level: 85, color: "from-green-500 to-green-600" },
        { name: "Java", icon: Coffee, level: 88, color: "from-orange-500 to-orange-600" },
        { name: "Spring Boot", icon: Layers, level: 82, color: "from-green-500 to-green-600" },
        { name: "MySQL", icon: Database, level: 85, color: "from-blue-500 to-blue-600" },
        { name: "Hibernate", icon: Database, level: 80, color: "from-red-500 to-red-600" },
        { name: "MongoDB", icon: Database, level: 75, color: "from-green-500 to-green-600" },
      ]
    },
    {
      title: "Development Tools",
      skills: [
        { name: "Git", icon: GitBranch, level: 90, color: "from-orange-500 to-orange-600" },
        { name: "VS Code", icon: Terminal, level: 95, color: "from-blue-500 to-blue-600" },
        { name: "IntelliJ IDEA", icon: Terminal, level: 85, color: "from-purple-500 to-purple-600" },
        { name: "Postman", icon: Globe, level: 88, color: "from-orange-500 to-orange-600" },
        { name: "GitHub", icon: GitBranch, level: 90, color: "from-gray-500 to-gray-600" },
        { name: "Docker", icon: Cloud, level: 75, color: "from-blue-500 to-blue-600" },
      ]
    },
    {
      title: "Additional Technologies",
      skills: [
        { name: "HTML/CSS", icon: FileText, level: 95, color: "from-orange-500 to-orange-600" },
        { name: "PostgreSQL", icon: Database, level: 80, color: "from-blue-500 to-blue-600" },
        { name: "EJS", icon: FileText, level: 75, color: "from-green-500 to-green-600" },
        { name: "REST APIs", icon: Globe, level: 88, color: "from-purple-500 to-purple-600" },
        { name: "Microservices", icon: Layers, level: 80, color: "from-indigo-500 to-indigo-600" },
        { name: "Performance", icon: Zap, level: 85, color: "from-yellow-500 to-yellow-600" },
      ]
    }
  ]

  const techLogos = [
    { name: "React.js", src: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg" },
    { name: "Next.js", src: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg" },
    { name: "JavaScript", src: "data:image/png;base64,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" },
    { name: "HTML", src: "https://cdn.pixabay.com/photo/2017/08/05/11/16/logo-2582747_1280.png" },
    { name: "CSS", src: "https://cdn.pixabay.com/photo/2017/08/05/11/16/logo-2582747_1280.png" },
    { name: "Tailwind CSS", src: "https://www.imagile.fr/wp-content/uploads/2023/04/tailwind-css-logo-vector.png" },
    { name: "Java", src: "https://upload.wikimedia.org/wikipedia/en/3/30/Java_programming_language_logo.svg" },
    { name: "VS Code", src: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg" },
    { name: "GitHub", src: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png" },
    { name: "IntelliJ IDEA", src: "https://upload.wikimedia.org/wikipedia/commons/9/9c/IntelliJ_IDEA_Icon.svg" },
    { name: "Spring Boot", src: "https://dz2cdn1.dzone.com/storage/temp/12434118-spring-boot-logo.png" },
    { name: "Hibernate", src: "https://cdn.svgporn.com/logos/hibernate.svg" },
    { name: "MySQL", src: "https://upload.wikimedia.org/wikipedia/en/0/0e/MySQL_Logo.svg" },
    { name: "Postman", src: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" },
    { name: "MongoDB", src: "https://user-images.githubusercontent.com/100846744/223147211-885bc42b-abaf-4ab3-bbbd-821eb89ba7ab.png" },
    { name: "PostgreSQL", src: "https://images.are.na/eyJidWNrZXQiOiJhcmVuYV9pbWFnZXMiLCJrZXkiOiIxNTA1Njg4L29yaWdpbmFsXzBjNTQwZDYxYmI2MTJhMGZlOTU3Mzc5ZjgxMTc1OGYyLnBuZyIsImVkaXRzIjp7InJlc2l6ZSI6eyJ3aWR0aCI6MTIwMCwiaGVpZ2h0IjoxMjAwLCJmaXQiOiJpbnNpZGUiLCJ3aXRob3V0RW5sYXJnZW1lbnQiOnRydWV9LCJ3ZWJwIjp7InF1YWxpdHkiOjkwfSwianBlZyI6eyJxdWFsaXR5Ijo5MH0sInJvdGF0ZSI6bnVsbH19?bc=1" },
    { name: "Node.js", src: "https://nodejs.org/static/images/logo.svg" }
  ]

  return (
    <section id="skills" ref={ref} className="pt-32 pb-20 bg-gradient-to-b from-gray-50/50 to-white/50 dark:from-gray-900/50 dark:to-black/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Skills & Tools 🛠
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A comprehensive toolkit of modern technologies and frameworks that enable me to 
            create exceptional digital experiences across all platforms.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -30 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <motion.div
                          className={`w-10 h-10 bg-gradient-to-r ${skill.color} rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.6 }}
                        >
                          <skill.icon className="w-5 h-5" />
                        </motion.div>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

       

        {/* GitHub Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-20"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
            GitHub Statistics
          </h3>
          
          <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-white/30 dark:border-white/10 shadow-xl">
            <div className="grid md:grid-cols-2 gap-8">
              {/* GitHub Activity Calendar */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
                  GitHub Activity Calendar
                </h4>
                <div className="bg-gray-900 rounded-lg p-4">
                  <Image
                    src="https://ghchart.rshah.org/ahtishamkhan5678"
                    alt="GitHub Activity"
                    width={400}
                    height={200}
                    className="w-full h-auto rounded"
                  />
                </div>
              </div>

              {/* GitHub Stats */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 text-center">
                  GitHub Statistics
                </h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/30 dark:bg-gray-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-yellow-500">⭐</span>
                      <span className="text-gray-700 dark:text-gray-300">Total Stars</span>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">37</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/30 dark:bg-gray-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-blue-500">📅</span>
                      <span className="text-gray-700 dark:text-gray-300">Total Commits</span>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">400+</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/30 dark:bg-gray-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-green-500">🔀</span>
                      <span className="text-gray-700 dark:text-gray-300">Total PRs</span>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">11</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/30 dark:bg-gray-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-red-500">⚠️</span>
                      <span className="text-gray-700 dark:text-gray-300">Total Issues</span>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">0</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/30 dark:bg-gray-700/30 rounded-lg">
                    <div className="flex items-center gap-3">
                      <span className="text-purple-500">📁</span>
                      <span className="text-gray-700 dark:text-gray-300">Contributed to</span>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
