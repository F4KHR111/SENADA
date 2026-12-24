import { PublicClientApplication } from '@azure/msal-browser'

const CLIENT_ID = import.meta.env.VITE_AZURE_CLIENT_ID || ''
const AUTHORITY = import.meta.env.VITE_AZURE_AUTHORITY || 'https://login.microsoftonline.com/common'

let msalInstance = null
let initPromise = null
let activePopupPromise = null

export function clearStaleInteractionStatus() {
  try {
    for (let i = window.sessionStorage.length - 1; i >= 0; i--) {
      const key = window.sessionStorage.key(i)
      if (key && key.includes('interaction.status')) {
        window.sessionStorage.removeItem(key)
      }
    }
  } catch {
    // Abaikan jika sessionStorage tidak tersedia
  }
}

async function getMsalInstance() {
  if (!CLIENT_ID) {
    throw new Error('Konfigurasi VITE_AZURE_CLIENT_ID belum diatur.')
  }

  if (!msalInstance) {
    msalInstance = new PublicClientApplication({
      auth: {
        clientId: CLIENT_ID,
        authority: AUTHORITY,
        redirectUri: window.location.origin,
      },
      cache: {
        cacheLocation: 'sessionStorage',
      },
      system: {
        enableLegacyPolling: true,
        popupBridgeTimeout: 300000,
      },
    })
  }

  if (!initPromise) {
    initPromise = msalInstance.initialize()
  }

  await initPromise
  return msalInstance
}

function getCenteredPopupAttributes() {
  const width = 460
  const height = 620
  const left = Math.max(0, Math.round((window.screenX || 0) + (window.outerWidth - width) / 2))
  const top = Math.max(0, Math.round((window.screenY || 0) + (window.outerHeight - height) / 2))

  return {
    popupSize: { width, height },
    popupPosition: { top, left },
  }
}

/**
 * Membuka kotak popup kecil Microsoft di tengah layar untuk verifikasi
 * Microsoft Authenticator ("Approve sign-in") dan mengembalikan ID Token.
 */
export async function requestMicrosoftIdToken(loginHint) {
  if (activePopupPromise) {
    return activePopupPromise
  }

  clearStaleInteractionStatus()

  activePopupPromise = (async () => {
    const app = await getMsalInstance()

    const request = {
      scopes: ['openid', 'profile', 'email'],
      prompt: 'login',
      overrideInteractionInProgress: true,
      popupWindowAttributes: getCenteredPopupAttributes(),
    }

    if (loginHint) {
      request.loginHint = loginHint
    }

    try {
      const result = await app.loginPopup(request)
      if (!result?.idToken) {
        throw new Error('Microsoft tidak mengembalikan ID Token yang valid.')
      }
      return result.idToken
    } finally {
      clearStaleInteractionStatus()
      activePopupPromise = null
    }
  })()

  return activePopupPromise
}
