import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";

// Configuración de la fuente Sans (Principal)
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Configuración de la fuente Mono (Código)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Metadatos de la aplicación.
 * Next.js 15 usa la API de Metadata para inyectar tags en el <head>.
 * Esto es crucial para SEO y compartir en redes sociales.
 */
export const metadata: Metadata = {
  title: "Tienda Pro | E-commerce Moderno",
  description: "La mejor experiencia de compra online construida con Next.js y Shadcn UI.",
  icons: {
    icon: "/favicon.ico",
  },
};

/**
 * Root Layout
 * -----------
 * Este es el componente raíz que envuelve TODAS las páginas.
 * 
 * Jerarquía:
 * iframe HTML -> Body -> ThemeProvider -> Flex Container -> [Header, Main (Page Content)]
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning es necesario para next-themes porque modifica
    // los atributos del html antes de que React hidrate, evitando errores de mismatch.
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <div className="flex-1">
              {children}
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
