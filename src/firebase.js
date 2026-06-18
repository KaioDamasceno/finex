import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Substitua todo esse objeto abaixo pelas credenciais
// reais que você gerou lá no site do Firebase Console:
const firebaseConfig = {
  apiKey: "AIzaSyDirDvLlJ7ZqgG3muhDHdx_-WKxITRN2u4",
  authDomain: "finex-1d33c.firebaseapp.com",
  projectId: "finex-1d33c",
  storageBucket: "finex-1d33c.firebasestorage.app",
  messagingSenderId: "829348871587",
  appId: "1:829348871587:web:5666072014b2202562ee16",
  measurementId: "G-VXQT6ERYN9",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
