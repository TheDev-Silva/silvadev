"use client";

// Tentativa final de caminho relativo, removendo a extensão .tsx
import ChatAssist from "@/components/ChatAssistent";
import { useRouter } from "next/navigation";

import React, { useState, useEffect } from "react";

// A importação de 'next/navigation' foi removida para resolver o erro de compilação
// em ambientes isolados que não resolvem módulos Next.js nativamente.

export default function ChatPage() {
  // Estado para armazenar o planId após a leitura da URL no lado do cliente.
  const [planId, setPlanId] = useState<string | null>(null);
  const router = useRouter();

  // Efeito para buscar o planId da URL, substituindo useSearchParams (que estava dando erro de compilação).
  useEffect(() => {
    // Esta lógica só funciona no lado do cliente (o que 'use client' garante).
    if (typeof window !== "undefined") {
      const search = window.location.search;

      // Busca o 'planId' usando regex para maior robustez na leitura da URL.
      // Ex: busca por ?planId=padrao ou &planId=premio
      const match = search.match(/[?&]planId=([^&]+)/);

      let dynamicPlanId = "basico"; // Fallback seguro

      if (match && match[1]) {
        // Decodifica e usa o valor encontrado (ex: 'padrao')
        dynamicPlanId = decodeURIComponent(match[1]);
      }

      setPlanId(dynamicPlanId);
    }
  }, []); // Executa apenas uma vez após a montagem. // 3. Função para o 'onClose'

  const handleClose = () => {
    console.log(`Chat para o plano ${planId} fechado.`);
    router.push("/");
    // Em um ambiente Next.js real, você usaria 'router.push' aqui. // Se precisar fechar a página de chat e voltar para outra, a lógica vai aqui.
  }; // Enquanto o planId está sendo determinado, renderiza um fallback
  if (planId === null) {
    return (
      <div className="text-center p-8 text-gray-500">
        Carregando contexto do plano...
      </div>
    );
  }

  return (
    <div className=" flex flex-col h-screen justify-between">
      {/* 4. Passa o planId dinâmico como prop */}
      <ChatAssist selectedPlan={planId} onClose={handleClose} />{" "}
    </div>
  );
}
