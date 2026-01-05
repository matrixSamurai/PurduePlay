import { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [users, setUsers] = useState([])

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('purduePlayUser')
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser))
    } else {
      // Create default user
      const defaultUser = {
        id: '1',
        name: 'You',
        email: 'you@purdue.edu',
        year: 'Junior',
        major: 'Computer Science',
        activities: ['Basketball', 'Tennis', 'Swimming'],
        skillLevel: 'Intermediate',
        availability: ['Monday', 'Wednesday', 'Friday'],
        timePreference: 'Evening',
        bio: 'Looking for playmates to stay active at RecWell!',
        avatar: '👤'
      }
      setCurrentUser(defaultUser)
      localStorage.setItem('purduePlayUser', JSON.stringify(defaultUser))
    }

    // Load sample users
    const sampleUsers = [
      {
        id: '2',
        name: 'Alex Johnson',
        email: 'ajohnson@purdue.edu',
        year: 'Senior',
        major: 'Engineering',
        activities: ['Basketball', 'Volleyball', 'Weightlifting'],
        skillLevel: 'Advanced',
        availability: ['Monday', 'Wednesday', 'Friday'],
        timePreference: 'Evening',
        bio: 'Love playing basketball and staying fit! Always up for a game.',
        avatar: '🏀',
        matchScore: 95
      },
      {
        id: '3',
        name: 'Sarah Chen',
        email: 'schen@purdue.edu',
        year: 'Sophomore',
        major: 'Biology',
        activities: ['Tennis', 'Swimming', 'Yoga'],
        skillLevel: 'Intermediate',
        availability: ['Tuesday', 'Thursday', 'Saturday'],
        timePreference: 'Morning',
        bio: 'Tennis enthusiast! Looking for doubles partners.',
        avatar: '🎾',
        matchScore: 88
      },
      {
        id: '4',
        name: 'Mike Rodriguez',
        email: 'mrodriguez@purdue.edu',
        year: 'Junior',
        major: 'Business',
        activities: ['Basketball', 'Soccer', 'Running'],
        skillLevel: 'Intermediate',
        availability: ['Monday', 'Wednesday', 'Friday'],
        timePreference: 'Evening',
        bio: 'RecWell regular! Always down for pickup games.',
        avatar: '⚽',
        matchScore: 92
      },
      {
        id: '5',
        name: 'Emma Wilson',
        email: 'ewilson@purdue.edu',
        year: 'Senior',
        major: 'Psychology',
        activities: ['Swimming', 'Yoga', 'Pilates'],
        skillLevel: 'Beginner',
        availability: ['Tuesday', 'Thursday', 'Sunday'],
        timePreference: 'Afternoon',
        bio: 'New to fitness, looking for workout buddies!',
        avatar: '🏊',
        matchScore: 75
      },
      {
        id: '6',
        name: 'David Kim',
        email: 'dkim@purdue.edu',
        year: 'Graduate',
        major: 'Computer Science',
        activities: ['Basketball', 'Tennis', 'Weightlifting'],
        skillLevel: 'Advanced',
        availability: ['Monday', 'Wednesday', 'Friday'],
        timePreference: 'Evening',
        bio: 'Grad student staying active. Let\'s play!',
        avatar: '💪',
        matchScore: 90
      }
    ]
    setUsers(sampleUsers)
  }, [])

  const updateUser = (updatedUser) => {
    setCurrentUser(updatedUser)
    localStorage.setItem('purduePlayUser', JSON.stringify(updatedUser))
  }

  return (
    <UserContext.Provider value={{ currentUser, users, updateUser }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within UserProvider')
  }
  return context
}

