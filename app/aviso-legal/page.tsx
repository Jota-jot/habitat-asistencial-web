import type { Metadata } from "next";
import LegalLayout from "@/components/habitat/legal-layout";
import { empresa } from "@/lib/empresa";

export const metadata: Metadata = {
  title: "Aviso legal | Hábitat Asistencial",
  description:
    "Datos identificativos del titular de la web de Hábitat Asistencial y condiciones de uso.",
  alternates: { canonical: "/aviso-legal" },
};

export default function AvisoLegal() {
  return (
    <LegalLayout title="Aviso legal" updated={empresa.actualizado}>
      <h2 className="text-xl font-bold text-[#1B3A6B]">1. Datos del titular</h2>
      <p>
        En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la
        Información y de Comercio Electrónico (LSSI-CE), se informa de los datos del titular de este
        sitio web:
      </p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Titular: {empresa.titular}</li>
        {empresa.cif ? <li>NIF/CIF: {empresa.cif}</li> : null}
        <li>Domicilio: {empresa.domicilio}</li>
        <li>Correo electrónico: {empresa.email}</li>
        <li>Teléfono: {empresa.telefono}</li>
        <li>Actividad: {empresa.actividad}</li>
        <li>Ámbito de prestación: {empresa.ambito}</li>
      </ul>

      <h2 className="text-xl font-bold text-[#1B3A6B]">2. Objeto</h2>
      <p>
        Este sitio web tiene carácter informativo. Da a conocer los servicios de organización de
        apoyos en el hogar y de prestación de horas de servicio en domicilio de{" "}
        {empresa.nombreComercial}, y permite a las personas interesadas solicitar información.
      </p>
      <p>
        La información publicada no constituye una oferta contractual cerrada. Las condiciones de
        cada servicio, su alcance, su disponibilidad y su precio se acuerdan de forma individual con
        cada familia antes de la contratación.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">3. Condiciones de uso</h2>
      <p>
        El acceso a la web es libre y gratuito. La persona usuaria se compromete a usar el sitio y sus
        contenidos de forma lícita, a no realizar acciones que puedan dañar el sitio o impedir su uso
        normal, y a no utilizar los datos de contacto para enviar comunicaciones no solicitadas.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">4. Propiedad intelectual e industrial</h2>
      <p>
        Los textos, el diseño, el código, el logotipo, las imágenes y los vídeos de este sitio
        pertenecen a su titular o se usan con autorización. No se permite su reproducción,
        distribución ni transformación sin autorización previa por escrito, salvo para uso personal y
        no comercial.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">5. Exactitud de la información</h2>
      <p>
        El titular revisa los contenidos para que sean correctos, pero no garantiza que estén libres de
        errores ni que la información sanitaria, administrativa o normativa citada esté siempre
        actualizada. La información sobre dependencia, ayudas y prestaciones tiene carácter
        orientativo y no sustituye la de los servicios sociales ni la de la Administración competente.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">6. Responsabilidad</h2>
      <p>
        El titular no se responsabiliza de los daños derivados de un uso incorrecto del sitio, ni del
        contenido de páginas de terceros a las que se enlaza. Los enlaces externos se ofrecen como
        recurso y su contenido no es responsabilidad del titular.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">7. Protección de datos</h2>
      <p>
        El tratamiento de los datos personales que se recogen a través de esta web se explica en la{" "}
        <a href="/privacidad" className="underline">política de privacidad</a>, y el uso de cookies y
        tecnologías similares, en la <a href="/cookies" className="underline">política de cookies</a>.
      </p>

      <h2 className="text-xl font-bold text-[#1B3A6B]">8. Legislación aplicable</h2>
      <p>
        La relación entre el titular y la persona usuaria se rige por la legislación española. Para
        cualquier controversia, las partes se someten a los juzgados y tribunales de Alcalá de
        Henares, salvo que la normativa de consumo establezca otro fuero.
      </p>
      <p>
        Si eres consumidor, puedes acudir a la Junta Arbitral de Consumo de tu municipio. La Comisión
        Europea ofrece además una plataforma de resolución de litigios en línea.
      </p>
    </LegalLayout>
  );
}
