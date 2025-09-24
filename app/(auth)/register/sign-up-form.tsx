"use client"

import { signUpAction } from "@/actions/auth-actions"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { APP_ROUTES } from "@/constants/app-routes"
import { signUpFormSchema, SignUpFormValues } from "@/lib/form/validation"
import { zodResolver } from "@hookform/resolvers/zod"
import { IconBrandFacebook, IconBrandGoogle } from "@tabler/icons-react"
import Link from "next/link"
import { useTransition } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"
import { z } from "zod"
const SignUpForm = () => {
    const [isPending, startTransition] = useTransition();

    const form = useForm<SignUpFormValues>({
        resolver: zodResolver(signUpFormSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            password: "",
            terms: false
        }
    })

    async function onSubmit(values: SignUpFormValues) {
        startTransition(async () => {
            console.log(values);
            const data = await signUpAction(values);

            if (data.success === false) {
                toast.error(data.message);
            } else {
                toast.success(data.message);
                form.reset();
            }
        });

    }
    return (
        <>
            <div className="grid gap-4">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
                        <div className="flex flex-col items-center gap-2 text-center">
                            <h1 className="text-2xl font-bold">Join Stockin</h1>
                            <p className="text-muted-foreground text-sm text-balance">
                                Sign up to get started with your free account
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="grid gap-3">
                                <FormField
                                    control={form.control}
                                    name="firstName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>First name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="First name" {...field} required />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="grid gap-3">
                                <FormField
                                    control={form.control}
                                    name="lastName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Last name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Last name" {...field} required />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                        </div>
                        <div className="grid gap-4">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Email" {...field} required />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="grid gap-2">
                            <FormField
                                control={form.control}
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Password" {...field} required />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                        </div>
                        <div className="grid gap-2">
                            <FormField
                                control={form.control}
                                name="terms"
                                render={({ field }) => (
                                    <FormItem className="flex flex-row items-center gap-2">
                                        <FormControl>
                                            <Checkbox
                                                checked={field.value}
                                                onCheckedChange={field.onChange}
                                                name={field.name}
                                                ref={field.ref}
                                                required
                                            />

                                        </FormControl>
                                        <FormLabel>I agree to all terms and conditions</FormLabel>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                        </div>
                        <div className="grid gap-3 md:gap-6">
                            <Button type="submit" className="w-full bg-purple">
                                Create an account
                            </Button>
                            <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                                <span className="bg-background text-muted-foreground relative z-10 px-2">
                                    Or
                                </span>
                            </div>
                            <Button variant="outline" className="w-full">
                                <IconBrandFacebook />
                                Sign up with Facebook
                            </Button>
                            <Button variant="outline" className="w-full">
                               <IconBrandGoogle />
                                Sign up with Google
                            </Button>
                        </div>
                    </form>
                </Form>
            </div>
            <div className="mt-6 text-center text-sm">
                Already have an account?{" "}
                <Link href={APP_ROUTES.login} className="text-blue-500 font-medium hover:underline hover:underline-offset-4">
                    Login
                </Link>
            </div>
        </>
    )
}

export default SignUpForm