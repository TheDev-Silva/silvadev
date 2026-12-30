"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import styles from "../../FlipBackImage.module.css";

export default function Initial() {
  const [flipAnimate, setFlipAnimate] = useState(false);

  useEffect(() => {
    setFlipAnimate(true);
  }, []);

  return (
    <div className="lg:flex md:w-full md:h-full pt-[160px] items-center justify-between md:flex relative bg-slate-950">
      <div className="w-[100%] mb-10 z-10">
        <h1 className="text-white md:text-4xl text-2xl font-mono">Olá, meu</h1>
        <h1 className="text-white md:text-4xl text-2xl font-mono">
          nome é{" "}
          <b className="md:text-5xl text-3xl  text-primary-light">Silva.</b>
        </h1>

        <div className="flex flex-col items-start mt-10 gap-2 md:items-center md:justify-flex-start">
          <p className="text-white md:text-2xl text-lg font-mono">
            Sou um{" "}
            <b className="md:text-2xl text-lg font-bold text-white tracking-wider">
              desenvolvedor criativo
            </b>{" "}
            e
            <b className="md:text-2xl text-lg font-bold text-white gap-2 ">
              {" "}
              independente
            </b>{" "}
            de curitiba-PR, região sul do Brasil.
          </p>
        </div>
      </div>

      <div
        className={`flex md:w-[40%] md:justify-center justify-center items-center relative ${
          styles.card
        } ${flipAnimate ? styles.flip : ""}`}
      >
        {/* Contêiner com formato de círculo e overflow oculto */}
        <div
          className="flex md:h-[380px] md:w-[380px] w-[380px] h-[380px] bg-gradient-to-l from-primary-light to-[#020617 rounded-full overflow-hidden justify-center items-center "
          style={{ zIndex: 1, boxShadow: "10px 10px 100px #1e3a8a99" }}
        >
          <Image
            src={
              "/Gemini_Generated_Image_sf7oo7sf7oo7sf7o-removebg-preview.png"
            }
            alt={"foto-perfil"}
            width={0}
            height={0}
            sizes={"100vw"}
            quality={90}
            className="relative top-[50px] w-[600px] h-[600px] md:h-[500px] md:w-[500px] md:object-contain object-contain opacity-90 animate- md:p-0 p-5 "
          />
        </div>
      </div>
    </div>
  );
}
