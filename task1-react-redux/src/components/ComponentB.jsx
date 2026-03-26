import { useState, useCallback, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setValue, clearInput, clearHistory } from '../../slices/inputSlice.js'

const MAX_CHARS = 200
const DEBOUNCE_DELAY = 300 // 300ms debounce as required

/**
 * ComponentB – Input component.
 * Responsibilities:
 *  - Renders a controlled text input
 *  - Shows character counter
 *  - Dispatches debounced value to Redux via setValue
 *  - Provides "Clear Input" button (clearInput action)
 *  - Provides "Clear History" button (clearHistory action)
 */
export default function ComponentB() {
  const dispatch = useDispatch()
  const currentValue = useSelector((state) => state.input.currentValue)

  // Local state for the raw (immediate) input value shown in the field
  const [localValue, setLocalValue] = useState('')
  const debounceTimer = useRef(null)

  /**
   * Debounced dispatch – waits 300ms after user stops typing
   * before committing the value to Redux store.
   */
  const debouncedDispatch = useCallback(
    (value) => {
      clearTimeout(debounceTimer.current)
      debounceTimer.current = setTimeout(() => {
        dispatch(setValue(value))
      }, DEBOUNCE_DELAY)
    },
    [dispatch],
  )

  const handleChange = (e) => {
    const val = e.target.value
    if (val.length > MAX_CHARS) return // enforce character limit
    setLocalValue(val)
    debouncedDispatch(val)
  }

  const handleClearInput = () => {
    setLocalValue('')
    clearTimeout(debounceTimer.current)
    dispatch(clearInput())
  }

  const handleClearHistory = () => {
    dispatch(clearHistory())
  }

  const charCount = localValue.length
  const isNearLimit = charCount > MAX_CHARS * 0.8
  const isAtLimit = charCount >= MAX_CHARS

  return (
    <div className="glass-card p-6 space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <span className="w-7 h-7 rounded-lg bg-purple-500/20 border border-purple-400/30 flex items-center justify-center text-purple-300 font-bold text-sm">
          B
        </span>
        <h2 className="text-base font-semibold text-white/90">Input Component</h2>
        <span className="ml-auto badge bg-purple-500/20 text-purple-300 border border-purple-400/20">
          300ms debounce
        </span>
      </div>

      {/* Text input */}
      <div className="relative">
        <input
          id="main-input"
          type="text"
          value={localValue}
          onChange={handleChange}
          placeholder="Type something…"
          className="glow-input pr-16"
          aria-label="Main text input"
        />
        {/* Character counter inside input */}
        <span
          className={`absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono transition-colors duration-200 ${
            isAtLimit
              ? 'text-red-400'
              : isNearLimit
              ? 'text-yellow-400'
              : 'text-white/30'
          }`}
        >
          {charCount}/{MAX_CHARS}
        </span>
      </div>

      {/* Character progress bar */}
      <div className="h-1 rounded-full bg-white/10 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            isAtLimit
              ? 'bg-red-500'
              : isNearLimit
              ? 'bg-yellow-500'
              : 'bg-gradient-to-r from-purple-500 to-pink-500'
          }`}
          style={{ width: `${(charCount / MAX_CHARS) * 100}%` }}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-3 flex-wrap">
        <button
          id="clear-input-btn"
          onClick={handleClearInput}
          className="btn-danger flex items-center gap-2"
          aria-label="Clear input"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Clear Input
        </button>
        <button
          id="clear-history-btn"
          onClick={handleClearHistory}
          className="btn-danger flex items-center gap-2"
          aria-label="Clear history"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Clear History
        </button>
      </div>

      {/* Debounce status indicator */}
      <p className="text-xs text-white/30 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
        Redux value updates after 300ms of inactivity
      </p>
    </div>
  )
}
