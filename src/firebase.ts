import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getMessaging } from "firebase/messaging";
const firebaseConfig = {
  apiKey: "AIzaSyCRG_QqW0QMcoFV1arWEnr0mJVbwoV6FTg",
  authDomain: "yoi-korean.firebaseapp.com",
  projectId: "yoi-korean",
  storageBucket: "yoi-korean.firebasestorage.app",
  messagingSenderId: "271096107782",
  appId: "1:271096107782:web:83e7cb310021841c4f0487",
  measurementId: "G-ZBN605NGKP"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app)
