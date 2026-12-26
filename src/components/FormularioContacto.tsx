"use client";

import { useActionState } from "react";
import { enviarMensaje, type EstadoFormulario } from "@/app/acciones";

const inicial: EstadoFormulario = { tipo: "inicial", mensaje: "" };

const campo =
  "mt-1 block w-full border border-[#6f6a94] bg-violeta px-4 py-3 text-luz focus:border-ambar focus:outline-2 focus:outline-ambar";

export default function FormularioContacto() {
  const [estado, accion, enviando] = useActionState(enviarMensaje, inicial);

  if (estado.tipo === "enviado") {
    return (
      <p role="status" className="text-2xl font-bold text-ambar">
        {estado.mensaje}
      </p>
    );
  }

  return (
    <form action={accion} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          Nombre
          <input
            name="nombre"
            autoComplete="name"
            required
            maxLength={100}
            defaultValue={estado.valores?.nombre}
            className={campo}
          />
        </label>
        <label className="block">
          Correo
          <input
            name="correo"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            defaultValue={estado.valores?.correo}
            className={campo}
          />
        </label>
      </div>

      <label className="block">
        Mensaje
        <textarea
          name="texto"
          rows={5}
          required
          maxLength={3000}
          defaultValue={estado.valores?.texto}
          className={campo}
        />
      </label>

      {/* Campo trampa para bots */}
      <div className="hidden" aria-hidden="true">
        <input name="sitio" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={enviando}
          className="cursor-pointer bg-ambar px-7 py-3 font-bold text-noche transition-colors hover:bg-luz disabled:cursor-wait disabled:opacity-60"
        >
          {enviando ? "Enviando…" : "Enviar mensaje"}
        </button>
        <p role="alert" className="text-[#ff9db0]">
          {estado.mensaje}
        </p>
      </div>
    </form>
  );
}