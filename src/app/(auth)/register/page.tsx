"use client"

import { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { registerSchema, type RegisterInput } from "@/lib/validations/auth"
import { registerAction } from "@/lib/actions/auth"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export default function RegisterPage() {
    const router = useRouter()
    // useTransition permite marcar una actualización de estado como "no urgente"
    // y nos da un booleano isPending para mostrar spinners.
    const [isPending, startTransition] = useTransition()
    const [error, setError] = useState<string | null>(null)

    // Inicializamos el formulario con react-hook-form y el validador de Zod
    const form = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        },
    })

    // Manejador de envío
    async function onSubmit(data: RegisterInput) {
        setError(null)

        startTransition(async () => {
            // Llamamos a la Server Action
            const result = await registerAction(data)

            if (result.error) {
                setError(result.error)
                return
            }

            if (result.success) {
                // Redirigir al login tras registro exitoso (o hacer auto-login)
                router.push("/login?registered=true")
            }
        })
    }

    return (
        <Card className="w-full">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">Crear cuenta</CardTitle>
                <CardDescription className="text-center">
                    Ingresa tus datos para registrarte en la plataforma
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                        {/* Campo Nombre */}
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nombre completo</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Juan Pérez" {...field} disabled={isPending} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Campo Email */}
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Correo electrónico</FormLabel>
                                    <FormControl>
                                        <Input placeholder="ejemplo@correo.com" type="email" {...field} disabled={isPending} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Campo Password */}
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contraseña</FormLabel>
                                    <FormControl>
                                        <Input placeholder="••••••••" type="password" {...field} disabled={isPending} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Mensaje de error general del servidor */}
                        {error && (
                            <div className="text-sm font-medium text-destructive text-center p-2 bg-destructive/10 rounded-md">
                                {error}
                            </div>
                        )}

                        <Button type="submit" className="w-full" disabled={isPending}>
                            {isPending ? "Creando cuenta..." : "Registrarse"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
            <CardFooter className="justify-center">
                <div className="text-sm text-muted-foreground">
                    ¿Ya tienes una cuenta?{" "}
                    <Link href="/login" className="text-primary hover:underline">
                        Inicia sesión
                    </Link>
                </div>
            </CardFooter>
        </Card>
    )
}
