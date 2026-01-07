import { z } from "zod"

/**
 * Esquema de validación para el inicio de sesión.
 * Validamos que sea un email válido y que el password no esté vacío.
 */
export const loginSchema = z.object({
    email: z.string().email({
        message: "Por favor, introduce una dirección de correo válida.",
    }),
    password: z.string().min(1, {
        message: "La contraseña es obligatoria.",
    }),
})

/**
 * Esquema de validación para el registro de usuarios.
 * Reforzamos la seguridad exigiendo longitud mínima.
 */
export const registerSchema = z.object({
    name: z.string().min(2, {
        message: "El nombre debe tener al menos 2 caracteres.",
    }),
    email: z.string().email({
        message: "Por favor, introduce una dirección de correo válida.",
    }),
    password: z.string().min(8, {
        message: "La contraseña debe tener al menos 8 caracteres.",
    }),
})

// Tipos inferidos de TypeScript para usarlos en los componentes
export type LoginInput = z.infer<typeof loginSchema>
export type RegisterInput = z.infer<typeof registerSchema>
