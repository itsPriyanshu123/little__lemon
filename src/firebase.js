// src/Firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; // ✅ this was missing

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBQVu1ODZt-lU6Pnab7pRe65OzNfwEDiMg",
  authDomain: "littlelemon-c6f47.firebaseapp.com",
  projectId: "littlelemon-c6f47",
  storageBucket: "littlelemon-c6f47.firebasestorage.app",
  messagingSenderId: "717774434438",
  appId: "1:717774434438:web:f87964ecc6197ce7156107",
  measurementId: "G-W6BNFE6BPN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// ✅ use getAuth from firebase/auth
export const auth = getAuth(app);

// ✅ export Google provider for login
export const googleProvider = new GoogleAuthProvider();
