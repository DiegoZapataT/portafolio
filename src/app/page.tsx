import Contacto from "@/components/Contacto";
import Portada from "@/components/Portada";
import Proyectos from "@/components/Proyectos";
import SobreMi from "@/components/SobreMi";

export default function Home() {
  return (
    <>
      <main>
        <Portada />
        <Proyectos />
        <SobreMi />
      </main>
      <Contacto />
    </>
  );
}