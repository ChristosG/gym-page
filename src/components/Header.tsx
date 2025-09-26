'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass-morphism border-b border-red-500/20' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Image
              src="/gymlogo.png"
              alt="Form Gym Logo"
              width={40}
              height={40}
              className="logo-glow"
            />
            <div className="text-2xl font-black form-gradient-text">FORM</div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-white font-medium transition-colors duration-300"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('timetable')}
              className="text-gray-300 hover:text-white font-medium transition-colors duration-300"
            >
              Book Now
            </button>
            <button
              onClick={() => scrollToSection('programs')}
              className="text-gray-300 hover:text-white font-medium transition-colors duration-300"
            >
              Monthly Packages
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-300 hover:text-white font-medium transition-colors duration-300"
            >
              Contact
            </button>

            {/* User Info Placeholder */}
            <div className="text-gray-400 text-sm">
              👤 Login
            </div>

            {/* Call Button */}
            <a
              href="tel:0000000"
              className="border-2 border-red-500 text-red-400 px-4 py-2 rounded-xl font-semibold hover:bg-red-500 hover:text-black transition-all duration-300 flex items-center space-x-2"
            >
              <span>📞</span>
              <span className="hidden xl:inline">Call Us</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white p-2"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-red-500 block h-0.5 w-6 rounded-sm transition-all duration-300 ${
                isMobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'
              }`}></span>
              <span className={`bg-red-500 block h-0.5 w-6 rounded-sm transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
              <span className={`bg-red-500 block h-0.5 w-6 rounded-sm transition-all duration-300 ${
                isMobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'
              }`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 glass-morphism border-b border-red-500/20">
            <nav className="py-6 px-6 space-y-4">
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left text-gray-300 hover:text-white font-medium py-2"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('timetable')}
                className="block w-full text-left text-gray-300 hover:text-white font-medium py-2"
              >
                Book Now
              </button>
              <button
                onClick={() => scrollToSection('programs')}
                className="block w-full text-left text-gray-300 hover:text-white font-medium py-2"
              >
                Monthly Packages
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left text-gray-300 hover:text-white font-medium py-2"
              >
                Contact
              </button>
              <div className="text-gray-400 py-2">
                👤 Login (Coming Soon)
              </div>
              <a
                href="tel:0000000"
                className="block w-full border-2 border-red-500 text-red-400 px-4 py-3 rounded-xl font-semibold text-center hover:bg-red-500 hover:text-black transition-all duration-300"
              >
                📞 Call Us Now
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header