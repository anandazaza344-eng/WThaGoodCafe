
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyComjKcPi9JgYnR3KaxbmalhRpoaCBhkqA",
  authDomain: "wthegood.firebaseapp.com",
  projectId: "wthegood",
  storageBucket: "wthegood.firebasestorage.app",
  messagingSenderId: "192045353084",
  appId: "1:192045353084:web:b1a92502cb248a5733a1f9",
  measurementId: "G-2QHRECS34K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
