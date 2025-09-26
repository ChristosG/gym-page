'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

// Same interfaces as the main timetable
interface BookingUser {
  id: string
  name: string
  email: string
  phone?: string
  membershipType: 'Basic' | 'Premium' | 'Elite'
  joinDate: string
  totalBookings: number
  noShows: number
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
  revenue: number
}

// Enhanced user generation for admin view
const generateAdminData = () => {
  const classes: ClassSession[] = []
  const today = new Date()

  const classTypes = [
    { type: 'CrossFit', instructors: ['Basilis Soukoulanis', 'Natalia Paparouni'], price: 35 },
    { type: 'Pilates', instructors: ['Martha Brecha'], price: 30 },
    { type: 'Personal training', instructors: ['Basilis Soukoulanis', 'Natalia Paparouni', 'Martha Brecha'], price: 50 },
    { type: 'Open gym', instructors: [''], price: 15 },
  ]

  const memberNames = [
    'Alex Thompson', 'Sarah Johnson', 'Mike Chen', 'Emma Wilson', 'David Brown',
    'Lisa Garcia', 'James Miller', 'Maria Rodriguez', 'John Davis', 'Ashley Lee',
    'Chris Taylor', 'Rachel Kim', 'Matt Johnson', 'Nicole Wang', 'Brad Smith'
  ]

  for (let day = 0; day < 14; day++) {
    const currentDate = new Date(today)
    currentDate.setDate(today.getDate() + day)
    const dateString = currentDate.toISOString().split('T')[0]

    const timeSlots = [
      '06:00', '07:00', '08:00', '09:00', '10:00',
      '12:00', '13:00', '17:00', '18:00', '19:00', '20:00'
    ]

    timeSlots.forEach((time, slotIndex) => {
      const numClasses = Math.random() > 0.4 ? (Math.random() > 0.8 ? 3 : 2) : 1

      for (let i = 0; i < numClasses; i++) {
        const classType = classTypes[Math.floor(Math.random() * classTypes.length)]
        const instructor = classType.instructors[Math.floor(Math.random() * classType.instructors.length)]
        const difficulty = ['Beginner', 'Intermediate', 'Advanced'][Math.floor(Math.random() * 3)]
        const studio = ['Studio A', 'Studio B', 'Main Floor'][i] || 'Main Floor'

        const currentBookings = Math.floor(Math.random() * 15)
        const bookedUsers: BookingUser[] = []

        for (let j = 0; j < currentBookings; j++) {
          const memberName = memberNames[j % memberNames.length]
          const joinDate = new Date()
          joinDate.setMonth(joinDate.getMonth() - Math.floor(Math.random() * 12))

          bookedUsers.push({
            id: `user-${day}-${slotIndex}-${i}-${j}`,
            name: memberName,
            email: `${memberName.toLowerCase().replace(' ', '.')}@email.com`,
            phone: `+1234567${String(j).padStart(3, '0')}`,
            membershipType: ['Basic', 'Premium', 'Elite'][Math.floor(Math.random() * 3)] as any,
            joinDate: joinDate.toISOString().split('T')[0],
            totalBookings: Math.floor(Math.random() * 50) + 10,
            noShows: Math.floor(Math.random() * 3)
          })
        }

        classes.push({
          id: `class-${day}-${slotIndex}-${i}`,
          title: `${classType.type} ${difficulty}`,
          type: classType.type as any,
          instructor,
          startTime: time,
          endTime: `${String(parseInt(time.split(':')[0]) + 1).padStart(2, '0')}:00`,
          date: dateString,
          maxCapacity: 15,
          currentBookings,
          bookedUsers,
          difficulty: difficulty as any,
          studio: studio as any,
          revenue: currentBookings * classType.price
        })
      }
    })
  }

  return classes.sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date)
    return a.startTime.localeCompare(b.startTime)
  })
}

export default function AdminDashboard() {
  const [allClasses] = useState<ClassSession[]>(generateAdminData())
  const [selectedClass, setSelectedClass] = useState<ClassSession | null>(null)
  const [viewMode, setViewMode] = useState<'overview' | 'classes' | 'members'>('overview')
  const [dateRange, setDateRange] = useState<'today' | 'week' | 'all'>('week')

  const getFilteredClasses = () => {
    const today = new Date().toISOString().split('T')[0]
    const weekFromNow = new Date()
    weekFromNow.setDate(weekFromNow.getDate() + 7)
    const weekEnd = weekFromNow.toISOString().split('T')[0]

    switch (dateRange) {
      case 'today':
        return allClasses.filter(cls => cls.date === today)
      case 'week':
        return allClasses.filter(cls => cls.date >= today && cls.date <= weekEnd)
      default:
        return allClasses
    }
  }

  const filteredClasses = getFilteredClasses()
  const totalRevenue = filteredClasses.reduce((sum, cls) => sum + cls.revenue, 0)
  const totalBookings = filteredClasses.reduce((sum, cls) => sum + cls.currentBookings, 0)
  const utilizationRate = Math.round((totalBookings / (filteredClasses.length * 15)) * 100)

  // Get all unique members
  const allMembers = Array.from(
    new Map(
      filteredClasses.flatMap(cls => cls.bookedUsers)
        .map(user => [user.email, user])
    ).values()
  )

  const getMembershipStats = () => {
    const stats = { Basic: 0, Premium: 0, Elite: 0 }
    allMembers.forEach(member => {
      stats[member.membershipType]++
    })
    return stats
  }

  const getClassTypeStats = () => {
    const stats: Record<string, { bookings: number, revenue: number }> = {}
    filteredClasses.forEach(cls => {
      if (!stats[cls.type]) {
        stats[cls.type] = { bookings: 0, revenue: 0 }
      }
      stats[cls.type].bookings += cls.currentBookings
      stats[cls.type].revenue += cls.revenue
    })
    return stats
  }

  const membershipStats = getMembershipStats()
  const classTypeStats = getClassTypeStats()

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 glass-morphism">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Image
                src="/gymlogo.png"
                alt="Form Gym Logo"
                width={40}
                height={40}
                className="logo-glow"
              />
              <div>
                <h1 className="text-2xl font-bold form-gradient-text">FORM GYM</h1>
                <p className="text-sm text-gray-400">Admin Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value as any)}
                className="bg-gray-800 border border-red-500/30 rounded-lg px-3 py-2 text-white form-border"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="all">All Data</option>
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-8">
            {[
              { key: 'overview', label: 'Overview', icon: '📊' },
              { key: 'classes', label: 'Classes', icon: '🏋️' },
              { key: 'members', label: 'Members', icon: '👥' }
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setViewMode(tab.key as any)}
                className={`flex items-center space-x-2 py-4 px-6 border-b-2 font-semibold transition-all duration-300 ${
                  viewMode === tab.key
                    ? 'border-red-500 text-red-400'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {viewMode === 'overview' && (
          <div>
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="glass-morphism p-6 rounded-2xl form-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-400">Total Revenue</h3>
                  <span className="text-2xl">💰</span>
                </div>
                <div className="text-3xl font-bold form-gradient-text">${totalRevenue.toLocaleString()}</div>
                <p className="text-sm text-gray-500 mt-2">
                  {dateRange === 'today' ? 'Today' : dateRange === 'week' ? 'This week' : 'All time'}
                </p>
              </div>

              <div className="glass-morphism p-6 rounded-2xl form-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-400">Total Bookings</h3>
                  <span className="text-2xl">📅</span>
                </div>
                <div className="text-3xl font-bold form-gradient-text">{totalBookings}</div>
                <p className="text-sm text-gray-500 mt-2">{filteredClasses.length} classes scheduled</p>
              </div>

              <div className="glass-morphism p-6 rounded-2xl form-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-400">Utilization Rate</h3>
                  <span className="text-2xl">📈</span>
                </div>
                <div className="text-3xl font-bold form-gradient-text">{utilizationRate}%</div>
                <p className="text-sm text-gray-500 mt-2">Average capacity filled</p>
              </div>

              <div className="glass-morphism p-6 rounded-2xl form-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-gray-400">Active Members</h3>
                  <span className="text-2xl">👥</span>
                </div>
                <div className="text-3xl font-bold form-gradient-text">{allMembers.length}</div>
                <p className="text-sm text-gray-500 mt-2">Unique active members</p>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Class Type Performance */}
              <div className="glass-morphism p-6 rounded-2xl form-border">
                <h3 className="text-xl font-semibold text-white mb-6">Class Performance</h3>
                <div className="space-y-4">
                  {Object.entries(classTypeStats).map(([type, stats]) => (
                    <div key={type} className="flex items-center justify-between">
                      <span className="text-gray-300">{type}</span>
                      <div className="text-right">
                        <div className="text-white font-semibold">{stats.bookings} bookings</div>
                        <div className="text-sm text-gray-400">${stats.revenue}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Membership Distribution */}
              <div className="glass-morphism p-6 rounded-2xl form-border">
                <h3 className="text-xl font-semibold text-white mb-6">Membership Distribution</h3>
                <div className="space-y-4">
                  {Object.entries(membershipStats).map(([type, count]) => (
                    <div key={type} className="flex items-center justify-between">
                      <span className="text-gray-300">{type}</span>
                      <div className="flex items-center space-x-3">
                        <div className="text-white font-semibold">{count}</div>
                        <div className="w-20 h-2 bg-gray-700 rounded">
                          <div
                            className="h-full bg-gradient-to-r from-red-500 to-orange-500 rounded"
                            style={{ width: `${(count / allMembers.length) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {viewMode === 'classes' && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold form-gradient-text">Class Management</h2>
              <button className="neon-button px-6 py-3 rounded-xl font-semibold">
                Add New Class
              </button>
            </div>

            <div className="grid gap-4">
              {filteredClasses.map(cls => (
                <div
                  key={cls.id}
                  className="glass-morphism p-6 rounded-2xl form-border cursor-pointer hover:border-red-500/50 transition-all duration-300"
                  onClick={() => setSelectedClass(cls)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{cls.title}</h3>
                      <p className="text-gray-400">
                        {new Date(cls.date).toLocaleDateString()} • {cls.startTime} - {cls.endTime} • {cls.instructor}
                      </p>
                      <p className="text-sm text-gray-500">{cls.studio}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold form-gradient-text">
                        {cls.currentBookings}/{cls.maxCapacity}
                      </div>
                      <div className="text-sm text-gray-400">${cls.revenue} revenue</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {viewMode === 'members' && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold form-gradient-text">Member Management</h2>
              <button className="neon-button px-6 py-3 rounded-xl font-semibold">
                Add New Member
              </button>
            </div>

            <div className="grid gap-4">
              {allMembers.map(member => (
                <div key={member.id} className="glass-morphism p-6 rounded-2xl form-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{member.name}</h3>
                      <p className="text-gray-400">{member.email}</p>
                      <p className="text-sm text-gray-500">
                        {member.membershipType} • Joined {new Date(member.joinDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold form-gradient-text">
                        {member.totalBookings}
                      </div>
                      <div className="text-sm text-gray-400">Total bookings</div>
                      {member.noShows > 0 && (
                        <div className="text-xs text-red-400">{member.noShows} no-shows</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Class Detail Modal */}
      {selectedClass && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-morphism p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl form-border-intense">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-3xl font-bold form-gradient-text">{selectedClass.title}</h3>
              <button
                onClick={() => setSelectedClass(null)}
                className="text-gray-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Class Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Date:</span>
                    <span className="text-white">{new Date(selectedClass.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Time:</span>
                    <span className="text-white">{selectedClass.startTime} - {selectedClass.endTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Instructor:</span>
                    <span className="text-white">{selectedClass.instructor}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Studio:</span>
                    <span className="text-white">{selectedClass.studio}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Capacity:</span>
                    <span className="text-white">{selectedClass.currentBookings}/{selectedClass.maxCapacity}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Revenue:</span>
                    <span className="text-orange-400">${selectedClass.revenue}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-white mb-4">Booked Members ({selectedClass.bookedUsers.length})</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {selectedClass.bookedUsers.map(user => (
                    <div key={user.id} className="flex items-center justify-between text-sm p-2 bg-gray-800/50 rounded">
                      <div>
                        <div className="text-white font-medium">{user.name}</div>
                        <div className="text-gray-400 text-xs">{user.membershipType}</div>
                      </div>
                      <div className="text-xs text-gray-500">{user.phone}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <button className="flex-1 border-2 border-gray-600 text-gray-300 py-3 rounded-xl font-semibold hover:bg-gray-600 transition-all duration-300">
                Edit Class
              </button>
              <button className="flex-1 border-2 border-red-500 text-red-400 py-3 rounded-xl font-semibold hover:bg-red-500 hover:text-black transition-all duration-300">
                Cancel Class
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}