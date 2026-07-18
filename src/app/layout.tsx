import type { Metadata } from "next";
import { Sora, Poppins } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-headings",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cresce+ Marketing Digital | Transformamos presença digital em resultados",
  description: "Criamos sites profissionais, gerenciamos redes sociais e desenvolvemos estratégias digitais de tráfego pago e conteúdo para alavancar seu negócio.",
  keywords: ["marketing digital", "criação de sites", "redes sociais", "tráfego pago", "desenvolvimento web", "SEO", "Cresce+"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${poppins.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
