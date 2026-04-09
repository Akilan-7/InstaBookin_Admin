import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    const saved = localStorage.getItem('ib_admin')
    return saved ? JSON.parse(saved) : null
  })

  const login = (email, password) => {
    if (email === 'admin@instabookin.com' && password === 'admin123') {
      const adminData = { email, name: 'Admin', role: 'superadmin' }
      localStorage.setItem('ib_admin', JSON.stringify(adminData))
      setAdmin(adminData)
      return { success: true }
    }
    return { success: false, message: 'Invalid credentials' }
  }

  const logout = () => {
    localStorage.removeItem('ib_admin')
    setAdmin(null)
  }

  return (
    <AuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
