// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "quickbiteimage.firebaseapp.com",
  projectId: "quickbiteimage",
  storageBucket: "quickbiteimage.firebasestorage.app",
  messagingSenderId: "218944445020",
  appId: "1:218944445020:web:6cb61ec71427c101c12499",
  measurementId: "G-X40VCRZ56J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app)
export {app, auth}