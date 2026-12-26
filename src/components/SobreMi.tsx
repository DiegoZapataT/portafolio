import Image from "next/image";

export default function SobreMi() {
  return (
    <section id="sobre" className="overflow-hidden bg-violeta">
      <div className="mx-auto flex max-w-[1160px] flex-col gap-12 px-6 py-[104px] lg:flex-row lg:items-center lg:gap-[72px]">
        <Image
          src="/diego-banca.jpg"
          alt="Diego sentado en una banca bajo un árbol, mirando hacia un lado"
          width={1326}
          height={1408}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="aspect-square w-full object-cover object-[50%_40%] shadow-[-14px_-14px_70px_rgb(112_138_224/0.42),14px_14px_70px_rgb(194_64_95/0.38)] outline-1 outline-[#8f9be0]/50 lg:w-[54%]"
        />

        <div className="flex-1 space-y-4 text-lg leading-relaxed text-[#dad7ea]">
          <h2 className="mb-6 font-titulo text-[clamp(48px,7vw,88px)] leading-[0.95] font-extrabold text-luz uppercase">
            Sobre mí
          </h2>
          <p>
            Soy ingeniero civil informático, titulado de la Universidad
            Católica de Temuco. En NTT DATA soy consultor y desarrollador full
            stack: desarrollo y doy soporte a tiendas Magento con Vue,
            JavaScript y PHP.
          </p>
          <p>
            Antes trabajé en Vinculamos, con React y Laravel, en una plataforma
            usada por varias universidades.
          </p>
          <p>
            Fuera del código me apasionan el tatuaje y la fotografía, y casi
            siempre tengo metalcore sonando.
          </p>
        </div>
      </div>
    </section>
  );
}