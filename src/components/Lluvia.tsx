const ANCHO = 3200;
const ALTO = 1200;

function crearGotas(cantidad: number, minimo: number, maximo: number) {
    let dibujo = "";

    for (let i = 0; i < cantidad; i++) {
        const x = Math.floor(Math.random() * ANCHO);
        const y = Math.floor(Math.random() * ALTO);
        const largo = Math.round(minimo + Math.random() * (maximo - minimo));
        const linea = `l${-largo / 5} ${largo}`;

        //Cada gota va dos veces para que la animacion no posea ningun corte
        dibujo += `M${x} ${y}${linea}`;
        dibujo += `M${x - 240} ${y + ALTO}${linea}`;
        
    }
    return dibujo;
}

const capas = [
    { clase: "lluvia-lejos", gotas: crearGotas(230, 12, 30), grosor: 1, opacidad: 0.28 },
    { clase: "lluvia-cerca", gotas: crearGotas(90, 45, 90), grosor: 1.5, opacidad: 0.42 },
]

export default function Lluvia() {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {capas.map((capa) => (
            <svg
              key={capa.clase}
              width={ANCHO}
              height={ALTO * 2}
              className={`${capa.clase} absolute top-0 left-1/2 -ml-[1600px] max-w-none`}
            >
              <path
                d={capa.gotas}
                stroke="#b4bce0"
                strokeWidth={capa.grosor}
                opacity={capa.opacidad}
              />
            </svg>
          ))}
        </div>
    );
}

