import { useState } from 'react'
import { Save, Edit2, User, Mail, GraduationCap, Calendar, Clock } from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function Profile() {
  const { currentUser, updateUser } = useUser()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(currentUser || {})

  const activities = [
    'Basketball', 'Tennis', 'Swimming', 'Volleyball', 'Soccer', 
    'Weightlifting', 'Yoga', 'Running', 'Badminton', 'Racquetball'
  ]

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  const skillLevels = ['Beginner', 'Intermediate', 'Advanced']
  const timePreferences = ['Morning', 'Afternoon', 'Evening']

  const handleSave = () => {
    updateUser(formData)
    setIsEditing(false)
  }

  const toggleActivity = (activity) => {
    const current = formData.activities || []
    if (current.includes(activity)) {
      setFormData({ ...formData, activities: current.filter(a => a !== activity) })
    } else {
      setFormData({ ...formData, activities: [...current, activity] })
    }
  }

  const toggleDay = (day) => {
    const current = formData.availability || []
    if (current.includes(day)) {
      setFormData({ ...formData, availability: current.filter(d => d !== day) })
    } else {
      setFormData({ ...formData, availability: [...current, day] })
    }
  }

  if (!currentUser) {
    return <div className="text-center py-12">Loading...</div>
  }

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 animate-fade-in overflow-x-hidden">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4 animate-slide-up">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-purdue-black">Your Profile</h1>
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="btn-primary flex items-center space-x-2 group w-full sm:w-auto justify-center"
          >
            <Edit2 size={18} className="sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
            <span className="text-sm sm:text-base">Edit Profile</span>
          </button>
        ) : (
          <button
            onClick={handleSave}
            className="btn-primary flex items-center space-x-2 group w-full sm:w-auto justify-center"
          >
            <Save size={18} className="sm:w-5 sm:h-5 group-hover:scale-110 transition-transform" />
            <span className="text-sm sm:text-base">Save Changes</span>
          </button>
        )}
      </div>

      <div className="card mb-6 animate-slide-up hover:shadow-2xl p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 mb-4 sm:mb-6">
          <div className="text-5xl sm:text-6xl hover:scale-125 transition-transform cursor-pointer flex-shrink-0">{formData.avatar || '👤'}</div>
          <div className="flex-1 w-full sm:w-auto text-center sm:text-left">
            {isEditing ? (
                <input
                  type="text"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full text-lg sm:text-xl md:text-2xl font-bold text-purdue-black border-b-2 border-purdue-gold focus:outline-none mb-2 text-center sm:text-left"
                  placeholder="Your Name"
                />
            ) : (
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-purdue-black break-words">{formData.name}</h2>
            )}
            <div className="flex items-center space-x-2 text-gray-600 mt-2">
              <Mail size={16} />
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="flex-1 border-b border-gray-300 focus:outline-none focus:border-purdue-gold text-sm sm:text-base min-w-0"
                  placeholder="email@purdue.edu"
                />
              ) : (
                <span>{formData.email}</span>
              )}
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
              <GraduationCap size={16} />
              <span>Year & Major</span>
            </label>
            {isEditing ? (
              <div className="space-y-2">
                <select
                  value={formData.year || ''}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-purdue-gold"
                >
                  <option value="">Select Year</option>
                  <option>Freshman</option>
                  <option>Sophomore</option>
                  <option>Junior</option>
                  <option>Senior</option>
                  <option>Graduate</option>
                </select>
                <input
                  type="text"
                  value={formData.major || ''}
                  onChange={(e) => setFormData({ ...formData, major: e.target.value })}
                  className="w-full px-3 sm:px-4 py-2 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-purdue-gold"
                  placeholder="Your Major"
                />
              </div>
            ) : (
              <p className="text-gray-700">{formData.year} • {formData.major}</p>
            )}
          </div>

          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
              <Clock size={16} />
              <span>Skill Level & Time</span>
            </label>
            {isEditing ? (
              <div className="space-y-2">
                <select
                  value={formData.skillLevel || ''}
                  onChange={(e) => setFormData({ ...formData, skillLevel: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purdue-gold"
                >
                  <option value="">Select Skill Level</option>
                  {skillLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
                <select
                  value={formData.timePreference || ''}
                  onChange={(e) => setFormData({ ...formData, timePreference: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purdue-gold"
                >
                  <option value="">Select Time Preference</option>
                  {timePreferences.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            ) : (
              <p className="text-gray-700">
                {formData.skillLevel} • {formData.timePreference}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
          {isEditing ? (
            <textarea
              value={formData.bio || ''}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purdue-gold h-24"
              placeholder="Tell others about yourself..."
            />
          ) : (
            <p className="text-gray-700">{formData.bio || 'No bio yet.'}</p>
          )}
        </div>
      </div>

      <div className="card mb-6">
        <h3 className="text-xl font-bold text-purdue-black mb-4">Activities</h3>
        {isEditing ? (
          <div className="flex flex-wrap gap-2">
            {activities.map((activity) => (
              <button
                key={activity}
                onClick={() => toggleActivity(activity)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 text-sm sm:text-base ${
                  formData.activities?.includes(activity)
                    ? 'bg-purdue-gold text-purdue-black font-semibold shadow-md'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {activity}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {formData.activities?.map((activity) => (
              <span
                key={activity}
                className="px-4 py-2 bg-purdue-dust text-purdue-black rounded-full font-medium"
              >
                {activity}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h3 className="text-xl font-bold text-purdue-black mb-4">Availability</h3>
        {isEditing ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => toggleDay(day)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-all duration-200 hover:scale-110 active:scale-95 text-xs sm:text-sm ${
                  formData.availability?.includes(day)
                    ? 'bg-purdue-gold text-purdue-black font-semibold shadow-md'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {day.slice(0, 3)}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {formData.availability?.map((day) => (
              <span
                key={day}
                className="px-4 py-2 bg-purdue-dust text-purdue-black rounded-full font-medium"
              >
                {day}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

