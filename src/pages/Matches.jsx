import { useMemo } from 'react'
import { Heart, MessageCircle, Calendar, MapPin, Clock } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { Link } from 'react-router-dom'

export default function Matches() {
  const { currentUser, users } = useUser()

  const matches = useMemo(() => {
    return users
      .filter(user => user.id !== currentUser?.id)
      .map(user => {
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
      .filter(user => (user.matchScore || 0) > 0)
  }, [users, currentUser])

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 animate-fade-in overflow-x-hidden">
      <div className="mb-6 sm:mb-8 animate-slide-up px-2">
        <div className="flex items-center space-x-2 sm:space-x-3 mb-2">
          <Heart className="text-purdue-gold animate-pulse-slow w-6 h-6 sm:w-8 sm:h-8" size={32} />
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purdue-black">Your Matches</h1>
        </div>
        <p className="text-sm sm:text-base text-gray-600">Playmates based on your preferences and availability</p>
      </div>

      {matches.length === 0 ? (
        <div className="card text-center py-12">
          <Heart className="mx-auto mb-4 text-gray-400" size={48} />
          <p className="text-gray-600 text-lg">No matches found yet.</p>
          <p className="text-gray-500 mt-2">Complete your profile to find playmates!</p>
        </div>
      ) : (
        <div className="space-y-4 sm:space-y-6">
          {matches.map((user, index) => {
            const commonActivities = currentUser?.activities?.filter(a => 
              user.activities.includes(a)
            ) || []
            const commonAvailability = currentUser?.availability?.filter(a => 
              user.availability.includes(a)
            ) || []

            return (
              <Link
                key={user.id}
                to={`/activity/${user.id}`}
                className="card hover:scale-[1.02] transition-all duration-300 cursor-pointer group animate-slide-up p-4 sm:p-6"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center space-x-4 sm:space-x-6 mb-4 md:mb-0">
                    <div className="text-5xl sm:text-6xl group-hover:scale-125 transition-transform flex-shrink-0">{user.avatar}</div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 mb-2 gap-2">
                        <h3 className="text-xl sm:text-2xl font-bold text-purdue-black group-hover:text-purdue-rush transition-colors truncate">{user.name}</h3>
                        <span className="px-2 sm:px-3 py-1 bg-purdue-gold text-purdue-black rounded-full text-xs sm:text-sm font-bold group-hover:scale-110 transition-transform inline-block w-fit">
                          {user.matchScore}% match
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-600 mb-1 truncate">{user.major} • {user.year}</p>
                      <p className="text-xs sm:text-sm text-gray-700 mb-3 line-clamp-2">{user.bio}</p>
                      
                      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3">
                        {user.activities.map((activity) => (
                          <span
                            key={activity}
                            className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                              commonActivities.includes(activity)
                                ? 'bg-purdue-gold text-purdue-black'
                                : 'bg-purdue-dust text-purdue-black'
                            }`}
                          >
                            {activity}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Clock size={14} className="sm:w-4 sm:h-4" />
                          <span>{user.timePreference}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar size={14} className="sm:w-4 sm:h-4" />
                          <span>{user.availability.length} days/week</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin size={14} className="sm:w-4 sm:h-4" />
                          <span>RecWell</span>
                        </div>
                        <div className="px-2 py-1 bg-purdue-steel text-white rounded text-xs">
                          {user.skillLevel}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {commonActivities.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Common Interests: {commonActivities.join(', ')}
                    </p>
                    <p className="text-sm text-gray-600">
                      Available together: {commonAvailability.join(', ') || 'None'}
                    </p>
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}

