import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

// This function initializes and returns the Firebase app instance,
// ensuring it's created only once (singleton pattern).
const getFirebaseApp = (): FirebaseApp => {
  if (getApps().length > 0) {
    return getApp();
  }

  // The config is read here, inside the function, to ensure
  // process.env variables are available when called from a client component.
  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
  
  // Verify that all required config values are present.
  // This helps diagnose issues where environment variables might not be loaded correctly.
  if (!firebaseConfig.apiKey || !firebaseConfig.authDomain || !firebaseConfig.projectId) {
      throw new Error("Firebase configuration is missing or incomplete. Check your .env.local file and NEXT_PUBLIC_ prefixes.");
  }

  return initializeApp(firebaseConfig);
};

const app: FirebaseApp = getFirebaseApp();
const auth: Auth = getAuth(app);

export { app, auth };
