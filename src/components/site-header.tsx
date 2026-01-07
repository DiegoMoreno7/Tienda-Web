import Link from "next/link"
import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"

/**
 * Componente SiteHeader
 * ---------------------
 * Barra de navegación principal de la aplicación.
 * 
 * Estructura:
 * - Contenedor Sticky: Se mantiene fijo al hacer scroll (`sticky top-0`).
 * - Logo: Nombre de la tienda estiloso.
 * - Navegación: Links a secciones principales.
 * - Acciones: Login, Carrito, Tema.
 */
export function SiteHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center pl-8 pr-8">
                {/* LOGO */}
                <div className="mr-4 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <span className="hidden font-bold sm:inline-block">
                            TIENDA PRO
                        </span>
                    </Link>
                    <nav className="flex items-center space-x-6 text-sm font-medium">
                        <Link
                            href="/products"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Productos
                        </Link>
                        <Link
                            href="/about"
                            className="transition-colors hover:text-foreground/80 text-foreground/60"
                        >
                            Nosotros
                        </Link>
                    </nav>
                </div>

                {/* CONTENEDOR DERECHO (ACCIONES) */}
                <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
                    <div className="w-full flex-1 md:w-auto md:flex-none">
                        {/* Aquí iría el buscador (CommandMenu) en el futuro */}
                    </div>
                    <nav className="flex items-center space-x-2">

                        {/* Botón temporal de Login */}
                        <Link href="/login">
                            <Button variant="ghost" size="sm">
                                Ingresar
                            </Button>
                        </Link>

                        <ModeToggle />
                    </nav>
                </div>
            </div>
        </header>
    )
}
