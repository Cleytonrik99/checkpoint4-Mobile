import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDxKKm2JjFDbZy5Dq-PDBcLGgCmpMvPgas",
  authDomain: "fiap-auth-3ffd1.firebaseapp.com",
  projectId: "fiap-auth-3ffd1",
  storageBucket: "fiap-auth-3ffd1.firebasestorage.app",
  messagingSenderId: "324906622442",
  appId: "1:324906622442:web:0d598435bf31d2c6baa693",
  measurementId: "G-5YE5M9W9RB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);