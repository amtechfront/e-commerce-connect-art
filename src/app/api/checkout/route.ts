import { NextResponse } from "next/server";
import { client, Preference } from "@/lib/mercadopago";
import { findVariant, getProductBySlug, products } from "@/data/products";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    const incoming: unknown[] = Array.isArray(body?.items) ? body.items : [];

    if (incoming.length === 0 || incoming.length > 20) {
      return NextResponse.json({ error: "Itens inválidos" }, { status: 400 });
    }

    // Preço, nome e estoque vêm sempre do catálogo do servidor, nunca do navegador.
    const wanted = new Map<string, { quantity: number; productId?: string; size?: string; customization?: unknown }>();
    for (const raw of incoming) {
      const { variantId, quantity, productId, size, customization } = (raw ?? {}) as {
        variantId?: unknown;
        quantity?: unknown;
        productId?: string;
        size?: string;
        customization?: unknown;
      };
      const qty = Number(quantity);
      if (typeof variantId !== "string" || !Number.isInteger(qty) || qty < 1) {
        return NextResponse.json({ error: "Itens inválidos" }, { status: 400 });
      }
      const existing = wanted.get(variantId);
      if (existing) {
        existing.quantity += qty;
      } else {
        wanted.set(variantId, { quantity: qty, productId, size, customization });
      }
    }

    const items = [];
    for (const [variantId, { quantity, productId, size, customization }] of wanted) {
      // Itens customizados têm variantId sintético; buscar produto por productId.
      let product;
      let variant;
      let unitPrice: number;
      let title: string;

      const foundVariant = findVariant(variantId);
      if (foundVariant) {
        // Item comum do catálogo
        product = foundVariant.product;
        variant = foundVariant.variant;
        if (!product.available) {
          return NextResponse.json({ error: "Produto indisponível" }, { status: 400 });
        }
        if (quantity > variant.stock) {
          return NextResponse.json(
            { error: `${product.name} (${variant.size}) não tem estoque suficiente` },
            { status: 409 }
          );
        }
        unitPrice = product.price;
        title = `${product.name} (${variant.size})`;
      } else if (productId) {
        // Item customizado: variantId sintético
        product = getProductBySlug(productId) || products.find((p) => p.id === productId);
        if (!product || !product.available) {
          return NextResponse.json({ error: "Produto indisponível" }, { status: 400 });
        }
        const chosenSize = size || "M";
        unitPrice = product.price;
        if (customization && typeof customization === "object") {
          const cust = customization as { position?: string; stampName?: string; shirtColor?: string };
          if (cust.position === "frente-e-costas") {
            unitPrice += 15;
          }
          title = `${product.name} (${chosenSize}) — ${cust.stampName ?? "—"} / ${cust.shirtColor ?? "—"} / ${cust.position ?? "—"}`;
        } else {
          title = `${product.name} (${chosenSize})`;
        }
      } else {
        return NextResponse.json({ error: "Item inválido" }, { status: 400 });
      }

      items.push({
        id: variantId,
        title,
        quantity,
        unit_price: unitPrice,
        currency_id: "BRL",
      });
    }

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
