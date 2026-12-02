import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const orbitron = Orbitron({ subsets: ["latin"], variable: "--font-orbitron", weight: ["500", "700", "800"] });
const rajdhani = Rajdhani({ subsets: ["latin"], variable: "--font-rajdhani", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  title: "Connect-art - Camisetas Psicodélicas",
  description:
    "Camisetas psicodélicas feitas sob encomenda. Escolha a estampa, a cor e o tamanho. Pague com Pix ou cartão.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${orbitron.variable} ${rajdhani.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
        <CartProvider>
          <Header />
          <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
