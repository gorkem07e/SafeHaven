// firebaseConfig.ts (utils ya da lib klasöründe)
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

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

// Eğer app zaten başlatıldıysa mevcut app'i döndür
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Auth'u başlat
const auth = getAuth(app);

export { auth, app };
