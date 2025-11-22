import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyBAIvpSBIffXy1tCj3hs9OXINJVk8BUf28",
  authDomain: "gameof-thrones-characters-api.firebaseapp.com",
  projectId: "gameof-thrones-characters-api",
  storageBucket: "gameof-thrones-characters-api.firebasestorage.app",
  messagingSenderId: "831915049012",
  appId: "1:831915049012:web:31506a4c9439925d3c0a61"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const db = getFirestore(app); // ✅ ¡Esto es necesario!
export { auth, db };