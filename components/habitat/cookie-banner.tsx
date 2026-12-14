"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "habitat-cookies";

export default function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch {}
    if (!stored) setOpen(true);
  }, []);

  const decide = (value: "aceptadas" | "rechazadas") => {
    try {
      localStorage.setItem(KEY, value);
    } catch {}
    setOpen(false);
    window.dispatchEvent(new Event("habitat-cookies"));
  };

  if (!open) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[80] border-t border-slate-200 bg-white/95 p-4 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] backdrop-blur sm:p-5">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-slate-700">
          Usamos cookies necesarias para que la web funcione. Si aceptas, cargamos también el asistente
          de voz. Puedes rechazarlas y seguir navegando.{" "}
          <Link href="/cookies" className="font-semibold text-[#1B3A6B] underline">
            Más información
          </Link>
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => decide("rechazadas")}
            className="min-h-11 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => decide("aceptadas")}
            className="min-h-11 rounded-xl bg-[#1B3A6B] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
}
