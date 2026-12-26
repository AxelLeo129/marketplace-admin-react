import { messaging } from '@/firebase';
import { onMessage } from 'firebase/messaging';
import toast from '@/components/ui/toast';
import Notification from '@/components/ui/Notification';
import { createElement } from 'react';

let isListenerActive = false;

export const setupNotificationListener = () => {
  if (isListenerActive || !messaging) return () => { };

  isListenerActive = true;
  const unsubscribe = onMessage(messaging, (payload) => {
    console.log('Notificación recibida:', payload);

    const notificationElement = createElement(
      Notification,
      {
        title: payload?.notification?.title || 'Nueva actualización',
        type: 'success' as const,
        duration: 2500,
      },
      payload?.notification?.body
    );

    toast.push(
      notificationElement,
      { placement: 'top-center' }
    );
    setTimeout(() => {
      window.location.reload();
    }, 1000);

  });

  return () => {
    unsubscribe();
    isListenerActive = false;
  };
};
