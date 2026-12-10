import firebase from 'firebase/compat/app';
import 'firebase/compat/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyAENr32Pk-Sq44tuBPj8c_xXk4qzEa3GJw',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'login-9338e.firebaseapp.com',
  databaseURL:
    import.meta.env.VITE_FIREBASE_DATABASE_URL || 'https://login-9338e-default-rtdb.firebaseio.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'login-9338e',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'login-9338e.appspot.com',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '649880075591',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:649880075591:web:a5cd336a03d80e9b656062',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-GT8TRDM62Y',
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export const db = firebase.database();
export { firebase };
export default firebase;
