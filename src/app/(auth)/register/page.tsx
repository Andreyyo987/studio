
'use client';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { Chrome, UserPlus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

const registerFormSchema = z.object({
  name: z.string().min(3, { message: "O nome deve ter pelo menos 3 caracteres." }),
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
});

type RegisterFormValues = z.infer<typeof registerFormSchema>;


export default function RegisterPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const { toast } = useToast();

    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(registerFormSchema),
        defaultValues: {
            name: "",
            email: "",
        },
    });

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
    
    // This form is for display purposes. The actual account creation happens
    // via Google Sign-In on the login page.
    const onSubmit = () => {
        toast({
            title: "Cadastro Iniciado",
            description: "Para finalizar, faça login com o Google na próxima tela.",
        });
        router.push('/login');
    };
    
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-foreground font-body bg-background">
            <div className="w-full max-w-sm bg-card rounded-2xl shadow-2xl p-8 text-center">
                <div className="flex justify-center items-center mb-4">
                     <UserPlus className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-2xl font-bold text-primary mb-2">Crie sua Conta</h1>
                <p className="text-muted-foreground mb-8">
                    Preencha seus dados para começar. A conta será criada via Google.
                </p>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 text-left">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nome Completo</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Seu nome" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Seu melhor e-mail</FormLabel>
                                    <FormControl>
                                        <Input placeholder="seuemail@exemplo.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button 
                            type="submit"
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-4"
                            >
                            Cadastrar
                        </Button>
                    </form>
                </Form>
                <p className="mt-6 text-center text-sm text-muted-foreground">
                    Já tem uma conta?{' '}
                    <Link href="/login" className="font-semibold text-primary hover:underline">
                        Faça login
                    </Link>
                </p>
            </div>
        </div>
    );
}
    
