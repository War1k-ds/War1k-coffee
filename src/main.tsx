import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { CoffeeProvider } from './context/CoffeeContext'
import { TransitionProvider } from './context/TransitionContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <CoffeeProvider>
        <TransitionProvider>
          <App />
        </TransitionProvider>
      </CoffeeProvider>
    </HashRouter>
  </StrictMode>,
)

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {
      // Offline support is optional when hosted in a sandboxed iframe.
    })
  })
}
