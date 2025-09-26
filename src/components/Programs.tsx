'use client'

const programs = [
  {
    id: 1,
    name: "Elite CrossFit",
    description: "High-intensity functional fitness for peak performance and mental toughness",
    duration: "60 min",
    intensity: "Elite",
    maxParticipants: 12,
    features: ["Olympic Lifting", "Metabolic Conditioning", "Mental Resilience", "1-on-1 Coaching"],
    icon: "🏋️",
    sessionPrice: "$7",
    monthlyPrice: "$60"
  },
  {
    id: 2,
    name: "Pilates",
    description: "Precision-based movement developing core strength and body awareness",
    duration: "55 min",
    intensity: "Moderate",
    maxParticipants: 15,
    features: ["Core Stability", "Posture Correction", "Reformer Work", "Flexibility"],
    icon: "🤸",
    sessionPrice: "$10",
    monthlyPrice: "$80"
  },
  {
    id: 3,
    name: "Personal Training",
    description: "Bespoke training plans tailored to your unique goals and needs",
    duration: "60 min",
    intensity: "High",
    maxParticipants: 4,
    features: ["Progressive Overload", "Form Mastery", "Strength Gains", "Personal Records"],
    icon: "💪",
    sessionPrice: "$15",
    monthlyPrice: "$90"
  },
]

export default function Programs() {
  return (
    <section id="programs" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 form-gradient-text leading-none">
            ELITE PROGRAMS
          </h2>
          <div className="h-1 w-40 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Scientifically designed programs for those who refuse to accept limitations
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div
              key={program.id}
              className="booking-card bg-gray-900 rounded-2xl p-6 form-border hover:border-red-500/50 transition-all duration-300"
            >
              {/* Program Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="text-4xl">{program.icon}</div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Duration</div>
                  <div className="text-red-400 font-semibold">{program.duration}</div>
                </div>
              </div>

              {/* Program Info */}
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white mb-2 form-glow">
                  {program.name}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  {program.description}
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Per Session:</span>
                    <span className="text-lg font-bold form-gradient-text">{program.sessionPrice}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400">Monthly Unlimited:</span>
                    <span className="text-lg font-bold form-gradient-text">{program.monthlyPrice}</span>
                  </div>
                </div>
              </div>

              {/* Program Details */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-xs text-gray-400 mb-1">Intensity</div>
                  <div className="text-red-400 font-semibold text-sm">{program.intensity}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-1">Max Size</div>
                  <div className="text-red-400 font-semibold text-sm">{program.maxParticipants}</div>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <div className="text-xs text-gray-400 mb-2">Program Focus</div>
                <div className="flex flex-wrap gap-2">
                  {program.features.map((feature, index) => (
                    <span
                      key={index}
                      className="text-xs bg-red-900/30 text-red-300 px-2 py-1 rounded-full border border-red-500/20"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  )
}