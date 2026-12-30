'use client'
import React from 'react'
import { RiPresentationLine } from 'react-icons/ri'
import { GrShieldSecurity } from 'react-icons/gr'
import Header from '../Header/Header'
import Link from 'next/link'
import { ArrowLeftIcon } from 'lucide-react'

export default function AboutMais() {
   return (
      <>
         <Header
            text={
               <h1 className='text-white font-mono text-[20px]'>Mais sobre mim</h1>
            }
            icon={
               <Link href={'/'}>
                  <div className="text-white p-2 rounded-full hover:bg-white/10 transition">
                     <ArrowLeftIcon size={24} />
                  </div>
               </Link>
            }
         />

         <div className='pt-[140px] px-6 pb-16 bg-gradient-to-b from-slate-950 to-slate-900 min-h-screen'>

            {/* Apresentação */}
            <section className="bg-primary/20 border border-primary-light rounded-2xl shadow-lg p-6 mb-10">
               <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white text-xl font-semibold">Apresentação</h2>
                  <RiPresentationLine size={28} className="text-white" />
               </div>
               <p className="text-white text-sm leading-relaxed font-mono">
                  Sou um desenvolvedor front-end especializado em construção de aplicações web e mobile, com profundo domínio nas tecnologias e frameworks mais modernos e no meu dia a dia, trabalho principalmente com:
               </p>

               <ul className="list-disc text-white text-sm mt-4 space-y-1 pl-5">
                  <li><b className="text-blue-400">Frontend:</b> React, Next.js, Tailwind CSS</li>
                  <li><b className="text-blue-400">Mobile:</b> React Native, Expo</li>
                  <li><b className="text-blue-400">Backend:</b> Node.js, Prisma, Drizzle, Firebase, Supabase</li>
                  <li><b className="text-blue-400">Estilização:</b> Tailwind, Shadcn UI</li>
               </ul>
               <div className='mt-2'>
                  <h2 className="text-white text-lg font-semibold">Nota:</h2>
                  <p className="text-white text-sm leading-relaxed font-mono">
                     Estou sempre explorando e aplicando novas tecnologias e ferramentas para entregar soluções que sejam tanto práticas quanto inovadoras, agregando valor real aos projetos que desenvolvo.
                  </p>
               </div>

            </section>

            {/* Abordagem */}
            <section className="bg-primary/20 border border-primary-light rounded-2xl shadow-lg p-6">
               <div className="flex items-center justify-between mb-4">
                  <h2 className="text-white text-xl font-semibold">Sobre minha abordagem</h2>
                  <GrShieldSecurity size={26} className="text-white" />
               </div>
               <p className="text-white text-sm leading-relaxed font-mono">
                  Acredito em uma abordagem prática e focada na entrega. Estou sempre em busca de soluções limpas, escaláveis e funcionais, com atenção total à experiência do usuário.
               </p>
               <ul className="list-disc text-white text-sm mt-4 space-y-1 pl-5">
                  <li><b className="text-blue-400">Código limpo</b> e eficiente</li>
                  <li>Uso de <b className="text-blue-400">frameworks modernos</b></li>
                  <li>Priorização da <b className="text-blue-400">escalabilidade</b> e manutenção</li>
                  <li>Aberto a <b className="text-blue-400">novas tecnologias</b> e aprendizados contínuos</li>
               </ul>
            </section>

            {/* Call to Action */}
            <div className="text-center mt-10">
               <p className="text-white text-sm italic mb-2">Quer ver essas habilidades na prática?</p>
               <Link href="/todos-os-projetos">
                  <button className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition">
                     Ver meus projetos
                  </button>
               </Link>
            </div>
         </div>
      </>
   )
}
