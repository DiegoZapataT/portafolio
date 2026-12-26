import { ventanas, type Ventana } from "@/data/ventanas";

// Ámbar para encender y el tono del edificio para apagar
const colores = {
  fondo: { luz: "#e0a05e", sombra: "#3b2c5c" },
  frente: { luz: "#f0b26b", sombra: "#571f3b" },
  apagada: { luz: "#f0b26b", sombra: "#14112a" },
};

type Props = {
  ciudad: keyof typeof ventanas;
};

export default function Luces({ ciudad }: Props) {
  const { seEncienden, seApagan } = ventanas[ciudad];
  const { luz, sombra } = colores[ciudad];
  const clase = ciudad === "apagada" ? "ventana-insomne" : "ventana";

  function dibujar(lista: Ventana[], color: string) {
    return lista.map(([x, y, ancho, alto], i) => (
      <rect
        key={`${x}-${y}`}
        x={x}
        y={y}
        width={ancho}
        height={alto}
        fill={color}
        className={clase}
        style={{
          // Cada ventana lleva su propio ritmo, para que no cambien juntas
          animationDuration: `${18 + ((i * 7) % 19)}s`,
          animationDelay: `${-((i * 11) % 37)}s`,
        }}
      />
    ));
  }

  return (
    <svg
      aria-hidden="true"
      width={2560}
      height={300}
      className="pointer-events-none absolute bottom-0 left-1/2 -ml-[1280px] max-w-none"
    >
      {dibujar(seEncienden, luz)}
      {dibujar(seApagan, sombra)}
    </svg>
  );
}