import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center">
      <h1 className="font-display text-5xl font-bold uppercase italic">Página não encontrada</h1>
      <Link href="/" className="inline-flex min-h-12 items-center rounded-md bg-brand px-6 font-semibold text-white">
        Voltar para a página inicial
      </Link>
    </main>
  );
}
