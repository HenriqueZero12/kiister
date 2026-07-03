import "./globals.css";

export const metadata = {
  title: "Diagnóstico Unificado — Carlos Kiister Store | V4 Company",
  description:
    "Cross-analysis Meta Ads × E-commerce: onde o dinheiro está vazando e como recuperá-lo em 30 dias.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
