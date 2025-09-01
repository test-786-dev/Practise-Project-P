'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'

const FAQ = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "What technologies do you specialize in?",
      answer: "I specialize in modern web technologies including Next.js, React, Three.js, Node.js, and . I also have extensive experience with cloud platforms like AWS, databases like PostgreSQL and MongoDB, and DevOps tools like Docker and CI/CD pipelines."
    },
    {
      question: "How do you approach project development?",
      answer: "I follow an agile development approach, starting with thorough planning and requirements gathering, then moving through design, development, testing, and deployment phases. I prioritize communication, regular updates, and iterative development to ensure the final product meets your exact needs."
    },
    {
      question: "Can you work with existing codebases?",
      answer: "Absolutely! I'm experienced in working with legacy systems and can help modernize existing applications, refactor code, add new features, or integrate new technologies. I can also provide code reviews and optimization recommendations."
    },
    {
      question: "What's your experience with 3D web development?",
      answer: "I have extensive experience with Three.js and WebGL, creating immersive 3D experiences for e-commerce, gaming, and interactive applications. This includes 3D product visualization, interactive models, and performance-optimized 3D scenes."
    },
    {
      question: "How do you ensure project quality and performance?",
      answer: "I implement comprehensive testing strategies, performance monitoring, and code quality tools. I focus on writing clean, maintainable code, optimizing for speed and accessibility, and following industry best practices for security and scalability."
    },
    {
      question: "What's your availability for new projects?",
      answer: "I'm currently accepting new projects and can typically start within 1-2 weeks. I prefer to work on one major project at a time to ensure quality and focus, but I can also handle smaller projects or consultations alongside larger work."
    },
    {
      question: "Do you provide ongoing support after project completion?",
      answer: "Yes, I offer various support options including bug fixes, feature updates, performance optimization, and ongoing maintenance. I can also provide training for your team or documentation to help you maintain the project independently."
    },
    {
      question: "How do you handle project communication and updates?",
      answer: "I maintain regular communication through your preferred channels - whether that's email, video calls, or project management tools. I provide weekly progress updates, milestone reviews, and am always available for questions or concerns throughout the development process."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" ref={ref} className="pt-32 pb-20 bg-gradient-to-b from-gray-50/50 to-white/50 dark:from-gray-900/50 dark:to-black/50 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get answers to common questions about my services, development process, 
            and how we can work together to bring your ideas to life.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <motion.button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                    <HelpCircle className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    {faq.question}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-primary-500"
                >
                  <ChevronDown className="w-6 h-6" />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5">
                      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Additional Help */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-500/10 to-primary-600/10 rounded-2xl p-8 border border-primary-200 dark:border-primary-800">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              If you couldn't find the answer you're looking for, don't hesitate to reach out. 
              I'm always happy to discuss your specific needs and provide personalized guidance.
            </p>
            <motion.button
              onClick={() => {
                const contactSection = document.querySelector('#contact')
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-full hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Contact Me
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ
