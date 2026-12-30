"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Check,
  X,
  Loader2,
  LogOut,
  Settings,
  BarChart3,
  Loader,
} from "lucide-react";

// --- Tipos de Dados ---
type ClientData = {
  id: string;
  email: string;
  name: string;
  planId: string | null;
  planName: string;
  planPrice: number;
  planSupportDays: number;
  planFeatures: string[];
  projectStatus: string;
  lastUpdate: string;
  currentProgress: number;
  totalProgress: number;
  progressMessages: string[];
};

// Mapeamento para o total de etapas de progresso por plano e suas mensagens
const planProgress: Record<string, { totalSteps: number; messages: string[] }> =
  {
    Básico: {
      totalSteps: 5,
      messages: [
        "Etapa 1: Aguardando pagamento ser confirmado.",
        "Etapa 2: Requisitos iniciais definidos e aprovados.",
        "Etapa 3: Design da página inicial aprovado e em desenvolvimento.",
        "Etapa 4: Funcionalidades básicas do site implementadas.",
        "Etapa 5: Testes finais e lançamento do projeto.",
      ],
    },
    Padrão: {
      totalSteps: 9,
      messages: [
        "Etapa 1: Aguardando pagamento ser confirmado.",
        "Etapa 2: Requisitos e escopo do projeto definidos.",
        "Etapa 3: Design da interface (UI/UX) criado e aprovado.",
        "Etapa 4: Estrutura do banco de dados projetada.",
        "Etapa 5: Backend implementado e APIs prontas.",
        "Etapa 6: Frontend desenvolvido e integrado.",
        "Etapa 7: Testes de usabilidade e performance.",
        "Etapa 8: Configuração de hospedagem e SEO.",
        "Etapa 9: Lançamento e monitoramento inicial.",
      ],
    },
    Prêmio: {
      totalSteps: 13,
      messages: [
        "Etapa 1: Aguardando pagamento ser confirmado.",
        "Etapa 2: Definição detalhada de requisitos e escopo.",
        "Etapa 3: Arquitetura de sistema e escalabilidade projetadas.",
        "Etapa 4: Design de marca e UI/UX completo.",
        "Etapa 5: Configuração da infraestrutura de nuvem.",
        "Etapa 6: Desenvolvimento do backend.",
        "Etapa 7: Desenvolvimento do frontend.",
        "Etapa 8: Integração de serviços de terceiros (pagamento, etc.).",
        "Etapa 9: Desenvolvimento do painel administrativo.",
        "Etapa 10: Testes de segurança e performance.",
        "Etapa 11: Treinamento e documentação do cliente.",
        "Etapa 12: Lançamento e campanha de marketing inicial.",
        "Etapa 13: Suporte e manutenção pós-lançamento.",
      ],
    },
  };

const normalizePlanName = (name: string): string => {
  const normalized = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  switch (normalized.toLowerCase()) {
    case "basico":
      return "Básico";
    case "padrao":
      return "Padrão";
    case "premio":
    case "premium":
      return "Prêmio";
    default:
      return name;
  }
};

// Componente da barra de progresso com mensagens (APRIMORADO)
const DynamicProgressBar = ({ client }: { client: ClientData }) => {
  const plan = planProgress[client.planName];

  if (!plan) {
    return (
      <div className="text-red-500">
        Dados do plano não encontrados. {client.planName}
      </div>
    );
  }

  const totalSteps = plan.totalSteps;
  const progressPercentage = (client.currentProgress / totalSteps) * 100;

  // As bolinhas (steps) não precisam do +1 se o currentProgress for o número da etapa (1 a N)
  const steps = Array.from({ length: totalSteps }, (_, i) => i + 1);

  return (
    <div className="w-full mt-4">
      {/* Barra de Progresso Principal */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 h-3 bg-slate-700 rounded-full relative">
          <div
            className="absolute h-full bg-blue-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        {/* Indicadores de Milestones */}
        <div className="flex space-x-1">
          {steps.map((step) => (
            <div
              key={step}
              className={`w-3 h-3 rounded-full transition-colors duration-300 shadow-md ${
                step <= client.currentProgress ? "bg-blue-500" : "bg-slate-700"
              }`}
              title={`Etapa ${step}`}
            ></div>
          ))}
        </div>
      </div>

      {/* Progresso Detalhado (Lista Otimizada) */}
      <div className="mt-6">
        <h4 className="text-xl font-bold text-blue-300 mb-4 border-b border-slate-700 pb-2">
          Progresso Detalhado:
        </h4>
        <ul className="mt-2 space-y-3">
          {plan.messages.map((message, index) => {
            let statusIcon = null;
            let textColorClass = "text-slate-400";
            let fontClass = "font-normal";
            const stepNumber = index + 1; // Etapas são 1-based (Etapa 1, 2, 3...)

            if (stepNumber <= client.currentProgress) {
              // Concluído
              statusIcon = <Check className="w-5 h-5 text-green-400" />;
              textColorClass = "text-slate-300 line-through";
            } else if (stepNumber === client.currentProgress + 1) {
              // Em Andamento (Foco)
              statusIcon = (
                <Loader
                  className="w-5 h-5 text-yellow-400 animate-spin duration"
                  style={{ transitionDuration: "4000" }}
                />
              );
              textColorClass = "text-yellow-400";
              fontClass = "font-extrabold";
            } else {
              // Pendente (Futuro)
              statusIcon = <X className="w-5 h-5 text-slate-600" />;
              textColorClass = "text-slate-500";
            }

            return (
              <li
                key={index}
                className={`flex items-center space-x-3 text-base ${textColorClass} ${fontClass} transition-colors duration-300 p-2 rounded-md ${
                  stepNumber === client.currentProgress + 1
                    ? "bg-zinc-700 shadow-lg"
                    : "hover:bg-zinc-700/50"
                }`}
              >
                <span>{statusIcon}</span>
                <span className="flex-1">{message}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

// --- Componente do Modal de Atualização de Senha (Mantido) ---
// (Não incluído aqui por brevidade, mas o seu código está bom)
// ...

// Componente do Modal de Atualização de Senha (simplificado para o exemplo)
interface PasswordUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  currentPassword: string;
  setCurrentPassword: (password: string) => void;
  newPassword: string;
  setNewPassword: (password: string) => void;
  isUpdating: boolean;
  message: string | null;
  error: string | null;
}

const PasswordUpdateModal: React.FC<PasswordUpdateModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  currentPassword,
  setCurrentPassword,
  newPassword,
  setNewPassword,
  isUpdating,
  message,
  error,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-zinc-800 rounded-lg p-8 shadow-xl w-full max-w-md relative text-white">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        <h2 className="text-2xl font-bold text-blue-300 mb-6">
          Atualizar Senha
        </h2>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label htmlFor="currentPassword">Senha Atual</label>
            <input
              type="password"
              id="currentPassword"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              required
              className="p-2 mt-1 rounded-md bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="newPassword">Nova Senha</label>
            <input
              type="password"
              id="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={6}
              className="p-2 mt-1 rounded-md bg-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            type="submit"
            disabled={isUpdating}
            className="py-2 px-4 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors disabled:bg-slate-500 flex items-center justify-center"
          >
            {isUpdating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              "Alterar Senha"
            )}
          </button>
        </form>

        {message && (
          <div className="mt-4 p-4 rounded-md bg-green-900 text-green-300 text-sm">
            <Check className="inline h-4 w-4 mr-2" />
            {message}
          </div>
        )}
        {error && (
          <div className="mt-4 p-4 rounded-md bg-red-900 text-red-300 text-sm">
            <X className="inline h-4 w-4 mr-2" />
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Componente Principal (MeuProjetoPage) ---

export default function MeuProjetoPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [client, setClient] = useState<ClientData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Estado para o formulário de atualização de senha ---
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [passwordUpdateMessage, setPasswordUpdateMessage] = useState<
    string | null
  >(null);
  const [passwordUpdateError, setPasswordUpdateError] = useState<string | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- Função para buscar os dados do cliente (Mantida) ---
  const fetchClientData = useCallback(async (clientId: string) => {
    // ... (Sua lógica de fetch mantida)
    try {
      // OBS: Mantenha a URL da sua API correta
      const response = await fetch(`http://localhost:3333/clients/${clientId}`);

      if (!response.ok) {
        throw new Error("Falha ao buscar os dados do cliente.");
      }

      const data = await response.json();
      if (data.success && data.client) {
        const clientFromApi = data.client;

        setClient({
          id: clientFromApi.id,
          email: clientFromApi.email,
          name: clientFromApi.name,
          planId: clientFromApi.planId,
          planName: normalizePlanName(clientFromApi.planName),
          planPrice: clientFromApi.planPrice,
          planSupportDays: clientFromApi.planSupportDays,
          planFeatures: clientFromApi.planFeatures,
          projectStatus: clientFromApi.status,
          lastUpdate: new Date(clientFromApi.updatedAt).toLocaleString("pt-BR"),
          currentProgress: clientFromApi.currentProgress,
          totalProgress: clientFromApi.totalProgress,
          progressMessages: clientFromApi.progressMessages || [],
        });
      } else {
        throw new Error(data.error || "Dados do cliente não encontrados.");
      }
    } catch (e: unknown) {
      console.error("Erro ao buscar dados do cliente:", e);
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError(String(e));
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // --- Função para atualizar a senha (Mantida) ---
  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!client) return;
    // ... (Sua lógica de update mantida)
    setIsUpdatingPassword(true);
    setPasswordUpdateMessage(null);
    setPasswordUpdateError(null);

    try {
      const response = await fetch(
        `http://localhost:3333/clients/${client.id}/update-password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            clientId: client.id,
            currentPassword,
            newPassword,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setPasswordUpdateMessage(data.message);
        setCurrentPassword("");
        setNewPassword("");
      } else {
        setPasswordUpdateError(data.error || "Falha ao atualizar a senha.");
      }
    } catch (e: unknown) {
      console.error("Erro ao atualizar senha:", e);
      setPasswordUpdateError("Erro ao conectar com o servidor.");
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  const openModal = () => {
    setIsModalOpen(true);
    setPasswordUpdateMessage(null);
    setPasswordUpdateError(null);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    const clientId = searchParams.get("id");

    if (!clientId) {
      router.push("/");
      return;
    }

    fetchClientData(clientId);

    // Polling para atualização a cada 5 segundos
    const intervalId = setInterval(() => {
      fetchClientData(clientId);
    }, 5000);

    return () => clearInterval(intervalId);
  }, [router, searchParams, fetchClientData]);

  const handleLogout = () => {
    // Redireciona para a página inicial (ajuste para sua lógica de logout)
    router.push("/");
  };

  // --- ESTADOS DE CARREGAMENTO E ERRO (Mantidos) ---
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950 text-white">
        <Loader2 className="h-8 w-8 animate-spin mr-2" />
        <p>Carregando painel do cliente...</p>
      </div>
    );
  }

  if (error || !client) {
    // ... (Sua lógica de erro/cliente não encontrado mantida)
    return (
      <div className="text-center p-8 text-white min-h-screen flex flex-col items-center justify-center bg-slate-950">
        <p className="text-xl font-bold text-red-500">Ocorreu um erro:</p>
        <p className="mt-4 text-lg">
          {error || "Dados do cliente não encontrados."}
        </p>
        <button
          onClick={handleLogout}
          className="mt-8 py-2 px-4 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors"
        >
          Voltar para a página inicial
        </button>
      </div>
    );
  }

  // --- LÓGICA DE STATUS DINÂMICO (Melhorada) ---
  const totalSteps = planProgress[client.planName]?.totalSteps || 0;
  const isCompleted = client.currentProgress >= totalSteps;
  const isInProgress =
    client.currentProgress > 0 && client.currentProgress < totalSteps;

  let statusText = "";
  let iconColorClass = "";
  let StatusIcon = BarChart3;

  if (isCompleted) {
    statusText = "Desenvolvimento Concluído";
    StatusIcon = Check;
    iconColorClass = "text-green-400";
  } else if (isInProgress) {
    statusText = "Em Desenvolvimento";
    StatusIcon = Loader2;
    iconColorClass = "text-yellow-400";
  } else {
    // client.currentProgress === 0
    statusText = "Pagamento Pendente / Em Análise";
    StatusIcon = BarChart3;
    iconColorClass = "text-red-500";
  }

  const progressPercentage =
    totalSteps > 0 ? (client.currentProgress / totalSteps) * 100 : 0;

  return (
    <div className="flex-col p-4 bg-slate-950 text-white min-h-screen font-mono">
      {/* --- CABEÇALHO OTIMIZADO --- */}
      <div className="flex justify-between items-start mb-4 sticky top-0 bg-slate-950 z-10 py-4 border-b border-slate-800">
        <div className="flex flex-col">
          <h1 className="text-4xl font-extrabold text-blue-400">
            Olá, {client.name.split(" ")[0]}!
          </h1>
          <p className="text-sm text-slate-200 mt-1">
            Painel de Acompanhamento do Projeto **{client.planName}**.
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={openModal}
            className="py-2 px-4 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition-colors shadow-md flex items-center gap-1"
          >
            <Settings className="w-4 h-4" /> Configurações
          </button>
          <button
            onClick={handleLogout}
            className="p-2 bg-slate-700 text-white rounded-full hover:bg-red-600 transition-colors"
            title="Sair"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 mt-6">
        {/* --- CARD 1: SEU PLANO ADQUIRIDO (Foco no Valor) --- */}
        <div className="flex-1 bg-zinc-800 rounded-lg p-6 shadow-2xl border border-zinc-700">
          <h2 className="text-2xl font-bold text-blue-300 mb-4 border-b border-zinc-700 pb-2">
            Seu Plano: {client.planName}
          </h2>

          {/* Bloco de Resumo (Preço e Suporte) */}
          <div className="flex justify-between items-center bg-zinc-700 p-4 rounded-md mb-6">
            <div className="flex flex-col">
              <p className="text-sm text-slate-400">Preço Contratado:</p>
              <p className="text-xl font-bold text-green-400">
                R$ {client.planPrice.toFixed(2)}
              </p>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-sm text-slate-400">Suporte Garantido:</p>
              <p className="text-xl font-bold text-yellow-400">
                {client.planSupportDays} dias
              </p>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-blue-300 mt-6">
            Funcionalidades Inclusas:
          </h3>
          <ul className="mt-2 space-y-2">
            {client.planFeatures.map((feature, index) => (
              <li
                key={index}
                className="flex items-center space-x-2 text-slate-300 text-base"
              >
                <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* --- CARD 2: EVOLUÇÃO DO PROJETO (Foco no Progresso) --- */}
        <div className="flex-1 bg-zinc-800 rounded-lg p-6 shadow-2xl border border-zinc-700">
          <h2 className="text-2xl font-bold text-blue-300 mb-4 border-b border-zinc-700 pb-2">
            Evolução do Projeto
          </h2>

          {/* Bloco de STATUS ATUAL MELHORADO */}
          <div
            className={`bg-zinc-700 p-4 rounded-lg shadow-inner mb-6 border-l-4 ${
              isCompleted
                ? "border-green-500"
                : isInProgress
                ? "border-yellow-500"
                : "border-red-500"
            }`}
          >
            <p className="text-sm text-slate-400">Status Atual:</p>
            <div
              className={`font-extrabold text-2xl flex justify-between items-center ${iconColorClass} mt-1`}
            >
              <div className="flex items-center gap-3">
                <StatusIcon
                  className={`w-6 h-6 ${isInProgress ? "animate-spin" : ""}`}
                />
                {statusText}
              </div>
              <span className="text-blue-300 text-3xl">
                {progressPercentage.toFixed(0)}%
              </span>
            </div>
          </div>

          {/* Bloco de PRÓXIMOS PASSOS / AÇÕES */}
          <div className="bg-zinc-700 p-4 rounded-lg mb-4 text-sm border-l-4 border-blue-500 shadow-md">
            <p className="font-bold text-blue-300">Próxima Ação:</p>
            {isInProgress && (
              <div>
                <p className="text-slate-300 mt-1">
                  {
                    planProgress[client.planName]?.messages[
                      client.currentProgress
                    ]
                  }
                </p>
                <p>
                  * Fique tranquilo, entraremos em contato se precisarmos de
                  algo!
                </p>
              </div>
            )}
            {isCompleted && (
              <p className="text-slate-300 mt-1">
                **PROJETO PRONTO!** Clique aqui para ver o{" "}
                <a href="#" className="underline text-green-400">
                  Link de Entrega
                </a>
                .
              </p>
            )}
            {!isInProgress && !isCompleted && client.currentProgress === 0 && (
              <p className="text-slate-300 mt-1">
                Aguardando **Confirmação de Pagamento** para dar início à
                primeira etapa do escopo.
              </p>
            )}
          </div>

          <DynamicProgressBar client={client} />

          {/* Última Atualização - Melhorado */}
          <div className="bg-zinc-700 p-3 rounded-md mt-6 border-l-4 border-green-500 shadow-sm">
            <p className="text-xs text-slate-400">
              Última Atualização no Servidor:
            </p>
            <p className="text-base text-gray-300 font-semibold">
              {client.lastUpdate}
            </p>
          </div>
        </div>
      </div>

      <PasswordUpdateModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handlePasswordUpdate}
        currentPassword={currentPassword}
        setCurrentPassword={setCurrentPassword}
        newPassword={newPassword}
        setNewPassword={setNewPassword}
        isUpdating={isUpdatingPassword}
        message={passwordUpdateMessage}
        error={passwordUpdateError}
      />
    </div>
  );
}
