import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext.jsx'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import AdminPanel from './pages/AdminPanel.jsx'

/**
 * App – root component.
 * Wraps the app in ThemeProvider + BrowserRouter.
 * Routes: / → Home, /admin → AdminPanel
 */
export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin" element={<AdminPanel />} />
          </Routes>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}
