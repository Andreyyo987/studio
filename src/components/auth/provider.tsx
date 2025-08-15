
"use client";

import { createContext, useState, useEffect, ReactNode } from 'react';
import { onAuthStateChanged, signOut as firebaseSignout, signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail, GoogleAuthProvider, signInWithPopup, User, updateProfile, type Auth } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useRouter } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
    user: User | null;
    loading: boolean;
    signIn: (email: string, pass: string) => Promise<void>;
    signUp: (email: string, pass: string, name: string) => Promise<void>;
    signOut: () => Promise<void>;
    sendPasswordReset: (email: string) => Promise<void>;
    signInWithGoogle: () => Promise<void>;
}

const kiwifyLink = "https://pay.kiwify.com.br/jYUIzT7";

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const { toast } = useToast();
    
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user);
            setLoading(false);
        });
        
        return () => unsubscribe();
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
                description = "Este e-mail já está em uso. Por favor, faça login ou use outro e-mail.";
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
            case 'auth/unauthorized-domain':
                 title = "Domínio não autorizado";
                 description = "Este domínio não está autorizado para autenticação. Verifique as configurações no Console do Firebase.";
                 break;
            case 'auth/operation-not-allowed':
                 title = "Método de Login Desativado";
                 description = "O login por e-mail e senha não está ativado no Firebase. Por favor, habilite-o no console.";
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
        setLoading(true);
        try {
            await signInWithEmailAndPassword(auth, email, pass);
            window.location.href = kiwifyLink;
        } catch (error) {
            handleAuthError(error);
        } finally {
            setLoading(false);
        }
    };
    
    const signInWithGoogle = async () => {
        const provider = new GoogleAuthProvider();
        setLoading(true);
        try {
            await signInWithPopup(auth, provider);
            window.location.href = kiwifyLink;
        } catch (error) {
            handleAuthError(error);
        } finally {
            setLoading(false);
        }
    };

    const signUp = async (email: string, pass: string, name: string) => {
        setLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
            await updateProfile(userCredential.user, { displayName: name });
            setUser(userCredential.user); // Manually update user state
            window.location.href = kiwifyLink;
        } catch (error) {
            handleAuthError(error);
        } finally {
            setLoading(false);
        }
    };

    const signOut = async () => {
        try {
            await firebaseSignout(auth);
            router.push('/');
        } catch (error) {
            console.error("Error signing out", error);
        }
    };
    
    const sendPasswordReset = async (email: string) => {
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
