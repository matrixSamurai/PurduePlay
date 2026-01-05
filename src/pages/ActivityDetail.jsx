import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, MessageCircle, Calendar, MapPin, Clock, Users, Star } from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function ActivityDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { currentUser, users } = useUser()

  const user = users.find(u => u.id === id)

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card text-center py-12">
          <p className="text-gray-600 text-lg">User not found</p>
          <Link to="/discover" className="btn-primary mt-4 inline-block">
            Back to Discover
          </Link>
        </div>
      </div>
    )
  }

  const commonActivities = currentUser?.activities?.filter(a => 
    user.activities.includes(a)
  ) || []
  const commonAvailability = currentUser?.availability?.filter(a => 
    user.availability.includes(a)
  ) || []

  let matchScore = 0
  if (currentUser) {
    matchScore += commonActivities.length * 20
    matchScore += commonAvailability.length * 10
    if (user.skillLevel === currentUser.skillLevel) matchScore += 15
    if (user.timePreference === currentUser.timePreference) matchScore += 10
  }
  matchScore = Math.min(100, matchScore)

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 animate-fade-in overflow-x-hidden">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 hover:text-purdue-black mb-4 sm:mb-6 transition-all hover:scale-105 group text-sm sm:text-base"
      >
        <ArrowLeft size={18} className="sm:w-5 sm:h-5 group-hover:-translate-x-1 transition-transform" />
        <span>Back</span>
      </button>

      <div className="card mb-4 sm:mb-6 animate-slide-up hover:shadow-2xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 mb-4 sm:mb-6">
          <div className="text-5xl sm:text-6xl md:text-7xl hover:scale-125 transition-transform cursor-pointer flex-shrink-0">{user.avatar}</div>
          <div className="flex-1 w-full sm:w-auto text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-3 mb-2 gap-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-purdue-black hover:text-purdue-rush transition-colors">{user.name}</h1>
              <span className="px-3 sm:px-4 py-1 bg-purdue-gold text-purdue-black rounded-full text-xs sm:text-sm font-bold hover:scale-110 transition-transform cursor-default inline-block w-fit mx-auto sm:mx-0">
                {matchScore}% match
              </span>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-1">{user.major} • {user.year}</p>
            <p className="text-sm sm:text-base text-gray-700">{user.bio}</p>
          </div>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
              <Clock size={16} />
              <span>Time Preference</span>
            </h3>
            <p className="text-gray-900 font-semibold">{user.timePreference}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
              <Star size={16} />
              <span>Skill Level</span>
            </h3>
            <p className="text-gray-900 font-semibold">{user.skillLevel}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
              <Calendar size={16} />
              <span>Availability</span>
            </h3>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {user.availability.map((day) => (
                <span
                  key={day}
                  className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium ${
                    commonAvailability.includes(day)
                      ? 'bg-purdue-gold text-purdue-black'
                      : 'bg-purdue-dust text-purdue-black'
                  }`}
                >
                  {day}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
              <MapPin size={16} />
              <span>Location</span>
            </h3>
            <p className="text-gray-900 font-semibold">Purdue RecWell</p>
          </div>
        </div>

        <div>
          <h3 className="text-base sm:text-lg font-bold text-purdue-black mb-3 sm:mb-4">Activities</h3>
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {user.activities.map((activity) => (
              <span
                key={activity}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium ${
                  commonActivities.includes(activity)
                    ? 'bg-purdue-gold text-purdue-black border-2 border-purdue-rush'
                    : 'bg-purdue-dust text-purdue-black'
                }`}
              >
                {activity}
                {commonActivities.includes(activity) && ' ✓'}
              </span>
            ))}
          </div>
        </div>
      </div>

      {commonActivities.length > 0 && (
        <div className="card bg-gradient-to-r from-purdue-dust to-purdue-gold mb-6">
          <h3 className="text-lg font-bold text-purdue-black mb-2">Common Interests</h3>
          <p className="text-purdue-black/80 mb-3">
            You both enjoy: <strong>{commonActivities.join(', ')}</strong>
          </p>
          {commonAvailability.length > 0 ? (
            <p className="text-purdue-black/80">
              Available together on: <strong>{commonAvailability.join(', ')}</strong>
            </p>
          ) : (
            <p className="text-purdue-black/80">
              Consider coordinating schedules to find common availability!
            </p>
          )}
        </div>
      )}

      <div className="card bg-purdue-black text-white">
        <h3 className="text-xl font-bold mb-4">RecWell Facilities</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <div>
            <h4 className="font-semibold mb-2 text-purdue-gold">Available Courts</h4>
            <ul className="text-sm space-y-1 text-gray-300">
              <li>• Basketball Courts (6)</li>
              <li>• Tennis Courts (12)</li>
              <li>• Volleyball Courts (4)</li>
              <li>• Racquetball Courts (8)</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2 text-purdue-gold">Other Facilities</h4>
            <ul className="text-sm space-y-1 text-gray-300">
              <li>• Olympic Pool</li>
              <li>• Weight Room</li>
              <li>• Climbing Wall</li>
              <li>• Group Fitness Studios</li>
            </ul>
          </div>
        </div>
        <p className="text-sm text-gray-400">
          Hours: Mon-Fri 6:00 AM - 11:00 PM | Sat-Sun 8:00 AM - 10:00 PM
        </p>
      </div>

      <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4 sm:space-x-4 animate-slide-up">
        <button className="btn-primary flex-1 flex items-center justify-center space-x-2 group text-sm sm:text-base">
          <MessageCircle size={18} className="sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
          <span>Send Message</span>
        </button>
        <button className="btn-secondary flex-1 flex items-center justify-center space-x-2 group text-sm sm:text-base">
          <Calendar size={18} className="sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
          <span>Schedule Activity</span>
        </button>
      </div>
    </div>
  )
}

