import Link from "next/link";
import { Shirt } from "@/components/Shirt";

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
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-3 text-lg text-neon">
            <span className="h-2.5 w-2.5 rounded-full bg-neon shadow-[0_0_12px_#4df3ff,0_0_30px_#4df3ff]" />
            Sinal recebido, feito sob encomenda
          </p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
            Arte que você veste.
            <br />
            <span className="glow-text">Conectada a você.</span>
          </h1>
          <p className="mt-6 max-w-md text-xl leading-snug text-muted">
            Camisetas psicodélicas com estampas exclusivas, feitas sob encomenda em algodão premium. Escolha uma arte e receba em casa.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <Link href="#disponiveis" className="neon-btn">Ver coleção</Link>
            <Link href="#encomenda" className="ghost-btn">Pedir a minha</Link>
          </div>
        </div>
        <div className="relative mx-auto grid aspect-square w-full max-w-md place-items-center">
          <div className="absolute inset-[6%] rounded-full bg-[radial-gradient(closest-side,rgba(138,77,255,0.55),transparent_72%)]" />
          <svg viewBox="0 0 520 520" aria-hidden="true" className="absolute inset-0 h-full w-full" style={{ filter: "drop-shadow(0 0 8px #4df3ff)" }}>
            <circle cx="260" cy="260" r="246" fill="none" stroke="#4df3ff" strokeWidth="1.5" />
            <circle className="spin" cx="260" cy="260" r="222" fill="none" stroke="#8a4dff" strokeWidth="3" strokeDasharray="4 18" />
            <circle cx="260" cy="260" r="190" fill="none" stroke="#4df3ff" strokeOpacity=".5" />
          </svg>
          <Shirt art="head" base="#0b1624" ink="#4df3ff" className="relative w-[66%]" />
        </div>
      </div>
    </section>
  );
}
