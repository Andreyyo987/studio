
import { initializeApp, getApps, getApp, type FirebaseOptions, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

// Esta função garante que o Firebase seja inicializado de forma segura e apenas uma vez.
function getFirebaseInstances() {
    let app: FirebaseApp;
    
    // As variáveis de ambiente são lidas aqui para garantir que estão disponíveis no cliente.
    const firebaseConfig: FirebaseOptions = {
        apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
        authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
        projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
        storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
        appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };

    // Verifica se alguma instância do Firebase já foi inicializada para evitar duplicação.
    if (!getApps().length) {
        // Lança um erro claro se a configuração não estiver presente.
        if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
            throw new Error("Firebase config is missing. Make sure .env is set up correctly.");
        }
        // Inicializa o Firebase com a configuração carregada.
        app = initializeApp(firebaseConfig);
    } else {
        app = getApp();
    }
    const auth = getAuth(app);
    return { app, auth };
}

export { getFirebaseInstances };
