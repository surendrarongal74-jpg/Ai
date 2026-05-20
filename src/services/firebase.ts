import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// These should ideally be in .env but for this generation I'll provide a placeholder structure.
// In a real production app, these would be populated from Firebase Console.
const firebaseConfig = {
  apiKey: "AIzaSyAs-PLACEHOLDER",
  authDomain: "love-link-app.firebaseapp.com",
  projectId: "love-link-app",
  storageBucket: "love-link-app.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
