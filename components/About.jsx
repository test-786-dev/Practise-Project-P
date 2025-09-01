'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code, Globe, Zap, Users, MapPin, Calendar, Phone, Mail } from 'lucide-react'
import Image from 'next/image'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const features = [
    {
      icon: Code,
      title: "Full-Stack Development",
      description: "Building scalable web applications with React.js, Next.js, and Node.js technologies."
    },
    {
      icon: Globe,
      title: "Modern Web Technologies",
      description: "Creating responsive and interactive web experiences using cutting-edge frameworks."
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Optimizing applications for speed, accessibility, and user experience across all devices."
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Working closely with teams to deliver high-quality solutions that exceed expectations."
    }
  ]

  const personalInfo = [
    { icon: Calendar, label: "Birthday", value: "Jun 06, 2002" },
    { icon: Phone, label: "Phone", value: "8957962612" },
    { icon: Mail, label: "Email", value: "mohammadahtishamofficial@gmail.com" },
    { icon: MapPin, label: "Location", value: "Gonda - 271001, Uttar Pradesh, India" }
  ]

  return (
    <section id="about" ref={ref} className="pt-32 pb-20 bg-gradient-to-b from-white/50 to-gray-50/50 dark:from-black/50 dark:to-gray-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About Me
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hi Everyone! I'm Mohammad Ahtisham, a passionate Full Stack Developer with 2 years of experience 
            in frontend development, currently working at Phantasm Solutions Pvt Ltd.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative">
              <Image
                src="https://miro.medium.com/max/700/1*cXdJh394X6YIzRCvXsaJzg.gif"
                alt="Mohammad Ahtisham - About"
                width={500}
                height={400}
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </motion.div>

          {/* Right Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                Hi Everyone! I'm Mohammad Ahtisham
              </h3>
              
              <div className="bg-gradient-to-r from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 p-6 rounded-xl border-l-4 border-blue-500">
                <p className="text-lg text-gray-700 dark:text-gray-300 italic">
                  "Life is all about calculus if you solve it you feel interesting otherwise you feel boring" 
                  <span className="block text-sm mt-2 text-gray-600 dark:text-gray-400">- written by Mohammad Ahtisham</span>
                </p>
              </div>

              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                A passionate Full Stack Developer with 2 years of experience in frontend development, 
                currently working at Phantasm Solutions Pvt Ltd. I specialize in building responsive 
                and scalable web applications using modern technologies like React.js, Next.js, and Node.js.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                With a strong foundation in both frontend and backend development, I'm dedicated to 
                creating efficient, user-friendly solutions that make a positive impact. I'm currently 
                expanding my skills by learning Node.js to enhance my full-stack capabilities.
              </p>
            </div>

            {/* Personal Information */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                Personal Information
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {personalInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className="flex items-center space-x-3 p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg"
                  >
                    <info.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{info.label}</span>
                      <p className="text-gray-900 dark:text-white font-medium">{info.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Skills Preview */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                Core Technologies
              </h4>
              <div className="flex flex-wrap gap-3">
                {['React.js', 'Next.js', 'JavaScript', '', 'Node.js', 'Tailwind CSS', 'Java', 'Spring Boot'].map((skill, index) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="px-4 py-2 bg-gradient-to-r from-blue-100 to-green-100 dark:from-blue-900/30 dark:to-green-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-700"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              className="text-center group"
            >
              <motion.div
                className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <feature.icon className="w-8 h-8" />
              </motion.div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
