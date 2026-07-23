import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chellyton.com.br"),
  title: "Chellyton | Desenvolvedor Web",
  description:
    "Portfólio de Chellyton, formando em Engenharia de Software e desenvolvedor de sites modernos, responsivos e focados em resultado.",
  keywords: [
    "Chellyton",
    "desenvolvedor web",
    "engenharia de software",
    "sites responsivos",
    "front-end",
    "portfólio",
  ],
  authors: [{ name: "Chellyton", url: "https://github.com/Chellyton" }],
  creator: "Chellyton",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Chellyton | Sites que transformam presença em confiança",
    description:
      "Desenvolvimento web com visão de produto, design moderno e experiências mobile first.",
    type: "website",
    locale: "pt_BR",
    images: [{ url: "/og.png", width: 1536, height: 1024 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chellyton | Desenvolvedor Web",
    description:
      "Sites modernos, responsivos e construídos para gerar confiança.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
