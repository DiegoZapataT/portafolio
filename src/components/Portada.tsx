import Image from "next/image";
import Lluvia from "./Lluvia";
import Luces from "./Luces";
import Logo from "./Logo";

const enlaces = [
  { texto: "Proyectos", href: "#proyectos" },
  { texto: "Sobre mí", href: "#sobre" },
  { texto: "Contacto", href: "#contacto" },
];

export default function Portada() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-[52px]">
      {/* Cerro y edificios de atrás */}
      <div className="absolute inset-x-0 bottom-0 h-[420px] bg-[url(/ciudad-fondo.svg)] bg-bottom bg-repeat-x" />
      <Luces ciudad="fondo" />
      <Lluvia />

      <header className="relative z-10 mx-auto flex max-w-[1160px] flex-wrap justify-between gap-x-8 gap-y-2 p-6 leading-[44px]">
      <a href="#inicio" className="flex items-center gap-3 font-bold">
        <Logo />
        Diego Zapata Tirapegui
      </a>
        <nav className="flex gap-x-8">
          {enlaces.map((enlace) => (
            <a key={enlace.href} href={enlace.href} className="hover:text-ambar">
              {enlace.texto}
            </a>
          ))}
        </nav>
      </header>

      <div className="relative mx-auto flex max-w-[1160px] flex-col items-center gap-10 px-6 pt-10 lg:flex-row lg:items-start">
        <div className="relative z-10 w-full flex-1">
          <h1 className="mb-6 font-titulo text-[clamp(64px,10vw,132px)] leading-[0.88] font-extrabold uppercase">
            Código para cuando oscurece
          </h1>
          <p className="mb-2">Soy Diego, desarrollador fullstack enfocado en darkmode.</p>
          <p>
            <strong className="text-ambar">Frontend:</strong> React, Vue,
            Next.js, TypeScript
          </p>
          <p>
            <strong className="text-ambar">Backend:</strong> PHP, Laravel,
            Java, NestJS
          </p>
        </div>

        <div className="aro w-full max-w-[420px]">
          <Image
            src="/diego-espejo.jpg"
            alt="Diego con lentes y polera oscura, tomándose una foto frente al espejo"
            width={1053}
            height={1405}
            sizes="(min-width: 1024px) 420px, 90vw"
            preload
            className="aspect-[3/4] w-full rounded-[50%] object-cover brightness-[0.92] contrast-[1.08] grayscale"
          />
        </div>
      </div>

      {/* Edificios de adelante: tapan la parte de abajo de la foto */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px] bg-[url(/ciudad-frente.svg)] bg-bottom bg-repeat-x" />
      <Luces ciudad="frente" />
    </section>
  );
}