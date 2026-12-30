"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { v4 as uuidv4 } from "uuid"; // Assumindo que 'uuid' está instalado
import { chatFlows } from "@/utils/chatFlows";
import Image from "next/image"; // Mantendo o import Image, mesmo sem o uso no corpo principal do chat

// Definição do tipo para as opções/botões que vêm do chatFlows
type Option = {
  label: string;
  action: "contract" | "whatsapp" | "link"; // Define as ações possíveis
};

// Definição do tipo para as mensagens, incluindo o novo campo 'options'
type Message = {
  role: "user" | "bot";
  text: string;
  options?: Option[]; // Opcional: Se a mensagem deve vir acompanhada de botões
};

// Definição das propriedades esperadas pelo componente
type ChatAssistProps = {
  selectedPlan: string;
  onClose: () => void;
};

// Mapeamento dos nomes dos planos para exibição
const planNames: Record<string, string> = {
  basico: "Básico",
  padrao: "Padrão",
  premio: "Prêmio",
};

export default function ChatAssist({ selectedPlan, onClose }: ChatAssistProps) {
  // Nome do plano para exibição no chat
  const planDisplayName =
    planNames[selectedPlan as keyof typeof planNames] ||
    selectedPlan.toUpperCase();

  // Mensagem inicial personalizada para o plano selecionado
  const initialMessage: Message = {
    role: "bot",
    text: `Olá 👋! Sou o assistente da SILVA DEV. Estou pronto para tirar todas as suas dúvidas sobre o **Plano ${planDisplayName}**. Como posso te ajudar?`,
  };

  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [loading, setLoading] = useState(false);
  const [input, setInput] = useState("");
  const [clientId, setClientId] = useState<string>("");

  // --- Lógica para Gerar/Obter o ClientId na montagem do componente ---
  useEffect(() => {
    let storedId = localStorage.getItem("chat-clientId");

    if (!storedId) {
      storedId = uuidv4();
      localStorage.setItem("chat-clientId", storedId);
    }

    setClientId(storedId);
  }, []);

  // Efeito para manter o scroll no final das mensagens
  useEffect(() => {
    const chatWindow = document.getElementById("chat-messages-container");
    if (chatWindow) {
      chatWindow.scrollTop = chatWindow.scrollHeight;
    }
  }, [messages]);

  // 💡 Lógica para o clique nos botões de opção
  const handleOptionClick = (action: "contract" | "whatsapp" | "link") => {
    // Links específicos (AJUSTE AQUI COM SEUS LINKS REAIS)
    const baseContratarURL = `http://localhost:3000/contrato?planId=`;
    const whatsappNumber = "5541997759542"; // Seu número de WhatsApp com código do país e área

    // Texto pré-preenchido para o WhatsApp
    const whatsappText = encodeURIComponent(
      `Olá, gostaria de conversar sobre o Plano ${planDisplayName}.`
    );
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

    if (action === "contract") {
      const link = `${baseContratarURL}${selectedPlan}`;
      window.open(link, "_blank"); // Abre o link de contratação em uma nova aba
      onClose(); // Opcional: Fecha o chat após o clique
      return;
    }

    if (action === "whatsapp") {
      window.open(whatsappURL, "_blank"); // Abre o WhatsApp em uma nova aba
      onClose(); // Opcional: Fecha o chat após o clique
      return;
    }

    // Lógica para 'link' genérico se for necessário
  };

  const handleSend = async () => {
    if (!input.trim() || !clientId) return;

    const userMessage: Message = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    const inputLower = input.toLowerCase();

    // 🔍 1️⃣ Verifica se há uma resposta local com base no plano
    const flow = chatFlows[selectedPlan as keyof typeof chatFlows];
    const match = flow?.find((f) =>
      f.keywords.some((k) => inputLower.includes(k))
    );

    if (match) {
      // Adiciona a resposta de texto
      const botReply: Message = { role: "bot", text: match.reply };
      setMessages((prev) => [...prev, botReply]);

      // Adiciona botões de ação se existirem
      if (match.options) {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: "", // Mensagem vazia para exibir apenas os botões em um novo balão
            options: match.options.map((o) => ({
              label: o.label,
              action: o.action as "contract" | "whatsapp" | "link",
            })),
          },
        ]);
      }

      setLoading(false);
      return; // Não chama o backend
    }

    // 🔄 2️⃣ Se não houver resposta local, chama o backend (IA/API)
    try {
      const res = await fetch(
        "http://localhost:3333/webhook-test/chat-assistent",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            clientId,
            plan: selectedPlan,
            message: input,
          }),
        }
      );

      const data = await res.json();
      const replyText =
        data.reply || "Desculpe, houve um erro ao processar sua mensagem.";

      setMessages((prev) => [...prev, { role: "bot", text: replyText }]);
    } catch (error) {
      console.error("Erro no chat:", error);
      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Erro ao conectar com o servidor 😞" },
      ]);
    }

    setLoading(false);
  };

  // Renderiza um placeholder se o clientId ainda não foi carregado
  if (!clientId) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex justify-center items-center">
        <p className="text-white text-lg">Carregando assistente...</p>
      </div>
    );
  }

  return (
    // Container do Modal em Tela Cheia e com Overlay
    <div className="flex-wrap bg-slate-950 bg-opacity-70 z-50 flex justify-center items-center p-4 h-100vh">
      {/* Container Principal do Chat */}
      {/* A imagem estava fora do container principal do chat, mantendo a estrutura original aqui,
          embora geralmente logos fiquem dentro do chat ou em um rodapé. */}
      <Image
        src="/chat.png"
        alt="Logo Silva Dev"
        width={400}
        height={10}
        sizes="100vw"
        quality={"90"}
        className="w-[455px]" // Escondendo em telas pequenas
      />
      <div
        className="relative bg-gray-900 text-white rounded-2xl shadow-2xl overflow-hidden w-full max-w-lg md:max-w-2xl h-full md:h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão de Fechar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white hover:text-red-500 transition-colors z-10 p-2 bg-gray-800 rounded-full"
          aria-label="Fechar Chat"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Cabeçalho */}
        <div className="bg-blue-700 p-4 font-semibold text-center pr-12">
          💬 Chat SILVADEV - Plano {planDisplayName}
          <div className="text-xs text-gray-200">
            ID Sessão: {clientId.substring(0, 8)}...
          </div>
        </div>

        {/* Corpo das Mensagens */}
        <div
          id="chat-messages-container"
          className="h-[calc(100%-120px)] overflow-y-auto p-4 space-y-4"
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`${
                msg.role === "user" ? "text-right" : "text-left"
              } transition-all`}
            >
              {/* 1. Renderiza o texto da mensagem (balão) */}
              {msg.text && (
                <p
                  className={`inline-block max-w-[80%] px-3 py-2 rounded-xl text-sm ${
                    msg.role === "user" ? "bg-blue-600" : "bg-gray-700"
                  }`}
                >
                  {msg.text}
                </p>
              )}

              {/* 2. Renderiza os botões de opção (se houver e for mensagem do bot) */}
              {msg.role === "bot" && msg.options && msg.options.length > 0 && (
                <div className="flex flex-col space-y-2 mt-2 max-w-[80%]">
                  {msg.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleOptionClick(option.action)}
                      className={`
                        p-3 rounded-lg text-sm font-semibold text-white transition-colors duration-200 text-center
                        ${
                          option.action === "contract"
                            ? "bg-green-600 hover:bg-green-700" // Contratar
                            : "bg-blue-600 hover:bg-blue-700" // WhatsApp / Outro
                        }
                      `}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="text-gray-400 text-sm italic text-left animate-pulse">
              Assistente digitando...
            </div>
          )}
        </div>

        {/* Área de Input */}
        <div className="flex border-t border-gray-700 p-2 absolute bottom-0 w-full">
          <input
            className="flex-1 p-3 bg-gray-800 outline-none text-sm rounded-l-lg"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Pergunte sobre o Plano ${planDisplayName}...`}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="bg-blue-600 px-4 text-sm font-semibold disabled:opacity-50 rounded-r-lg hover:bg-blue-500 transition-colors"
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}
