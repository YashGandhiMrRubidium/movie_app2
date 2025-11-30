import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyCCpqQsVP8xKznWfCvOdLabqORP-Mdu8cs",
  authDomain: "movieapp-44af0.firebaseapp.com",
  projectId: "movieapp-44af0",
  storageBucket: "movieapp-44af0.firebasestorage.app",
  messagingSenderId: "227686967778",
  appId: "1:227686967778:web:5ba97bdf814bc4e259f1bb",
  measurementId: "G-ELY5VNMV20"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export { app, auth };
