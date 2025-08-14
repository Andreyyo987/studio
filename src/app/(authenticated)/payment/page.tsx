
"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { verifyPayment } from "@/ai/flows/verify-payment-flow";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import type { User } from 'firebase/auth';


const paymentFormSchema = z.object({
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
});

type PaymentFormValues = z.infer<typeof paymentFormSchema>;

export default function PaymentPage() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const { user: authUser, loading: authLoading } = useAuth();
    const router = useRouter();
    const [paymentStep, setPaymentStep] = useState<'form' | 'verifying' | 'success'>('form');
    const { toast } = useToast();
    const whatsappLink = "https://wa.me/5541996676177";

    const form = useForm<PaymentFormValues>({
        resolver: zodResolver(paymentFormSchema),
        defaultValues: {
            email: "",
        },
    });

    useEffect(() => {
        setUser(authUser);
        setLoading(authLoading);
        
        if (!authLoading && !authUser) {
            router.push('/login');
        }
        if (authUser) {
            form.setValue('email', authUser.email || '');
        }
    }, [authUser, authLoading, router, form]);


    async function onSubmit(data: PaymentFormValues) {
        setPaymentStep('verifying');
        try {
            const result = await verifyPayment({ email: data.email });
            if (result.success) {
                setPaymentStep('success');
                setTimeout(() => {
                    window.location.href = whatsappLink;
                }, 3000);
            } else {
                throw new Error("Falha na verificação");
            }
        } catch (error) {
            setPaymentStep('form');
            toast({
                title: "Erro na Verificação",
                description: "Não foi possível verificar seu pagamento. Por favor, tente novamente ou entre em contato.",
                variant: "destructive",
            });
        }
    }
    
    const renderPaymentScreen = () => {
        switch (paymentStep) {
            case 'verifying':
                return (
                    <div className="text-center">
                        <Loader2 className="h-16 w-16 animate-spin text-primary mx-auto mb-6" />
                        <h2 className="text-3xl font-bold mb-4 text-primary">Verificando Pagamento...</h2>
                        <p className="text-muted-foreground">
                            Aguarde um momento, estamos confirmando sua inscrição.
                        </p>
                    </div>
                );
            case 'success':
                return (
                    <div className="text-center">
                        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
                        <h2 className="text-3xl font-bold mb-4 text-green-500">Pagamento Confirmado!</h2>
                        <p className="text-muted-foreground mb-4">
                            Você será redirecionado para o WhatsApp para iniciar suas aulas.
                        </p>
                        <p className="text-sm text-muted-foreground">Se não for redirecionado, <a href={whatsappLink} className="underline text-primary">clique aqui</a>.</p>
                    </div>
                );
            case 'form':
            default:
                return (
                    <>
                        <h2 className="text-3xl font-bold mb-2 text-primary">Quase lá!</h2>
                        <p className="mb-6 text-muted-foreground">
                            Para começar, faça o pagamento de <span className="font-bold">R$130,00</span> via Pix.
                        </p>

                        <div className="bg-secondary rounded-lg p-6 mb-6">
                            <p className="text-sm text-muted-foreground">Chave Pix (E-mail)</p>
                            <p className="text-xl font-semibold break-all text-card-foreground mt-1">
                                sergioschumacher.1604@gmail.com
                            </p>
                        </div>

                        <p className="mb-6 text-muted-foreground">
                            Após o pagamento, preencha seu e-mail abaixo para validarmos sua matrícula.
                        </p>

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Seu E-mail</FormLabel>
                                            <FormControl>
                                                <Input placeholder="seuemail@exemplo.com" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button
                                    type="submit"
                                    className="w-full bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-4 rounded-xl shadow-lg transition-transform transform hover:scale-105"
                                >
                                    Já Fiz o Pagamento - Validar Matrícula
                                </Button>
                            </form>
                        </Form>
                    </>
                );
        }
    };
    
    if (loading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                 <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 text-foreground font-body bg-background">
            <div className="w-full max-w-md bg-card rounded-2xl shadow-2xl p-8 relative">
                {renderPaymentScreen()}
                <Button
                    variant="ghost"
                    className="mt-6 w-full text-center text-muted-foreground hover:text-foreground transition-colors"
                    onClick={() => router.push('/')}
                >
                    Voltar para página principal
                </Button>
            </div>
        </div>
    );
}
    
