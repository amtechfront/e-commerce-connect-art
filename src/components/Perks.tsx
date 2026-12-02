const PERKS = [
  { title: "Feita sob encomenda", text: "Cada peça é produzida depois do seu pedido." },
  { title: "Estampa exclusiva", text: "Artes autorais sobre contato, sinais e visitantes." },
  { title: "Algodão premium", text: "Tecido macio para usar o dia inteiro." },
  { title: "Envio para o Brasil", text: "Enviamos para todo o país." },
];

export function Perks({ className }: { className?: string }) {
  return (
    <section aria-label="Diferenciais" className={`mx-auto max-w-6xl px-5 pb-6 sm:px-6 ${className ?? ''}`}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PERKS.map((p) => (
          <li key={p.title} className="border-l-2 border-neon/50 pl-4">
            <h3 className="text-sm font-bold">{p.title}</h3>
            <p className="mt-1 text-muted">{p.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
