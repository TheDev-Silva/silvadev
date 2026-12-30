"use client";
import AboutMe from "@/AboutMe/page";
import Tecnologias from "@/Tecnologia/page";
import Initial from "./Initial/page";

import JavascriptLogo from "../images/javascript-logo-1.png";
import NodeLogo from "../images/Node.js-Logo.wine.png";
import CSSLogo from "../images/css.logo.png";
import ReactLogo from "../images/react.logo.png";
import ShadcnLogo from "../images/shadcn.logo.png";
import NextJSLogo from "../images/nextjs.logo.png";
import PrismaLogo from "../images/prisma.logo.png";
import RNELogo from "../images/RNE.logo.png";
import TailwindLogo from "../images/tailwind-logo.png";
import FirebaseLogo from "../images/firebase-logo.png";
import { useEffect, useRef, useState } from "react";
import { BiSolidDashboard } from "react-icons/bi";
import Link from "next/link";

import Image, { StaticImageData } from "next/image";

import DepoimentClient from "@/depoimentsClient";
import WhatsAppContact from "../whatsappContact/whatsappContact";
import Footer from "@/footer/footer";
import { Menu, X } from "lucide-react";
import ProjectList from "../components/ProjectList";
import { projects } from "@/data/projectData";
import PlansPage from "./planos/planos";
import { useRouter } from "next/navigation";
import AppPlansPage from "./app-planos/page";

// Definição da interface para o objeto client retornado pelo backend

interface ImageProps {
  id: number;
  image: string | StaticImageData;
  name: string;
  description: string;
}

// NOVO: Interface para as propriedades do LoginModal
interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (clientId: string) => void;
}

// Componente para o modal de login
const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);

  // Efeito para limpar os campos quando o modal é aberto ou fechado
  useEffect(() => {
    if (!isOpen && isForgotModalOpen) {
      setEmail("");
      setPassword("");
      setMessage("");
    }
  }, [isOpen, isForgotModalOpen]);

  // Lógica para login real, comunicando com o backend
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3333/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Se o login for bem-sucedido, a rota retorna apenas o ID do cliente.
        // Chamamos a função de sucesso com o ID.
        onLoginSuccess(data.client.id);
      } else {
        // Em caso de erro, exibe a mensagem retornada pelo servidor
        setMessage(data.error || "Erro no login. Verifique suas credenciais.");
      }
    } catch (error) {
      console.error("Erro na requisição de login:", error);
      setMessage("Ocorreu um erro ao tentar fazer login. Tente novamente.");
    } finally {
      setIsLoading(false);
      setEmail("");
      setPassword("");
    }
  };

  const handleForgotPassword = async () => {
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch("http://localhost:3333/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage(
          data.message ||
            "Se o e-mail estiver cadastrado, um link de redefinição de senha foi enviado.",
        );
      } else {
        setMessage(
          data.error || "Erro ao enviar o pedido de redefinição de senha.",
        );
      }
    } catch (error) {
      console.error("Erro na requisição de esqueci a senha:", error);
      setMessage(
        "Ocorreu um erro ao tentar redefinir a senha. Tente novamente.",
      );
    } finally {
      setIsLoading(false);
      setIsForgotModalOpen(false); // Fecha o modal de "Esqueci a Senha"
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[100]">
      <div className="bg-zinc-800 p-4 rounded-lg shadow-xl w-full max-w-md mx-4">
        <div className="flex justify-around items-center text-center mb-6">
          <h2 className="w-[90%] text-2xl font-bold text-center text-white font-mono ">
            Acessar Projeto
          </h2>
          <button
            onClick={onClose}
            className="w-[10%] text-white text-2xl text-center"
          >
            &times;
          </button>
        </div>
        {/*   */}
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-md bg-zinc-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
            required
          />
          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-md bg-zinc-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
            required
          />
          {message && (
            <p
              className={`text-center font-semibold font-mono ${message.includes("sucedido") ? "text-green-400" : "text-red-400"}`}
            >
              {message}
            </p>
          )}
          <button
            type="submit"
            className="bg-primary-light hover:bg-primary-light/50 text-white font-bold py-3 px-4 rounded-md transition-colors duration-200 disabled:opacity-50 font-mono"
            disabled={isLoading}
          >
            {isLoading ? "Entrando..." : "Entrar"}
          </button>
        </form>
        <div className="text-center mt-4">
          <button
            onClick={() => setIsForgotModalOpen(true)}
            className="text-blue-400 hover:underline text-sm font-mono"
          >
            Esqueci a senha?
          </button>
        </div>
      </div>

      {/* NOVO: Modal para o fluxo de "Esqueci a Senha" */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[101]">
          <div className="bg-zinc-800 p-4 rounded-lg shadow-xl w-full max-w-sm mx-4">
            <h3 className="text-xl font-bold text-white mb-4 font-mono">
              Esqueci a Senha
            </h3>
            <p className="text-gray-300 text-sm mb-4 font-mono">
              Digite seu e-mail e enviaremos um link para redefinir sua senha.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleForgotPassword();
              }}
              className="flex flex-col gap-4"
            >
              <input
                type="email"
                placeholder="E-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="p-3 rounded-md bg-zinc-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                required
              />
              <button
                type="submit"
                className="bg-primary-light hover:bg-primary-light/50 text-white font-bold py-3 px-4 rounded-md transition-colors duration-200 disabled:opacity-50 font-mono"
                disabled={isLoading}
              >
                {isLoading ? "Enviando..." : "Enviar"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsForgotModalOpen(false);
                  setMessage("");
                  setEmail("");
                }}
                className="text-gray-400 hover:text-white mt-2 font-mono"
              >
                Cancelar
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default function Home() {
  const router = useRouter();
  const initialRef = useRef<HTMLDivElement>(null);
  const aboutMeRef = useRef<HTMLDivElement>(null);
  const tecnologiasRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const plansRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<HTMLDivElement>(null);
  const depoimentsRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoText, setLogoText] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);

  // Função para rolar até a seção
  const scrollToSection = (ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) {
      window.scrollTo({
        top: ref.current.offsetTop - 120, // Obtém a posição da seção
        behavior: "smooth", // Rolagem suave
      });
    }
  };

  const navNavigations = [
    { id: 1, name: "Sobre", href: "#AboutMe", ref: aboutMeRef },
    { id: 2, name: "Tecnologías", href: "#tecnologias", ref: tecnologiasRef },
    { id: 3, name: "Projetos", href: "#projects", ref: projectsRef },
    { id: 4, name: "Landing Page", href: "#landingPage", ref: plansRef },
    { id: 5, name: "Aplicativos", href: "#aplicativos", ref: appRef }, // ID ajustado
    { id: 6, name: "Avaliações", href: "#depoiments", ref: depoimentsRef }, // ID ajustado
  ];

  const tecnology: ImageProps[] = [
    {
      id: 1,
      name: "Javascript",
      image: JavascriptLogo,
      description: `É uma linguagem de programação de alto nível que é usada para adicionar interatividade e dinamicidade.`,
    },
    {
      id: 2,
      name: "Node",
      image: NodeLogo,
      description:
        "Uma linguagem de programação bastante usada para criar apis robustas.",
    },
    {
      id: 3,
      name: "CSS",
      image: CSSLogo,
      description: "Folhas de estilo, usado para dar vida a página.",
    },
    {
      id: 4,
      name: "React",
      image: ReactLogo,
      description: "React é tudo",
    },
    {
      id: 5,
      name: "Shadcn UI",
      image: ShadcnLogo,
      description: "Shadcn é tudo",
    },
    {
      id: 6,
      name: "Next.JS",
      image: NextJSLogo,
      description: "Next.JS é tudo",
    },
    {
      id: 7,
      name: "Prisma",
      image: PrismaLogo,
      description: "Prisma é tudo",
    },
    {
      id: 8,
      name: "RNE",
      image: RNELogo,
      description: "React Native Expo é tudo",
    },
    {
      id: 9,
      name: "Drizzle",
      image: TailwindLogo,
      description: "Dizzle é tudo",
    },
    {
      id: 10,
      name: "Firebase",
      image: FirebaseLogo,
      description: "Firebase Console é tudo.",
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setLogoText(true);
      } else {
        setLogoText(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleLoginSuccess = (clientId: string) => {
    if (clientId) {
      setIsModalOpen(false);
      // Redireciona, passando apenas o ID do cliente na URL
      router.push(`/meu-projeto?id=${clientId}`);
    } else {
      console.error("ID do cliente não recebido");
    }
  };

  const handleMainButtonAction = () => {
    setIsModalOpen(true);
  };

  return (
    <>
      {/* Modal de login */}
      <LoginModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <div
        className="flex-wrap w-full z-50 rounded-full bg-green-500 overflow-hidden md:w-[786px] md:overflow-hidden hidden md:block"
        style={{ position: "absolute", backgroundColor: "#fff" }}
      >
        <WhatsAppContact />
      </div>

      <div
        className={`fixed w-full z-40 ${isOpen === true && "pb-6"} md:p-6 p-2 transition-all duration-500 ${
          isScrolled ? " backdrop-blur-sm" : "justify-between backdrop-blur-md"
        }`}
      >
        {/* Camada de fundo com desfoque */}
        <div
          className={`absolute inset-0 bg-gradient-to-tr from-primary-light to-[#000] ${
            isScrolled ? "opacity-80" : "opacity-0"
          } transition-opacity duration-500`}
        ></div>

        {/* Conteúdo do Header */}
        <div className="relative flex justify-between items-center w-full h-full p-5">
          <div className="flex items-center min-w-[50px]">
            <div className="flex">
              <Link href={"/"}>
                <div className="flex flex-col justify-items-end">
                  <Image
                    src={
                      !logoText ? "/logo-completa.png" : "/logo-reduzida.png"
                    }
                    alt="logo"
                    width={0}
                    height={0}
                    quality={90}
                    sizes={"100vw"}
                    className={
                      !logoText
                        ? "w-[200px] drop-shadow-textlg"
                        : "w-[50px] drop-shadow-textlg"
                    }
                  />
                </div>
              </Link>
            </div>
          </div>

          {!logoText && (
            <div className="hidden md:flex space-x-8">
              {navNavigations.map((nav) => (
                <a
                  key={nav.id}
                  href={nav.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(nav.ref);
                  }}
                  className="p-2 font-mono text-center text-white cursor-pointer hover:text-sky-200 hover:scale-110 hover:opacity-90 transition-transform duration-300"
                >
                  {nav.name}
                </a>
              ))}

              {/* LÓGICA DO BOTÃO DINÂMICO PARA DESKTOP */}
              <div
                className="flex items-center gap-2 justify-center cursor-pointer md:w-[200px] bg-primary-light rounded-sm p-2"
                onClick={handleMainButtonAction}
              >
                <BiSolidDashboard size={24} color="#fff" />
                {!logoText && (
                  <span className="font-mono hover:tracking-widest hover:transition-all text-white font-bold text-sm">
                    Acessar Projeto
                  </span>
                )}
              </div>
            </div>
          )}
          <button
            className="md:hidden text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        <div
          className={`md:hidden md:mb-4 relative inset-0 transition-all md:p-6 duration-300 ease-in-out ${
            isOpen
              ? "max-h-64 opacity-100 "
              : "max-h-0 opacity-0 pointer-events-none "
          } `}
        >
          <div className="p-6 space-y-4">
            {navNavigations.map((navMob) => (
              <a
                key={navMob.id}
                href={navMob.href}
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  scrollToSection(navMob.ref);
                }}
                className={`block text-white hover:text-primary transition-colors z-10 ${isScrolled ? "hover:text-black hover:font-bold" : "hover:text-primary-light hover:font-bold "} cursor-pointer`}
              >
                {navMob.name}
              </a>
            ))}
            <div
              className="flex items-center gap-2 justify-center cursor-pointer md:w-[200px] bg-primary-light rounded-sm p-2 mb-4"
              onClick={() => [handleMainButtonAction(), setIsOpen(false)]}
            >
              <BiSolidDashboard size={24} color="#fff" />
              <span className="font-mono hover:tracking-widest hover:transition-all text-white font-bold text-sm">
                Acessar Projeto
              </span>
            </div>
          </div>
        </div>
      </div>
      <div
        className="flex-col w-fulljustify-start items-center bg-slate-950 md:p-[50px] p-[30px]"
        onClick={() => setIsOpen(false)}
      >
        <div ref={initialRef}>
          <Initial />
        </div>
        <div ref={aboutMeRef}>
          <AboutMe />
        </div>
        <div ref={tecnologiasRef}>
          <Tecnologias tecnologyItem={tecnology} />
        </div>
        <div ref={projectsRef}>
          <ProjectList project={projects} />
        </div>
        <div ref={plansRef}>
          <PlansPage />
        </div>
        <div ref={appRef}>
          <AppPlansPage />
        </div>
        <div ref={depoimentsRef}>
          <DepoimentClient />
        </div>
        <Footer />
      </div>
    </>
  );
}
