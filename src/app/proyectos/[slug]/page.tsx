import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { proyectos } from "@/data/proyectos";

type Props = {
  params: Promise<{ slug: string }>;
};

// La página ya queda lista al compilar: no necesita pantalla de carga
export const instant = false;

// Crea una página por cada proyecto al compilar
export function generateStaticParams() {
  return proyectos.map((proyecto) => ({ slug: proyecto.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = proyectos.find((p) => p.slug === slug);
  if (!proyecto) return {};

  return {
    title: `${proyecto.nombre} | Diego Zapata Tirapegui`,
    description: proyecto.descripcion,
    alternates: { canonical: `/proyectos/${slug}` },
  };
}

const subtitulo =
  "mb-5 font-titulo text-[40px] leading-none font-extrabold uppercase";

export default async function PaginaProyecto({ params }: Props) {
  const { slug } = await params;
  const proyecto = proyectos.find((p) => p.slug === slug);
  if (!proyecto) notFound();

  return (
    <main className="min-h-screen bg-burdeo">
      <div className="mx-auto max-w-[1160px] px-6 pt-6 pb-[120px]">
        <Link
          href="/#proyectos"
          className="inline-block leading-[44px] underline underline-offset-[6px] hover:text-ambar"
        >
          Volver a proyectos
        </Link>

        <header className="mt-10 mb-12">
          <p className="mb-2 text-ambar">{proyecto.estado}</p>
          <h1 className="mb-6 font-titulo text-[clamp(72px,14vw,176px)] leading-[0.85] font-extrabold uppercase">
            {proyecto.nombre}
          </h1>
          <p className="max-w-[640px] text-xl leading-relaxed text-[#eadde4]">
            {proyecto.descripcion}
          </p>

          {(proyecto.demo || proyecto.github) && (
            <div className="mt-6 flex gap-6 leading-[44px] underline underline-offset-[6px]">
              {proyecto.demo && (
                <a href={proyecto.demo} className="hover:text-ambar">
                  Ver demo
                </a>
              )}
              {proyecto.github && (
                <a href={proyecto.github} className="hover:text-ambar">
                  Código en GitHub
                </a>
              )}
            </div>
          )}
        </header>

        <Image
          src={proyecto.imagen}
          alt={proyecto.textoImagen}
          width={640}
          height={400}
          preload
          className="mb-20 h-auto w-full"
        />

        <div className="grid gap-16 text-lg leading-relaxed text-[#eadde4] lg:grid-cols-2">
          <section>
            <h2 className={`${subtitulo} text-luz`}>El problema</h2>
            <p>{proyecto.problema}</p>
          </section>

          <section>
            <h2 className={`${subtitulo} text-luz`}>Qué hace</h2>
            <ul className="list-disc space-y-2 pl-5 marker:text-ambar">
              {proyecto.funciones.map((funcion) => (
                <li key={funcion}>{funcion}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-20">
          <h2 className={subtitulo}>Tecnologías</h2>
          <dl>
            {proyecto.tecnologias.map((tecnologia) => (
              <div
                key={tecnologia.nombre}
                className="grid gap-x-8 border-t border-[#6b3a50] py-4 sm:grid-cols-[200px_1fr]"
              >
                <dt className="font-bold">{tecnologia.nombre}</dt>
                <dd className="text-[#eadde4]">{tecnologia.uso}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}