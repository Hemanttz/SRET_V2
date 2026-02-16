import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyAFj_nxCgxME2Qd0X6xuCJ-0tUitbYW77I",
    authDomain: "flutter-ai-playground-92a31.firebaseapp.com",
    projectId: "flutter-ai-playground-92a31",
    storageBucket: "flutter-ai-playground-92a31.firebasestorage.app",
    messagingSenderId: "73252996692",
    appId: "1:73252996692:web:1f4fc1d901a53974dccfc1"
};

// Initialize Firebase (singleton pattern)
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
