
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

// This function ensures that Firebase is initialized only once and correctly.
function getFirebaseInstances() {
    // Check if any apps are already initialized to prevent re-initialization
    if (getApps().length > 0) {
        const app = getApp();
        const auth = getAuth(app);
        return { app, auth };
    }

    // It's crucial that these env vars exist in your .env file
    // and start with NEXT_PUBLIC_ to be available on the client side.
    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };
    
    // This check provides a clear error message if the config is not loaded.
    if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
        throw new Error("Firebase config is not loaded. Make sure you have a .env file with NEXT_PUBLIC_FIREBASE_... variables.");
    }

    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    
    return { app, auth };
}

export { getFirebaseInstances };
