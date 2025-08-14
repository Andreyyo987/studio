
import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

// As variáveis de ambiente são lidas aqui para formar a configuração.
// É crucial que elas existam no arquivo .env.local e comecem com NEXT_PUBLIC_.
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

let app: FirebaseApp;
let auth: Auth;

// Verifica se já existe uma instância do Firebase; se não, a cria.
// Este é o padrão "singleton" que previne reinicializações.
if (getApps().length === 0) {
    // Validação para garantir que a configuração não está vazia antes de inicializar.
    if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
        throw new Error("A configuração do Firebase está incompleta. Verifique seu arquivo .env.local e as variáveis NEXT_PUBLIC_.");
    }
    app = initializeApp(firebaseConfig);
} else {
    app = getApp();
}

// A instância de autenticação é obtida a partir do app.
auth = getAuth(app);

// Exportamos as instâncias já inicializadas e garantidas.
export { app, auth };
