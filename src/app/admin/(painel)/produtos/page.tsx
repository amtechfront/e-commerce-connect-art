import { updateProductAction } from "@/app/admin/actions";
import { getProducts } from "@/lib/catalog";

export default async function ProdutosPage({ searchParams }: { searchParams: Promise<{ salvo?: string; erro?: string }> }) {
  const { salvo, erro } = await searchParams;
  const products = await getProducts();

  return (
    <>
      <h1 className="text-2xl font-extrabold">Produtos</h1>
      <p className="mt-2 text-xl text-muted">Preço, disponibilidade e estoque de cada modelo. As mudanças aparecem na loja na hora.</p>
      {erro && <p role="alert" className="alert mt-6">Confira os valores: o preço precisa ser maior que zero e o estoque não pode ser negativo.</p>}

      <div className="mt-6 space-y-5">
        {products.map((p) => (
          <form key={p.id} action={updateProductAction} className="hud p-5">
            <input type="hidden" name="id" value={p.id} />
            <h2 className="text-base font-bold">{p.name}</h2>
            {salvo === p.id && <p role="status" className="alert alert-ok mt-3">Salvo.</p>}
            <div className="mt-4 grid items-end gap-4 sm:grid-cols-[8rem_repeat(4,5rem)_auto]">
              <div>
                <label htmlFor={`price-${p.id}`} className="text-muted">Preço (R$)</label>
                <input id={`price-${p.id}`} name="price" inputMode="decimal" defaultValue={p.price.toFixed(2).replace(".", ",")} className="input mt-1" required />
              </div>
              {p.variants.map((v) => (
                <div key={v.id}>
                  <label htmlFor={`stock-${v.id}`} className="text-muted">Estoque {v.size}</label>
                  <input id={`stock-${v.id}`} name={`stock_${v.size}`} type="number" min={0} defaultValue={v.stock} className="input mt-1" required />
                </div>
              ))}
              <label className="flex min-h-11 items-center gap-2">
                <input type="checkbox" name="available" defaultChecked={p.available} className="input" />
                À venda
              </label>
            </div>
            <button type="submit" className="neon-btn mt-5">Salvar</button>
          </form>
        ))}
      </div>
    </>
  );
}
