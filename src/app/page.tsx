
"use client";

import { useState } from "react";
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Star, MessageCircle } from 'lucide-react';

export default function SiteProfessorSergio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showPayment, setShowPayment] = useState(false);

  const whatsappLink = "https://wa.me/5541996676177";

  if (showPayment) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-blue-50 flex flex-col items-center justify-center p-6 text-gray-800">
        <h2 className="text-3xl font-bold mb-6 text-blue-700">Pagamento do Curso</h2>

        <p className="mb-4 text-lg max-w-md text-center">
          Para começar seu curso, faça o pagamento via Pix usando a chave abaixo:
        </p>

        <div className="bg-white shadow-md rounded-lg p-6 mb-6 text-center">
          <p className="text-xl font-semibold break-all mb-2">
            <strong>Chave Pix:</strong> sergioschumacher.1604@gmail.com
          </p>
          <p className="text-sm text-gray-600">Após o pagamento, clique no botão abaixo:</p>
        </div>

        <Button
          className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl shadow-lg"
          onClick={() => window.location.href = whatsappLink}
        >
          Já Fiz o Pagamento - Começar Curso
        </Button>

        <button
          className="mt-6 text-blue-700 underline"
          onClick={() => setShowPayment(false)}
        >
          Voltar para página principal
        </button>
      </div>
    );
  }

  const testimonials = [
    { name: 'Ana', text: 'As aulas são muito dinâmicas e o professor é super atencioso. Meu inglês melhorou muito!', stars: 5 },
    { name: 'João', text: 'Excelente método! Consigo aprender no meu ritmo e tirar todas as dúvidas pelo WhatsApp.', stars: 5 },
    { name: 'Mariana', text: 'Adorei a flexibilidade das aulas. Recomendo para quem tem uma rotina corrida.', stars: 5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-blue-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg sticky top-0 z-50">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide">
          Professor Sérgio – Inglês Online
        </h1>
        <nav className="hidden md:flex space-x-6 text-lg">
          <a href="#sobre" className="hover:text-yellow-300 transition-colors">Sobre</a>
          <a href="#planos" className="hover:text-yellow-300 transition-colors">Planos</a>
          <a href="#depoimentos" className="hover:text-yellow-300 transition-colors">Depoimentos</a>
          <a href="#faq" className="hover:text-yellow-300 transition-colors">FAQ</a>
          <a href="#contato" className="hover:text-yellow-300 transition-colors">Contato</a>
        </nav>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-2xl p-2">
          ☰
        </button>
      </header>

      {menuOpen && (
        <div className="md:hidden bg-blue-600 text-white p-4 space-y-4 fixed top-24 right-0 left-0 z-40">
          <a href="#sobre" className="block text-center py-2 hover:bg-blue-700 rounded" onClick={() => setMenuOpen(false)}>Sobre</a>
          <a href="#planos" className="block text-center py-2 hover:bg-blue-700 rounded" onClick={() => setMenuOpen(false)}>Planos</a>
          <a href="#depoimentos" className="block text-center py-2 hover:bg-blue-700 rounded" onClick={() => setMenuOpen(false)}>Depoimentos</a>
          <a href="#faq" className="block text-center py-2 hover:bg-blue-700 rounded" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a href="#contato" className="block text-center py-2 hover:bg-blue-700 rounded" onClick={() => setMenuOpen(false)}>Contato</a>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative text-center py-24 px-6 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <h2 className="text-5xl font-extrabold mb-4 animate-fade-in-up">
          Domine o Inglês com Aulas Online!
        </h2>
        <p className="mt-6 text-xl max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Por apenas <span className="font-bold text-yellow-300">R$130/mês</span>, você terá acesso a aulas exclusivas via WhatsApp, suporte direto do professor e muito mais.
        </p>
        <Button
          className="mt-8 bg-yellow-400 text-blue-900 text-lg px-8 py-4 rounded-xl hover:bg-yellow-300 shadow-xl transform hover:scale-105 transition-transform animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
          onClick={() => setShowPayment(true)}
        >
          Quero Começar Agora!
        </Button>
      </section>

      {/* Sobre Mim */}
      <section id="sobre" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-bold text-blue-800 mb-4">Sobre Mim</h3>
            <p className="text-lg text-gray-700 mb-4">
              Olá! Sou o Professor Sérgio, apaixonado por ensinar inglês de forma prática e acessível. Com anos de experiência, desenvolvi um método focado na conversação e no uso real do idioma, tudo através do WhatsApp para facilitar seu aprendizado.
            </p>
            <p className="text-lg text-gray-700">
              Meu objetivo é ajudar você a ganhar confiança e fluência, não importa seu nível atual. Vamos juntos nessa jornada?
            </p>
          </div>
          <div>
            <Image
              src="https://placehold.co/400x400.png"
              alt="Professor Sérgio"
              width={400}
              height={400}
              data-ai-hint="teacher portrait"
              className="rounded-full shadow-2xl mx-auto"
            />
          </div>
        </div>
      </section>
      
      {/* Planos */}
      <section id="planos" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-blue-800 mb-12">Meu Plano de Ensino</h3>
          <div className="bg-white rounded-2xl shadow-2xl p-10 transform hover:-translate-y-2 transition-transform duration-300 max-w-md mx-auto">
            <h4 className="text-2xl font-semibold mb-4 text-blue-700">Plano Mensal Completo</h4>
            <p className="text-5xl font-bold mb-6 text-gray-900">R$130<span className="text-lg font-medium">/mês</span></p>
            <ul className="text-left space-y-3 text-gray-600 mb-8">
                <li>✓ Aulas personalizadas via WhatsApp</li>
                <li>✓ Foco em conversação e audição</li>
                <li>✓ Material didático digital incluso</li>
                <li>✓ Suporte direto e contínuo</li>
                <li>✓ Flexibilidade total de horários</li>
            </ul>
            <Button
              className="w-full bg-yellow-400 text-blue-900 text-lg px-8 py-4 rounded-xl hover:bg-yellow-300 shadow-lg"
              onClick={() => setShowPayment(true)}
            >
              Começar Meu Curso
            </Button>
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20 px-6 bg-white">
          <div className="max-w-5xl mx-auto text-center">
              <h3 className="text-3xl font-bold text-blue-800 mb-12">O que meus alunos dizem</h3>
              <div className="grid md:grid-cols-3 gap-8">
                  {testimonials.map((testimonial, index) => (
                      <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-lg">
                          <div className="flex justify-center mb-4">
                              {[...Array(testimonial.stars)].map((_, i) => <Star key={i} className="text-yellow-400 fill-current" />)}
                          </div>
                          <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                          <p className="font-bold text-blue-700">- {testimonial.name}</p>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 bg-gray-50">
          <div className="max-w-3xl mx-auto">
              <h3 className="text-3xl font-bold text-center text-blue-800 mb-12">Perguntas Frequentes</h3>
              <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                      <AccordionTrigger className="font-semibold text-lg">Como funcionam as aulas?</AccordionTrigger>
                      <AccordionContent className="text-base text-gray-700">
                          As aulas são enviadas diariamente pelo WhatsApp, contendo áudios, vídeos, textos e exercícios. Você pode estudar no seu tempo e tirar dúvidas diretamente comigo.
                      </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                      <AccordionTrigger className="font-semibold text-lg">Preciso ter conhecimento prévio?</AccordionTrigger>
                      <AccordionContent className="text-base text-gray-700">
                          Não! O curso é adaptado para todos os níveis, do básico ao avançado. Faremos uma avaliação inicial para personalizar seu aprendizado.
                      </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                      <AccordionTrigger className="font-semibold text-lg">Como é feito o pagamento?</AccordionTrigger>
                      <AccordionContent className="text-base text-gray-700">
                          O pagamento é mensal, no valor de R$130, e pode ser feito via Pix. Após a confirmação, você já recebe acesso imediato ao material.
                      </AccordionContent>
                  </AccordionItem>
              </Accordion>
          </div>
      </section>

      {/* Footer */}
      <footer id="contato" className="bg-blue-800 text-white py-12 px-6">
          <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-2xl font-bold mb-4">Pronto para começar?</h3>
              <p className="mb-6">Clique no botão abaixo para falar comigo no WhatsApp e tirar qualquer outra dúvida!</p>
              <Button
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-xl shadow-lg"
                onClick={() => window.location.href = whatsappLink}
              >
                <MessageCircle className="mr-2" /> Fale Comigo no WhatsApp
              </Button>
              <p className="mt-8 text-blue-200">Professor Sérgio © 2024 - Todos os direitos reservados.</p>
          </div>
      </footer>
    </div>
  );
}

    