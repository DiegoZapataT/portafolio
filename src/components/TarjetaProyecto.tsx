import Image from "next/image";
import Link from "next/link";
import type { Proyecto } from "@/data/proyectos";

type Props = {
  proyecto: Proyecto;
  invertida: boolean;
};

export default function TarjetaProyecto({ proyecto, invertida }: Props) {
  return (
    <article
      className={`group relative flex flex-col gap-7 lg:items-center lg:gap-14 ${
        invertida ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      <div className="overflow-hidden shadow-[-12px_-12px_60px_rgb(138_104_214/0.4),12px_12px_60px_rgb(224_84_124/0.32)] outline-2 outline-offset-4 outline-transparent transition duration-500 group-focus-within:outline-ambar group-hover:shadow-[0_0_30px_rgb(240_178_107/0.3),0_0_80px_rgb(240_178_107/0.32)] group-hover:outline-ambar lg:w-[52%]">
        <Image
          src={proyecto.imagen}
          alt={proyecto.textoImagen}
          width={640}
          height={400}
          className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.07] group-hover:-rotate-1 motion-reduce:transform-none motion-reduce:transition-none"
        />
      </div>

      <div className="flex-1">
        <p className="mb-2 text-ambar">{proyecto.estado}</p>
        <h3 className="mb-3.5 font-titulo text-[60px] leading-[0.95] font-extrabold uppercase">
          <Link
            href={`/proyectos/${proyecto.slug}`}
            className="outline-none transition-colors duration-300 group-hover:text-ambar after:absolute after:inset-0"
          >
            {proyecto.nombre}
          </Link>
        </h3>
        <p className="mb-4 text-lg leading-relaxed text-[#eadde4]">
          {proyecto.descripcion}
        </p>
        <p className="text-[#cdb4c2]">
          {proyecto.tecnologias.map((t) => t.nombre).join(", ")}
        </p>
        <p
          aria-hidden="true"
          className="mt-4 underline underline-offset-[6px] group-hover:text-ambar"
        >
          Ver proyecto
        </p>
      </div>
    </article>
  );
}