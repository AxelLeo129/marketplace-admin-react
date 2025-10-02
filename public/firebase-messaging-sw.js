importScripts('https://www.gstatic.com/firebasejs/10.11.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.11.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyCRG_QqW0QMcoFV1arWEnr0mJVbboV6FTg",
  authDomain: "yoi-korean.firebaseapp.com",
  projectId: "yoi-korean",
  storageBucket: "yoi-korean.firebasestorage.app",
  messagingSenderId: "271096107782",
  appId: "1:271096107782:web:83e7cb310021841c4f0487",
  measurementId: "G-ZBN605NGKP"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);

  const notificationTitle = payload.notification?.title || 'Nueva orden';
  const notificationOptions = {
    body: payload.notification?.body || 'Tienes una nueva orden pendiente',
    icon: '/logo192.png'
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});