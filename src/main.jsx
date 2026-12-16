import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // Import this
import './index.css'
import App from './App.jsx'

// After a new version goes live, a tab that was already open may ask for a page file that no longer exists.
// Reload to get the new version, but at most once every 10 seconds so it can never get stuck in a loop.
window.addEventListener('vite:preloadError', (event) => {
  const lastReload = Number(sessionStorage.getItem('last-preload-reload'))
  if (Date.now() - lastReload < 10_000) return
  event.preventDefault()
  sessionStorage.setItem('last-preload-reload', Date.now())
  window.location.reload()
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)