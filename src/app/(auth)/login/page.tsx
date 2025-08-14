
'use client';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { Chrome } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';

export default function LoginPage() {
    const { user, signInWithGoogle, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (user) {
            router.push('/payment');
        }
    }, [user, router]);

    if (loading || user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                 <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }
    
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-foreground font-body bg-background">
            <div className="w-full max-w-sm bg-card rounded-2xl shadow-2xl p-8 text-center">
                <h1 className="text-2xl font-bold text-primary mb-2">Login</h1>
                <p className="text-muted-foreground mb-8">
                    Faça login para continuar para o pagamento.
                </p>
                <Button 
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={signInWithGoogle}>
                    <Chrome className="mr-2" />
                    Entrar com o Google
                </Button>
                 <p className="mt-6 text-center text-sm text-muted-foreground">
                    Não tem uma conta?{' '}
                    <Link href="/register" className="font-semibold text-primary hover:underline">
                        Cadastre-se
                    </Link>
                </p>
            </div>
        </div>
    );
}

    