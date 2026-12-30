"use client";

import ChatAssist from "@/components/ChatAssistent";
import { Check, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { BiSupport as BiSupportIcon } from "react-icons/bi";
import { FaWhatsapp } from "react-icons/fa";

type Plan = {
  id: string;
  name: string;
  price: number;
  features: string[];
  supportDays: number;
};

export const allFeatures = [
  "Site funcional",
  "1 página",
  "Design responsivo",
  "Ícones de mídia social",
  "Formulário de contato",
  "Login com e-mail e senha",
  "Banco de dados (Supabase ou Firebase)",
  "Upload de arquivos e imagens",
  "Painel administrativo",
  "CRUD completo",
  "Login com Google / redes sociais",
  "Backend dedicado",
  "Banco de dados escalável",
  "Notificações push",
];

export const plans: Plan[] = [
  {
    id: "basico",
    name: "Básico",
    price: 700.0, // Preço médio sugerido
    supportDays: 15,
    features: [
      "Site funcional",
      "1 página",
      "Design responsivo",
      "Ícones de mídia social",
      "Formulário de contato",
    ],
  },
  {
    id: "padrao",
    name: "Padrão",
    price: 2000.0, // Preço médio sugerido
    supportDays: 30,
    features: [
      "Site funcional",
      "1 página",
      "Design responsivo",
      "Ícones de mídia social",
      "Formulário de contato",
      "Login com e-mail e senha",
      "Banco de dados (Supabase ou Firebase)",
      "Upload de arquivos e imagens",
      "Painel administrativo",
    ],
  },
  {
    id: "premio",
    name: "Prêmio",
    price: 4500.0, // Preço inicial sugerido, com orçamento personalizado
    supportDays: 60,
    features: [
      "Site funcional",
      "1 página",
      "Design responsivo",
      "Ícones de mídia social",
      "Formulário de contato",
      "Login com e-mail e senha",
      "Banco de dados (Supabase ou Firebase)",
      "Upload de arquivos e imagens",
      "Painel administrativo",
      "CRUD completo",
      "Login com Google / redes sociais",
      "Backend dedicado",
      "Banco de dados escalável",
      "Notificações push",
    ],
  },
];

export default function PlansPage() {
  const router = useRouter();
  const [showChat, setShowChat] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

  // cast the imported component to any to allow arbitrary props when TS types aren't available
  const ChatAssistAny = ChatAssist as any;

  // Função que codifica o objeto do plano e navega para a página de contrato
  const handleSelect = (planId: string) => {
    router.push(`/contrato?planId=${planId}`);
  };

  const handleChatAssistent = (planId: string) => {
    router.push(`/Chat?planId=${planId}`);
    setSelectedPlanId(planId);
    setShowChat(true);
  };

  return (
    <section id="plans" className="py-20 bg-slate-950 text-white">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-4xl font-bold text-center mb-4">
          Escolha o seu plano
        </h2>
        <p className="text-xl text-center text-gray-400 mb-12">
          Encontre a solução perfeita para o seu projeto e impulsione sua
          presença online.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="flex flex-col bg-slate-800 rounded-xl overflow-hidden shadow-lg p-6 hover:scale-105 transition-transform duration-300 transform-gpu border-2 border-transparent hover:border-primary-light"
            >
              <div className="text-center p-6 bg-gradient-to-br from-primary-light to-blue-900 rounded-t-lg -mx-6 -mt-6 mb-4">
                <h3 className="text-3xl font-bold font-mono">{plan.name}</h3>
                <p className="text-xl font-bold text-white font-mono">
                  R$ {plan.price.toFixed(2)}
                </p>
              </div>
              <div className="flex-1 p-4">
                <p className="text-left text-sm text-gray-400 mb-4 font-mono flex gap-2 items-center">
                  <BiSupportIcon size={18} />
                  Suporte de {plan.supportDays} dias incluso
                </p>
                <ul className="space-y-2">
                  {allFeatures.map((feature, index) => {
                    const isActive = plan.features.includes(feature);
                    return (
                      <li
                        key={index}
                        className={`flex items-center space-x-2 font-mono ${
                          isActive
                            ? "text-white"
                            : "text-slate-400 line-through opacity-50"
                        }`}
                      >
                        {isActive ? (
                          <Check className="w-4 h-4 text-green-500" />
                        ) : (
                          <X className="w-4 h-4 text-red-500" />
                        )}
                        <span>{feature}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="p-4 flex flex-col">
                <button
                  className="mt-6 w-full bg-primary-light text-white font-bold py-3 px-6 rounded-md hover:bg-blue-700 transition-colors duration-200"
                  onClick={() => handleSelect(plan.id)}
                >
                  Contratar
                </button>

                <button
                  className="mt-6 w-full bg-green-500 text-white font-bold py-3 px-6 rounded-md hover:bg-green-400 transition-colors duration-200"
                  onClick={() => handleChatAssistent(plan.id as any)}
                >
                  <FaWhatsapp className="inline-block mr-2" size={24} />
                  Chat Dúvidas
                </button>
              </div>
              {/*  {showChat && selectedPlanId && (
                <ChatAssistAny
                  selectedPlan={plan.id} // Passa APENAS o ID do plano selecionado
                  onClose={() => setShowChat(false)}
                />
              )} */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
