import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCCpqQsVP8xKznWfCvOdLabqORP-Mdu8cs",
  authDomain: "movieapp-44af0.firebaseapp.com",
  projectId: "movieapp-44af0",
  storageBucket: "movieapp-44af0.firebasestorage.app",
  messagingSenderId: "227686967778",
  appId: "1:227686967778:web:5ba97bdf814bc4e259f1bb",
  measurementId: "G-ELY5VNMV20"
};

// Initialize Firebase only if not already initialized
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Auth
const auth = getAuth(app);

export { app, auth };
