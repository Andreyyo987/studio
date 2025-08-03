
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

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
          {/* Você pode adicionar aqui um QR Code se quiser */}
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-white to-blue-50 text-gray-800">
      {/* Header */}
      <header className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg">
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide animate-pulse">
          Professor Sérgio – Inglês Online
        </h1>
        <nav className="hidden md:flex space-x-6 text-lg">
          <a href="#sobre" className="hover:text-yellow-300">Sobre</a>
          <a href="#planos" className="hover:text-yellow-300">Planos</a>
          <a href="#depoimentos" className="hover:text-yellow-300">Depoimentos</a>
          <a href="#faq" className="hover:text-yellow-300">FAQ</a>
          <a href="#contato" className="hover:text-yellow-300">Contato</a>
        </nav>
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-2xl">
          ☰
        </button>
      </header>

      {menuOpen && (
        <div className="md:hidden bg-blue-600 text-white p-4 space-y-4">
          <a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a>
          <a href="#planos" onClick={() => setMenuOpen(false)}>Planos</a>
          <a href="#depoimentos" onClick={() => setMenuOpen(false)}>Depoimentos</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>Contato</a>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative text-center py-20 px-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white">
        <h2 className="text-5xl font-extrabold mb-4">
          Domine o Inglês com Aulas Online!
        </h2>
        <p className="mt-6 text-xl max-w-3xl mx-auto leading-relaxed">
          Por apenas <span className="font-bold text-yellow-300">R$130/mês</span>, você terá acesso a aulas exclusivas via WhatsApp, suporte direto do professor e muito mais.
        </p>
        <Button
          className="mt-8 bg-yellow-400 text-blue-900 text-lg px-8 py-4 rounded-xl hover:bg-yellow-300 shadow-xl"
          onClick={() => setShowPayment(true)}
        >
          Começar Curso
        </Button>
      </section>

      {/* Outras seções do site permanecem iguais */}

      {/* Exemplo seção Planos */}
      <section id="planos" className="py-16 px-6 max-w-4xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-8">Planos</h3>
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <p className="text-2xl font-semibold mb-4">Plano Mensal</p>
          <p className="text-xl mb-6">R$130 por mês</p>
          <Button
            className="bg-yellow-400 text-blue-900 text-lg px-8 py-4 rounded-xl hover:bg-yellow-300 shadow-xl"
            onClick={() => setShowPayment(true)}
          >
            Começar Curso
          </Button>
        </div>
      </section>

      {/* Resto do site (depoimentos, FAQ, contato) */}

    </div>
  );
}
