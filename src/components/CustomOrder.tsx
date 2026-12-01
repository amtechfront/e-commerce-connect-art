const STEPS = [
  { n: "1", title: "Escolha a arte", text: "Fale com a gente pelo WhatsApp e conte a ideia ou escolha uma das estampas da coleção." },
  { n: "2", title: "Aprove o mockup", text: "Você recebe uma prévia da camiseta e pede os ajustes antes de produzirmos." },
  { n: "3", title: "Receba em casa", text: "Com a arte aprovada, produzimos e enviamos para o seu endereço." },
];

export function CustomOrder() {
  return (
    <section id="encomenda" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="glow-text text-3xl font-extrabold sm:text-4xl">Sob encomenda</h2>
      <p className="mt-3 max-w-lg text-xl text-muted">Quer uma estampa só sua? Funciona em três passos.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {STEPS.map((s) => (
          <div key={s.n} className="hud p-7">
            <span className="font-display text-4xl font-extrabold text-alien drop-shadow-[0_0_12px_#8a4dff]">{s.n}</span>
            <h3 className="mt-4 text-base font-bold">{s.title}</h3>
            <p className="mt-2 text-muted">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
