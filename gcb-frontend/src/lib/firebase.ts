import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCSAIcdkiASzwoQnH0ypzoQCdrgJ0PFhFM",
  authDomain: "guidedcareerborneo.firebaseapp.com",
  projectId: "guidedcareerborneo",
  storageBucket: "guidedcareerborneo.firebasestorage.app",
  messagingSenderId: "315232504327",
  appId: "1:315232504327:web:77db7f1e294a68b91fb8a2",
  measurementId: "G-D5H6NQD0F9",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
