import Link from "next/link";
import { Shirt } from "@/components/Shirt";
import { AlienHead } from "@/components/AlienHead";

const TRUST = ["Pix ou cartão", "Feita sob encomenda", "Envio para todo o Brasil"];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="floor" aria-hidden="true" />
      <div className="fly" aria-hidden="true">
        <svg viewBox="0 0 120 60" className="w-full overflow-visible">
          <path d="M48 46L38 60H82L72 46Z" fill="#4df3ff" fillOpacity=".25" />
          <path d="M40 28Q60 0 80 28Z" fill="#4df3ff" fillOpacity=".85" />
          <ellipse cx="60" cy="32" rx="56" ry="12" fill="#b4c2d6" />
          <ellipse cx="60" cy="37" rx="52" ry="8" fill="#3a2a6b" fillOpacity=".7" />
          {[20, 40, 60, 80, 100].map((x) => (
            <circle key={x} className="blink" cx={x} cy={36} r="2.8" fill="#ff4de0" />
          ))}
        </svg>
      </div>
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div className="fade-up">
          <p className="mb-4 text-lg font-semibold text-neon">Camisetas psicodélicas sob encomenda</p>
          <div className="flex items-center gap-3 sm:gap-6">
            <h1 className="text-balance text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Arte que você veste.
              <br />
              <span className="glow-text">Conectada a você.</span>
            </h1>
            <AlienHead className="shrink-0" />
          </div>
          <p className="mt-6 max-w-lg text-xl leading-snug text-muted">
            Escolha a camiseta, a estampa, a cor e a posição. A gente produz a sua e envia para o seu endereço.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="#disponiveis" className="neon-btn">Escolher a minha camiseta</Link>
            <Link href="#como-funciona" className="ghost-btn">Como funciona</Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-muted">
            {TRUST.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-neon">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-md place-items-center" aria-hidden="true" style={{ transitionDelay: '100ms' }}>
          <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgba(138,77,255,0.5),transparent_72%)]" />
          <svg viewBox="0 0 520 520" className="absolute inset-0 h-full w-full" style={{ filter: "drop-shadow(0 0 8px #4df3ff)" }}>
            <circle cx="260" cy="260" r="246" fill="none" stroke="#4df3ff" strokeWidth="1.5" />
            <circle className="spin" cx="260" cy="260" r="222" fill="none" stroke="#8a4dff" strokeWidth="3" strokeDasharray="4 18" />
            <circle cx="260" cy="260" r="190" fill="none" stroke="#4df3ff" strokeOpacity=".5" />
          </svg>
          <Shirt art="head" base="#1b3350" ink="#4df3ff" className="relative w-[66%] fade-up" />
        </div>
      </div>
    </section>
  );
}
