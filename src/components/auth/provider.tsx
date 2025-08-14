
"use client";

import { createContext, useState, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, signOut as firebaseSignout, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, GoogleAuthProvider, signInWithPopup, User, type Auth } from 'firebase/auth';
import { getFirebaseInstances } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    signIn: (email: string, pass: string) => Promise<void>;
    signUp: (email: string, pass: string) => Promise<void>;
    signOut: () => Promise<void>;
    sendPasswordReset: (email: string) => Promise<void>;
    signInWithGoogle: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [auth, setAuth] = useState<Auth | null>(null);
    const router = useRouter();
    const { toast } = useToast();
    
    useEffect(() => {
        const firebaseConfig = {
            apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
            authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
            projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
            storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
            messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
            appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
        };

        if (firebaseConfig.apiKey && firebaseConfig.projectId) {
            const { auth: authInstance } = getFirebaseInstances(firebaseConfig);
            setAuth(authInstance);

            const unsubscribe = onAuthStateChanged(authInstance, (user) => {
                setUser(user);
                setLoading(false);
            });
            
            return () => unsubscribe();
        } else {
             console.error("Firebase config is missing. Make sure .env is set up correctly.");
             setLoading(false);
        }
    }, []);

    const handleAuthError = (error: any) => {
        console.error("Firebase Auth Error:", error.code, error.message);
        let title = "Erro de Autenticação";
        let description = "Ocorreu um erro inesperado. Tente novamente.";
        
        switch (error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
                title = "Credenciais Inválidas";
                description = "O e-mail ou a senha estão incorretos. Verifique e tente novamente.";
                break;
            case 'auth/email-already-in-use':
                title = "E-mail já cadastrado";
                description = "Este e-mail já está em uso. Tente fazer login ou use outro e-mail.";
                break;
            case 'auth/invalid-email':
                title = "E-mail inválido";
                description = "O formato do e-mail fornecido não é válido.";
                break;
            case 'auth/weak-password':
                title = "Senha fraca";
                description = "A senha deve ter pelo menos 6 caracteres.";
                break;
             case 'auth/popup-closed-by-user':
                title = "Login cancelado";
                description = "A janela de login com o Google foi fechada antes da conclusão.";
                break;
            case 'auth/configuration-not-found':
                title = "Erro de Configuração";
                description = "A configuração do Firebase não foi encontrada. Verifique as chaves no arquivo .env.";
                break;
        }

        toast({
            title: title,
            description: description,
            variant: "destructive",
        });
    };

    const signIn = async (email: string, pass: string) => {
        if (!auth) return;
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, pass);
            router.push('/payment');
        } catch (error) {
            handleAuthError(error);
        } finally {
            setLoading(false);
        }
    };
    
    const signInWithGoogle = async () => {
        if (!auth) return;
        const provider = new GoogleAuthProvider();
        setLoading(true);
        try {
            await signInWithPopup(auth, provider);
            router.push('/payment');
        } catch (error) {
            handleAuthError(error);
        } finally {
            setLoading(false);
        }
    };

    const signUp = async (email: string, pass: string) => {
        if (!auth) return;
        setLoading(true);
        try {
            await createUserWithEmailAndPassword(auth, email, pass);
            router.push('/payment');
        } catch (error) {
            handleAuthError(error);
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        if (!auth) return;
        try {
            await firebaseSignout(auth);
            router.push('/');
        } catch (error) {
            console.error("Error signing out", error);
        }
    };
    
    const sendPasswordReset = async (email: string) => {
        if (!auth) return;
        try {
            await sendPasswordResetEmail(auth, email);
            toast({
                title: "E-mail de Recuperação Enviado",
                description: "Verifique sua caixa de entrada para redefinir sua senha.",
            });
            router.push('/login');
        } catch (error) {
            handleAuthError(error);
        }
    }

    return (
        <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut, sendPasswordReset, signInWithGoogle }}>
            {children}
        </AuthContext.Provider>
    );
};
