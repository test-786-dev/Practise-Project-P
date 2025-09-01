'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import Switch from './ui/sky-toggle'
import GlassNavigation from './ui/glass-navigation'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeNavItem, setActiveNavItem] = useState('home')
  const { theme, setTheme } = useTheme()

  const navItems = [
    { id: 'home', name: 'Home', href: '#home' },
    { id: 'about', name: 'About', href: '#about' },
    { id: 'experience', name: 'Experience', href: '#experience' },
    { id: 'skills', name: 'Skills', href: '#skills' },
    { id: 'projects', name: 'Projects', href: '#projects' },
    { id: 'contact', name: 'Contact', href: '#contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      // Update active navigation item based on scroll position
      const sections = navItems.map(item => ({
        id: item.id,
        element: document.querySelector(item.href)
      }))
      
      const currentSection = sections.find(section => {
        if (section.element) {
          const rect = section.element.getBoundingClientRect()
          return rect.top <= 150 && rect.bottom >= 150
        }
        return false
      })
      
      if (currentSection && currentSection.id !== activeNavItem) {
        setActiveNavItem(currentSection.id)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [navItems, activeNavItem])

  const scrollToSection = (href, itemId) => {
    const element = document.querySelector(href)
    if (element) {
      const headerHeight = 100 // Header height with padding
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset - headerHeight
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      })
    }
    setActiveNavItem(itemId)
    setIsMobileMenuOpen(false)
  }



  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ${
        isScrolled
          ? ''
          : 'mx-0 mt-0 rounded-none backdrop-blur-none border-transparent shadow-none'
      } ${
        isScrolled
          ? theme === 'dark' 
            ? 'bg-black/20 backdrop-blur-xl' 
            : 'bg-white/20 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg lg:text-xl">M</span>
            </div>
            <span className="text-lg lg:text-xl font-bold text-gray-900 dark:text-white">
              Mohammad Ahtisham
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center">
            <GlassNavigation
              items={navItems}
              activeItem={activeNavItem}
              isDark={theme === 'dark'}
              onItemChange={(itemId) => {
                const item = navItems.find(nav => nav.id === itemId)
                if (item) {
                  scrollToSection(item.href, itemId)
                }
              }}
            />
          </nav>

          {/* Theme Toggle & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title={`Current theme: ${theme}`}
            >
              <Switch 
                isDark={theme === 'dark'} 
                onChange={toggleTheme}
              />
            </motion.div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-white/20 dark:bg-black/20 backdrop-blur-sm text-gray-700 dark:text-gray-200 hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 border border-white/20 dark:border-white/10 shadow-lg"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden mx-4 mb-4 rounded-2xl bg-white/20 dark:bg-black/20 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-2xl"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => scrollToSection(item.href, item.id)}
                  className={`block w-full text-left transition-colors duration-200 font-medium py-2 px-4 rounded-xl hover:bg-white/10 dark:hover:bg-black/10 ${
                    activeNavItem === item.id
                      ? 'text-[#1e9cdb] dark:text-primary-400 bg-white/20 dark:bg-black/20'
                      : 'text-gray-700 dark:text-gray-200 hover:text-[#1e9cdb] dark:hover:text-primary-400'
                  }`}
                  whileHover={{ x: 10 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header
