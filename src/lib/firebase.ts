
import { initializeApp, getApps, getApp, type FirebaseOptions, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

// Esta função garante que o Firebase seja inicializado de forma segura e apenas uma vez.
function getFirebaseInstances(config: FirebaseOptions) {
    let app: FirebaseApp;
    // Verifica se alguma instância do Firebase já foi inicializada para evitar duplicação.
    if (!getApps().length) {
        // Inicializa o Firebase com a configuração carregada.
        app = initializeApp(config);
    } else {
        app = getApp();
    }
    const auth = getAuth(app);
    return { app, auth };
}

export { getFirebaseInstances };
