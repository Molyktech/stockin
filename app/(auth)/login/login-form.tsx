"use client"
import { loginAction } from "@/actions/auth-actions"
import { CustomInput } from "@/components/custom-input"
import { Button } from "@/components/ui/button"
import {
  Form
} from "@/components/ui/form"
import { Label } from "@/components/ui/label"
import { APP_ROUTES } from "@/constants/app-routes"
import { loginFormSchema, LoginFormValues } from "@/lib/form/validation"
import { zodResolver } from "@hookform/resolvers/zod"
import { IconBrandFacebook, IconBrandGoogle } from "@tabler/icons-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useTransition } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

export function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  })
  const router = useRouter();

  async function onSubmit(values: LoginFormValues) {
    startTransition(async () => {
      const data = await loginAction(values);
      if(data.success){
        toast.success(data.message)
         form.reset();
         router.push(APP_ROUTES.dashboard);
      }else{
         toast.error(data.message);
      }
    })
    
   

  }
  return (
    <Form {...form}>
      <form
      
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col gap-6" >
        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-bold">Welcome Back</h1>
          <p className="text-muted-foreground text-sm text-balance">
            Enter your email below to login to your account
          </p>
        </div>
        <div className="grid gap-6">
          <div className="grid gap-3">
            <CustomInput
              control={form.control}
              name="email"
              placeholder="m@example.com"
              required
              label="Email"
              type="email"
            />

          </div>
          <div className="grid gap-3">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <Link
                href={APP_ROUTES.forgotPassword}
                className="ml-auto text-sm underline-offset-4 hover:underline"
              >
                Forgot your password?
              </Link>
            </div>
            <CustomInput
              control={form.control}
              name="password"
              placeholder=""
              required
             
              type="password"
            />
          </div>

          <Button type="submit" className="w-full">
            {isPending ?  "Logging in..." : "Login"}
          </Button>
          <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
            <span className="bg-background text-muted-foreground relative z-10 px-2">
              Or continue with
            </span>
          </div>
          {/* TODO: Implement Facebook login functionality */}
          <Button variant="outline" className="w-full">
            <IconBrandFacebook />
            Login with Facebook
          </Button>
          {/* TODO: Implement Google login functionality */}
          <Button variant="outline" className="w-full">
            <IconBrandGoogle />
            Login with Google
          </Button>
        </div>
        <div className="text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href={APP_ROUTES.register} className="text-blue-500 hover:underline hover:underline-offset-4">
            Sign up
          </Link>
        </div>
      </form>
    </Form>
  )
}
