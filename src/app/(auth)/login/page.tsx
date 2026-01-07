"use client"

import { useState, useTransition, use } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

import { loginSchema, type LoginInput } from "@/lib/validations/auth"
import { loginAction } from "@/lib/actions/auth"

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

export default function LoginPage() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const registered = searchParams.get("registered")

    const [isPending, startTransition] = useTransition()
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(
        registered ? "Cuenta creada. Por favor inicia sesión." : null
    )

    const form = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    async function onSubmit(data: LoginInput) {
        setError(null)
        setSuccess(null)

        startTransition(async () => {
            const result = await loginAction(data)

            if (result.error) {
                setError(result.error)
                return
            }

            if (result.success) {
                setSuccess(result.success)
                // Aquí redirigiríamos al dashboard o home
                setTimeout(() => {
                    router.push("/")
                }, 1000)
            }
        })
    }

    return (
        <Card className="w-full">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl font-bold text-center">Bienvenido de nuevo</CardTitle>
                <CardDescription className="text-center">
                    Ingresa tus credenciales para acceder
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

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

                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <div className="flex items-center justify-between">
                                        <FormLabel>Contraseña</FormLabel>
                                        <Link
                                            href="/forgot-password"
                                            className="text-xs text-muted-foreground hover:underline"
                                        >
                                            ¿Olvidaste tu contraseña?
                                        </Link>
                                    </div>
                                    <FormControl>
                                        <Input placeholder="••••••••" type="password" {...field} disabled={isPending} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {error && (
                            <div className="text-sm font-medium text-destructive text-center p-2 bg-destructive/10 rounded-md">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="text-sm font-medium text-green-600 dark:text-green-400 text-center p-2 bg-green-500/10 rounded-md">
                                {success}
                            </div>
                        )}

                        <Button type="submit" className="w-full" disabled={isPending}>
                            {isPending ? "Validando..." : "Iniciar Sesión"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
            <CardFooter className="justify-center">
                <div className="text-sm text-muted-foreground">
                    ¿No tienes una cuenta?{" "}
                    <Link href="/register" className="text-primary hover:underline">
                        Regístrate aquí
                    </Link>
                </div>
            </CardFooter>
        </Card>
    )
}
