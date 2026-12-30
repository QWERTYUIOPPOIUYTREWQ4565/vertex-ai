import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "vertexai-91ac1.firebaseapp.com",
  projectId: "vertexai-91ac1",
  storageBucket: "vertexai-91ac1.firebasestorage.app",
  messagingSenderId: "419421608863",
  appId: "1:419421608863:web:5ef721f93749534de63baa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()