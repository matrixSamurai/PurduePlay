import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Users, Calendar, TrendingUp, Activity, Zap, Sparkles } from 'lucide-react'
import { useUser } from '../context/UserContext'
import PurdueLogo from '../components/PurdueLogo'

export default function Home() {
  const { currentUser, users } = useUser()
  const [hoveredActivity, setHoveredActivity] = useState(null)
  const [animatedStats, setAnimatedStats] = useState(false)
  
  const topMatches = users
    .filter(u => u.id !== currentUser?.id)
    .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
    .slice(0, 3)

  useEffect(() => {
    setAnimatedStats(true)
  }, [])

  const activities = [
    { name: 'Basketball', icon: '🏀', count: 24 },
    { name: 'Tennis', icon: '🎾', count: 18 },
    { name: 'Swimming', icon: '🏊', count: 15 },
    { name: 'Volleyball', icon: '🏐', count: 12 },
    { name: 'Soccer', icon: '⚽', count: 20 },
    { name: 'Weightlifting', icon: '💪', count: 22 },
  ]

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 animate-fade-in overflow-x-hidden">
      {/* Hero Section */}
      <div className="text-center mb-8 sm:mb-12 animate-slide-up px-2">
        <div className="flex flex-col sm:flex-row items-center justify-center mb-4 sm:mb-6">
          <PurdueLogo size={40} className="w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 mb-3 sm:mb-0 sm:mr-4 hover:scale-110 transition-transform" />
          <div className="flex flex-col sm:flex-row items-center">
            <Sparkles className="text-purdue-gold animate-pulse-slow hidden sm:block sm:mr-2" size={32} />
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold bg-gradient-to-r from-purdue-gold to-purdue-rush bg-clip-text text-transparent px-1 sm:px-2 break-words">
              Find Your RecWell Playmates
            </h1>
            <Sparkles className="text-purdue-gold animate-pulse-slow hidden sm:block sm:ml-2" size={32} />
          </div>
        </div>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-2 sm:px-4">
          Connect with fellow Boilermakers who share your passion for staying active. 
          Discover playmates for your favorite RecWell activities!
        </p>
        <Link to="/discover" className="btn-primary inline-flex items-center space-x-2 text-base sm:text-lg px-6 sm:px-8 py-2.5 sm:py-3 group w-full sm:w-auto justify-center max-w-xs sm:max-w-none mx-auto">
          <Search size={20} className="sm:w-6 sm:h-6 group-hover:rotate-12 transition-transform" />
          <span>Start Discovering</span>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12">
        <div className={`card text-center p-4 sm:p-6 ${animatedStats ? 'animate-slide-up' : ''}`} style={{ animationDelay: '0.1s' }}>
          <Users className="mx-auto mb-2 text-purdue-gold hover:scale-125 transition-transform cursor-pointer w-6 h-6 sm:w-8 sm:h-8" size={32} />
          <div className="text-2xl sm:text-3xl font-bold text-purdue-black">{users.length}+</div>
          <div className="text-xs sm:text-sm text-gray-600">Active Players</div>
        </div>
        <div className={`card text-center p-4 sm:p-6 ${animatedStats ? 'animate-slide-up' : ''}`} style={{ animationDelay: '0.2s' }}>
          <Activity className="mx-auto mb-2 text-purdue-gold hover:scale-125 transition-transform cursor-pointer w-6 h-6 sm:w-8 sm:h-8" size={32} />
          <div className="text-2xl sm:text-3xl font-bold text-purdue-black">{activities.length}</div>
          <div className="text-xs sm:text-sm text-gray-600">Activities</div>
        </div>
        <div className={`card text-center p-4 sm:p-6 ${animatedStats ? 'animate-slide-up' : ''}`} style={{ animationDelay: '0.3s' }}>
          <Zap className="mx-auto mb-2 text-purdue-gold hover:scale-125 transition-transform cursor-pointer animate-bounce-slow w-6 h-6 sm:w-8 sm:h-8" size={32} />
          <div className="text-2xl sm:text-3xl font-bold text-purdue-black">95%</div>
          <div className="text-xs sm:text-sm text-gray-600">Match Rate</div>
        </div>
        <div className={`card text-center p-4 sm:p-6 ${animatedStats ? 'animate-slide-up' : ''}`} style={{ animationDelay: '0.4s' }}>
          <TrendingUp className="mx-auto mb-2 text-purdue-gold hover:scale-125 transition-transform cursor-pointer w-6 h-6 sm:w-8 sm:h-8" size={32} />
          <div className="text-2xl sm:text-3xl font-bold text-purdue-black">24/7</div>
          <div className="text-xs sm:text-sm text-gray-600">RecWell Access</div>
        </div>
      </div>

      {/* Top Matches Preview */}
      {topMatches.length > 0 && (
        <div className="mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-purdue-black px-2">Your Top Matches</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {topMatches.map((user, index) => (
              <Link
                key={user.id}
                to={`/activity/${user.id}`}
                className="card hover:scale-105 transition-all duration-300 cursor-pointer group animate-slide-up p-4 sm:p-6"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center space-x-3 sm:space-x-4 mb-3 sm:mb-4">
                  <div className="text-3xl sm:text-4xl group-hover:scale-125 transition-transform flex-shrink-0">{user.avatar}</div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg sm:text-xl font-bold text-purdue-black group-hover:text-purdue-rush transition-colors truncate">{user.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-600 truncate">{user.major} • {user.year}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
                  {user.activities.slice(0, 3).map((activity) => (
                    <span
                      key={activity}
                      className="px-2 sm:px-3 py-1 bg-purdue-dust text-purdue-black rounded-full text-xs sm:text-sm font-medium hover:bg-purdue-gold transition-colors"
                    >
                      {activity}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-gray-600">
                    {user.availability.length} days/week
                  </span>
                  <span className="px-2 sm:px-3 py-1 bg-purdue-gold text-purdue-black rounded-full font-bold group-hover:scale-110 transition-transform">
                    {user.matchScore}% match
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-6">
            <Link to="/matches" className="btn-secondary">
              View All Matches
            </Link>
          </div>
        </div>
      )}

      {/* Popular Activities */}
      <div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-purdue-black px-2">Popular Activities</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
          {activities.map((activity, index) => (
            <div
              key={activity.name}
              className="card text-center hover:scale-110 transition-all duration-300 cursor-pointer group animate-slide-up p-3 sm:p-6"
              style={{ animationDelay: `${index * 0.05}s` }}
              onMouseEnter={() => setHoveredActivity(activity.name)}
              onMouseLeave={() => setHoveredActivity(null)}
            >
              <div className={`text-3xl sm:text-4xl mb-2 transition-transform ${hoveredActivity === activity.name ? 'scale-125 rotate-12' : ''}`}>
                {activity.icon}
              </div>
              <div className="font-semibold text-sm sm:text-base text-purdue-black group-hover:text-purdue-rush transition-colors">{activity.name}</div>
              <div className="text-xs sm:text-sm text-gray-600 group-hover:text-purdue-black transition-colors">{activity.count} players</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 sm:mt-12 card bg-gradient-to-r from-purdue-gold to-purdue-rush text-purdue-black animate-slide-up hover:shadow-2xl p-4 sm:p-6">
        <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">Ready to Get Started?</h3>
            <p className="text-sm sm:text-base text-purdue-black/80">
              Complete your profile to find the perfect playmates for your RecWell activities.
            </p>
          </div>
          <Link to="/profile" className="btn-secondary bg-purdue-black text-white hover:bg-purdue-steel w-full sm:w-auto">
            Complete Profile
          </Link>
        </div>
      </div>
    </div>
  )
}

