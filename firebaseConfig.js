import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // Use getAuth instead of initializeAuth
import { getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
    apiKey: "AIzaSyAwOvQJGsGiQ60T9MaduQBLM5qKukWhrvY",

    authDomain: "sh-db-ac51.firebaseapp.com",
  
    databaseURL: "https://sh-db-ac51-default-rtdb.europe-west1.firebasedatabase.app",
  
    projectId: "sh-db-ac51",
  
    storageBucket: "sh-db-ac51.firebasestorage.app",
  
    messagingSenderId: "1088714667257",
  
    appId: "1:1088714667257:web:59fa10fa6a94b9259b1e28",
  
    measurementId: "G-2MB0N9X3W6"
};

const app = initializeApp(firebaseConfig);

// Get the Auth instance; persistence is set below
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Set persistence in a separate step so the session survives app restarts.
// This module is loaded once, so it runs only once.
auth.setPersistence(getReactNativePersistence(AsyncStorage));

export { app, auth, db, storage };
