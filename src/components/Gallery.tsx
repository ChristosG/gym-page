'use client'

import { useState } from 'react'
import Image from 'next/image'

const paintings = [
  {
    id: 1,
    title: "Neon Dreams",
    description: "Abstract expressionism meets digital age aesthetics",
    year: "2024",
    medium: "Acrylic on canvas",
    dimensions: "120 x 90 cm",
    image: "/api/placeholder/600/800",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: 2,
    title: "Electric Emotions",
    description: "Vibrant exploration of human consciousness",
    year: "2024",
    medium: "Oil and mixed media",
    dimensions: "100 x 100 cm",
    image: "/api/placeholder/600/600",
    color: "from-purple-500 to-pink-600"
  },
  {
    id: 3,
    title: "Digital Metamorphosis",
    description: "The transformation of traditional art forms",
    year: "2023",
    medium: "Acrylic and digital elements",
    dimensions: "150 x 75 cm",
    image: "/api/placeholder/600/900",
    color: "from-yellow-500 to-orange-600"
  },
  {
    id: 4,
    title: "Synthetic Serenity",
    description: "Finding peace in the technological landscape",
    year: "2023",
    medium: "Watercolor and ink",
    dimensions: "80 x 120 cm",
    image: "/api/placeholder/600/700",
    color: "from-green-500 to-emerald-600"
  },
  {
    id: 5,
    title: "Quantum Reflections",
    description: "Parallel dimensions of artistic expression",
    year: "2024",
    medium: "Mixed media on wood",
    dimensions: "110 x 85 cm",
    image: "/api/placeholder/600/650",
    color: "from-indigo-500 to-purple-600"
  },
  {
    id: 6,
    title: "Holographic Heart",
    description: "Love in the age of artificial intelligence",
    year: "2024",
    medium: "Acrylic and holographic paint",
    dimensions: "90 x 90 cm",
    image: "/api/placeholder/600/600",
    color: "from-pink-500 to-red-600"
  }
]

export default function Gallery() {
  const [selectedPainting, setSelectedPainting] = useState<typeof paintings[0] | null>(null)

  return (
    <section id="gallery" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 gradient-text leading-none">
            GALLERY
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            A curated collection of contemporary works exploring the boundaries between traditional and digital art
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {paintings.map((painting, index) => (
            <div
              key={painting.id}
              className="group cursor-pointer"
              onClick={() => setSelectedPainting(painting)}
            >
              <div className="relative overflow-hidden rounded-2xl neon-border bg-gray-900 h-80">
                {/* Placeholder for artwork */}
                <div className={`absolute inset-0 bg-gradient-to-br ${painting.color} opacity-60`} />
                <div className="absolute inset-0 bg-black/40" />

                {/* Overlay content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-300 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-2xl font-bold text-white mb-2 glow">
                    {painting.title}
                  </h3>
                  <p className="text-gray-300 mb-2">{painting.description}</p>
                  <p className="text-sm text-cyan-400">{painting.year} • {painting.medium}</p>
                </div>

                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for selected painting */}
      {selectedPainting && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPainting(null)}
        >
          <div
            className="bg-gray-900 rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto neon-border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <div className={`aspect-square rounded-2xl bg-gradient-to-br ${selectedPainting.color} opacity-80`} />
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-4xl font-bold gradient-text mb-4">
                    {selectedPainting.title}
                  </h3>
                  <p className="text-xl text-gray-300 mb-6">
                    {selectedPainting.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Year:</span>
                    <span className="text-white">{selectedPainting.year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Medium:</span>
                    <span className="text-white">{selectedPainting.medium}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Dimensions:</span>
                    <span className="text-white">{selectedPainting.dimensions}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedPainting(null)}
                  className="w-full mt-8 py-3 px-6 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl text-white font-semibold hover:from-cyan-600 hover:to-purple-600 transition-all duration-300 neon-border"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}