import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Wrap app with Redux Provider so all components access the store */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
