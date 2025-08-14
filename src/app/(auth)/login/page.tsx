
'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { Chrome, LogIn } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const loginFormSchema = z.object({
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
  password: z.string().min(1, { message: "A senha é obrigatória." }),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export default function LoginPage() {
    const router = useRouter();
    const { signIn, signInWithGoogle } = useAuth();

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginFormSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: LoginFormValues) => {
        await signIn(data.email, data.password);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-foreground font-body bg-background">
            <div className="w-full max-w-sm bg-card rounded-2xl shadow-2xl p-8 text-center">
                <div className="flex justify-center items-center mb-4">
                     <LogIn className="h-8 w-8 text-primary" />
                </div>
                <h1 className="text-2xl font-bold text-primary mb-2">Bem-vindo(a) de volta!</h1>
                <p className="text-muted-foreground mb-8">
                    Faça login para acessar sua área de membros.
                </p>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 text-left">
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>E-mail</FormLabel>
                                    <FormControl>
                                        <Input placeholder="seuemail@exemplo.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Senha</FormLabel>
                                    <FormControl>
                                        <Input type="password" placeholder="Sua senha" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button 
                            type="submit"
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-4"
                            disabled={form.formState.isSubmitting}
                            >
                            Entrar
                        </Button>
                    </form>
                </Form>

                <div className="my-6 flex items-center">
                    <Separator className="flex-1" />
                    <span className="mx-4 text-xs text-muted-foreground">OU</span>
                    <Separator className="flex-1" />
                </div>

                <Button 
                    className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    onClick={() => signInWithGoogle()}>
                    <Chrome className="mr-2" />
                    Entrar com o Google
                </Button>

                 <div className="mt-6 text-center text-sm text-muted-foreground">
                    <p>
                        Não tem uma conta?{' '}
                        <Link href="/register" className="font-semibold text-primary hover:underline">
                            Cadastre-se
                        </Link>
                    </p>
                    <p className="mt-2">
                        <Link href="/forgot-password" passHref className="text-xs text-muted-foreground hover:underline">
                            Esqueceu sua senha?
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
