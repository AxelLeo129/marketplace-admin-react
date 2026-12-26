import { initializeApp } from 'firebase/app'
import { getMessaging, type Messaging } from 'firebase/messaging'

/**
 * Configuración web de Firebase (sale de las variables VITE_FIREBASE_* del .env).
 * Si VITE_FIREBASE_API_KEY está vacío, las notificaciones push quedan desactivadas
 * y el resto del admin funciona igual.
 */
export const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? '',
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? '',
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? '',
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? '',
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '',
    appId: import.meta.env.VITE_FIREBASE_APP_ID ?? '',
}

/** Clave pública VAPID para registrar el navegador en Firebase Cloud Messaging */
export const vapidKey: string = import.meta.env.VITE_FIREBASE_VAPID_KEY ?? ''

export const isFirebaseEnabled = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId)

function createMessaging(): Messaging | null {
    if (!isFirebaseEnabled) return null
    try {
        return getMessaging(initializeApp(firebaseConfig))
    } catch (error) {
        // Navegadores sin soporte de push (ej. modo incógnito en algunos casos)
        console.warn('Firebase Messaging no disponible:', error)
        return null
    }
}

export const messaging = createMessaging()
