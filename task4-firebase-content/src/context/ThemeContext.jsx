/**
 * ThemeContext.jsx
 * Provides dark/light mode toggle to the entire app.
 * Persists preference in localStorage.
 */
import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    // Read persisted preference, default to dark mode
    return localStorage.getItem('theme') !== 'light'
  })

  useEffect(() => {
    // Apply class to <html> so CSS variables respond
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  const toggleTheme = () => setDark((prev) => !prev)

  return (
    <ThemeContext.Provider value={{ dark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
