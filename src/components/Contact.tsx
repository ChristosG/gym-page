'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'

// Dynamically import MapContainer to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false })
const Marker = dynamic(() => import('react-leaflet').then(mod => mod.Marker), { ssr: false })
const Popup = dynamic(() => import('react-leaflet').then(mod => mod.Popup), { ssr: false })

export default function Contact() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    // Import Leaflet CSS
    import('leaflet/dist/leaflet.css')

    // Fix for default markers in react-leaflet
    if (typeof window !== 'undefined') {
      const L = require('leaflet')
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
      })
    }
  }, [])

  // Coordinates for Megalou Alexandrou 18, Kardamitsia, Ioannina, Greece
  const gymLocation = [39.6643, 20.8518] // Ioannina coordinates
  const address = "Megalou Alexandrou 18, Kardamitsia, Ioannina, Greece"
  const phoneNumber = "0000000"

  const openMapApp = () => {
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)

    if (isMobile) {
      // Try to open native map app
      const mapsUrl = `https://maps.google.com/maps?q=${encodeURIComponent(address)}`
      window.open(mapsUrl, '_blank')
    } else {
      // For desktop, scroll to map section
      const mapElement = document.getElementById('map-section')
      if (mapElement) {
        mapElement.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <section id="contact" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 form-gradient-text leading-none">
            CONTACT US
          </h2>
          <div className="h-1 w-32 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Ready to transform your fitness journey? Get in touch with Form and
            become part of our elite community.
          </p>
        </div>

        {/* Contact Information Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Details */}
          <div className="space-y-8">
            {/* Address */}
            <div className="booking-card bg-gray-900 p-8 rounded-2xl form-border">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">📍</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Visit Us</h3>
                  <p className="text-red-400 leading-relaxed">{address}</p>
                  <button
                    onClick={openMapApp}
                    className="mt-3 text-orange-400 hover:text-orange-300 text-sm underline transition-colors"
                  >
                    📱 Open in Maps
                  </button>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="booking-card bg-gray-900 p-8 rounded-2xl form-border">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">📞</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Call Us</h3>
                  <a
                    href={`tel:${phoneNumber}`}
                    className="text-red-400 hover:text-red-300 transition-colors text-lg font-semibold"
                  >
                    {phoneNumber}
                  </a>
                  <p className="text-gray-400 text-sm mt-1">Available 24/7 for emergencies</p>
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="booking-card bg-gray-900 p-8 rounded-2xl form-border">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">📧</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Email Us</h3>
                  <a
                    href="mailto:info@formgym.com"
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    info@formgym.com
                  </a>
                  <p className="text-gray-400 text-sm mt-1">Quick response guaranteed</p>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="booking-card bg-gray-900 p-8 rounded-2xl form-border">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">🕒</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Operating Hours</h3>
                  <div className="text-red-400 space-y-1">
                    <p>Monday - Friday: 5:00 AM - 11:00 PM</p>
                    <p>Saturday: 6:00 AM - 10:00 PM</p>
                    <p>Sunday: 7:00 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div id="map-section">
            <div className="booking-card bg-gray-900 p-6 rounded-2xl form-border h-full">
              <h3 className="text-xl font-bold text-white mb-4 text-center">Find Us Here</h3>
              <div className="h-96 rounded-xl overflow-hidden">
                {isClient ? (
                  <MapContainer
                    center={gymLocation as [number, number]}
                    zoom={15}
                    style={{ height: '100%', width: '100%' }}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    <Marker position={gymLocation as [number, number]}>
                      <Popup>
                        <div className="text-center">
                          <strong>Form Gym</strong><br />
                          {address}
                        </div>
                      </Popup>
                    </Marker>
                  </MapContainer>
                ) : (
                  <div className="h-full bg-gray-800 rounded-xl flex items-center justify-center">
                    <p className="text-gray-400">Loading map...</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 p-8 rounded-3xl form-border">
            <h3 className="text-3xl font-bold text-white mb-4 form-glow">
              Ready to Master Your Limits?
            </h3>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Take the first step towards elite performance. Contact us today to begin
              your transformation journey with Form's cutting-edge training methodologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`tel:${phoneNumber}`}
                className="neon-button text-white px-8 py-4 rounded-xl font-bold text-lg transform hover:scale-105 pulse-red transition-all duration-300"
              >
                📞 Call Now
              </a>
              <button
                onClick={openMapApp}
                className="border-2 border-red-500 text-red-400 px-8 py-4 rounded-xl font-bold text-lg hover:bg-red-500 hover:text-black transition-all duration-300 transform hover:scale-105 form-border"
              >
                📍 Get Directions
              </button>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="mt-16 text-center">
          <h4 className="text-xl font-bold text-white mb-6 form-glow">Follow Our Journey</h4>
          <div className="flex justify-center space-x-8">
            {[
              { name: 'Instagram', handle: '@form_gym', icon: 'I' },
              { name: 'Facebook', handle: 'Form Gym', icon: 'F' },
              { name: 'YouTube', handle: 'Form Fitness', icon: 'Y' }
            ].map((social, index) => (
              <div key={index} className="text-center group">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-2 hover:scale-110 transition-transform cursor-pointer group-hover:shadow-lg group-hover:shadow-red-500/25">
                  <span className="text-white font-bold text-lg">{social.icon}</span>
                </div>
                <p className="text-red-400 text-sm group-hover:text-red-300 transition-colors">{social.handle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 pt-8 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-500 mb-4">
            © 2024 Form Gym. All rights reserved.
          </p>
          <div className="flex justify-center space-x-6">
            <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </footer>
    </section>
  )
}