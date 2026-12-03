import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { CatalogProvider } from "@/components/CatalogProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getProducts, getStamps } from "@/lib/catalog";

// O catálogo vem do banco e muda pelo painel, então a página não pode ficar guardada pronta.
export const dynamic = "force-dynamic";

const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron", weight: ["500", "700", "800"] });
const rajdhani = Rajdhani({ subsets: ["latin"], variable: "--font-rajdhani", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  title: "Connect-art - Camisetas Psicodélicas",
  description:
    "Camisetas psicodélicas feitas sob encomenda. Escolha a estampa, a cor e o tamanho. Pague com Pix ou cartão.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  // Estampas desativadas também vão: quem já tinha uma na sacola ainda vê a miniatura.
  const [products, stamps] = await Promise.all([getProducts(), getStamps(true)]);

  return (
    <html lang="pt-BR" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
        <CatalogProvider products={products} stamps={stamps}>
          <CartProvider>
            <Header />
            <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">{children}</main>
            <Footer />
          </CartProvider>
        </CatalogProvider>
      </body>
    </html>
  );
}
