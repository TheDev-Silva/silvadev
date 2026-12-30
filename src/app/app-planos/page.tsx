import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { BiSupport } from "react-icons/bi";

const appPlans = [
    {
        name: "App Básico",
        description: "Aplicativos locais, sem necessidade de internet ou banco de dados.",
        pos_entrega: 'Suporte de 30 dias',
        features: [
            "Funciona offline",
            "Sem login",
            "Sem banco de dados",
            "Design simples e funcional",
            "Ideal para catálogos, listas, checklists"
        ],
        price: "R$ 1.200",
    },
    {
        name: "App Intermediário",
        description: "Apps com login e banco de dados na nuvem, totalmente conectados.",
        pos_entrega: 'Suporte de 45 dias',
        features: [
            "Login com e-mail e senha",
            "Conexão com internet",
            "Banco de dados (Supabase ou Firebase)",
            "CRUD completo",
            "Painel administrativo opcional"
        ],
        price: "R$ 2.400",
    },
    {
        name: "App Avançado",
        description: "Aplicativos modernos e escaláveis, ideais para startups e grandes projetos.",
        pos_entrega: 'Suporte de 60 dias',
        features: [
            "Login com Google / redes sociais",
            "Backend dedicado",
            "Banco de dados escalável",
            "Notificações push",
            "Upload de arquivos, imagens e mais"
        ],
        price: "R$ 4.800",
    },
];

export default function AppPlansPage() {
    return (
        <div className="flex-col w-full flex-wrap justify-center items-center md:pt-5">
            <h1 className="text-white text-2xl font-mono text-center my-10 bg-primary-light p-2 rounded-md">
                Planos Para Desenvolvimento de Aplicativos
            </h1>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-10 text-white font-mono">
                Escolha o plano ideal para o seu projeto. Todos os apps são desenvolvidos sob medida, com possibilidade de expansão e personalização.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
                {appPlans.map((plan, index) => (
                    <Card key={index} className="bg-muted border-none">
                        <CardContent className="p-6">
                            <h3 className="text-xl font-mono text-black font-black mb-2">
                                {plan.name}
                            </h3>
                            
                            <p className="text-muted-foreground text-sm mb-4 font-mono">
                                {plan.description}
                            </p>
                            <ul className="text-sm text-muted-foreground mb-6 space-y-1">
                                {plan.features.map((feature, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <CheckIcon className="w-5 h-5 text-green-500 mt-1" />
                                        <span className="font-mono">{feature}</span>
                                    </div>
                                ))}
                            </ul>
                            <div className="flex gap-2 items-center mt-4">
                                <BiSupport/>
                                <h3 className="font-mono ">
                                    {plan.pos_entrega}
                                </h3>
                            </div>
                            <p className="text-xl font-bold font-mono text-black mb-4">{plan.price}</p>
                            <Button asChild className="w-full">
                                <Link
                                    href={`https://wa.me/5585997759542?text=Olá, vi o plano ${encodeURIComponent(
                                        plan.name
                                    )} e gostaria de mais informações.`}
                                    target="_blank"
                                >
                                    Falar no WhatsApp
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="text-center mt-10">
                <p className="text-muted-foreground text-sm mb-2">
                    Tem uma ideia diferente ou precisa de um app personalizado?
                </p>
                <Button asChild variant="outline">
                    <Link
                        href="https://wa.me/5585997759542?text=Olá, tenho uma ideia de aplicativo personalizado e gostaria de conversar sobre isso."
                        target="_blank"
                    >
                        Me chame no WhatsApp
                    </Link>
                </Button>
            </div>
        </div>
    );
}
