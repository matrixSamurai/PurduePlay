import { useState, useMemo } from 'react'
import { Search, Filter, MapPin, Clock, Users } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { Link } from 'react-router-dom'

export default function Discover() {
  const { currentUser, users } = useUser()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedActivity, setSelectedActivity] = useState('All')
  const [selectedSkill, setSelectedSkill] = useState('All')
  const [selectedTime, setSelectedTime] = useState('All')

  const allActivities = useMemo(() => {
    const activities = new Set()
    users.forEach(user => {
      user.activities?.forEach(activity => activities.add(activity))
    })
    return Array.from(activities).sort()
  }, [users])

  const filteredUsers = useMemo(() => {
    return users
      .filter(user => user.id !== currentUser?.id)
      .filter(user => {
        const matchesSearch = 
          user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.major.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.activities.some(a => a.toLowerCase().includes(searchTerm.toLowerCase()))
        
        const matchesActivity = selectedActivity === 'All' || 
          user.activities.includes(selectedActivity)
        
        const matchesSkill = selectedSkill === 'All' || 
          user.skillLevel === selectedSkill
        
        const matchesTime = selectedTime === 'All' || 
          user.timePreference === selectedTime

        return matchesSearch && matchesActivity && matchesSkill && matchesTime
      })
      .map(user => {
        // Calculate match score
        let score = 0
        if (currentUser) {
          const commonActivities = user.activities.filter(a => 
            currentUser.activities?.includes(a)
          ).length
          score += commonActivities * 20

          const commonAvailability = user.availability.filter(a => 
            currentUser.availability?.includes(a)
          ).length
          score += commonAvailability * 10

          if (user.skillLevel === currentUser.skillLevel) score += 15
          if (user.timePreference === currentUser.timePreference) score += 10
        }
        return { ...user, matchScore: Math.min(100, score) }
      })
      .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
  }, [users, currentUser, searchTerm, selectedActivity, selectedSkill, selectedTime])

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 animate-fade-in overflow-x-hidden">
      <div className="mb-6 sm:mb-8 animate-slide-up px-2">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 text-purdue-black">Discover Playmates</h1>
        <p className="text-sm sm:text-base text-gray-600">Find fellow Boilermakers who share your interests</p>
      </div>

      {/* Search and Filters */}
      <div className="card mb-6 sm:mb-8 animate-slide-up hover:shadow-2xl p-4 sm:p-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4 sm:mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 transition-colors w-4 h-4 sm:w-5 sm:h-5" size={20} />
            <input
              type="text"
              placeholder="Search by name, major, or activity..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 sm:pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-purdue-gold focus:border-transparent transition-all hover:border-purdue-gold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Activity
            </label>
            <select
              value={selectedActivity}
              onChange={(e) => setSelectedActivity(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purdue-gold focus:border-transparent transition-all hover:border-purdue-gold cursor-pointer"
            >
              <option>All</option>
              {allActivities.map(activity => (
                <option key={activity} value={activity}>{activity}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Skill Level
            </label>
            <select
              value={selectedSkill}
              onChange={(e) => setSelectedSkill(e.target.value)}
              className="w-full px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-purdue-gold focus:border-transparent transition-all hover:border-purdue-gold cursor-pointer"
            >
              <option>All</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Preference
            </label>
            <select
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="w-full px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-purdue-gold focus:border-transparent transition-all hover:border-purdue-gold cursor-pointer"
            >
              <option>All</option>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Evening</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mb-4 flex items-center justify-between px-2">
        <h2 className="text-xl sm:text-2xl font-bold text-purdue-black">
          {filteredUsers.length} Playmate{filteredUsers.length !== 1 ? 's' : ''} Found
        </h2>
      </div>

      {filteredUsers.length === 0 ? (
        <div className="card text-center py-12">
          <Users className="mx-auto mb-4 text-gray-400" size={48} />
          <p className="text-gray-600 text-lg">No playmates found matching your criteria.</p>
          <p className="text-gray-500 mt-2">Try adjusting your filters!</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {filteredUsers.map((user, index) => (
            <Link
              key={user.id}
              to={`/activity/${user.id}`}
              className="card hover:scale-105 transition-all duration-300 cursor-pointer group animate-slide-up p-4 sm:p-6"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex items-start justify-between mb-3 sm:mb-4">
                <div className="flex items-center space-x-3 sm:space-x-4 min-w-0 flex-1">
                  <div className="text-4xl sm:text-5xl group-hover:scale-125 transition-transform flex-shrink-0">{user.avatar}</div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-purdue-black group-hover:text-purdue-rush transition-colors truncate">{user.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">{user.major}</p>
                    <p className="text-xs text-gray-500">{user.year}</p>
                  </div>
                </div>
                <div className="px-2 sm:px-3 py-1 bg-purdue-gold text-purdue-black rounded-full text-xs sm:text-sm font-bold group-hover:scale-110 transition-transform flex-shrink-0">
                  {user.matchScore}%
                </div>
              </div>

              <div className="mb-3 sm:mb-4">
                <p className="text-xs sm:text-sm text-gray-700 mb-2 line-clamp-2">{user.bio}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                {user.activities.map((activity) => (
                  <span
                    key={activity}
                    className="px-2 sm:px-3 py-1 bg-purdue-dust text-purdue-black rounded-full text-xs sm:text-sm font-medium hover:bg-purdue-gold transition-colors cursor-default"
                  >
                    {activity}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600 pt-3 sm:pt-4 border-t border-gray-200 flex-wrap gap-2">
                <div className="flex items-center space-x-1">
                  <Clock size={14} className="sm:w-4 sm:h-4" />
                  <span>{user.timePreference}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin size={14} className="sm:w-4 sm:h-4" />
                  <span>RecWell</span>
                </div>
                <div className="px-2 py-1 bg-purdue-steel text-white rounded text-xs">
                  {user.skillLevel}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

