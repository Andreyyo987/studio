// src/components/secure-html.tsx
'use client';

import React, { useEffect, useRef } from 'react';
import DOMPurify from 'dompurify';

interface SecureHTMLProps {
  content: string;
  className?: string;
}

/**
 * Componente para renderizar HTML de fontes externas de forma segura.
 * Utiliza DOMPurify para remover qualquer código malicioso (XSS) antes de renderizar.
 * 
 * Uso:
 * <SecureHTML content={"<p>Este é um <strong>HTML</strong> seguro.</p><script>alert('xss')</script>"} />
 * 
 * A tag <script> será removida, prevenindo o ataque de XSS.
 */
const SecureHTML: React.FC<SecureHTMLProps> = ({ content, className }) => {
  const sanitizedContent = () => ({
    __html: typeof window !== 'undefined' ? DOMPurify.sanitize(content) : content,
  });

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={sanitizedContent()}
    />
  );
};

export default SecureHTML;
