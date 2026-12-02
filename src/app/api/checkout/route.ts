import { NextResponse } from "next/server";
import { client, Preference } from "@/lib/mercadopago";
import { findVariant } from "@/data/products";
import { MAX_QTY_PER_LINE, parseCustomId } from "@/data/customize";

interface Resolved {
  id: string;
  title: string;
  quantity: number;
  unit_price: number;
  stockKey: string;
  stock: string | number;
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const incoming: unknown[] = Array.isArray(body?.items) ? body.items : [];

    if (incoming.length === 0 || incoming.length > 20) {
      return NextResponse.json({ error: "Itens inválidos" }, { status: 400 });
    }

    // Só aceitamos identificador e quantidade. Preço, nome e estoque vêm sempre do catálogo do servidor.
    const wanted = new Map<string, number>();
    for (const raw of incoming) {
      const { variantId, quantity } = (raw ?? {}) as { variantId?: unknown; quantity?: unknown };
      const qty = Number(quantity);
      if (typeof variantId !== "string" || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY_PER_LINE) {
        return NextResponse.json({ error: "Itens inválidos" }, { status: 400 });
      }
      wanted.set(variantId, (wanted.get(variantId) ?? 0) + qty);
    }

    const resolved: Resolved[] = [];
    for (const [variantId, quantity] of wanted) {
      if (variantId.startsWith("custom:")) {
        const custom = parseCustomId(variantId);
        if (!custom || !custom.product.available) {
          return NextResponse.json({ error: "Camiseta personalizada inválida ou indisponível" }, { status: 400 });
        }
        const { product, variant, stamp, shirtColor, position } = custom;
        resolved.push({
          id: variantId,
          title: `${product.name} (${variant.size}) - ${stamp.name}, camiseta ${shirtColor}, ${position}`,
          quantity,
          unit_price: product.price,
          stockKey: `${product.id}:${variant.size}`,
          stock: variant.stock,
        });
        continue;
      }

      const found = findVariant(variantId);
      if (!found || !found.product.available) {
        return NextResponse.json({ error: "Produto indisponível" }, { status: 400 });
      }
      resolved.push({
        id: variantId,
        title: `${found.product.name} (${found.variant.size})`,
        quantity,
        unit_price: found.product.price,
        stockKey: `${found.product.id}:${found.variant.size}`,
        stock: found.variant.stock,
      });
    }

    // O estoque vale por modelo e tamanho, somando todas as estampas escolhidas.
    const demand = new Map<string, number>();
    for (const r of resolved) demand.set(r.stockKey, (demand.get(r.stockKey) ?? 0) + r.quantity);
    for (const r of resolved) {
      if ((demand.get(r.stockKey) ?? 0) > Number(r.stock)) {
        return NextResponse.json({ error: `${r.title.split(" - ")[0]} não tem estoque suficiente` }, { status: 409 });
      }
    }

    const items = resolved.map((r) => ({
      id: r.id,
      title: r.title,
      quantity: r.quantity,
      unit_price: r.unit_price,
      currency_id: "BRL",
    }));

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || new URL(req.url).origin;
    const preference = new Preference(client);
    const result = await preference.create({
      body: {
        items,
        back_urls: {
          success: `${baseUrl}/confirmacao`,
          failure: `${baseUrl}/carrinho`,
          pending: `${baseUrl}/confirmacao`,
        },
        auto_return: "approved",
      },
    });

    return NextResponse.json({ init_point: result.init_point });
  } catch (err) {
    console.error("Erro ao criar pagamento Mercado Pago:", err);
    return NextResponse.json({ error: "Erro ao criar pagamento" }, { status: 500 });
  }
}
