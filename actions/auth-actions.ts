"use server";
import { ZodType } from "zod";
import { loginFormSchema, LoginFormValues, signUpFormSchema, SignUpFormValues } from "@/lib/form/validation";
import { SignUpResponse, ISignUpFormData, LoginResponse, IActionResponse } from "@/lib/models";



async function handleFormAction<TFormData>(
  formData: TFormData,
  schema: ZodType<TFormData>,
 // requestFn: (data: TFormData) => Promise<Response>, // 👈 API route call
  successMessage: string
): Promise<IActionResponse<TFormData>> {
  // artificial delay (optional, remove in production)
  await new Promise((resolve) => setTimeout(resolve, 3000));

  try {
    // ✅ client-side validation first
    const validatedData = schema.safeParse(formData);
    if (!validatedData.success) {
      return {
        success: false,
        message: "Please fix the errors in the form",
        errors: validatedData.error.flatten().fieldErrors,
      };
    }

    // ✅ send to API
    // const res = await requestFn(validatedData.data);
    // if (!res.ok) {
    //   const err = await res.json().catch(() => ({}));
    //   return {
    //     success: false,
    //     message: err.message ?? "Request failed",
    //     errors: err.errors, // server-side field errors (if provided)
    //   };
    // }

    return {
      success: true,
      message: successMessage,
    };
  } catch (error) {
    console.error("Unexpected error in form action:", error);
    return {
      success: false,
      message: "An unexpected error occurred",
    };
  }
}


export async function signUpAction(formData: SignUpFormValues): Promise<SignUpResponse> {
  return handleFormAction(
    formData,
    signUpFormSchema,
    // (data) => fetch("/api/signup", {
    //   method: "POST",
    //   body: JSON.stringify(data),
    //   headers: { "Content-Type": "application/json" },
    // }),
    "Signed up successfully!"
  );
}

export async function loginAction(formData: LoginFormValues): Promise<LoginResponse> {
  return handleFormAction(
    formData,
    loginFormSchema,
    // (data) => fetch("/api/login", {
    //   method: "POST",
    //   body: JSON.stringify(data),
    //   headers: { "Content-Type": "application/json" },
    // }),
    "Login successful!"
  );
}

// export async function resetPasswordAction(formData: ResetPasswordFormValues): Promise<ResetPasswordResponse> {
//   return handleFormAction(
//     formData,
//     resetPasswordSchema,
//     (data) => fetch("/api/reset-password", {
//       method: "POST",
//       body: JSON.stringify(data),
//       headers: { "Content-Type": "application/json" },
//     }),
//     "Password reset successfully!"
//   );
// }




