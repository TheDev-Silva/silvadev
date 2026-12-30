"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";

export default function SuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Utilizamos useCallback para memoizar a função e evitar warnings do useEffect
  const fetchClientAndRedirect = useCallback(
    async (sessionId: string) => {
      try {
        // AQUI: Chama a nova rota do backend (Fastify) que usa o Stripe para resolver o ID.
        const response = await fetch(
          `http://localhost:3333/verify-stripe-session?session_id=${sessionId}`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const result = await response.json();

        // Se a resposta for bem-sucedida e contiver o ID do cliente
        if (response.ok && result.clientId && result.clientId) {
          // Redireciona para o dashboard com o ID do cliente e o sinal de sucesso de pagamento
          router.push(`/meu-projeto?id=${result.clientId}&paymentSuccess=true`);
        } else {
          // Se o backend falhar em encontrar o ID (mesmo após consultar o Stripe)
          console.error(
            "Falha na API: ID do cliente não encontrado.",
            result.error
          );
          router.push("/failure");
        }
      } catch (error) {
        console.error(
          "Erro de conexão ou durante a busca do ID do cliente:",
          error
        );
        router.push("/failure");
      }
    },
    [router]
  );

  useEffect(() => {
    const sessionId = searchParams.get("session_id");

    // Se não houver session_id na URL, redireciona para a home
    if (!sessionId) {
      router.push("/");
      return;
    }

    // Inicia o processo de busca do cliente
    fetchClientAndRedirect(sessionId);
  }, [searchParams, router, fetchClientAndRedirect]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-950 text-white font-mono p-4">
      <Loader2 className="h-12 w-12 animate-spin text-green-500" />
      <p className="mt-4 text-lg text-center">
        Pagamento confirmado! Redirecionando para seu projeto...
      </p>
      <p className="mt-2 text-sm text-slate-400 text-center">
        Aguarde enquanto validamos os detalhes da sua sessão.
      </p>
    </div>
  );
}
