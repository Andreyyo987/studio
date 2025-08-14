
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

// Esta função garante que o Firebase seja inicializado de forma segura e apenas uma vez.
function getFirebaseInstances() {
    // Verifica se alguma instância do Firebase já foi inicializada para evitar duplicação.
    if (getApps().length > 0) {
        const app = getApp();
        const auth = getAuth(app);
        return { app, auth };
    }

    // A configuração é lida aqui, no momento da execução, garantindo que as variáveis de ambiente estejam disponíveis.
    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    };
    
    // Esta verificação lança um erro claro se as chaves não forem encontradas, facilitando o diagnóstico.
    if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
        throw new Error("A configuração do Firebase não foi carregada. Verifique se o arquivo .env existe e contém as variáveis NEXT_PUBLIC_FIREBASE_...");
    }

    // Inicializa o Firebase com a configuração carregada.
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    
    return { app, auth };
}

export { getFirebaseInstances };
