const PERKS = [
  { n: "01", title: "Feito sob encomenda", text: "Cada peça é produzida depois do seu pedido, sem estoque parado." },
  { n: "02", title: "Estampa exclusiva", text: "Artes autorais sobre contato, sinais e visitantes de outros mundos." },
  { n: "03", title: "Algodão premium", text: "Tecido macio e confortável para usar o dia inteiro." },
  { n: "04", title: "Envio para o Brasil", text: "Enviamos para todo o país, com acompanhamento do pedido." },
];

export function Perks() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PERKS.map((p) => (
          <div key={p.n} className="hud p-6">
            <span className="font-display text-sm text-neon">{p.n}</span>
            <h3 className="mt-3 text-base font-bold">{p.title}</h3>
            <p className="mt-2 text-muted">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
