'use client'

import { useState, useEffect } from 'react'

// Backend integration placeholders
interface BookingUser {
  id: string
  name: string
  email: string
  phone?: string
  membershipType: 'Basic' | 'Premium' | 'Elite'
}

interface ClassSession {
  id: string
  title: string
  type: 'CrossFit' | 'Pilates' | 'Personal training' | 'Open gym' 
  instructor: string
  startTime: string
  endTime: string
  date: string
  maxCapacity: number
  currentBookings: number
  bookedUsers: BookingUser[]
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  studio: 'Studio A' | 'Studio B' | 'Main Floor'
}

// Generate 2 weeks of comprehensive dummy data
const generateScheduleData = (): ClassSession[] => {
  const classes = []
  const today = new Date()

  const classTypes = [
    { type: 'CrossFit', instructors: ['Basilis Soukoulanis', 'Natalia Paparouni'], difficulties: ['Intermediate', 'Advanced'] },
    { type: 'Pilates', instructors: ['Martha Brecha'], difficulties: ['Beginner', 'Intermediate'] },
    { type: 'Personal training', instructors: ['Basilis Soukoulanis', 'Natalia Paparouni', 'Martha Brecha'], difficulties: ['Beginner', 'Intermediate', 'Advanced'] },
    { type: 'Open gym', instructors: [''], difficulties: ['Beginner', 'Intermediate', 'Advanced'] }
  ]

  const timeSlots = [
    { start: '06:00', end: '07:00' },
    { start: '07:00', end: '08:00' },
    { start: '08:00', end: '09:00' },
    { start: '09:00', end: '10:00' },
    { start: '10:00', end: '11:00' },
    { start: '12:00', end: '13:00' },
    { start: '13:00', end: '14:00' },
    { start: '17:00', end: '18:00' },
    { start: '18:00', end: '19:00' },
    { start: '19:00', end: '20:00' },
    { start: '20:00', end: '21:00' }
  ]

  const studios = ['Studio A', 'Studio B', 'Main Floor']

  // Generate 14 days of classes
  for (let day = 0; day < 14; day++) {
    const currentDate = new Date(today)
    currentDate.setDate(today.getDate() + day)
    const dateString = currentDate.toISOString().split('T')[0]

    timeSlots.forEach((slot, slotIndex) => {
      // Randomly assign 1-3 concurrent classes per time slot
      const numClasses = Math.random() > 0.3 ? (Math.random() > 0.7 ? 3 : 2) : 1

      for (let i = 0; i < numClasses; i++) {
        const classType = classTypes[Math.floor(Math.random() * classTypes.length)]
        const instructor = classType.instructors[Math.floor(Math.random() * classType.instructors.length)]
        const difficulty = classType.difficulties[Math.floor(Math.random() * classType.difficulties.length)]
        const studio = studios[i] || studios[Math.floor(Math.random() * studios.length)]

        const currentBookings = Math.floor(Math.random() * 15)
        const maxCapacity = 15

        // Generate dummy users
        const bookedUsers: BookingUser[] = []
        for (let j = 0; j < currentBookings; j++) {
          bookedUsers.push({
            id: `user-${day}-${slotIndex}-${i}-${j}`,
            name: `Member ${j + 1}`,
            email: `member${j + 1}@email.com`,
            phone: `+1234567${String(j).padStart(3, '0')}`,
            membershipType: ['Basic', 'Premium', 'Elite'][Math.floor(Math.random() * 3)] as any
          })
        }

        classes.push({
          id: `class-${day}-${slotIndex}-${i}`,
          title: `${classType.type} ${difficulty}`,
          type: classType.type as any,
          instructor,
          startTime: slot.start,
          endTime: slot.end,
          date: dateString,
          maxCapacity,
          currentBookings,
          bookedUsers,
          difficulty: difficulty as any,
          studio: studio as any
        })
      }
    })
  }

  return classes.sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date)
    return a.startTime.localeCompare(b.startTime)
  })
}

export default function Timetable() {
  const [allClasses] = useState<ClassSession[]>(generateScheduleData())
  const [filteredClasses, setFilteredClasses] = useState<ClassSession[]>([])
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const [selectedDate, setSelectedDate] = useState<string>('')
  const [bookingModal, setBookingModal] = useState<ClassSession | null>(null)

  const classTypes = ['CrossFit', 'Pilates', 'Personal training', 'Open gym']
  const difficulties = ['Beginner', 'Intermediate', 'Advanced']

  // Get next 14 days starting from today
  const getDates = () => {
    const dates = []
    const today = new Date()
    for (let i = 0; i < 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push({
        date: date.toISOString().split('T')[0],
        display: date.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          weekday: 'short'
        }),
        isToday: i === 0
      })
    }
    return dates
  }

  const dates = getDates()

  useEffect(() => {
    if (!selectedDate) {
      setSelectedDate(dates[0].date)
    }
  }, [])

  useEffect(() => {
    let filtered = allClasses.filter(cls => cls.date === selectedDate)

    if (selectedFilters.length > 0) {
      filtered = filtered.filter(cls =>
        selectedFilters.includes(cls.type) ||
        selectedFilters.includes(cls.difficulty)
      )
    }

    setFilteredClasses(filtered)
  }, [selectedDate, selectedFilters, allClasses])

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    )
  }

  const getClassColor = (type: string) => {
    const colors = {
      'CrossFit': 'from-red-500 to-red-600',
      'Pilates': 'from-pink-500 to-pink-600',
      'Personal training': 'from-orange-500 to-orange-600',
      'Open gym': 'from-blue-500 to-blue-600'
    }
    return colors[type as keyof typeof colors] || 'from-gray-500 to-gray-600'
  }

  const handleBookClass = async (classSession: ClassSession) => {
    setBookingModal(classSession)
  }

  const confirmBooking = async () => {
    if (!bookingModal) return

    // Backend integration placeholder
    console.log('🔄 Backend API Call - Book Class:', {
      classId: bookingModal.id,
      userId: 'current-user-id', // Would come from auth context
      timestamp: new Date().toISOString()
    })

    // Simulate API call
    setTimeout(() => {
      alert(`Successfully booked ${bookingModal.title} on ${new Date(bookingModal.date).toLocaleDateString()}`)
      setBookingModal(null)
    }, 500)
  }

  const groupClassesByTime = (classes: ClassSession[]) => {
    const grouped = classes.reduce((acc, cls) => {
      const timeKey = cls.startTime
      if (!acc[timeKey]) acc[timeKey] = []
      acc[timeKey].push(cls)
      return acc
    }, {} as Record<string, ClassSession[]>)

    return Object.entries(grouped).sort(([a], [b]) => a.localeCompare(b))
  }

  return (
    <section id="timetable" className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 form-gradient-text leading-none">
            ELITE SCHEDULE
          </h2>
          <div className="h-1 w-40 bg-gradient-to-r from-red-500 to-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
            Master your week. Book premium training sessions with elite coaches.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Filter by Class Type</h3>
          <div className="flex flex-wrap gap-3 mb-6">
            {classTypes.map(type => (
              <button
                key={type}
                onClick={() => toggleFilter(type)}
                className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  selectedFilters.includes(type)
                    ? 'neon-button text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 form-border'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <h3 className="text-xl font-semibold text-white mb-4">Filter by Difficulty</h3>
          <div className="flex flex-wrap gap-3">
            {difficulties.map(difficulty => (
              <button
                key={difficulty}
                onClick={() => toggleFilter(difficulty)}
                className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                  selectedFilters.includes(difficulty)
                    ? 'neon-button text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 form-border'
                }`}
              >
                {difficulty}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Date Scroll */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-4">Select Date</h3>
          <div className="scroll-container overflow-x-auto pb-4">
            <div className="flex gap-4 min-w-max">
              {dates.map(({ date, display, isToday }) => (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`flex-shrink-0 px-6 py-4 rounded-xl font-semibold transition-all duration-300 min-w-[120px] ${
                    selectedDate === date
                      ? 'neon-button text-white'
                      : isToday
                      ? 'bg-gray-800 text-orange-400 form-border-intense'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 form-border'
                  }`}
                >
                  <div className="text-sm">{display.split(' ')[0]}</div>
                  <div className="text-lg font-bold">{display.split(' ')[1]}</div>
                  {isToday && <div className="text-xs text-orange-400">TODAY</div>}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Classes Schedule */}
        <div className="space-y-6">
          {groupClassesByTime(filteredClasses).map(([time, classes]) => (
            <div key={time} className="glass-morphism p-6 rounded-2xl">
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                {/* Time */}
                <div className="lg:w-32 flex-shrink-0">
                  <div className="text-3xl font-bold form-gradient-text">{time}</div>
                  <div className="text-sm text-gray-400">60 min</div>
                </div>

                {/* Classes */}
                <div className="flex-1 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {classes.map(cls => (
                    <div key={cls.id} className="class-slot p-4 rounded-xl">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getClassColor(cls.type)}`}></div>
                            <h4 className="font-bold text-white">{cls.title}</h4>
                          </div>
                          <p className="text-sm text-gray-400">{cls.instructor}</p>
                          <p className="text-xs text-gray-500">{cls.studio}</p>
                        </div>
                        <div className="text-right">
                          <div className={`text-sm font-semibold ${
                            cls.maxCapacity - cls.currentBookings <= 2
                              ? 'text-red-400'
                              : cls.maxCapacity - cls.currentBookings <= 5
                              ? 'text-orange-400'
                              : 'text-orange-400'
                          }`}>
                            {cls.maxCapacity - cls.currentBookings} spots
                          </div>
                          <div className="text-xs text-gray-500">
                            {cls.currentBookings}/{cls.maxCapacity}
                          </div>
                        </div>
                      </div>

                      {cls.currentBookings < cls.maxCapacity ? (
                        <button
                          onClick={() => handleBookClass(cls)}
                          className="w-full neon-button text-white py-2 rounded-lg font-semibold text-sm transform hover:scale-105 transition-all duration-300"
                        >
                          BOOK NOW
                        </button>
                      ) : (
                        <button
                          disabled
                          className="w-full bg-gray-600 text-gray-400 py-2 rounded-lg font-semibold text-sm cursor-not-allowed"
                        >
                          FULLY BOOKED
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredClasses.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏋️</div>
            <h3 className="text-2xl font-bold text-gray-400 mb-2">No classes match your filters</h3>
            <p className="text-gray-500">Try adjusting your filters or select a different date</p>
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {bookingModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-morphism p-8 max-w-md w-full rounded-3xl form-border-intense">
            <h3 className="text-2xl font-bold text-white mb-6 text-center form-glow">
              Confirm Booking
            </h3>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between">
                <span className="text-gray-400">Class:</span>
                <span className="text-white font-semibold">{bookingModal.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Date:</span>
                <span className="text-white font-semibold">
                  {new Date(bookingModal.date).toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Time:</span>
                <span className="text-white font-semibold">
                  {bookingModal.startTime} - {bookingModal.endTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Instructor:</span>
                <span className="text-white font-semibold">{bookingModal.instructor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Studio:</span>
                <span className="text-white font-semibold">{bookingModal.studio}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Available:</span>
                <span className="text-red-400 font-semibold">
                  {bookingModal.maxCapacity - bookingModal.currentBookings} spots left
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setBookingModal(null)}
                className="flex-1 border-2 border-gray-600 text-gray-300 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={confirmBooking}
                className="flex-1 neon-button text-white py-3 rounded-xl font-semibold transition-all duration-300"
              >
                CONFIRM
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}