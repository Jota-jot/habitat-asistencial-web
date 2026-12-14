"use client";

export default function CookieSettingsLink() {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.removeItem("habitat-cookies");
        } catch {}
        window.location.reload();
      }}
      className="inline-flex min-h-11 items-center rounded-xl bg-[#1B3A6B] px-5 py-2.5 font-semibold text-white"
    >
      Abrir el aviso de cookies otra vez
    </button>
  );
}
