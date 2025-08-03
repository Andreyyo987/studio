"use client";

import type { SVGProps } from "react";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, Star, BookOpenCheck, User, MessageSquare, Mail, Instagram, Facebook } from "lucide-react";

const WhatsappIcon = (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.687-1.475L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.465.13-.611.13-.13.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.371-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.626.712.227 1.36.195 1.871.122.571-.078 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
);

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [
    { href: "#beneficios", label: "Benefícios" },
    { href: "#preco", label: "Preço" },
    { href: "#depoimentos", label: "Depoimentos" },
    { href: "#contato", label: "Contato" },
  ];
  const WHATSAPP_LINK = "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20Professor%20S%C3%A9rgio!%20Tenho%20interesse%20nas%20aulas%20de%20ingl%C3%AAs."; // Placeholder number

  const testimonials = [
    {
      name: "Ana Silva",
      quote: "As aulas são incríveis! O Professor Sérgio é muito atencioso e o método dele realmente funciona. Aprendi muito em pouco tempo.",
      stars: 5,
    },
    {
      name: "João Pereira",
      quote: "Finalmente perdi o medo de falar inglês. As aulas personalizadas fizeram toda a diferença para mim. Recomendo a todos!",
      stars: 5,
    },
    {
      name: "Carla Souza",
      quote: "Adoro a flexibilidade das aulas pelo WhatsApp e o conteúdo exclusivo. É o melhor custo-benefício que já encontrei.",
      stars: 5,
    },
  ];

  const benefits = [
    {
      icon: <BookOpenCheck className="h-10 w-10 text-primary" />,
      title: "Conteúdo Exclusivo",
      description: "Acesso a materiais didáticos e exercícios criados especialmente para suas necessidades de aprendizado.",
    },
    {
      icon: <User className="h-10 w-10 text-primary" />,
      title: "Aulas Individuais",
      description: "Foco total no seu desenvolvimento com aulas 100% personalizadas para os seus objetivos.",
    },
    {
      icon: <MessageSquare className="h-10 w-10 text-primary" />,
      title: "Suporte via WhatsApp",
      description: "Tire suas dúvidas e pratique seu inglês diretamente com o professor a qualquer momento.",
    },
  ];

  const socialLinks = [
    { href: WHATSAPP_LINK, icon: <WhatsappIcon className="h-6 w-6" />, label: "WhatsApp" },
    { href: "mailto:professor.sergio@email.com", icon: <Mail className="h-6 w-6" />, label: "Email" },
    { href: "#", icon: <Instagram className="h-6 w-6" />, label: "Instagram" },
    { href: "#", icon: <Facebook className="h-6 w-6" />, label: "Facebook" },
  ];
  
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground font-body">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="font-headline text-xl font-bold text-primary">
            Professor Sérgio
          </Link>
          <nav className="hidden md:flex gap-6">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium transition-colors hover:text-primary">
                {link.label}
              </a>
            ))}
          </nav>
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background">
                <div className="flex justify-between items-center mb-8">
                    <Link href="/" onClick={() => setMobileMenuOpen(false)} className="font-headline text-xl font-bold text-primary">
                      Professor Sérgio
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                        <X className="h-6 w-6" />
                        <span className="sr-only">Fechar menu</span>
                    </Button>
                </div>
                <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                    <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium transition-colors hover:text-primary">
                        {link.label}
                    </a>
                    ))}
                </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>
      
      <main className="flex-1">
        <section id="inicio" className="py-20 md:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tighter text-primary animate-fade-in-up">
              Aprenda Inglês Online, no seu ritmo.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Com o Professor Sérgio, você tem aulas personalizadas e suporte direto pelo WhatsApp para destravar sua fluência.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg transition-transform duration-200 hover:scale-105">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <WhatsappIcon className="mr-2 h-5 w-5" />
                  Matricule-se Agora
                </a>
              </Button>
            </div>
            <div className="mt-12 md:mt-20 px-4">
              <Image
                src="https://placehold.co/1200x600.png"
                alt="Professor Sérgio dando aula de inglês online"
                width={1200}
                height={600}
                className="rounded-xl shadow-2xl mx-auto"
                data-ai-hint="online learning student"
              />
            </div>
          </div>
        </section>

        <section id="beneficios" className="py-20 md:py-28 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                Tudo que você precisa para aprender
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Benefícios exclusivos para acelerar o seu aprendizado.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center transform transition-transform duration-300 hover:scale-105 hover:shadow-xl bg-background border-none">
                  <CardHeader>
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                      {benefit.icon}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <h3 className="text-xl font-bold text-card-foreground">{benefit.title}</h3>
                    <p className="mt-2 text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        <section id="preco" className="py-20 md:py-28">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                        Investimento Acessível
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Um preço justo para um ensino de alta qualidade.
                    </p>
                </div>
                <div className="mt-12 flex justify-center">
                  <Card className="w-full max-w-md shadow-2xl border-2 border-primary bg-card">
                    <CardHeader className="text-center p-8">
                      <CardTitle className="text-lg font-semibold text-muted-foreground">Plano Mensal</CardTitle>
                      <p className="text-5xl font-bold tracking-tighter text-primary mt-4">
                        R$130,00
                        <span className="text-xl font-medium text-muted-foreground">/mês</span>
                      </p>
                    </CardHeader>
                    <CardContent className="text-center text-muted-foreground px-8">
                      <p>Todos os benefícios inclusos, sem taxas escondidas.</p>
                    </CardContent>
                    <CardFooter className="p-8 pt-4">
                      <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg transition-transform duration-200 hover:scale-105">
                        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                          <WhatsappIcon className="mr-2 h-5 w-5" />
                          Quero me matricular
                        </a>
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
            </div>
        </section>

        <section id="depoimentos" className="py-20 md:py-28 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                O que os alunos dizem
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Histórias de sucesso de quem já estuda com o Professor Sérgio.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="flex flex-col justify-between shadow-lg bg-background border-none">
                  <CardContent className="pt-6">
                    <div className="flex gap-0.5 text-yellow-500 mb-4">
                      {Array.from({ length: testimonial.stars }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-card-foreground">“{testimonial.quote}”</blockquote>
                  </CardContent>
                  <CardFooter>
                    <p className="font-semibold text-primary">{testimonial.name}</p>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contato" className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center">
                <h3 className="font-headline text-2xl font-bold">Entre em Contato</h3>
                <p className="mt-2 text-primary-foreground/80">
                    Vamos começar sua jornada no inglês hoje mesmo!
                </p>
                <div className="mt-6 flex justify-center space-x-6">
                    {socialLinks.map((link) => (
                        <a key={link.label} href={link.href} className="text-primary-foreground/80 hover:text-primary-foreground transition-colors" target="_blank" rel="noopener noreferrer" aria-label={link.label}>
                            {link.icon}
                        </a>
                    ))}
                </div>
            </div>
            <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
                <p>&copy; {new Date().getFullYear()} Professor Sérgio – Inglês Online. Todos os direitos reservados.</p>
            </div>
        </div>
      </footer>
    </div>
  );
}
