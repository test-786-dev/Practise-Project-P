'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, GraduationCap, Award, Calendar, MapPin, Star } from 'lucide-react'

const Experience = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const experience = {
    professional: {
      title: "Senior Frontend Developer",
      company: "Phantasm Solutions Pvt Ltd",
      duration: "Jun 2023 - Present",
      location: "On Site",
      type: "Full-time",
      description: "Leading development of high-impact projects from concept to deployment",
      technologies: ["React.js", "Next.js", "", "TailwindCSS", "Three.js", "Node.js"],
      projects: [
        "AI Chatbot System: Implemented intelligent customer support bot with natural language processing",
        "Advanced Ticketing System: Built comprehensive support ticket management with real-time updates",
        "Shipping Admin Panel: Developed full-featured logistics management system for e-commerce operations",
        "E-commerce Platform: Created scalable online shopping website with advanced features",
        "Company Representation Portal: Built professional website for USA branch expansion",
        "Instagram Reel Commerce: Innovative social commerce with video content and instant cart functionality",
        "Interactive Animation Website: Created engaging animated platform for entertainment company"
      ],
      achievements: [
        "Led development of 10+ high-impact projects from concept to deployment",
        "Implemented AI-powered solutions and advanced automation systems",
        "Architected scalable e-commerce solutions with complex business logic",
        "Pioneered social commerce integration with video content and instant purchasing"
      ]
    },
    education: [
      {
        title: "Full Stack Web Development",
        institution: "Masai School",
        duration: "Jan 2022 - Dec 2022",
        type: "Coding Bootcamp",
        description: "Intensive full-stack development program focusing on modern web technologies",
        skills: ["JavaScript", "HTML/CSS", "Java", "Spring Boot", "MySQL", "Hibernate", "Git"],
        outcomes: [
          "Gained technical expertise in full-stack development",
          "Enhanced soft skills in teamwork, proactivity, and problem-solving through hands-on experience"
        ]
      },
      {
        title: "Intermediate/Class 12th",
        institution: "Aims International School",
        duration: "2019 - 2021",
        score: "82.5%",
        description: "Completed higher secondary education with strong academic performance"
      }
    ],
    certifications: [
      "Zoom Marathon Challenge",
      "Coding Course Completion",
      "Responsive Web Design"
    ],
    awards: [
      "Won 1st place in an article competition on corruption",
      "Secured 2nd rank in a speech competition on Hindi Day",
      "Employee of the Month - June 2023 for outstanding performance and project delivery"
    ]
  }

  return (
    <section id="experience" ref={ref} className="pt-32 pb-20 bg-gradient-to-b from-white/50 to-gray-50/50 dark:from-black/50 dark:to-gray-900/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Experience & Education
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            My professional journey and educational background that shaped my expertise in full-stack development.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Professional Experience */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Briefcase className="w-8 h-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Professional Experience</h3>
            </div>

            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-white/30 dark:border-white/10 shadow-xl">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {experience.professional.title}
                  </h4>
                  <h5 className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-2">
                    {experience.professional.company}
                  </h5>
                </div>
                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium">
                  {experience.professional.type}
                </span>
              </div>

              <div className="flex items-center gap-6 mb-6 text-gray-600 dark:text-gray-300">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{experience.professional.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>{experience.professional.location}</span>
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mb-6">
                {experience.professional.description}
              </p>

              <div className="mb-6">
                <h6 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Technologies Used:</h6>
                <div className="flex flex-wrap gap-2">
                  {experience.professional.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h6 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Major Projects Delivered (10+):</h6>
                <ul className="space-y-2">
                  {experience.professional.projects.map((project, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm">{project}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h6 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Technical Achievements:</h6>
                <ul className="space-y-2">
                  {experience.professional.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700 dark:text-gray-300">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="w-8 h-8 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Education</h3>
            </div>

            {experience.education.map((edu, index) => (
              <div key={index} className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/30 dark:border-white/10 shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {edu.title}
                    </h4>
                    <h5 className="text-lg text-green-600 dark:text-green-400 font-semibold mb-2">
                      {edu.institution}
                    </h5>
                    {edu.type && (
                      <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-1 rounded-full text-xs font-medium">
                        {edu.type}
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300 text-sm mb-1">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.duration}</span>
                    </div>
                    {edu.score && (
                      <div className="text-green-600 dark:text-green-400 font-semibold">
                        Score: {edu.score}
                      </div>
                    )}
                  </div>
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  {edu.description}
                </p>

                {edu.skills && (
                  <div className="mb-4">
                    <h6 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Technical Skills Gained:</h6>
                    <div className="flex flex-wrap gap-2">
                      {edu.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {edu.outcomes && (
                  <div>
                    <h6 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Key Learning Outcomes:</h6>
                    <ul className="space-y-1">
                      {edu.outcomes.map((outcome, outcomeIndex) => (
                        <li key={outcomeIndex} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm">{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Certifications & Awards */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <Award className="w-8 h-8 text-yellow-600" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Certifications & Awards</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Certifications */}
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/30 dark:border-white/10 shadow-xl">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-blue-600">📜</span>
                Certifications
              </h4>
              <div className="space-y-3">
                {experience.certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-white/30 dark:bg-gray-700/30 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-900 dark:text-white">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Awards */}
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/30 dark:border-white/10 shadow-xl">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="text-yellow-600">🌟</span>
                Awards & Activities
              </h4>
              <div className="space-y-3">
                {experience.awards.map((award, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-white/30 dark:bg-gray-700/30 rounded-lg">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-900 dark:text-white text-sm">{award}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          <div className="text-center p-6 bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-2xl border border-white/30 dark:border-white/10">
            <div className="text-3xl font-bold text-blue-600 mb-2">2+</div>
            <div className="text-gray-700 dark:text-gray-300">Years of Experience</div>
          </div>
          <div className="text-center p-6 bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-2xl border border-white/30 dark:border-white/10">
            <div className="text-3xl font-bold text-green-600 mb-2">10+</div>
            <div className="text-gray-700 dark:text-gray-300">Major Projects Delivered</div>
          </div>
          <div className="text-center p-6 bg-white/20 dark:bg-black/20 backdrop-blur-sm rounded-2xl border border-white/30 dark:border-white/10">
            <div className="text-3xl font-bold text-yellow-600 mb-2">100%</div>
            <div className="text-gray-700 dark:text-gray-300">Client Satisfaction</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
