'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

// Simulação de autenticação
// Em um projeto real, você teria um contexto de autenticação ou leria um cookie/token.
const isAuthenticated = () => {
    // Retorna true se o usuário estiver autenticado, false caso contrário.
    // Neste exemplo, vamos sempre retornar true para simular que o usuário está logado.
    return true;
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    useEffect(() => {
        if (!isAuthenticated()) {
            // Se o usuário não estiver autenticado, redireciona para a página inicial
            // ou de login.
            router.push('/');
        } else {
            setIsCheckingAuth(false);
        }
    }, [router]);

    if (isCheckingAuth) {
        // Exibe um loading enquanto a autenticação é verificada
        return (
            <div className="flex items-center justify-center min-h-screen bg-zinc-950 text-white">
                Verificando autenticação...
            </div>
        );
    }



    // Se o usuário estiver autenticado, renderiza o conteúdo da rota filha
    return (
        <div className="min-h-screen bg-zinc-950 text-white font-sans ">
            
            <main>{children}</main>
        </div>
    );
}

