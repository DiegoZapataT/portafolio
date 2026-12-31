export type Proyecto = {
  slug: string;
  nombre: string;
  estado: "En construcción" | "Publicado";
  descripcion: string;
  problema: string;
  funciones: string[];
  tecnologias: { nombre: string; uso: string }[];
  imagen: string;
  textoImagen: string;
  github?: string;
  demo?: string;
};

export const proyectos: Proyecto[] = [
  {
    slug: "flash",
    nombre: "Flash",
    estado: "En construcción",
    descripcion:
      "Una plataforma para tatuadores: galería por estilo, formulario para contar tu idea y un panel privado para el artista.",
    problema:
      "Pedir una hora para tatuarse suele ser una conversación larga por mensajes: referencias, tamaño, zona, fechas. Flash junta todo eso en una sola solicitud, para que el artista decida con la información completa.",
    funciones: [
      "Galería de diseños filtrada por estilo",
      "Envío de ideas con zona del cuerpo y tamaño",
      "Panel privado para aceptar, agendar o rechazar con motivo",
    ],
    tecnologias: [
      { nombre: "Next.js", uso: "Galería, solicitud de hora y panel" },
      { nombre: "TypeScript", uso: "Mismo lenguaje en la página y en la API" },
      { nombre: "NestJS", uso: "API, login y permisos" },
      { nombre: "PostgreSQL", uso: "Artistas, trabajos y solicitudes" },
      { nombre: "Docker", uso: "Levantar todo el proyecto con un comando" },
    ],
    imagen: "/proyectos/flash.svg",
    textoImagen: "Lámina de tatuajes con una daga, una vela, un ojo y una luna",
    github: "https://github.com/DiegoZapataT/flash-tattoo",
    demo: "https://flash-tattoo-web.vercel.app",
  },
  {
    slug: "penumbra",
    nombre: "Penumbra",
    estado: "En construcción",
    descripcion:
      "Un buscador de películas por atmósfera. Escribes «lluvia, neón, tres de la mañana» y encuentra qué ver esta noche.",
    problema:
      "Los buscadores piden un título, un género o un actor. Pero muchas veces uno solo sabe qué ambiente quiere. Penumbra busca por significado, no por palabras exactas.",
    funciones: [
      "Búsqueda escrita con tus propias palabras",
      "Recomendaciones con una explicación de por qué calzan",
      "Lista de películas guardadas para después",
    ],
    tecnologias: [
      { nombre: "Next.js", uso: "Buscador y resultados" },
      { nombre: "TypeScript", uso: "Datos de películas con tipos claros" },
      { nombre: "PostgreSQL", uso: "Películas y búsqueda por similitud" },
      { nombre: "API de OpenAI", uso: "Entender la atmósfera que describes" },
    ],
    imagen: "/proyectos/penumbra.svg",
    textoImagen: "Pantalla de cine encendida en una sala casi vacía",
  },
  {
    slug: "revelado",
    nombre: "Revelado",
    estado: "En construcción",
    descripcion:
      "Subes una foto y te entrega un tema oscuro completo para tu web, con contraste revisado y código listo para copiar.",
    problema:
      "Sacar colores de una foto es fácil. Lo difícil es que después el texto se lea bien. Revelado arma la paleta y corrige los colores que no tienen contraste suficiente.",
    funciones: [
      "Paleta creada a partir de tu foto",
      "Revisión automática de contraste",
      "Vista previa y código CSS para copiar",
    ],
    tecnologias: [
      { nombre: "Vue", uso: "Interfaz y vista previa" },
      { nombre: "TypeScript", uso: "Cálculos de color y contraste" },
      { nombre: "Canvas", uso: "Leer los colores sin subir la foto a un servidor" },
      { nombre: "Sass", uso: "Estilos de la aplicación" },
    ],
    imagen: "/proyectos/revelado.svg",
    textoImagen: "Fotos colgadas a secar en un cuarto oscuro",
  },
];