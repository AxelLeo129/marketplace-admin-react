import { messaging } from '@/firebase';
import { getToken } from 'firebase/messaging';

const VAPID_KEY = 'BKxbpIsohoDF1aZycy-Yh8A4PwalL-04_XQ43iTuCfqaf6s7sD6FAxXT3y_IUvaXvXtdpb99_AvPmnA3WUlWUwk';

let notificationListener: any = null;

export const setupFirebaseNotifications = async (onNotificationReceived?: any) => {

  try {
    if (notificationListener) {
      notificationListener();
      notificationListener = null;
    }

    const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return;

    const token = await getToken(messaging, {
      vapidKey: VAPID_KEY,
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