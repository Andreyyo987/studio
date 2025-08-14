// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";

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
let app: FirebaseApp;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const auth = getAuth(app);

export { app, auth };
