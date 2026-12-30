"use client";
import React, { useState, useEffect } from "react";
import {
  Eye,
  ListTodo,
  X,
  Search,
  Mail,
  Loader2,
  Phone,
  MessageCircleCode,
  LucideDatabaseZap,
  Check,
  ArrowLeft,
  Users,
  CalendarCheck,
  Clock,
  BarChart2, // Novo ícone para o ranking
  DollarSign, // Ícone para total de entradas
} from "lucide-react";
import { API_URL } from "@/data/projectData";
//import { Progress } from "@/components/ui/progress";

// --- Dados de Progresso do Plano (Dados estáticos) ---
// Estes dados definem o número total de etapas e as mensagens para cada plano.

const planProgressMap = {
  Básico: {
    totalSteps: 5,
    messages: [
      "Etapa 1: Aguardando confirmação de pagamento.",
      "Etapa 2: Requisitos iniciais definidos e aprovados.",
      "Etapa 3: Design da página inicial aprovado e em desenvolvimento.",
      "Etapa 4: Funcionalidades básicas do site implementadas.",
      "Etapa 5: Testes finais e lançamento do projeto.",
    ],
  },
  Padrão: {
    totalSteps: 9,
    messages: [
      "Etapa 1: Aguardando confirmação de pagamento.",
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
      "Etapa 1: Aguardando confirmação de pagamento.",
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
} as const;

type PlaName = keyof typeof planProgressMap;

// --- Tipos de Dados ---
type ClientData = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  planId: string;
  planSupportDays: number;
  planName: string;
  planPrice: number;
  currentProgress: number;
  progressMessages: string[];
  website?: string;
  createdAt: string;
  updatedAt: string;
  planFeatures: string[];
  status: "Em Análise" | "Em Andamento" | "Em Revisão" | "Concluído";
};

// --- Componente da Tabela de Clientes para o Painel de Admin ---
const ClientsTable = ({
  clients,
  onSelectClient,
  onOpenProgressModal,
}: {
  clients: ClientData[];
  onSelectClient: (client: ClientData) => void;
  onOpenProgressModal: (client: ClientData) => void;
}) => (
  <div className="overflow-x-auto">
    <table className="min-w-full bg-slate-800 text-white rounded-lg shadow-xl">
      <thead>
        <tr className="bg-slate-700">
          <th className="py-3 px-4 text-left">Nome</th>
          <th className="py-3 px-4 text-left">Plano</th>
          <th className="py-3 px-4 text-left">Status</th>
          <th className="py-3 px-4 text-left">Progresso</th>
          <th className="py-3 px-4 text-left">Ações</th>
          <th className="py-3 px-4 text-left">Mensagens</th>
        </tr>
      </thead>
      <tbody>
        {clients.map((client) => {
          const plan = planProgressMap[client.planName as PlaName];
          const progressPercentage =
            plan && typeof client.currentProgress === "number"
              ? Math.round((client.currentProgress / plan.totalSteps) * 100)
              : 0;
          return (
            <tr
              key={client.id}
              className={`border-t border-slate-700 hover:bg-slate-700 transition-colors ${
                progressPercentage > 100 ? "bg-slate-50" : "bg-slate-50"
              }'}`}
            >
              <td className="py-4 px-4">{client.name}</td>
              <td className="py-4 px-4">{client.planName}</td>
              <td className="py-4 px-4">
                {client.status ? "Pagamento Efetuado" : "Pagamento Em Análise"}
              </td>
              <td className="py-4 px-4">{progressPercentage}%</td>
              <td className="py-4 px-4">{client.progressMessages} </td>
              <td className="py-4 px-4 flex gap-12">
                <button
                  onClick={() => onSelectClient(client)}
                  className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
                  aria-label={`Ver detalhes do cliente ${client.name}`}
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onOpenProgressModal(client)}
                  className="text-green-400 hover:text-green-300 transition-colors flex items-center gap-1 text-right w-full"
                  aria-label={`Abrir modal de progresso para ${client.name}`}
                >
                  <ListTodo className="w-4 h-4" />
                </button>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

// --- Componente para o Modal de Progresso (Visão do Admin) ---
const AdminProgressModal = ({
  client,
  onClose,
  onUpdateProgress,
}: {
  client: ClientData;
  onClose: () => void;
  onUpdateProgress: (id: string, newProgress: number, message: string) => void;
}) => {
  const plan = planProgressMap[client.planName as PlaName];
  // Adiciona estados para guardar o progresso e a mensagem selecionados
  const [selectedProgress, setSelectedProgress] = useState(
    client.currentProgress,
  );
  const [selectedMessage, setSelectedMessage] = useState(
    plan ? plan.messages[client.currentProgress - 1] : "",
  );

  // Se o plano não for encontrado, exibe uma mensagem de erro mais clara
  if (!plan) {
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
        <div className="bg-slate-800 text-white rounded-lg p-6 w-full max-w-lg relative shadow-2xl">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            aria-label="Fechar modal de progresso"
          >
            <X size={24} />
          </button>
          <h2 className="text-2xl font-bold text-red-400 mb-4">
            Erro de Dados
          </h2>
          <p className="text-slate-300">
            Não foi possível encontrar as informações do plano para este
            cliente. Por favor, verifique os dados.
          </p>
        </div>
      </div>
    );
  }

  const handleUpdate = () => {
    onUpdateProgress(client.id, selectedProgress, selectedMessage);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 text-white rounded-lg p-6 w-full max-w-lg relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
          aria-label="Fechar modal de progresso"
        >
          <X size={24} />
        </button>
        <h2 className="text-2xl font-bold text-blue-300 mb-4">
          <p className="text-lg text-white font-mono">
            Atualize o progresso deste projeto
          </p>
          {client.name}
        </h2>
        <div className="space-y-4">
          <div className="bg-slate-700 p-4 rounded-md">
            <label className="block text-sm font-semibold mb-2 font-mono">
              Status do Projeto:
            </label>
            <p className="text-lg font-bold uppercase font-mono">
              {client.status && "CONTRATO ASSINADO"}
            </p>
          </div>

          <div className="bg-slate-700 p-4 rounded-md">
            <h3 className="text-md font-semibold mb-2 font-mono">
              Progresso do Plano: {client.planName}
            </h3>
            <div className="h-2 bg-gray-500 rounded-full font-mono">
              <div
                style={{
                  width: `${(selectedProgress / plan.totalSteps) * 100}%`,
                }}
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
              ></div>
            </div>
            <p className="text-sm mt-2 font-mono">{`Etapa ${selectedProgress} de ${plan.totalSteps}`}</p>
          </div>

          <div className="bg-slate-700 p-4 rounded-md overflow-y-auto max-h-64 font-mono">
            <h3 className="text-md font-semibold mb-2">
              Marcar Etapa Concluída:
            </h3>
            <ul className="space-y-2">
              {plan.messages.map((message, index) => {
                const stepNumber = index + 1;
                const isCompleted = client.currentProgress >= stepNumber;
                const isSelected = selectedProgress === stepNumber;
                return (
                  <li
                    key={index}
                    onClick={() => {
                      setSelectedProgress(stepNumber);
                      setSelectedMessage(message);
                    }}
                    className={`flex items-center space-x-2 p-3 rounded-md cursor-pointer transition-colors font-mono ${
                      isSelected
                        ? "bg-blue-600"
                        : isCompleted
                          ? "bg-green-600 hover:bg-green-700"
                          : "bg-slate-600 hover:bg-slate-500"
                    }`}
                  >
                    <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 border-current">
                      {isCompleted && <Check size={16} />}
                    </div>
                    <span
                      className={`flex-1 text-sm ${
                        isSelected || isCompleted
                          ? "text-white"
                          : "text-slate-200"
                      }`}
                    >
                      {message}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleUpdate}
            disabled={selectedProgress === client.currentProgress}
            className={`py-2 px-6 rounded-lg font-semibold transition-colors ${
              selectedProgress === client.currentProgress
                ? "bg-gray-500 text-gray-300 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Componente de Painel de Estatísticas ---
const StatsCard = ({
  title,
  value,
  icon,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
}) => (
  <div className="bg-slate-800 p-3 rounded-lg shadow-xl flex-col items-center min-w-[250px] min-h-[180px]">
    <div className="flex p-3 rounded-full text-white justify-between">
      <p className="text-slate-400 text-sm">{title}</p>
      <p className="text-blue-600">{icon}</p>
    </div>
    <div className="p-3">
      <p className="text-xl font-bold text-white">{value}</p>
      {title === "Total de Clientes" && "Cadastrados Hoje" && (
        <p className="text-slate-400 text-sm mt-5">Registrados</p>
      )}
    </div>
  </div>
);

// --- Novo componente para exibir o ranking do plano ---
const PlanRankingCard = ({
  ranking,
}: {
  ranking: { name: string; count: number }[];
}) => (
  <div className="bg-slate-800 p-3 rounded-lg shadow-xl flex-col items-center min-w-[240px] min-h-[180px]">
    <div className="flex p-3 rounded-full text-white justify-between">
      <p className="text-slate-400 text-sm">Ranking de Planos</p>
      <p className="text-blue-600">
        <BarChart2 size={24} />
      </p>
    </div>
    <div className="p-3">
      <ul className="space-y-2">
        {ranking.length > 0 ? (
          ranking.map((plan, index) => (
            <li
              key={plan.name}
              className="flex justify-between items-center text-white"
            >
              <span className="font-semibold">
                {index + 1}. {plan.name}
              </span>
              <span className="text-slate-300">{plan.count}</span>
            </li>
          ))
        ) : (
          <p className="text-slate-400 text-sm">Sem dados de planos.</p>
        )}
      </ul>
    </div>
  </div>
);

// --- Componente da Página Principal (Painel de Administração) ---
function ClientsPage({}: { onNavigateToClient: (id: string) => void }) {
  const [clients, setClients] = useState<ClientData[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedClient, setSelectedClient] = useState<ClientData | null>(null);
  const [progressModal, setProgressModal] = useState(false);
  const [stats, setStats] = useState({
    totalClients: 0,
    lastRegistration: "N/A",
    dailyRegistrations: 0,
    totalPrices: 0,
    planRanking: [] as { name: string; count: number }[], // Adiciona o estado para o ranking
  });

  // Função para calcular as estatísticas
  const calculateStats = (clientList: ClientData[]) => {
    const totalClients = clientList.length;

    let lastRegistration = "N/A";
    let dailyRegistrations = 0;

    if (totalClients > 0) {
      // Ordena os clientes por data de criação para encontrar a mais recente
      const sortedClients = [...clientList].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );

      const mostRecentClient = sortedClients[0];
      lastRegistration = new Date(
        mostRecentClient.createdAt,
      ).toLocaleDateString("pt-BR");

      // Calcula os cadastros do dia mais recente
      const today = new Date().toLocaleDateString("pt-BR");
      const dailyCount = sortedClients.filter(
        (c) => new Date(c.createdAt).toLocaleDateString("pt-BR") === today,
      ).length;
      dailyRegistrations = dailyCount;
    }

    const totalPrices = clientList.reduce(
      (sum, client) => sum + client.planPrice,
      0,
    );

    // Lógica para calcular o ranking dos planos
    const planCounts: { [key: string]: number } = {};
    clientList.forEach((client) => {
      const plan = client.planName;
      planCounts[plan] = (planCounts[plan] || 0) + 1;
    });

    const planRanking = Object.entries(planCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    setStats({
      totalClients,
      lastRegistration,
      dailyRegistrations,
      totalPrices,
      planRanking,
    });
  };

  // Função para buscar clientes da API
  async function fetchClients() {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/clients`);
      if (!res.ok) throw new Error("Failed to fetch clients.");
      const data: ClientData[] = await res.json();
      // Para garantir que o campo progressMessages exista para todos os clientes
      const sanitizedData = data.map((client) => ({
        ...client,
        progressMessages: client.progressMessages || [],
      }));
      setClients(sanitizedData);
      calculateStats(sanitizedData); // Calcula as estatísticas após buscar os dados
    } catch (err) {
      console.error("Error fetching clients:", err);
    } finally {
      setLoading(false);
    }
  }

  // Função para atualizar o progresso do cliente na API
  async function updateClientProgress(
    id: string,
    newProgress: number,
    progressMessage: string,
  ) {
    console.log(
      `Tentando atualizar o progresso para o cliente ${id} com o novo progresso: ${newProgress}`,
    );
    try {
      const res = await fetch(`${API_URL}/clients/${id}/progress`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentProgress: newProgress,
          // A API espera um array de mensagens, então enviamos a mensagem selecionada dentro de um array.
          progressMessages: [progressMessage],
        }),
      });
      if (!res.ok) {
        const errorBody = await res.json().catch(() => null);
        console.error(
          `Falha ao atualizar o progresso. Status: ${res.status}, Status Text: ${res.statusText}`,
        );
        if (errorBody) {
          console.error("Corpo do erro:", errorBody);
        }
        throw new Error(`Failed to update progress. Status: ${res.status}`);
      }

      const updatedClient = (await res.json()) as ClientData;
      setClients((prev) =>
        prev.map((c) => (c.id === updatedClient.id ? updatedClient : c)),
      );
      if (selectedClient && selectedClient.id === updatedClient.id) {
        setSelectedClient(updatedClient);
      }
      console.log(`Progresso do cliente ${id} atualizado com sucesso!`);
    } catch (err) {
      console.error("Error updating progress:", err);
    }
  }

  useEffect(() => {
    fetchClients();
  }, [clients]);

  const filteredClients = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Função para formatar o valor como moeda brasileira (BRL)
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);
  };

  return (
    <div className="p-6 bg-slate-900 min-h-screen text-white font-mono">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-blue-400">
          Painel administrador de Clientes THE SILVA DEV
        </h1>
        <p className="text-slate-400 mt-2">
          Gerencie e acompanhe o progresso de cada projeto.
        </p>
      </div>

      {/* Nova seção de estatísticas */}
      <div className="grid md:grid-cols-5 gap-6 mb-4">
        <StatsCard
          title="Total de Clientes"
          value={stats.totalClients}
          icon={<Users size={24} />}
        />
        <StatsCard
          title="Último Cadastro"
          value={stats.lastRegistration}
          icon={<CalendarCheck size={24} />}
        />
        <StatsCard
          title="Cadastros Hoje"
          value={stats.dailyRegistrations}
          icon={<Clock size={24} />}
        />
        <StatsCard
          title="Total de Entradas"
          value={formatCurrency(stats.totalPrices)}
          icon={<DollarSign size={24} />}
        />
        {/* Novo card para o ranking de planos */}
        <PlanRankingCard ranking={stats.planRanking} />
      </div>

      <div className="flex items-center gap-2 mb-6 bg-slate-800 p-3 rounded-lg">
        <Search className="w-5 h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Buscar cliente"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent p-2 rounded w-full text-white placeholder-slate-500 focus:outline-none"
        />
      </div>

      {loading ? (
        <div className="flex justify-center p-8 text-blue-400">
          <Loader2 className="animate-spin" size={32} />
        </div>
      ) : (
        <ClientsTable
          clients={filteredClients}
          onSelectClient={setSelectedClient}
          onOpenProgressModal={(client) => {
            setSelectedClient(client);
            setProgressModal(true);
          }}
        />
      )}

      {/* Modal de detalhes */}
      {selectedClient && !progressModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 font-mono">
          <div className="bg-slate-800 text-white p-6 rounded-lg w-full max-w-2xl relative shadow-2xl">
            <button
              onClick={() => setSelectedClient(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
              aria-label="Fechar detalhes do cliente"
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-blue-300 mb-2">
              {selectedClient.name}
            </h2>
            <span className="px-2 py-1 rounded-full text-sm font-semibold border border-blue-400 text-blue-400">
              {selectedClient.status && "CONTRATO ASSINADO"}
            </span>

            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <div className="bg-slate-900 p-4 rounded-lg shadow-inner">
                <h3 className="flex items-center gap-2 text-lg font-semibold mb-3 text-blue-400">
                  <Mail size={20} /> Informações de Contato
                </h3>
                <p className="flex items-center gap-2 text-sm text-slate-300">
                  <Mail size={16} className="text-slate-400" />{" "}
                  {selectedClient.email}
                </p>
                <p className="flex items-center gap-2 text-sm text-slate-300 mt-1">
                  <Phone size={16} className="text-slate-400" />{" "}
                  {selectedClient.phone}
                </p>
              </div>
              <div className="bg-slate-900 p-4 rounded-lg shadow-inner font-mono">
                <h3 className="flex items-center gap-2 text-lg font-semibold mb-3 text-blue-400">
                  <LucideDatabaseZap size={20} /> Plano
                </h3>
                <p className="text-base text-slate-300 font-bold">
                  {selectedClient.planName}
                </p>
                <p className="text-sm text-slate-400">
                  Suporte: {selectedClient.planSupportDays} dias
                </p>
                <ul className="list-disc ml-5 h-40 text-sm mt-2 text-slate-300 overflow-y-scroll overflow-hidden">
                  {selectedClient.planFeatures.map((i) => (
                    <li
                      key={i}
                      className="flex gap-2 items-center border-slate-800/90 border-b-2 py-[7px] "
                    >
                      <Check size={16} color="green" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-900 p-4 rounded-lg shadow-inner col-span-2 font-mono">
                <h3 className="flex items-center gap-2 text-lg font-semibold mb-3 text-blue-400">
                  <MessageCircleCode size={20} /> Mensagem do Cliente
                </h3>
                <p className="text-sm text-slate-300">
                  {selectedClient.message}
                </p>
                <div className="mt-4 text-xs text-slate-500 flex flex-col gap-1">
                  <p>Criado em: {formatDate(selectedClient.createdAt)}</p>
                  <p>
                    Última atualização: {formatDate(selectedClient.updatedAt)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal de Progresso (Visão do Admin) */}
      {selectedClient && progressModal && (
        <AdminProgressModal
          client={selectedClient}
          onClose={() => {
            setProgressModal(false);
            setSelectedClient(null);
          }}
          onUpdateProgress={updateClientProgress}
        />
      )}
    </div>
  );
}

// --- Componente de Progresso do Cliente (Visão do Cliente) ---
const ClientProgressPage = ({
  clientId,
  onBack,
}: {
  clientId: string | null;
  onBack: () => void;
}) => {
  const [client, setClient] = useState<ClientData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!clientId) return;
    async function fetchClient() {
      try {
        setLoading(true);
        const res = await fetch(`${API_URL}/clients/${clientId}`);
        if (!res.ok) throw new Error("Failed to fetch client data.");
        const data: ClientData = await res.json();
        setClient(data);
      } catch (err) {
        console.error("Error fetching client data:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchClient();
  }, [clientId]);

  if (!clientId) {
    return (
      <div className="p-6 bg-slate-900 min-h-screen text-white flex items-center justify-center">
        <p>Nenhum cliente selecionado.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex justify-center p-8 text-blue-400">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );
  }

  if (
    !client ||
    typeof client.currentProgress !== "number" ||
    client.currentProgress < 0
  ) {
    return (
      <div className="p-6 bg-slate-900 min-h-screen text-white flex flex-col items-center justify-center text-center">
        <p>Ops! Dados do cliente não encontrados ou inválidos.</p>
        <button
          onClick={onBack}
          className="mt-4 py-2 px-6 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <ArrowLeft size={16} /> Voltar
        </button>
      </div>
    );
  }

  const plan = planProgressMap[client.planName as PlaName];
  if (!plan) {
    return (
      <div className="p-6 bg-slate-900 min-h-screen text-white flex flex-col items-center justify-center text-center">
        <p>Plano de projeto não encontrado ou inválido.</p>
        <button
          onClick={onBack}
          className="mt-4 py-2 px-6 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <ArrowLeft size={16} /> Voltar
        </button>
      </div>
    );
  }

  const progressPercentage = Math.round(
    (client.currentProgress / plan.totalSteps) * 100,
  );

  return (
    <div className="p-6 bg-slate-900 min-h-screen text-white font-sans">
      <button
        onClick={onBack}
        className="py-2 px-4 rounded-lg font-semibold bg-slate-800 text-white hover:bg-slate-700 transition-colors flex items-center gap-2 mb-6"
      >
        <ArrowLeft size={16} /> Voltar ao Painel
      </button>

      <div className="bg-slate-800 rounded-lg p-6 shadow-2xl">
        <h1 className="text-3xl font-bold text-blue-300 mb-2">
          Seu Progresso de Projeto
        </h1>
        <p className="text-slate-400 mb-6">
          Acompanhe as etapas do seu plano de projeto.
        </p>

        <div className="bg-slate-900 p-6 rounded-lg shadow-inner mb-6">
          <h2 className="text-xl font-semibold text-blue-400 mb-3">
            Informações do Projeto
          </h2>
          <p className="text-lg text-white font-bold">{client.name}</p>
          <p className="text-md text-slate-300 mt-1">
            Plano: {client.planName}
          </p>
          <p className="text-sm text-slate-400 mt-2">
            Status:{" "}
            <span className="px-2 py-1 rounded-full text-xs font-semibold border border-blue-400 text-blue-400">
              {client.status}
            </span>
          </p>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">
            Progresso do Projeto: {progressPercentage}%
          </h3>
          <div className="h-4 bg-gray-500 rounded-full overflow-hidden">
            <div
              role="progressbar"
              aria-valuenow={progressPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progresso do Projeto"
              style={{ width: `${progressPercentage}%` }}
              className="h-full bg-blue-500 transition-all duration-500"
            ></div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-blue-400 mb-3">
            Etapas do Projeto
          </h3>
          <ul className="space-y-6 relative before:absolute before:inset-y-0 before:left-3 before:w-1 before:bg-slate-700 before:rounded-full">
            {plan.messages.map((message, index) => {
              const stepNumber = index + 1;
              const isCompleted = client.currentProgress >= stepNumber;
              const isCurrent = client.currentProgress === stepNumber;
              const progressColor = isCompleted
                ? "text-green-400"
                : "text-slate-400";
              const stepIcon = isCompleted ? (
                <Check size={16} />
              ) : isCurrent ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <ListTodo size={16} />
              );

              return (
                <li key={index} className="flex items-center space-x-4">
                  <div
                    className={`relative flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border-2 border-current ${progressColor}`}
                  >
                    {stepIcon}
                  </div>
                  <div className="flex flex-col">
                    <span
                      className={`text-sm font-semibold ${
                        isCompleted ? "text-green-400" : "text-slate-400"
                      }`}
                    >{`Etapa ${stepNumber}`}</span>
                    <p
                      className={`text-md ${
                        isCompleted ? "text-white" : "text-slate-200"
                      }`}
                    >
                      {message}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

// --- Componente Principal da Aplicação com "Roteamento" ---
export default function App() {
  // Estado para controlar qual visão (Admin ou Cliente) está ativa.
  const [view, setView] = useState<"admin" | "client">("admin");
  // Estado para armazenar o ID do cliente selecionado.
  const [currentClientId, setCurrentClientId] = useState<string | null>(null);

  // Função para navegar para a visão do cliente.
  const handleNavigateToClient = (id: string) => {
    setCurrentClientId(id);
    setView("client");
  };

  // Função para voltar para a visão do administrador.
  const handleBackToAdmin = () => {
    setView("admin");
    setCurrentClientId(null);
  };

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Renderiza o componente apropriado com base no estado 'view' */}
      {view === "admin" ? (
        <ClientsPage onNavigateToClient={handleNavigateToClient} />
      ) : (
        <ClientProgressPage
          clientId={currentClientId}
          onBack={handleBackToAdmin}
        />
      )}
    </div>
  );
}
