import FormularioContacto from "./FormularioContacto";
import Luces from "./Luces";

const correo = "diego.tirapegui22@gmail.com";

const redes = [
  { nombre: "GitHub", url: "https://github.com/DiegoZapataT" },
  {
    nombre: "LinkedIn",
    url: "https://www.linkedin.com/in/diego-zapata-tirapegui/",
  },
];

export default function Contacto() {
  return (
    <footer
      id="contacto"
      className="relative overflow-hidden bg-noche bg-[url(/ciudad-apagada.svg)] bg-bottom bg-repeat-x pb-[290px]"
    >
      <Luces ciudad="apagada" />
      <div className="mx-auto max-w-[1160px] px-6 pt-[104px]">
        <h2 className="mb-12 font-titulo text-[clamp(52px,15vw,200px)] leading-[0.85] font-extrabold uppercase">
          Conversemos
        </h2>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-[72px]">
          <div>
            <p className="mb-4 text-lg leading-relaxed text-[#d5d7ea]">
              ¿Tienes una oferta, un proyecto o una pregunta? Escríbeme por
              aquí o directo a mi correo.
            </p>
            <div className="leading-[44px] underline underline-offset-[6px]">
              <a
                href={`mailto:${correo}`}
                className="text-lg font-bold hover:text-ambar"
              >
                {correo}
              </a>
              <div className="flex gap-8">
                {redes.map((red) => (
                  <a
                    key={red.nombre}
                    href={red.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-ambar"
                  >
                    {red.nombre}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <FormularioContacto />
        </div>
      </div>
    </footer>
  );
}