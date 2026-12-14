import type { Metadata } from "next";
import LegalLayout from "@/components/habitat/legal-layout";
import { empresa } from "@/lib/empresa";

export const metadata: Metadata = {
  title: "Política de privacidad | Hábitat Asistencial",
  description:
    "Cómo tratamos tus datos personales en Hábitat Asistencial: finalidades, base jurídica, plazos y derechos.",
  alternates: { canonical: "/privacidad" },
};

export default function Privacidad() {
  return (
    <LegalLayout title="Política de privacidad" updated={empresa.actualizado}>
      <p>
        Esta política explica qué datos personales tratamos en {empresa.nombreComercial}, para qué, con
        qué base legal, cuánto tiempo los guardamos y cómo puedes ejercer tus derechos. Cumple el
        Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">1. Responsable del tratamiento</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Responsable: {empresa.titular}</li>
        {empresa.cif ? <li>NIF/CIF: {empresa.cif}</li> : null}
        <li>Domicilio: {empresa.domicilio}</li>
        <li>Correo electrónico: {empresa.email}</li>
        <li>Teléfono: {empresa.telefono}</li>
      </ul>
      <p>
        No estamos obligados a designar delegado de protección de datos. Para cualquier cuestión sobre
        tus datos, escribe a {empresa.email}.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">2. Qué datos tratamos y de dónde salen</h2>
      <p>
        Tratamos los datos que nos facilitas tú, por teléfono, por WhatsApp, por correo electrónico o
        a través del formulario de la web:
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Datos identificativos y de contacto: nombre, teléfono, correo, municipio.</li>
        <li>
          Datos sobre la situación de la persona a la que quieres apoyar: edad, grado de autonomía,
          necesidades y rutinas.
        </li>
        <li>
          Datos de salud: solo los que decidas contarnos porque afectan al apoyo que necesitas (por
          ejemplo, movilidad, medicación o diagnóstico). Son datos de categoría especial y solo los
          tratamos con tu consentimiento explícito.
        </li>
        <li>
          Datos de la relación contractual, si finalmente contratas un servicio: dirección, horarios y
          facturación.
        </li>
      </ul>
      <p>
        No elaboramos perfiles comerciales ni tomamos decisiones automatizadas con efectos jurídicos
        sobre ti. No pedimos datos de salud a través de formularios: si nos los cuentas, es porque tú
        lo decides.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">3. Para qué y con qué base legal</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>
          Atender tu consulta y orientarte: base jurídica el consentimiento que das al escribirnos
          (art. 6.1.a RGPD) y, para los datos de salud, tu consentimiento explícito (art. 9.2.a).
        </li>
        <li>
          Elaborar una propuesta y prestar el servicio contratado: ejecución de un contrato o
          aplicación de medidas precontractuales (art. 6.1.b).
        </li>
        <li>Cumplir obligaciones legales, fiscales y de facturación: obligación legal (art. 6.1.c).</li>
        <li>
          Atender posibles reclamaciones y defender nuestros derechos: interés legítimo (art. 6.1.f).
        </li>
      </ul>

      <h2 className="text-xl font-bold text-[#1B3A6B]">4. Quién puede ver tus datos</h2>
      <p>
        No vendemos ni cedemos tus datos a nadie con fines publicitarios. Solo acceden a ellos quienes
        nos prestan un servicio necesario, como encargados del tratamiento:
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>El proveedor de alojamiento de la web (Vercel Inc.), que guarda los registros técnicos.</li>
        <li>Google Ireland Ltd., por el correo electrónico y las herramientas de trabajo.</li>
        <li>WhatsApp Ireland Ltd. (grupo Meta), cuando eliges escribirnos por WhatsApp.</li>
        <li>
          El servicio de voz de la web (ElevenLabs), solo si aceptas las cookies de terceros y usas el
          asistente de voz.
        </li>
      </ul>
      <p>
        Algunos de estos proveedores están fuera del Espacio Económico Europeo, principalmente en
        Estados Unidos. Las transferencias se amparan en las cláusulas contractuales tipo aprobadas
        por la Comisión Europea o en el Marco de Privacidad de Datos UE-EE. UU., según el proveedor.
        Puedes pedirnos más información escribiendo a {empresa.email}.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">5. Cuánto tiempo los guardamos</h2>
      <ul className="list-disc space-y-1 pl-6">
        <li>Consultas que no acaban en contratación: un año desde la última conversación.</li>
        <li>Datos de clientes y facturación: los años que exige la normativa fiscal y contable.</li>
        <li>
          Grabaciones o transcripciones de voz, si las hubiera: no se conservan más allá de la
          conversación, salvo que las aportes tú.
        </li>
      </ul>

      <h2 className="text-xl font-bold text-[#1B3A6B]">6. Tus derechos</h2>
      <p>
        Puedes ejercer en cualquier momento los derechos de acceso, rectificación, supresión,
        oposición, limitación del tratamiento, portabilidad y a no ser objeto de decisiones
        individuales automatizadas. Escribe a {empresa.email} indicando qué derecho ejercitas. Te
        responderemos en el plazo máximo de un mes.
      </p>
      <p>
        Puedes retirar tu consentimiento en cualquier momento, sin que ello afecte a la licitud del
        tratamiento anterior. Si no estás conforme con nuestra respuesta, puedes reclamar ante la
        Agencia Española de Protección de Datos, en la calle Jorge Juan 6, 28001 Madrid, o en su sede
        electrónica.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">7. Cómo protegemos los datos</h2>
      <p>
        La web usa conexión cifrada. El acceso a la información está limitado a las personas que
        prestan el servicio y solo ven lo necesario para atenderte. No publicamos datos de salud,
        imágenes ni testimonios identificables sin autorización escrita.
      </p>

      <h2 className="text-xl font-bold [text-#1B3A6B]">8. Menores</h2>
      <p>
        Los servicios se dirigen a personas adultas y a sus familias. No recogemos datos de menores de
        14 años de forma consciente. Si crees que hemos recibido datos de un menor sin autorización,
        escríbenos y los eliminaremos.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">9. Cambios</h2>
      <p>
        Podemos actualizar esta política si cambia la normativa o los servicios. La fecha de la última
        revisión aparece al principio de la página.
      </p>
    </LegalLayout>
  );
}
