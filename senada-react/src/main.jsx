import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { broadcastResponseToMainFrame } from '@azure/msal-browser/redirect-bridge'
import './styles/global.css'
import App from './App.jsx'

const isMsalPopupCallback =
  Boolean(window.opener) &&
  (window.location.hash.includes('code=') ||
    window.location.hash.includes('error=') ||
    window.location.search.includes('code=') ||
    window.location.search.includes('error='))

if (isMsalPopupCallback) {
  broadcastResponseToMainFrame().catch(() => {
    window.close()
  })
} else {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
