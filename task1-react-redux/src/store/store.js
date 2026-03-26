import { configureStore } from '@reduxjs/toolkit'
import inputReducer from '../slices/inputSlice.js'

/**
 * Redux store configuration using Redux Toolkit's configureStore.
 * Combines all feature slices into a single store.
 */
export const store = configureStore({
  reducer: {
    input: inputReducer,
  },
})
