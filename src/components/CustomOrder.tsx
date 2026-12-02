const STEPS = [
  { n: "1", title: "Escolha a camiseta", text: "Veja a coleção e abra o modelo que mais gostou." },
  { n: "2", title: "Monte do seu jeito", text: "Escolha o tamanho, a cor da camiseta, a estampa e se ela vai na frente ou nas costas. A prévia muda na hora." },
  { n: "3", title: "Pague e receba em casa", text: "Pague com Pix ou cartão pelo Mercado Pago. Depois produzimos a sua peça e enviamos." },
];

export function CustomOrder({ className }: { className?: string }) {
  return (
    <section id="como-funciona" className={`mx-auto max-w-6xl px-5 py-14 sm:px-6 ${className ?? ''}`}>
      <h2 className="text-3xl font-extrabold sm:text-4xl">Como funciona</h2>
      <ol className="mt-8 grid gap-5 md:grid-cols-3">
        {STEPS.map((s) => (
          <li key={s.n} className="hud p-6">
            <span className="font-display text-4xl font-extrabold text-alien drop-shadow-[0_0_12px_#8a4dff]" aria-hidden="true">{s.n}</span>
            <h3 className="mt-3 text-base font-bold">{s.title}</h3>
            <p className="mt-2 text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
