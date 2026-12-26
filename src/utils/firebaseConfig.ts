import { firebaseConfig, messaging, vapidKey } from '@/firebase';
import { getToken } from 'firebase/messaging';


let notificationListener: any = null;

export const setupFirebaseNotifications = async (onNotificationReceived?: any) => {

  // Sin configuración de Firebase no hay notificaciones push (el login sigue normal)
  if (!messaging || !vapidKey) return;

  try {
    if (notificationListener) {
      notificationListener();
      notificationListener = null;
    }

    // El service worker no puede leer import.meta.env: la configuración se le pasa por la URL
    const swUrl = `/firebase-messaging-sw.js?${new URLSearchParams(firebaseConfig).toString()}`;
    const registration = await navigator.serviceWorker.register(swUrl);

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return;

    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: registration
    });

    if (token) {
      console.log('Token FCM setupFirebaseNotifications:', token);
      return token;
    }

  } catch (error) {
    console.error('Error configurando notificaciones:', error);
  }
};