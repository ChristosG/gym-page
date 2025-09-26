'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'



export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden form-grid-pattern">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div
          className="absolute w-96 h-96 bg-gradient-to-r from-red-500/20 to-orange-500/20 rounded-full blur-3xl"
          style={{
            transform: `translate(${mousePosition.x / 20}px, ${mousePosition.y / 20}px)`
          }}
        />
        <div
          className="absolute top-1/4 right-1/4 w-72 h-72 bg-gradient-to-r from-orange-500/20 to-red-600/20 rounded-full blur-3xl"
          style={{
            transform: `translate(${-mousePosition.x / 30}px, ${-mousePosition.y / 30}px)`
          }}
        />
      </div>

      {/* Logo and Main content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        <div className="mb-12">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Image
              src="/gymlogo.png"
              alt="Form Gym Logo"
              width={120}
              height={120}
              className="logo-glow"
              priority
            />
          </div>

          {/* Main heading with sophisticated hero-mastery messaging */}
          <h1 className="text-7xl md:text-9xl font-black mb-6 form-gradient-text leading-none tracking-tight">
            FORM
          </h1>
          <div className="h-1 w-48 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-8"></div>

          {/* Hero-mastery archetype messaging */}
          <p className="text-2xl md:text-3xl text-gray-200 mb-6 form-glow font-bold tracking-wide">
            MASTER YOUR LIMITS
          </p>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed font-light mb-8">
            Where elite athletes are forged. Push beyond conventional boundaries with cutting-edge training methodologies,
            expert coaching, and a community that demands excellence.
          </p>

          {/* CTA Buttons with sophisticated design */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button
          onClick={() => scrollToSection('timetable')}
          className="neon-button text-white px-10 py-4 rounded-xl font-bold text-lg transform hover:scale-105 pulse-red transition-all duration-300"
        >
          BOOK NOW A CLASS
        </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-red-400 rounded-full p-1 form-border">
            <div className="w-1 h-3 bg-red-400 rounded-full mx-auto animate-bounce"></div>
          </div>
        </div>
      </div>

      {/* Geometric shapes with sophisticated placement */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-red-500 rotate-45 animate-pulse opacity-60"></div>
      <div className="absolute top-40 right-20 w-3 h-3 bg-orange-500 rotate-45 animate-pulse opacity-80"></div>
      <div className="absolute bottom-40 left-20 w-2 h-2 bg-red-600 rotate-45 animate-pulse opacity-70"></div>
      <div className="absolute bottom-20 right-10 w-4 h-4 bg-orange-600 rotate-45 animate-pulse opacity-60"></div>

      {/* Additional sophisticated elements */}
      <div className="absolute top-1/3 left-8 w-1 h-16 bg-gradient-to-b from-red-500 to-transparent animate-pulse opacity-50"></div>
      <div className="absolute top-2/3 right-8 w-1 h-20 bg-gradient-to-t from-orange-500 to-transparent animate-pulse opacity-50"></div>

      {/* Corner accent lines */}
      <div className="absolute top-0 left-0 w-16 h-1 bg-gradient-to-r from-red-500 to-transparent"></div>
      <div className="absolute top-0 left-0 w-1 h-16 bg-gradient-to-b from-red-500 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-16 h-1 bg-gradient-to-l from-orange-500 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-1 h-16 bg-gradient-to-t from-orange-500 to-transparent"></div>
    </section>
  )
}