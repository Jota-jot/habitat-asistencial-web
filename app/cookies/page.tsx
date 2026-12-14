import type { Metadata } from "next";
import LegalLayout from "@/components/habitat/legal-layout";
import CookieSettingsLink from "@/components/habitat/cookie-settings-link";
import { empresa } from "@/lib/empresa";

export const metadata: Metadata = {
  title: "Política de cookies | Hábitat Asistencial",
  description:
    "Qué cookies y tecnologías usa la web de Hábitat Asistencial y cómo puedes aceptarlas, rechazarlas o retirarlas.",
  alternates: { canonical: "/cookies" },
};

export default function Cookies() {
  return (
    <LegalLayout title="Política de cookies" updated={empresa.actualizado}>
      <p>
        Esta web usa cookies y tecnologías similares. Una cookie es un archivo pequeño que se guarda
        en tu dispositivo y permite recordar información entre visitas. Aquí te explicamos cuáles
        usamos y por qué.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">1. Almacenamiento necesario (siempre activo)</h2>
      <p>
        Es imprescindible para recordar tu decisión sobre las cookies. No identifica a nadie con fines
        publicitarios y no necesita consentimiento. Guardamos tu elección en el almacenamiento local
        del navegador con la clave <em>habitat-cookies</em>.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">2. Cookies de terceros (solo con tu permiso)</h2>
      <p>
        Si aceptas, cargamos el asistente de voz de ElevenLabs, que permite hablar con un asistente
        desde la propia web. Ese servicio puede instalar sus propias cookies y tratar tu voz. Si
        rechazas, el asistente de voz no se carga y la web funciona igual en todo lo demás.
      </p>
      <p>
        No usamos cookies de publicidad, ni de seguimiento entre webs, ni herramientas de analítica
        que perfilen tu navegación.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">3. Cómo cambiar tu decisión</h2>
      <p>Puedes aceptar o rechazar las cookies de terceros en cualquier momento:</p>
      <p>
        <CookieSettingsLink />
      </p>
      <p>
        También puedes borrar las cookies y bloquearlas desde la configuración de tu navegador. Ten en
        cuenta que, si las bloqueas todas, algunas partes de la web pueden no funcionar.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">4. Base legal</h2>
      <p>
        Aplicamos el artículo 22.2 de la LSSI-CE y las directrices de la Agencia Española de
        Protección de Datos: las cookies que no son necesarias solo se instalan si das tu
        consentimiento previo, informado y libre. Rechazar las cookies es tan fácil como aceptarlas.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">5. Más información</h2>
      <p>
        Para saber cómo tratamos tus datos personales, consulta la{" "}
        <a href="/privacidad" className="underline">política de privacidad</a>. Si tienes dudas,
        escríbenos a {empresa.email}.
      </p>
    </LegalLayout>
  );
}
