import { Etiqueta } from "../ui/Etiqueta";
import { ChipModulo } from "../ui/Chip";
import { MaquetaChat } from "../maquetas/MaquetaChat";
import { Maqueta } from "../maquetas/Marco";
import { Pendiente } from "../ui/Pendiente";
import { modulos } from "@/contenido/modulos";

export function Asistente() {
  const estado = modulos.find((m) => m.id === "asistente")!.estado;
  return (
    <section aria-labelledby="t-asistente" className="seccion bg-surface">
      <div className="contenedor grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6" data-rev>
          <div className="flex items-center gap-3">
            <Etiqueta>Asistente</Etiqueta>
            <ChipModulo estado={estado} />
          </div>
          <h2 id="t-asistente" className="mt-4">Preguntale al barrio como le preguntás a un amigo.</h2>
          <p className="mt-6 max-w-[36rem] text-[1.1rem] text-text-2">
            El vecino escribe como siempre: «¿cuánto debo?», «el portón no cierra». El asistente responde con los datos de su lote o carga el reclamo por él. Sin descargar nada y sin menús que aprender.
          </p>
          <p className="mt-6 border-t border-divider pt-4 text-[0.98rem] text-text-2">
            Hoy funciona con Telegram. WhatsApp, en camino. <Pendiente>confirmar fecha y política de WhatsApp antes de prometer</Pendiente>
          </p>
        </div>
        <div className="lg:col-span-6" data-rev style={{ ["--d" as string]: "80ms" }}>
          <Maqueta
            descripcion="Maqueta de una conversación: el vecino pregunta cuánto debe y el asistente responde con su saldo; luego avisa que el portón no cierra y el asistente carga el reclamo número 31."
            rotulo="Datos de ejemplo · Barrio Los Ceibos (demo)"
            className="mx-auto max-w-[340px]"
          >
            <MaquetaChat />
          </Maqueta>
        </div>
      </div>
    </section>
  );
}
