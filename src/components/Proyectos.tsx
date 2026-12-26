import { proyectos } from "@/data/proyectos";
import TarjetaProyecto from "./TarjetaProyecto";

export default function Proyectos() {
  return (
    <section id="proyectos" className="bg-burdeo">
      <div className="mx-auto max-w-[1160px] px-6 pt-[72px] pb-[120px]">
        <h2 className="mb-12 font-titulo text-[clamp(48px,7vw,88px)] leading-[0.95] font-extrabold uppercase">
          Proyectos
        </h2>

        <div className="flex flex-col gap-[72px]">
          {proyectos.map((proyecto, indice) => (
            <TarjetaProyecto
              key={proyecto.nombre}
              proyecto={proyecto}
              invertida={indice % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}