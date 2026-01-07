"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

/**
 * Componente ModeToggle
 * ---------------------
 * Botón interactivo para alternar entre modos Claro (Light), Oscuro (Dark) y Sistema.
 * 
 * Detalles técnicos:
 * - "use client": Necesario porque usa el hook `useTheme` y maneja eventos de click.
 * - `suppressHydrationWarning`: Importante en el layout raíz (que veremos luego),
 *   pero aquí manejamos el estado visual con las clases de Tailwind `dark:rotate-0` etc.
 */
export function ModeToggle() {
    const { setTheme } = useTheme()

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                    {/* Icono de Sol: Visible y rotado 0 grados en modo light. Rota -90 y escala a 0 en dark. */}
                    <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                    {/* Icono de Luna: Rota 90 y escala a 0 en light. Visible y rotado 0 en dark. */}
                    <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    <span className="sr-only">Cambiar tema</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setTheme("light")}>
                    Claro
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("dark")}>
                    Oscuro
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("system")}>
                    Sistema
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
