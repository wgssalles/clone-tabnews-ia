import { Suspense } from "react";
import { connection } from "next/server";
import Confete from "./confete";

const URL_TABNEWS = "https://www.tabnews.com.br";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      `${URL_TABNEWS}/api/v1/contents?page=1&per_page=1&strategy=new`,
      { cache: "no-store" },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  await connection();
  const total = await buscarTotalDeConteudos();

  return (
    <p className="total">
      {total !== null
        ? `${total.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
        : "Não foi possível carregar o total de conteúdos do TabNews"}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>Página quebrada de propósito</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <Suspense
        fallback={
          <p className="total" aria-busy="true">
            Carregando total de conteúdos do TabNews…
          </p>
        }
      >
        <TotalDeConteudos />
      </Suspense>
      <a href={URL_TABNEWS} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
