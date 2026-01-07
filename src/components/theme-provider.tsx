"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

/**
 * Propiedades esperadas por el ThemeProvider.
 * Utilizamos React.ComponentProps para heredar automáticamente los tipos
 * correctos del proveedor original de next-themes.
 */
type ThemeProviderProps = React.ComponentProps<typeof NextThemesProvider>;

/**
 * Componente ThemeProvider
 * ------------------------
 * Este componente actúa como un wrapper (envoltorio) para el proveedor de temas.
 * 
 * ¿Por qué necesitamos esto?
 * 1. Nex-themes utiliza React Context bajo el capó, lo cual requiere hooks (useState, useEffect, useContext).
 * 2. En Next.js App Router, los componentes son "Server Components" por defecto.
 * 3. Al marcar este archivo con "use client", le decimos a Next.js que este fragmento
 *    específico debe hidratarse en el navegador, permitiendo el cambio dinámico de temas (Dark/Light)
 *    sin obligar a que *toda* la aplicación se renderice en el cliente.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
    return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
