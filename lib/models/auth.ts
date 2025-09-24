export interface ISignUpFormData {
    firstName:string;
    lastName:string;
    email:string;
    password:string;
    terms:boolean;   
}


export interface ILoginFormData {
    
    email:string;
    password:string;
   
}


export interface IActionResponse<TFormData> {
  success: boolean;
  message: string;
  errors?: {
    [K in keyof TFormData]?: string[];
  };
}
export type SignUpResponse = IActionResponse<ISignUpFormData>;
export type LoginResponse = IActionResponse<ILoginFormData>;