"use server"

import { hash, compare } from "bcryptjs"
import { db } from "@/lib/db"
import { users } from "@/db/schema"
import { registerSchema, loginSchema, type RegisterInput, type LoginInput } from "@/lib/validations/auth"
import { eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"

/**
 * Server Action para registrar un nuevo usuario.
 * ---------------------------------------------
 * 1. Valida los datos con Zod.
 * 2. Verifica si el email ya existe.
 * 3. Hashea la contraseña.
 * 4. Inserta en la DB.
 */
export async function registerAction(data: RegisterInput) {
    // 1. Validar entrada (Doble check de seguridad en servidor)
    const result = registerSchema.safeParse(data)

    if (!result.success) {
        return { error: "Datos inválidos. Verifica los campos." }
    }

    const { email, password, name } = result.data

    try {
        // 2. Verificar existencia
        const existingUser = await db
            .select({ id: users.id })
            .from(users)
            .where(eq(users.email, email))
            .limit(1)

        if (existingUser.length > 0) {
            return { error: "Este correo electrónico ya está registrado." }
        }

        // 3. Hashear password
        // Cost factor 12 es un buen balance entre seguridad y rendimiento
        const hashedPassword = await hash(password, 12)

        // 4. Crear usuario
        await db.insert(users).values({
            name,
            email,
            password: hashedPassword,
            role: "customer", // Por defecto todos son clientes
        })

        // Éxito
        return { success: "Cuenta creada exitosamente. Por favor inicia sesión." }

    } catch (err) {
        // Loguear error real en servidor para debug
        console.error("Error en registro:", err)
        return { error: "Ocurrió un error al crear tu cuenta." }
    }
}

/**
 * Server Action para Login
 * ------------------------
 * Por ahora, esto solo valida credenciales.
 * En un paso posterior implementaremos la gestión de sesión (Cookies/JWT).
 */
export async function loginAction(data: LoginInput) {
    const result = loginSchema.safeParse(data)

    if (!result.success) {
        return { error: "Datos inválidos." }
    }

    const { email, password } = result.data

    try {
        // Buscar usuario
        const user = await db
            .select()
            .from(users)
            .where(eq(users.email, email))
            .limit(1)
            .then(res => res[0])

        if (!user || !user.password) {
            // Mensaje genérico por seguridad (para no revelar si el email existe)
            return { error: "Credenciales incorrectas." }
        }

        // Comparar contraseñas
        const isValid = await compare(password, user.password)

        if (!isValid) {
            return { error: "Credenciales incorrectas." }
        }

        // TODO: Implementar creación de Sesión (JWT/Cookie)
        // Por ahora devolvemos éxito para probar flujo UI
        return { success: `Bienvenido de nuevo, ${user.name}` }

    } catch (err) {
        console.error("Error en login:", err)
        return { error: "Error al iniciar sesión." }
    }
}
