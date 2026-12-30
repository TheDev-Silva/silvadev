"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function FailurePage() {
  const router = useRouter();

  // Opcional: Adicionar um pequeno atraso antes de redirecionar o usuário
  // para a página inicial, caso ele não faça nada.
  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/");
    }, 10000); // Redireciona após 10 segundos

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        textAlign: "center",
        padding: "20px",
        backgroundColor: "#f8f8f8",
      }}
    >
      <h1
        style={{ color: "#d9534f", fontSize: "2.5rem", marginBottom: "15px" }}
      >
        ❌ Pagamento Cancelado ou Falhou
      </h1>
      <p style={{ color: "#333", fontSize: "1.1rem", marginBottom: "30px" }}>
        Não se preocupe, nenhum valor foi cobrado.
        <br />
        Sua contratação não pôde ser concluída. Por favor, verifique os dados de
        pagamento ou tente novamente.
      </p>

      <div style={{ display: "flex", gap: "20px" }}>
        <Link href="/" passHref legacyBehavior>
          <a
            style={{
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              textDecoration: "none",
              borderRadius: "5px",
              fontWeight: "bold",
            }}
          >
            Voltar para a Página Inicial
          </a>
        </Link>
        <Link href="/checkout" passHref legacyBehavior>
          <a
            style={{
              padding: "10px 20px",
              backgroundColor: "#5cb85c",
              color: "white",
              textDecoration: "none",
              borderRadius: "5px",
              fontWeight: "bold",
            }}
          >
            Tentar Novamente
          </a>
        </Link>
      </div>

      <p style={{ color: "#999", marginTop: "40px", fontSize: "0.9rem" }}>
        Você será redirecionado em 10 segundos.
      </p>
    </div>
  );
}
