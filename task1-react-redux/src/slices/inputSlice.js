import { createSlice } from '@reduxjs/toolkit'

/**
 * inputSlice manages:
 *  - currentValue: the debounced text currently in Redux
 *  - history: array of past committed values (with timestamp)
 */
const inputSlice = createSlice({
  name: 'input',
  initialState: {
    currentValue: '',
    history: [], // [{ id, value, timestamp }]
  },
  reducers: {
    /**
     * setValue – dispatched after the 300ms debounce from Component B.
     * Adds a new entry to history only when the value is non-empty
     * and differs from the last history entry.
     */
    setValue(state, action) {
      const trimmed = action.payload.trim()
      state.currentValue = action.payload

      if (
        trimmed !== '' &&
        (state.history.length === 0 ||
          state.history[state.history.length - 1].value !== trimmed)
      ) {
        state.history.push({
          id: Date.now(),
          value: trimmed,
          timestamp: new Date().toLocaleTimeString(),
        })
      }
    },

    /**
     * clearInput – resets the current value (does not clear history,
     * so the user can still see their past entries).
     */
    clearInput(state) {
      state.currentValue = ''
    },

    /**
     * clearHistory – wipes the entire history list.
     */
    clearHistory(state) {
      state.history = []
    },
  },
})

export const { setValue, clearInput, clearHistory } = inputSlice.actions
export default inputSlice.reducer
