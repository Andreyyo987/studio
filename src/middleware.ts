// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Este middleware aplica headers de segurança a todas as requisições.
// Estas são boas práticas recomendadas para aumentar a segurança da aplicação no lado do cliente.
export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Previne que o site seja renderizado dentro de um <iframe>, protegendo contra clickjacking.
  // 'SAMEORIGIN' permite o uso em iframes do mesmo domínio.
  response.headers.set('X-Frame-Options', 'SAMEORIGIN');

  // Previne que o navegador tente "adivinhar" o tipo de conteúdo (MIME sniffing).
  // Isso protege contra ataques onde um script pode ser executado a partir de um arquivo que parece ser de outro tipo (ex: imagem).
  response.headers.set('X-Content-Type-Options', 'nosniff');

  // Ativa a proteção contra Cross-Site Scripting (XSS) embutida nos navegadores mais antigos.
  // '1; mode=block' bloqueia a renderização da página se um ataque for detectado.
  response.headers.set('X-XSS-Protection', '1; mode=block');
  
  // Define uma política de permissões, controlando quais APIs do navegador podem ser usadas.
  // Ajuda a prevenir que scripts maliciosos acessem funcionalidades sensíveis.
  response.headers.set('Permissions-Policy', "camera=(), microphone=(), geolocation=(), payment=()");

  // Content-Security-Policy (CSP) é um header poderoso que ajuda a prevenir XSS e outros ataques de injeção.
  // A política abaixo é um exemplo restritivo. Em uma aplicação real, você precisaria ajustá-la
  // para permitir os domínios de onde você carrega scripts, estilos, fontes e imagens.
  // Ex: 'self' permite apenas recursos do seu próprio domínio.
  // response.headers.set(
  //   'Content-Security-Policy',
  //   "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self';"
  // );

  return response;
}

// O middleware será executado em todas as rotas da aplicação.
export const config = {
  matcher: '/:path*',
};
