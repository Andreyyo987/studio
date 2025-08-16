
'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Shield, ArrowLeft } from 'lucide-react';

const ADMIN_EMAIL = 'goodmshark@gmail.com';

export default function AdminPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user || user.email !== ADMIN_EMAIL) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-background">
        <div className="bg-card p-8 rounded-2xl shadow-2xl max-w-md w-full">
            <Shield className="h-16 w-16 text-destructive mx-auto mb-6" />
            <h1 className="text-3xl font-bold text-destructive mb-4">Acesso Negado</h1>
            <p className="text-muted-foreground mb-8">
            Você não tem permissão para acessar esta página.
            </p>
            <Button onClick={() => router.push('/')}>
            <ArrowLeft className="mr-2" />
            Voltar para a Página Inicial
            </Button>
        </div>
      </div>
    );
  }

  // Se o usuário for o administrador, mostre o painel.
  return (
    <div className="min-h-screen bg-background text-foreground p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-primary">Painel do Administrador</h1>
            <p className="text-muted-foreground mt-2">Bem-vindo, {user.displayName}. Aqui você pode gerenciar o site.</p>
        </div>
        
        {/* Adicionar componentes do dashboard aqui no futuro */}
        <div className="bg-card p-6 rounded-2xl shadow-lg">
            <h2 className="text-xl font-semibold text-card-foreground">Visão Geral</h2>
            <p className="text-muted-foreground mt-4">
                A área para exibir informações sobre alunos, pagamentos e segurança será construída aqui.
            </p>
        </div>
      </div>
    </div>
  );
}
