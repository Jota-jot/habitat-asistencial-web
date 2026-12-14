import Link from "next/link";
import Footer from "./footer";

export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b border-slate-200 bg-[#1B3A6B]">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-5">
          <Link href="/" className="font-bold text-white">
            Hábitat Asistencial
          </Link>
          <Link href="/" className="text-sm text-white/80 underline">
            Volver a la web
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
          <h1 className="text-3xl font-bold text-[#1B3A6B] sm:text-4xl">{title}</h1>
          <p className="mt-3 text-sm text-slate-500">Última actualización: {updated}</p>
          <div className="mt-8 space-y-5 text-base leading-8 text-slate-700">{children}</div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
