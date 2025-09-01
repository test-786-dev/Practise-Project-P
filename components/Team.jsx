'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { HomePage } from './ui/scrolling-animation'

const Team = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="team" ref={ref} className="pt-32 pb-20 bg-gradient-to-b from-white/50 to-gray-50/50 dark:from-black/50 dark:to-gray-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Team
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Meet the talented individuals who make our projects come to life. 
            Each team member brings unique expertise and creativity to every project.
          </p>
        </motion.div>

        {/* Scrolling Animation Component */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative"
        >
          <HomePage />
        </motion.div>

        {/* Team Description */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 text-center"
        >
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Collaborative Excellence
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
              Our team combines diverse skills in design, development, and strategy to deliver 
              exceptional digital experiences. We believe in the power of collaboration and 
              continuous learning to push the boundaries of what's possible.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white">
                  <span className="text-2xl font-bold">D</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Design</h4>
                <p className="text-gray-600 dark:text-gray-400">Creating beautiful, intuitive user experiences</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                  <span className="text-2xl font-bold">D</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Development</h4>
                <p className="text-gray-600 dark:text-gray-400">Building robust, scalable solutions</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center text-white">
                  <span className="text-2xl font-bold">S</span>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Strategy</h4>
                <p className="text-gray-600 dark:text-gray-400">Planning for long-term success</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Team
