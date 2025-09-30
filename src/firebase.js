import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getMessaging, isSupported } from 'firebase/messaging';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

if (!firebaseConfig.apiKey) {
  console.warn('Variables de entorno de Firebase no encontradas. Usando modo offline.');
}

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

let messaging = null;
isSupported().then(supported => {
  if (supported) {
    messaging = getMessaging(app);
  } else {
    console.log('Firebase Messaging no soportado en este navegador');
  }
}).catch(err => {
  console.log('Error verificando soporte de messaging:', err);
});

export { messaging };
export default app;