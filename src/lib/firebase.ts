
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

let app: FirebaseApp;
let auth: Auth;

// This function ensures that Firebase is initialized only once, and only when needed.
function getFirebaseInstances() {
    if (getApps().length === 0) {
        // As variáveis de ambiente são lidas aqui para formar a configuração.
        // É crucial que elas existam no arquivo .env e comecem com NEXT_PUBLIC_.
        const firebaseConfig = {
          apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
          authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
          projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
          storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
          messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
          appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
        };
        
        // Verifica se a configuração foi carregada corretamente antes de inicializar.
        if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
            throw new Error("Firebase config is not loaded. Make sure you have a .env file with NEXT_PUBLIC_FIREBASE_... variables.");
        }

        app = initializeApp(firebaseConfig);
        auth = getAuth(app);
    } else {
        app = getApp();
        auth = getAuth(app);
    }
    return { app, auth };
}

export { getFirebaseInstances };
