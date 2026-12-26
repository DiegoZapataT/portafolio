"use server";

import { Resend } from "resend";

export type EstadoFormulario = {
  tipo: "inicial" | "error" | "enviado";
  mensaje: string;
  valores?: { nombre: string; correo: string; texto: string };
};

export async function enviarMensaje(
  _anterior: EstadoFormulario,
  datos: FormData,
): Promise<EstadoFormulario> {
  // Campo trampa: una persona no lo ve, un bot suele llenarlo
  if (datos.get("sitio")) {
    return { tipo: "enviado", mensaje: "¡Gracias! Te respondo pronto." };
  }

  const valores = {
    nombre: String(datos.get("nombre") ?? "").trim(),
    correo: String(datos.get("correo") ?? "").trim(),
    texto: String(datos.get("texto") ?? "").trim(),
  };

  if (!valores.nombre || !valores.texto) {
    return { tipo: "error", mensaje: "Falta tu nombre o el mensaje.", valores };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valores.correo)) {
    return { tipo: "error", mensaje: "Revisa tu correo, parece incompleto.", valores };
  }
  if (
    valores.nombre.length > 100 ||
    valores.correo.length > 200 ||
    valores.texto.length > 3000
  ) {
    return { tipo: "error", mensaje: "El mensaje es demasiado largo.", valores };
  }

  const fallo: EstadoFormulario = {
    tipo: "error",
    mensaje: "No se pudo enviar. Escríbeme directo al correo.",
    valores,
  };

  const clave = process.env.RESEND_API_KEY;
  const destino = process.env.CORREO_DESTINO;
  if (!clave || !destino) {
    console.error("Falta RESEND_API_KEY o CORREO_DESTINO");
    return fallo;
  }

  try {
    const { error } = await new Resend(clave).emails.send({
      from: "Portafolio <onboarding@resend.dev>",
      to: destino,
      replyTo: valores.correo,
      subject: "Nuevo mensaje desde el portafolio",
      text: `${valores.nombre} (${valores.correo}) escribió:\n\n${valores.texto}`,
    });
    if (error) {
      console.error(error);
      return fallo;
    }
  } catch (error) {
    console.error(error);
    return fallo;
  }

  return { tipo: "enviado", mensaje: "¡Gracias! Te respondo pronto." };
}