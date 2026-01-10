'use client'
//ss
import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function About() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const images = ['/cross.jpeg', '/cross2.jpeg']

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 4000) // Auto-change every 4 seconds

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <div>
            <h2 className="text-5xl md:text-6xl font-bold mb-8 form-gradient-text leading-none">
              FORM
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-red-500 to-orange-500 mb-8"></div>

            <div className="space-y-6 text-lg text-gray-300 leading-relaxed font-light">
              <p>
                Form Gym is more than just a fitness center – we're a community dedicated
                to transforming lives through innovative training methods and unwavering support.
              </p>

              <p>
                Our state-of-the-art facility features cutting-edge equipment, expert trainers,
                and a diverse range of programs designed to challenge every fitness level. From
                high-intensity CrossFit to mindful yoga sessions, we've got your fitness journey covered.
              </p>

              <p>
                Join Form and discover what your body is truly capable of achieving.
              </p>
            </div>
          </div>

          {/* Right side - Image Carousel */}
          <div className="relative">
            <div className="relative w-full h-96 rounded-3xl overflow-hidden form-border">
              {/* Image Display */}
              <div className="relative w-full h-full">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`Form Gym ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}

                {/* Overlay for better text visibility */}
                <div className="absolute inset-0 bg-black/20"></div>
              </div>

              {/* Manual Navigation Circles */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentImageIndex
                        ? 'bg-red-500 ring-2 ring-red-400'
                        : 'bg-gray-400 hover:bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Decorative elements around the main visual */}
            <div className="absolute -top-4 -left-4 w-4 h-4 bg-red-500 rotate-45 animate-pulse"></div>
            <div className="absolute -top-4 -right-4 w-3 h-3 bg-orange-500 rotate-45 animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-3 h-3 bg-red-600 rotate-45 animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-4 h-4 bg-orange-600 rotate-45 animate-pulse"></div>
          </div>
        </div>

        {/* Trainers Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12 form-gradient-text">Meet Our Expert Trainers</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Basilis Soukoulanis', specialty: 'CrossFit & Personal Training', experience: '8 years' },
              { name: 'Natalia Paparouni', specialty: 'CrossFit & Personal Training', experience: '6 years' },
              { name: 'Martha Brecha', specialty: 'Pilates & Personal Training', experience: '5 years' }
            ].map((trainer, index) => (
              <div key={index} className="text-center booking-card bg-gray-900 p-6 rounded-2xl form-border">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold">
                  {trainer.name[0]}
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{trainer.name}</h4>
                <p className="text-red-400 text-sm mb-1">{trainer.specialty}</p>
                <p className="text-gray-400 text-xs">{trainer.experience} experience</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
