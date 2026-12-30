// utils/chatFlows.ts

export const chatFlows = {
  basico: [
    {
      keywords: ["preço", "valor", "custo", "quanto custa"],
      reply: "O Plano Básico custa R$ 700,00 inclui 1 página, SEO básico.",
      options: [
        { label: "💳 Contratar Plano Básico", action: "contract" },
        { label: "💬 Falar com atendente", action: "whatsapp" },
      ],
    },
    {
      keywords: ["funcionalidade", "recursos", "detalhes"],
      reply:
        "O Plano Básico inclui 1 página, SEO básico e suporte por e-mail. Quer que eu envie um resumo em PDF?",
    },
  ],

  padrao: [
    {
      keywords: ["preço", "valor", "quanto custa"],
      reply:
        "O Plano Padrão custa R$149/mês com painel administrativo e integração com formulários.",
      options: [
        { label: "💳 Contratar Plano Padrão", action: "contract" },
        { label: "💬 Falar com atendente", action: "whatsapp" },
      ],
    },
  ],

  premio: [
    {
      keywords: ["preço", "valor", "premium"],
      reply:
        "O Plano Prêmio custa R$299/mês e inclui backend, login, e integração com banco de dados.",
      options: [
        { label: "💳 Contratar Plano Prêmio", action: "contract" },
        { label: "💬 Falar com atendente", action: "whatsapp" },
      ],
    },
  ],
};
