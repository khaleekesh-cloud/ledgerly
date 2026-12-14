const apiKey = import.meta.env.VITE_FIREBASE_API_KEY

export const firebaseConfigured = Boolean(apiKey)

const authUrl = (method) => `https://identitytoolkit.googleapis.com/v1/${method}?key=${apiKey}`
const sessionKey = 'ledgerly-firebase-session'

const errorCode = (message = '') => {
  if (message.includes('EMAIL_EXISTS')) return 'auth/email-already-in-use'
  if (message.includes('WEAK_PASSWORD')) return 'auth/weak-password'
  if (message.includes('INVALID_EMAIL')) return 'auth/invalid-email'
  if (message.includes('INVALID_LOGIN_CREDENTIALS') || message.includes('EMAIL_NOT_FOUND') || message.includes('INVALID_PASSWORD')) return 'auth/invalid-credential'
  if (message.includes('OPERATION_NOT_ALLOWED')) return 'auth/operation-not-allowed'
  if (message.includes('TOO_MANY_ATTEMPTS')) return 'auth/too-many-requests'
  if (message.includes('USER_DISABLED')) return 'auth/user-disabled'
  return 'auth/unknown'
}

async function post(url, payload, formEncoded = false) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': formEncoded ? 'application/x-www-form-urlencoded' : 'application/json' },
    body: formEncoded ? new URLSearchParams(payload) : JSON.stringify(payload),
  })
  const result = await response.json()
  if (!response.ok) throw Object.assign(new Error(result.error?.message || 'Firebase request failed'), { code: errorCode(result.error?.message) })
  return result
}

const storeSession = (session, remember = false) => {
  localStorage.removeItem(sessionKey)
  sessionStorage.removeItem(sessionKey)
  const storage = remember ? localStorage : sessionStorage
  storage.setItem(sessionKey, JSON.stringify({ ...session, expiresAt: Date.now() + Number(session.expiresIn || 3600) * 1000 }))
}

const clearSession = () => {
  localStorage.removeItem(sessionKey)
  sessionStorage.removeItem(sessionKey)
}

export function signOut() {
  clearSession()
}

export async function signInWithEmailAndPassword(email, password, remember = false) {
  if (!apiKey) throw Object.assign(new Error('Firebase is not configured.'), { code: 'firebase/not-configured' })
  const session = await post(authUrl('accounts:signInWithPassword'), { email, password, returnSecureToken: true })
  storeSession(session, remember)
  return session
}

export async function createUserWithEmailAndPassword({ name, email, password }) {
  if (!apiKey) throw Object.assign(new Error('Firebase is not configured.'), { code: 'firebase/not-configured' })
  const session = await post(authUrl('accounts:signUp'), { email, password, returnSecureToken: true })
  const updated = await post(authUrl('accounts:update'), { idToken: session.idToken, displayName: name, returnSecureToken: true })
  const completeSession = { ...session, ...updated, displayName: name }
  storeSession(completeSession, true)
  return completeSession
}

export async function sendPasswordResetEmail(email) {
  if (!apiKey) throw Object.assign(new Error('Firebase is not configured.'), { code: 'firebase/not-configured' })
  return post(authUrl('accounts:sendOobCode'), { requestType: 'PASSWORD_RESET', email })
}

export async function restoreFirebaseSession() {
  const storedIn = localStorage.getItem(sessionKey) ? localStorage : sessionStorage
  const saved = storedIn.getItem(sessionKey)
  if (!saved) return null
  try {
    const session = JSON.parse(saved)
    if (session.expiresAt > Date.now() + 60_000) return session
    if (!session.refreshToken) { clearSession(); return null }
    const refreshed = await post(`https://securetoken.googleapis.com/v1/token?key=${apiKey}`, { grant_type: 'refresh_token', refresh_token: session.refreshToken }, true)
    const nextSession = { ...session, idToken: refreshed.access_token, refreshToken: refreshed.refresh_token, expiresIn: refreshed.expires_in, expiresAt: Date.now() + Number(refreshed.expires_in || 3600) * 1000 }
    storedIn.setItem(sessionKey, JSON.stringify(nextSession))
    return nextSession
  } catch {
    clearSession()
    return null
  }
}

export function authErrorMessage(error) {
  const messages = {
    'firebase/not-configured': 'Firebase is not configured yet. Check the project setup and try again.',
    'auth/operation-not-allowed': 'Email and password sign-in is disabled. Enable it in Firebase Authentication settings.',
    'auth/invalid-credential': 'That email and password combination was not recognized.',
    'auth/email-already-in-use': 'An account already exists for that email. Try logging in instead.',
    'auth/weak-password': 'Choose a stronger password with at least 6 characters.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/too-many-requests': 'Too many attempts. Wait a little and try again.',
    'auth/user-disabled': 'This account is disabled. Contact the account administrator.',
    'auth/unknown': 'Something went wrong. Please check your details and try again.',
  }
  return messages[error?.code] || 'Something went wrong. Please try again.'
}
