import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-storage.js";

// Hardcoded Firebase configuration with the latest provided credentials
const firebaseConfig = {
  apiKey: "AIzaSyBIy7gW_f7m1s-btGa2wp2Dna7JHRXxSZM",
  authDomain: "the-maket-link-syn.firebaseapp.com",
  projectId: "the-maket-link-syn",
  storageBucket: "the-maket-link-syn.firebasestorage.app",
  messagingSenderId: "802938991353",
  appId: "1:802938991353:web:1c16cb1e19387e7e7ea828",
  measurementId: "G-DQX2E5K6SX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;