import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // initializeAuth yerine getAuth kullanın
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

// Auth instance'ı al ve kalıcılığı ayarla
const auth = getAuth(app); // initializeAuth yerine getAuth kullanıldı
const db = getFirestore(app);
const storage = getStorage(app);

// Kalıcılığı ayrı bir adımda ayarla (sadece bir kez çalışmalı)
// Uygulamanızın başlangıcında veya useEffect içinde çağırabilirsiniz.
// Ancak direkt burada da çalışır, Metro hatasını gidermek için yeterli olabilir.
auth.setPersistence(getReactNativePersistence(AsyncStorage));

export { app, auth, db, storage };
