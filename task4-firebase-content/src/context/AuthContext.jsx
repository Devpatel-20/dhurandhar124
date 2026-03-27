/**
 * AuthContext.jsx
 * Provides Firebase auth state + user role to the entire app.
 * - `user`    → Firebase Auth user object (null when signed out)
 * - `profile` → Firestore user doc { uid, email, displayName, role }
 * - `isAdmin` → true when profile.role === 'admin'
 * - `loading` → true while initial auth state is being resolved
 */
import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../services/firebase.js'
import { getUserProfile } from '../services/authService.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // If Firebase is not configured, skip auth subscription
    if (!auth) {
      setLoading(false)
      return
    }
    // Subscribe to Firebase auth state — fires on login, logout, and page refresh
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser)
      if (firebaseUser) {
        const prof = await getUserProfile(firebaseUser.uid)
        setProfile(prof)
      } else {
        setProfile(null)
      }
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const isAdmin = profile?.role === 'admin'

  return (
    <AuthContext.Provider value={{ user, profile, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
