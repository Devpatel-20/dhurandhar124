import { useSelector } from 'react-redux'
import ComponentB from './ComponentB.jsx'
import ComponentC from './ComponentC.jsx'

/**
 * ComponentA – Parent / layout component.
 * Responsibilities:
 *  - Arranges Component B (input) and Component C (display) in a grid
 *  - Shows app-level stats in the header
 *  - Acts as the composition root for the feature
 */
export default function ComponentA() {
  const { currentValue, history } = useSelector((state) => state.input)

  return (
    <div className="min-h-screen p-4 sm:p-8 flex flex-col">
      {/* ── App Header ── */}
      <header className="max-w-5xl mx-auto w-full mb-8 animate-fade-in">
        <div className="glass-card p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Title */}
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                  Redux Input Sync
                </h1>
              </div>
              <p className="text-sm text-white/40 pl-11">
                Component A &rarr; B (input) &rarr; Redux Store &rarr; C (display)
              </p>
            </div>

            {/* Live stats */}
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-300">{currentValue.length}</p>
                <p className="text-xs text-white/40">chars</p>
              </div>
              <div className="w-px bg-white/10" />
              <div className="text-center">
                <p className="text-2xl font-bold text-pink-300">{history.length}</p>
                <p className="text-xs text-white/40">history</p>
              </div>
            </div>
          </div>

          {/* Architecture flow indicator */}
          <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 flex-wrap">
            {['Component A (Parent)', 'Component B (Input)', 'Redux Store', 'Component C (Display)'].map(
              (label, i, arr) => (
                <span key={label} className="flex items-center gap-2">
                  <span className="badge bg-white/10 text-white/60 border border-white/10 text-xs">
                    {label}
                  </span>
                  {i < arr.length - 1 && (
                    <svg className="w-3 h-3 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  )}
                </span>
              ),
            )}
          </div>
        </div>
      </header>

      {/* ── Main grid: B + C side by side on large screens ── */}
      <main className="max-w-5xl mx-auto w-full flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ComponentB />
        <ComponentC />
      </main>

      {/* Footer */}
      <footer className="max-w-5xl mx-auto w-full mt-8 text-center text-xs text-white/20">
        Task 1 · React + Redux · Stempedia Internship Assignment
      </footer>
    </div>
  )
}
