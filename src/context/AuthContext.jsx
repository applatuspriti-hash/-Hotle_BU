import { createContext, useContext, useState, useEffect } from 'react'

const USERS = [
  {
    email: 'elena.tavares@lumierecollection.cv',
    password: 'Lumiere2026!',
    name: 'Elena Tavares',
    role: 'General Manager',
    property: 'Lumière Sal — Grand Residence',
  },
  {
    email: 'ricardo.andrade@lumierecollection.cv',
    password: 'Deputy@2026',
    name: 'Ricardo Andrade',
    role: 'Deputy Manager',
    property: 'Lumière Sal — Grand Residence',
  },
  {
    email: 'sonia.brito@lumierecollection.cv',
    password: 'FrontOffice1!',
    name: 'Sónia Brito',
    role: 'Front Office Manager',
    property: 'Lumière Sal — Grand Residence',
  },
]

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('lumiere_user')
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })
  const [error, setError] = useState('')

  useEffect(() => {
    if (user) {
      localStorage.setItem('lumiere_user', JSON.stringify(user))
    } else {
      localStorage.removeItem('lumiere_user')
    }
  }, [user])

  function login(email, password) {
    const found = USERS.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    )
    if (found) {
      setUser(found)
      setError('')
      return true
    }
    setError('Invalid email or password. Please try again.')
    return false
  }

  function logout() {
    setUser(null)
    setError('')
  }

  return (
    <AuthContext.Provider value={{ user, error, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
