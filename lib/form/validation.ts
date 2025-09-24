import { z } from "zod";

const passwordSchema =z.string().min(8, { message: "Password must be at least 8 characters long" }).max(20, {
    message: "Password cannot be more than 20 characters long"
  }).trim();

  const emailSchema = z.email().trim();

export const signUpFormSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be at least 2 characters long" }).max(20, { message: "First name cannot be more than 20 characters long" }).trim(),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters long" }).max(20, { message: "Last name cannot be more than 20 characters long" }).trim(),
  email: emailSchema,
  password: passwordSchema,
  terms: z.boolean("You must read and accept terms")
});


export const loginFormSchema = z.object({
    email:emailSchema,
    password:passwordSchema

})

export type SignUpFormValues = z.infer<typeof signUpFormSchema>;
export type LoginFormValues = z.infer<typeof loginFormSchema>;