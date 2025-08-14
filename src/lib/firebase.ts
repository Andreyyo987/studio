// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  "projectId": "ingls-whatsapp",
  "appId": "1:931488784838:web:fa3be77caa93a302a552c7",
  "storageBucket": "ingls-whatsapp.firebasestorage.app",
  "apiKey": "AIzaSyCsmrHhTm2icp9wPCGB9Hx4k-T2XF__YQ0",
  "authDomain": "ingls-whatsapp.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "931488784838"
};


// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);

export { app, auth };
