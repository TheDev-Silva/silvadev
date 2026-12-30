"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, Loader2, CheckCircle, XCircle } from "lucide-react";
import Header from "../Header/Header";
import { BiSupport } from "react-icons/bi";
import { plans } from "../planos/planos";

// Definição de tipo para o plano
type Plan = {
  id: string;
  name: string;
  price: number;
  supportDays: number;
  features: string[];
};

export default function Contact() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Estados para o plano e o formulário
  const [plan, setPlan] = useState<Plan | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "", // Adicionado o campo de senha
    message: "",
    planId: "",
  });

  const [responseMessage, setResponseMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  // O useEffect agora atualiza o planId no formData assim que o plano é carregado
  useEffect(() => {
    const id = searchParams.get("planId");
    if (!id) {
      router.push("/");
      return;
    }

    const foundPlan = plans.find((p) => p.id === id);
    if (!foundPlan) {
      router.push("/planos");
      return;
    }

    setPlan(foundPlan);
  }, [searchParams, router]);

  if (!plan) return <p>Carregando...</p>;
  const formatPhone = (value: string) => {
    const onlyNumbers = value.replace(/\D/g, "");
    if (onlyNumbers.length <= 2) {
      return `(${onlyNumbers}`;
    } else if (onlyNumbers.length <= 7) {
      return `(${onlyNumbers.slice(0, 2)}) ${onlyNumbers.slice(2)}`;
    } else {
      return `(${onlyNumbers.slice(0, 2)}) ${onlyNumbers.slice(
        2,
        7
      )}-${onlyNumbers.slice(7, 11)}`;
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const formattedValue = name === "phone" ? formatPhone(value) : value;
    setFormData((prev) => ({ ...prev, [name]: formattedValue }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus("idle");
    setResponseMessage("");

    if (!plan) {
      setResponseMessage("Erro: O plano não foi selecionado.");
      setStatus("error");
      setIsLoading(false);
      return;
    }

    if (!formData.password) {
      setResponseMessage("Por favor, digite uma senha.");
      setStatus("error");
      setIsLoading(false);
      return;
    }

    const requestBody = {
      ...formData,
      planId: plan.id,
      planName: plan.name,
      planPrice: plan.price,
      planSupportDays: plan.supportDays,
      planFeatures: plan.features,
    };
    console.log("dados do request", requestBody);
    try {
      const response = await fetch(`http://localhost:3333/create-client`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const result = await response.json();

      if (response.ok && result.url) {
        // ✅ SUCESSO: Redireciona para a página de checkout do Stripe
        window.location.href = result.url; // A linha abaixo não será executada após window.location.href:
        return;
      } else {
        // 🛑 FALHA: Trata o erro diretamente no formulário
        const errorMessage =
          result.error || "Falha ao iniciar pagamento. Tente novamente."; // Verifica se o erro é o e-mail duplicado (baseado na mensagem do seu backend)
        if (
          errorMessage.includes(
            "Já existe um plano contratado para esse e-mail"
          )
        ) {
          setEmailError(errorMessage); // Define o erro de e-mail específico
          setResponseMessage("Por favor, corrija o e-mail e tente novamente."); // Mensagem geral
        } else {
          // Outros erros de validação ou erro 500
          setResponseMessage(errorMessage);
        } // Removido: router.push('/failure') — Isso era o que causava o problema de UX!
        setStatus("error");
      }
    } catch (error) {
      console.error("Erro ao enviar os dados:", error);
      setResponseMessage(
        "Erro de conexão com o servidor. Tente novamente mais tarde."
      );
      setStatus("error");
    } finally {
      setIsLoading(false);
    }
  };

  if (!plan) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 text-white">
        <Loader2 className="h-8 w-8 animate-spin mr-2" />
        <p>Carregando plano...</p>
      </div>
    );
  }

  return (
    <>
      <Header
        text={
          <div className="flex flex-col text-left">
            <h1 className="text-white font-mono text-[20px]">
              Plano Selecionado: {plan?.name}{" "}
            </h1>

            <h2 className="text-white font-mono text-[18px]">
              Revise Seu Plano e se Cadastre
            </h2>
          </div>
        }
        icon={
          <Link href={"/"}>
            <div className="text-white p-2 rounded-full hover:bg-white/10 transition">
              <ArrowLeftIcon size={24} />
            </div>
          </Link>
        }
      />
      <main className="min-h-screen flex flex-col items-center justify-around p-3 bg-slate-950 text-white font-mono pt-[80px]">
        <div className="flex flex-col md:flex-row w-full max-w-5xl mt-24 md:mt-16 gap-10 z-10">
          <div className="md:w-2/3 w-full bg-slate-800 p-8 rounded-xl shadow-xl border border-slate-700 h-fit">
            <h2 className="text-2xl font-bold mb-4">Contrato - {plan?.name}</h2>
            <p className="text-lg font-mono text-white mb-4">
              Preço: R$ {plan?.price.toFixed(2)}
            </p>
            <p className="text-gray-400 flex gap-2 items-center">
              <BiSupport />
              Suporte: {plan?.supportDays} dias
            </p>
            <p className="text-gray-400 mt-4 font-mono">Recursos inclusos:</p>
            <ul className="mt-2 space-y-2">
              {plan?.features.map((f, i) => (
                <li key={i} className="flex items-center text-gray-300">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                  <span className="text-sm">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:w-2/3 w-full bg-slate-800 p-6 rounded-xl shadow-xl border border-slate-700">
            <form
              onSubmit={handleSubmit}
              className="w-full flex flex-col gap-3"
            >
              <input
                type="text"
                name="name"
                autoComplete={"name"}
                placeholder="Nome completo"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-md bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-light"
              />
              <input
                type="email"
                name="email"
                autoComplete={"email"}
                placeholder="E-mail"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-2 rounded-md bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-light"
              />

              <input
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="Senha"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full p-2 rounded-md bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-light"
              />
              <input
                type="tel"
                name="phone"
                autoComplete={"tel"}
                placeholder="Telefone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full p-2 rounded-md bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-light"
              />
              <textarea
                name="message"
                placeholder="Descreva sua ideia de projeto."
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="w-full p-2 rounded-md bg-slate-700 border border-slate-600 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-light resize-y"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full text-white bg-primary-light font-bold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors duration-200 justify-center items-center gap-3 disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={24} /> Enviando...
                  </>
                ) : (
                  "Enviar"
                )}
              </button>
            </form>
            {responseMessage && (
              <div
                className={`p-4 rounded-md mt-4 text-sm font-semibold text-center flex items-center justify-center gap-2 ${
                  status === "success"
                    ? "bg-green-600/20 text-green-400"
                    : "bg-red-600/20 text-red-400"
                }`}
              >
                {status === "success" ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <XCircle className="h-5 w-5" />
                )}
                <p>{responseMessage}</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
