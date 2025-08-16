
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Star, MessageCircle, Menu, X, BookOpen, Target, MessageSquare, BrainCircuit, GraduationCap, Heart, Sparkles, User, LogIn, UserPlus, CreditCard, LogOut, ClipboardCheck, UserCheck, Smartphone, Shield } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

const quizQuestions = [
    {
        question: "Qual destas palavras é um sinônimo de 'happy' (feliz)?",
        options: ["Sad", "Joyful", "Angry", "Tired"],
        answer: "Joyful",
    },
    {
        question: "Qual é o tempo passado do verbo 'go' (ir)?",
        options: ["Goed", "Gone", "Went", "Going"],
        answer: "Went",
    },
    {
        question: "Escolha a frase correta:",
        options: ["She don't like coffee.", "She doesn't likes coffee.", "She doesn't like coffee.", "She not like coffee."],
        answer: "She doesn't like coffee.",
    },
    {
        question: "Complete a frase: The book is ___ the table.",
        options: ["on", "in", "at", "with"],
        answer: "on",
    },
    {
        question: "O que significa a expressão 'to run into someone'?",
        options: ["Correr fisicamente em direção a alguém", "Encontrar alguém por acaso", "Não gostar de alguém", "Correr mais rápido que alguém"],
        answer: "Encontrar alguém por acaso",
    },
    {
        question: "Qual palavra significa 'gato' em inglês?",
        options: ["Dog", "Bird", "Cat", "Fish"],
        answer: "Cat",
    },
    {
        question: "Como se diz 'bom dia' em inglês?",
        options: ["Good night", "Good afternoon", "Good morning", "Goodbye"],
        answer: "Good morning",
    },
    {
        question: "Qual número vem depois de 'nine'?",
        options: ["Seven", "Eight", "Ten", "Eleven"],
        answer: "Ten",
    },
    {
        question: "O que significa 'red'?",
        options: ["Azul", "Verde", "Amarelo", "Vermelho"],
        answer: "Vermelho",
    },
    {
        question: "Complete a frase: I ___ a student.",
        options: ["is", "are", "am", "be"],
        answer: "am",
    },
    {
        question: "Qual destes é um dia da semana?",
        options: ["January", "Monday", "Summer", "Hour"],
        answer: "Monday",
    },
    {
        question: "Como se escreve 'água' em inglês?",
        options: ["Weather", "Water", "Wave", "Watch"],
        answer: "Water",
    },
    {
        question: "Qual é o plural de 'child'?",
        options: ["Childs", "Childrens", "Children", "Childes"],
        answer: "Children",
    },
    {
        question: "Qual é o oposto de 'big'?",
        options: ["Large", "Small", "Tall", "Wide"],
        answer: "Small",
    },
    {
        question: "Qual frase está no futuro?",
        options: ["I eat pizza.", "I ate pizza.", "I will eat pizza.", "I am eating pizza."],
        answer: "I will eat pizza.",
    },
    {
        question: "O que significa 'Thank you'?",
        options: ["Por favor", "Com licença", "De nada", "Obrigado"],
        answer: "Obrigado",
    },
    {
        question: "Qual destes animais pode voar?",
        options: ["Lion", "Bird", "Snake", "Shark"],
        answer: "Bird",
    },
    {
        question: "Como se diz 'livro' em inglês?",
        options: ["Book", "Note", "Page", "Letter"],
        answer: "Book",
    },
    {
        question: "Qual é a cor do céu em um dia claro?",
        options: ["Green", "Black", "Blue", "Brown"],
        answer: "Blue",
    },
    {
        question: "Complete a frase: 'An apple ___ a day keeps the doctor away.'",
        options: ["is", "a", "an", "the"],
        answer: "a",
    }
];

const kiwifyLink = "https://pay.kiwify.com.br/jYUIzT7";
const ADMIN_EMAIL = 'goodmshark@gmail.com';

export default function SiteProfessorSergio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { toast } = useToast();
  const { user, loading, signOut, signIn } = useAuth();
  const router = useRouter();
  
  // Quiz State
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);

  const handleAuthAction = () => {
    if (user) {
       window.open(kiwifyLink, '_blank');
    } else {
        router.push('/login');
    }
  };

  const handleNextQuestion = () => {
    if (selectedAnswer === quizQuestions[currentQuestionIndex].answer) {
      setScore(score + 1);
    }
    setSelectedAnswer(null);
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setQuizFinished(false);
  };
  
  const openQuiz = () => {
    restartQuiz();
    setIsQuizOpen(true);
  }

  const renderQuizContent = () => {
    if (quizFinished) {
      return (
        <div className="text-center">
          <DialogHeader>
            <DialogTitle className="text-2xl mb-4">Quiz Finalizado!</DialogTitle>
            <DialogDescription>
              Sua pontuação final foi:
            </DialogDescription>
          </DialogHeader>
          <p className="text-4xl font-bold my-6 text-primary">{score} / {quizQuestions.length}</p>
          <DialogFooter className="sm:justify-center">
            <Button onClick={restartQuiz}>Tentar Novamente</Button>
            <Button variant="outline" onClick={() => setIsQuizOpen(false)}>Fechar</Button>
          </DialogFooter>
        </div>
      );
    }

    const question = quizQuestions[currentQuestionIndex];
    return (
      <div>
        <DialogHeader>
          <DialogTitle>Pergunta {currentQuestionIndex + 1}/{quizQuestions.length}</DialogTitle>
          <DialogDescription className="pt-4 text-lg text-foreground">
            {question.question}
          </DialogDescription>
        </DialogHeader>
        <div className="my-6">
            <RadioGroup
              value={selectedAnswer || ""}
              onValueChange={setSelectedAnswer}
              className="space-y-3"
            >
              {question.options.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={option} />
                  <Label htmlFor={option} className="font-normal text-base text-muted-foreground">{option}</Label>
                </div>
              ))}
            </RadioGroup>
        </div>
        <DialogFooter>
          <Button onClick={handleNextQuestion} disabled={!selectedAnswer}>
            {currentQuestionIndex < quizQuestions.length - 1 ? "Próxima Pergunta" : "Finalizar Quiz"}
          </Button>
        </DialogFooter>
      </div>
    );
  };


  const testimonials = [
    { name: 'Ana', text: 'As aulas são muito dinâmicas e o professor é super atencioso. Meu inglês melhorou muito!', stars: 5 },
    { name: 'João', text: 'Excelente método! Consigo aprender no meu ritmo e tirar todas as dúvidas pelo WhatsApp.', stars: 5 },
    { name: 'Mariana', text: 'Adorei a flexibilidade das aulas. Recomendo para quem tem uma rotina corrida.', stars: 5 },
  ];

  return (
    <div className="min-h-screen text-foreground font-body antialiased bg-background">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-card/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <h1 className="text-xl md:text-2xl font-bold text-primary">
          Professor Sérgio – Aulas de Inglês
        </h1>
        <nav className="hidden md:flex items-center space-x-6 text-base">
          <a href="#sobre" className="text-muted-foreground hover:text-primary transition-colors">Sobre</a>
          <a href="#como-funciona" className="text-muted-foreground hover:text-primary transition-colors">Como Funciona</a>
          <a href="#planos" className="text-muted-foreground hover:text-primary transition-colors">Plano</a>
          <a href="#depoimentos" className="text-muted-foreground hover:text-primary transition-colors">Depoimentos</a>
          <a href="#faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ</a>
          {loading ? (
             <div className="h-9 w-24 bg-muted rounded-md animate-pulse" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL!} alt={user.displayName!} />
                    <AvatarFallback><User/></AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuItem disabled>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.displayName}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                 {user.email === ADMIN_EMAIL && (
                    <DropdownMenuItem onClick={() => router.push('/admin')}>
                        <Shield className="mr-2 h-4 w-4" />
                        <span>Admin</span>
                    </DropdownMenuItem>
                 )}
                <DropdownMenuItem onClick={() => window.open(kiwifyLink, '_blank')}>
                  <CreditCard className="mr-2 h-4 w-4" />
                  <span>Pagamento</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => signOut()}>
                   <LogOut className="mr-2 h-4 w-4" />
                  Sair
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                 >
                   Acessar
                 </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-48" align="end" forceMount>
                 <DropdownMenuItem onClick={() => router.push('/login')}>
                    <LogIn className="mr-2 h-4 w-4" />
                    <span>Login</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/register')}>
                    <UserPlus className="mr-2 h-4 w-4" />
                    <span>Cadastrar</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </nav>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-foreground p-2 z-50">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Menu */}
       <div className={`fixed inset-0 bg-background/95 z-40 transform ${menuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out md:hidden`}>
          <div className="flex flex-col items-center justify-center h-full space-y-8 text-foreground text-2xl">
              <a href="#sobre" className="block text-center hover:text-primary" onClick={() => setMenuOpen(false)}>Sobre</a>
              <a href="#como-funciona" className="block text-center hover:text-primary" onClick={() => setMenuOpen(false)}>Como Funciona</a>
              <a href="#planos" className="block text-center hover:text-primary" onClick={() => setMenuOpen(false)}>Plano</a>
              <a href="#depoimentos" className="block text-center hover:text-primary" onClick={() => setMenuOpen(false)}>Depoimentos</a>
              <a href="#faq" className="block text-center hover:text-primary" onClick={() => setMenuOpen(false)}>FAQ</a>
              <DropdownMenuSeparator />
               {loading ? (
                <div className="h-9 w-24 bg-muted rounded-md animate-pulse" />
              ) : user ? (
                 <a href="#" className="block text-center hover:text-primary" onClick={() => {signOut(); setMenuOpen(false);}}>Sair</a>
              ) : (
                <>
                    <a href="/login" className="block text-center hover:text-primary" onClick={() => setMenuOpen(false)}>Login</a>
                    <a href="/register" className="block text-center hover:text-primary" onClick={() => setMenuOpen(false)}>Cadastrar</a>
                </>
              )}
          </div>
      </div>


      {/* Hero Section */}
      <main className="py-12 px-4 sm:px-6 lg:px-8 space-y-12">
        <section className="text-center py-16 sm:py-24 px-6 bg-card rounded-2xl shadow-lg">
          <div className="max-w-4xl mx-auto">
            {user ? (
              <>
                <h2 className="text-4xl sm:text-6xl font-extrabold text-card-foreground mb-4 leading-tight">
                  Olá, {user.displayName || 'Aluno(a)'}! Vamos continuar?
                </h2>
                <p className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed">
                  Você está a um passo de começar suas aulas. Finalize sua matrícula para ter acesso ao conteúdo exclusivo.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button
                    className="bg-primary text-primary-foreground text-lg px-8 py-4 rounded-xl hover:bg-primary/90 shadow-lg transform hover:scale-105 transition-transform"
                    onClick={handleAuthAction}
                  >
                    Ir para o Pagamento
                  </Button>
                  <Button
                    variant="outline"
                    className="text-lg px-8 py-4 rounded-xl shadow-lg transform hover:scale-105 transition-transform"
                    onClick={openQuiz}
                  >
                    <BrainCircuit className="mr-2 h-5 w-5" />
                    Refazer Teste
                  </Button>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-4xl sm:text-6xl font-extrabold text-card-foreground mb-4 leading-tight">
                  Aprenda Inglês no Seu Ritmo, Onde Estiver
                </h2>
                <p className="mt-6 text-lg sm:text-xl max-w-2xl mx-auto text-muted-foreground leading-relaxed">
                  Aulas personalizadas e suporte contínuo via WhatsApp. Invista em você por apenas <span className="font-bold text-foreground">R$130 por mês</span>.
                </p>
                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button
                    className="bg-primary text-primary-foreground text-lg px-8 py-4 rounded-xl hover:bg-primary/90 shadow-lg transform hover:scale-105 transition-transform"
                    onClick={handleAuthAction}
                  >
                    Quero Começar Agora!
                  </Button>
                  <Button
                    variant="outline"
                    className="text-lg px-8 py-4 rounded-xl shadow-lg transform hover:scale-105 transition-transform"
                    onClick={openQuiz}
                  >
                    <BrainCircuit className="mr-2 h-5 w-5" />
                    Testar meu Inglês
                  </Button>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Sobre Mim */}
        <section id="sobre" className="py-20 px-6 bg-card rounded-2xl shadow-lg">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-card-foreground mb-12">Um Método Pensado para Você</h3>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg">
                <BookOpen className="w-12 h-12 text-primary mb-4" />
                <h4 className="text-xl font-semibold mb-2 text-card-foreground">Aulas Práticas</h4>
                <p className="text-muted-foreground">O curso é focado em situações reais. Você aprenderá o inglês que realmente importa para o dia a dia, viagens e trabalho, com lições que incluem áudios, vídeos e exercícios interativos.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg">
                <Target className="w-12 h-12 text-primary mb-4" />
                <h4 className="text-xl font-semibold mb-2 text-card-foreground">100% Personalizado</h4>
                <p className="text-muted-foreground">O aprendizado é adaptado ao seu nível e aos seus objetivos. Do básico ao avançado, o plano de estudos é feito sob medida para garantir que você evolua no seu ritmo.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg">
                <MessageSquare className="w-12 h-12 text-primary mb-4" />
                <h4 className="text-xl font-semibold mb-2 text-card-foreground">Suporte Contínuo</h4>
                <p className="text-muted-foreground">Tenha um canal direto comigo via WhatsApp para tirar dúvidas, enviar atividades e receber correções. O suporte é individual e contínuo, garantindo que você nunca estude sozinho.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Conheça o Professor */}
        <section id="sobre-mim" className="py-20 px-6 bg-card rounded-2xl shadow-lg">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-card-foreground mb-4">Sobre o Professor Sérgio</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed max-w-3xl mx-auto">
              Com mais de 30 anos de experiência e uma verdadeira paixão por ensinar, o Professor Sérgio já ajudou centenas de alunos a alcançarem a tão sonhada fluência. Sua abordagem vai além da gramática: ele busca entender as dificuldades individuais de cada um, criando um ambiente seguro e motivador para que você perca o medo de falar inglês. Acredita que a chave para o sucesso é a prática constante e o suporte humanizado, e é exatamente isso que ele oferece.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-muted-foreground mt-8">
                <div className="flex items-center space-x-2">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    <span>+30 anos de experiência</span>
                </div>
                 <div className="flex items-center space-x-2">
                    <Heart className="h-6 w-6 text-primary" />
                    <span>Metodologia humanizada</span>
                </div>
                <div className="flex items-center space-x-2">
                    <Sparkles className="h-6 w-6 text-primary" />
                    <span>Foco em conversação</span>
                </div>
            </div>
          </div>
        </section>

        {/* Como Funciona */}
        <section id="como-funciona" className="py-20 px-6 bg-card rounded-2xl shadow-lg">
          <div className="max-w-5xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-card-foreground mb-12">Como Funciona?</h3>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg">
                <div className="flex items-center justify-center bg-primary text-primary-foreground rounded-full h-16 w-16 mb-6">
                  <ClipboardCheck className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-card-foreground">1. Faça sua Matrícula</h4>
                <p className="text-muted-foreground">Clique em qualquer botão de inscrição, realize o pagamento seguro e garanta sua vaga no curso.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg">
                <div className="flex items-center justify-center bg-primary text-primary-foreground rounded-full h-16 w-16 mb-6">
                  <UserCheck className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-card-foreground">2. Avaliação Inicial</h4>
                <p className="text-muted-foreground">Após a confirmação, o Professor Sérgio entrará em contato com você para uma conversa inicial, onde irá avaliar seu nível e entender seus objetivos.</p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-secondary rounded-lg">
                <div className="flex items-center justify-center bg-primary text-primary-foreground rounded-full h-16 w-16 mb-6">
                  <Smartphone className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-semibold mb-2 text-card-foreground">3. Aulas no WhatsApp</h4>
                <p className="text-muted-foreground">Pronto! Você começará a receber suas aulas e atividades personalizadas diretamente no seu WhatsApp, com suporte contínuo do professor.</p>
              </div>
            </div>
          </div>
        </section>
        
        {/* Planos */}
        <section id="planos" className="py-20 px-6 bg-card rounded-2xl shadow-lg">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold text-card-foreground mb-12">Um Plano Simples e Completo</h3>
            <div className="bg-secondary rounded-2xl border border-border shadow-xl p-10 transform hover:-translate-y-2 transition-transform duration-300 max-w-md mx-auto">
              <h4 className="text-2xl font-semibold mb-2 text-card-foreground">Plano Mensal</h4>
              <p className="text-5xl font-bold mb-6 text-primary">R$130<span className="text-lg font-medium text-muted-foreground">/mês</span></p>
              <ul className="text-left space-y-4 text-muted-foreground mb-8">
                  <li className="flex items-center"><span className="text-primary mr-3">✓</span> Aulas personalizadas via WhatsApp</li>
                  <li className="flex items-center"><span className="text-primary mr-3">✓</span> Foco em conversação e audição</li>
                  <li className="flex items-center"><span className="text-primary mr-3">✓</span> Material didático digital incluso</li>
                  <li className="flex items-center"><span className="text-primary mr-3">✓</span> Suporte direto e correção de atividades</li>
                  <li className="flex items-center"><span className="text-primary mr-3">✓</span> Flexibilidade total de horários</li>
              </ul>
              <Button
                className="w-full bg-primary text-primary-foreground text-lg px-8 py-4 rounded-xl hover:bg-primary/90 shadow-lg"
                onClick={handleAuthAction}
              >
                Assinar o Plano
              </Button>
            </div>
          </div>
        </section>

        {/* Depoimentos */}
        <section id="depoimentos" className="py-20 px-6 bg-card rounded-2xl shadow-lg">
            <div className="max-w-5xl mx-auto text-center">
                <h3 className="text-3xl font-bold text-card-foreground mb-12">O Que Meus Alunos Dizem</h3>
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-secondary p-8 rounded-xl shadow-lg text-left">
                            <div className="flex mb-4">
                                {[...Array(testimonial.stars)].map((_, i) => <Star key={i} className="text-yellow-400 fill-yellow-400" />)}
                            </div>
                            <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                            <p className="font-bold text-card-foreground">- {testimonial.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 px-6 bg-card rounded-2xl shadow-lg">
            <div className="max-w-3xl mx-auto">
                <h3 className="text-3xl font-bold text-center text-card-foreground mb-12">Perguntas Frequentes</h3>
                <Accordion type="single" collapsible className="w-full space-y-4">
                    <AccordionItem value="item-1" className="bg-secondary rounded-lg px-6 border-b-0">
                        <AccordionTrigger className="font-semibold text-lg hover:no-underline text-left text-card-foreground">Como as aulas são entregues?</AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground pb-4 text-left">
                            As aulas são enviadas diariamente (de segunda a sexta) pelo WhatsApp. Elas consistem em uma combinação de áudios, vídeos curtos, textos e exercícios interativos para praticar o que foi aprendido. Você estuda no seu tempo, com total flexibilidade.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-2" className="bg-secondary rounded-lg px-6 border-b-0">
                        <AccordionTrigger className="font-semibold text-lg hover:no-underline text-left text-card-foreground">Preciso ter conhecimento prévio?</AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground pb-4 text-left">
                            Não! O curso é 100% adaptado para todos os níveis, do básico ao avançado. Após a inscrição, faremos uma avaliação inicial para entender suas necessidades, definir seus objetivos e personalizar seu plano de aprendizado.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-3" className="bg-secondary rounded-lg px-6 border-b-0">
                        <AccordionTrigger className="font-semibold text-lg hover:no-underline text-left text-card-foreground">Como funciona o suporte e a correção?</AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground pb-4 text-left">
                            Você pode enviar suas dúvidas e atividades a qualquer momento pelo WhatsApp. Eu, Professor Sérgio, responderei pessoalmente, corrigindo pronúncia (através de áudio), gramática e tirando qualquer dúvida sobre o material.
                        </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="item-4" className="bg-secondary rounded-lg px-6 border-b-0">
                        <AccordionTrigger className="font-semibold text-lg hover:no-underline text-left text-card-foreground">Como é feito o pagamento?</AccordionTrigger>
                        <AccordionContent className="text-base text-muted-foreground pb-4 text-left">
                            O pagamento é mensal, no valor de R$130, e pode ser feito via Pix de forma simples e segura. Não há taxa de matrícula nem contrato de fidelidade. Após a confirmação, você já recebe o acesso e o material para iniciar suas aulas.
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </section>
      </main>

      {/* Quiz Modal */}
      <Dialog open={isQuizOpen} onOpenChange={setIsQuizOpen}>
        <DialogContent className="sm:max-w-[425px]">
          {renderQuizContent()}
        </DialogContent>
      </Dialog>

      {/* Footer */}
      <footer id="contato" className="bg-card text-foreground py-12 px-6 mt-12">
          <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-3xl font-bold mb-4">Pronto para Falar Inglês?</h3>
              <p className="mb-8 text-muted-foreground">Clique no botão abaixo para assinar o plano e começar suas aulas de inglês diretamente pelo WhatsApp.</p>
              <Button
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl shadow-lg text-lg"
                onClick={handleAuthAction}
              >
                <MessageCircle className="mr-2" /> Assinar o Plano
              </Button>
              <p className="mt-10 text-muted-foreground text-sm">Professor Sérgio © 2024 - Todos os direitos reservados.</p>
          </div>
      </footer>
    </div>
  );
}
