"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// O confete é decorativo: carrega a biblioteca só depois da hidratação,
// fora do bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);

  useEffect(() => {
    function atualizarTamanho() {
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, []);

  if (!tamanho) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
    />
  );
}
